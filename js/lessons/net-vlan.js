import { svg, at, C, laptop, phone, check, cross, warn, flow, pill, txt, bubble, nimbus, ground, drawLine } from '../art.js';
import { router, terminal } from '../art2.js';
import { tone, glow, round, lit } from '../light.js';
import { tx, widget, good, bad, note } from '../kit.js';

const F = 'font-family="DM Sans, sans-serif"';

/** Port centres of a switch drawn by sw(), relative to its left edge. */
const portX = (n, w) => [...Array(n)].map((_, i) => 10 + ((w - 20) / n) * (i + 0.5));

/** A wide switch, w x 46. cols: one colour per port (its VLAN). Origin top-left. */
const sw = (cols, w = 240) => {
  const xs = portX(cols.length, w);
  return `<ellipse cx="${w / 2}" cy="49" rx="${w * 0.52}" ry="6" fill="#1B1F5B" opacity=".12"/>
  <rect width="${w}" height="46" rx="10" fill="${round(C.steel)}"/><path d="M10 1.4 H${w - 10}" stroke="#fff" stroke-opacity=".35" stroke-width="1.2" stroke-linecap="round"/>
  ${xs.map((x, i) => `<rect x="${x - 9}" y="11" width="18" height="13" rx="2.5" fill="#0C1033"/><rect x="${x - 9}" y="29" width="18" height="5" rx="2.5" fill="${cols[i]}"/>
    <circle cx="${x}" cy="40" r="4.5" fill="${glow(cols[i], 0.6)}" class="blink" style="--d:${(i * 0.23) % 1}s"/><circle cx="${x}" cy="40" r="1.8" fill="${cols[i]}"/>`).join('')}`;
};

/** Little security camera, ~32 x 24. */
const cam = (c = C.mint) => `<ellipse cx="16" cy="25" rx="15" ry="3" fill="#1B1F5B" opacity=".12"/><rect x="9" y="0" width="14" height="6" rx="2" fill="${lit(tone(c, -12))}"/>
  <rect y="4" width="32" height="19" rx="6" fill="${round(c)}"/><circle cx="16" cy="13.5" r="7" fill="${C.ink}"/><circle cx="16" cy="13.5" r="3.6" fill="${tone(C.sky, 10)}"/><circle cx="14.6" cy="12.2" r="1.2" fill="#fff"/>
  <circle cx="27" cy="8.5" r="1.6" fill="${C.coral}" class="blink"/>`;

/** One device, drawn so its centre-bottom sits near (0,0). kind: lap | phone | cam. */
const dev = (kind, c) => kind === 'lap' ? `<g transform="translate(-21 -28) scale(.55)">${laptop({ screen: tone(c, 30) })}</g>`
  : kind === 'phone' ? `<g transform="translate(-10 -34) scale(.6)">${phone({ screen: tone(c, 30) })}</g>`
  : `<g transform="translate(-16 -24)">${cam(c)}</g>`;

const V = { 10: C.sky, 20: C.coral, 30: C.mint };

export default {
  id: 'net-vlan',
  title: 'VLANs: many networks, one switch',
  steps: [
    {
      tag: 'Story',
      title: 'Everyone hears every announcement',
      body: `<p>Picture an office where the finance team, visitors and the security cameras all share one room. Every time someone calls out “Is Priya here?”, <b>everyone</b> hears it.</p>
             <p>A plain <b>[[switch|switch]]</b> works like that room. A <b>[[broadcast|broadcast]]</b> message reaches every device plugged into it, whether it needs it or not.</p>`,
      key: 'One switch, one shared room: broadcasts reach everyone.',
      scene: () => {
        const ds = [['lap', C.sky, 40, 98], ['phone', C.coral, 94, 66], ['cam', C.mint, 152, 50], ['lap', C.sky, 210, 50], ['phone', C.coral, 268, 66], ['cam', C.mint, 322, 98]];
        return svg(`${ground(240)}
          ${ds.map(([k, c, x, y], i) => flow(`M180 180 L${x} ${y + 4}`, { color: C.sun, dur: 1, dots: 1, delay: 0.7 + i * 0.06, r: 3.4 })).join('')}
          ${at(60, 172, sw([C.muted, C.muted, C.muted, C.muted, C.muted, C.muted]), { d: 0 })}
          ${ds.map(([k, c, x, y], i) => at(x, y, dev(k, c), { d: 0.2 + i * 0.08 })).join('')}
          ${[1, 2, 3].map((i) => `<circle cx="180" cy="172" r="${14 + i * 12}" fill="none" stroke="${C.sun}" stroke-width="2" opacity=".5" class="blink" style="--d:${i * 0.25}s"/>`).join('')}
          ${bubble(114, 104, ['message for everyone!'], { w: 132, d: 1.1, size: 10.5, tail: 'br' })}
        `, { label: 'One switch sends a broadcast message to every device: laptops, phones and cameras' });
      },
    },
    {
      tag: 'Big idea',
      title: 'Split one switch into several',
      body: `<p>A <b>[[VLAN|vlan]]</b> (virtual LAN) lets one switch act like several separate switches. You give each port a VLAN number: say <b>10</b> for finance, <b>20</b> for guests, <b>30</b> for cameras.</p>
             <p>Each VLAN is its own <b>[[broadcast domain|broadcast-domain]]</b>. A broadcast in VLAN 20 stays in VLAN 20.</p>`,
      key: 'Same box, separate networks.',
      scene: () => {
        const cols = [C.sky, C.sky, C.coral, C.coral, C.mint, C.mint], xs = portX(6, 240).map((x) => 60 + x);
        const ds = [['lap', 10], ['lap', 10], ['phone', 20], ['phone', 20], ['cam', 30], ['cam', 30]];
        const dx = [34, 96, 150, 210, 268, 328];
        return svg(`
          ${ds.map(([k, v], i) => drawLine(`M${dx[i]} 116 C${dx[i]} 150, ${xs[i]} 148, ${xs[i]} 182`, { color: V[v], width: 2.6, d: 0.4 + i * 0.08, len: 120 })).join('')}
          ${at(60, 178, sw(cols), { d: 0.1 })}
          ${ds.map(([k, v], i) => at(dx[i], 108, dev(k, V[v]), { d: 0.2 + i * 0.08 })).join('')}
          ${[[65, 10, 'finance'], [180, 20, 'guests'], [298, 30, 'cameras']].map(([x, v, n], i) => `${pill(x, 32, `VLAN ${v}`, { bg: V[v], size: 11, d: 0.6 + i * 0.15 })}${txt(x, 58, n, { size: 10.5, color: C.ink2, d: 0.7 + i * 0.15 })}`).join('')}
          ${pill(180, 244, 'one switch, three networks', { bg: C.ink, size: 10.5, d: 1.2 })}
        `, { label: 'One switch with ports coloured by VLAN: 10 for finance laptops, 20 for guest phones, 30 for cameras' });
      },
    },
    {
      tag: 'Big idea',
      title: 'Access ports and trunk ports',
      body: `<p>An <b>[[access port|access-port]]</b> belongs to one VLAN. The device plugged in sends normal frames and doesn’t know VLANs exist.</p>
             <p>A <b>[[trunk port|trunk-port]]</b> carries many VLANs over one cable, usually between switches. Each frame gets a small <b>tag</b> saying which VLAN it belongs to, so the other switch can sort it.</p>`,
      key: 'Access: one VLAN, no tags. Trunk: many VLANs, tagged.',
      scene: () => svg(`
        ${at(36, 92, dev('lap', C.sky), { d: 0.1 })}${at(100, 92, dev('phone', C.coral), { d: 0.2 })}
        ${at(262, 92, dev('lap', C.sky), { d: 0.3 })}${at(326, 92, dev('phone', C.coral), { d: 0.4 })}
        ${drawLine('M36 100 L44 152', { color: C.sky, width: 2.6, d: 0.3, len: 60 })}${drawLine('M100 100 L92 152', { color: C.coral, width: 2.6, d: 0.35, len: 60 })}
        ${drawLine('M262 100 L268 152', { color: C.sky, width: 2.6, d: 0.4, len: 60 })}${drawLine('M326 100 L316 152', { color: C.coral, width: 2.6, d: 0.45, len: 60 })}
        ${at(14, 150, sw([C.sky, C.coral, C.sun], 120), { d: 0 })}${at(226, 150, sw([C.sky, C.coral, C.sun], 120), { d: 0.1 })}
        <path d="M114 176 C150 214, 210 214, 246 176" stroke="${C.ink2}" stroke-width="7" fill="none" stroke-linecap="round" class="fadein" style="--d:.4s"/>
        ${flow('M114 176 C150 214, 210 214, 246 176', { color: C.sky, dur: 1.6, dots: 2, delay: 0.7, r: 3.6, width: 1 })}${flow('M246 176 C210 214, 150 214, 114 176', { color: C.coral, dur: 1.6, dots: 2, delay: 1, r: 3.6, width: 1 })}
        ${pill(146, 126, 'tag 10', { bg: C.sky, size: 10.5, d: 0.8 })}${pill(214, 126, 'tag 20', { bg: C.coral, size: 10.5, d: 1 })}
        ${pill(180, 232, 'trunk: tagged frames', { bg: C.ink, size: 10.5, d: 0.9 })}
        ${pill(68, 28, 'access ports', { bg: C.ink2, size: 10, d: 0.6 })}${pill(294, 28, 'access ports', { bg: C.ink2, size: 10, d: 0.7 })}
      `, { label: 'Two switches joined by a trunk cable carrying frames tagged 10 and 20; laptops and phones sit on untagged access ports' }),
    },
    {
      tag: 'Fact',
      title: 'The 802.1Q tag',
      body: `<p>The standard for VLAN tags is <b>IEEE 802.1Q</b>. The switch slips a <b>4-byte tag</b> into the Ethernet [[frame]], after the two MAC addresses, and recalculates the frame’s checksum.</p>
             <ul><li><code>0x8100</code> marks the frame as tagged.</li><li>3 bits of <b>priority</b> (8 levels).</li><li>12 bits of <b>VLAN ID</b>: switches let you use 1 to 4094.</li></ul>`,
      key: 'Four extra bytes tell the next switch which VLAN a frame is in.',
      scene: () => {
        const seg = [['dest MAC', 62, '#C9D3F5'], ['src MAC', 62, '#C9D3F5'], ['tag', 54, C.sun], ['type', 40, '#C9D3F5'], ['data', 82, '#E3E8FA'], ['FCS', 40, '#C9D3F5']];
        let x = 10;
        const top = seg.map(([n, w, c], i) => { const o = `<g class="rise" style="--d:${(i * 0.1).toFixed(1)}s"><rect x="${x}" y="40" width="${w - 3}" height="36" rx="8" fill="${c}"/><text x="${x + (w - 3) / 2}" y="62" text-anchor="middle" font-size="10.5" font-weight="800" fill="${n === 'tag' ? '#6B4A00' : C.ink2}" ${F}>${n}</text></g>`; x += w; return o; }).join('');
        const f = [['0x8100', 'TPID', 128, C.sun], ['PRI', '3 bits', 54, C.lilac], ['CFI', '1 bit', 44, C.pink], ['VLAN ID', '12 bits', 104, C.sky]];
        let fx = 20;
        const bottom = f.map(([a, b, w, c], i) => { const o = `<g class="pop" style="--d:${(0.8 + i * 0.15).toFixed(2)}s"><rect x="${fx}" y="150" width="${w - 4}" height="52" rx="10" fill="${c}"/><text x="${fx + (w - 4) / 2}" y="172" text-anchor="middle" font-size="12" font-weight="800" fill="#fff" ${F}>${a}</text><text x="${fx + (w - 4) / 2}" y="190" text-anchor="middle" font-size="10" font-weight="700" fill="#fff" opacity=".9" ${F}>${b}</text></g>`; fx += w; return o; }).join('');
        return svg(`
          ${txt(180, 26, 'Ethernet frame on a trunk', { size: 11.5, color: C.ink2, d: 0 })}
          ${top}
          <path d="M134 78 L20 146 M185 78 L346 146" stroke="${C.sun}" stroke-width="1.8" stroke-dasharray="4 4" fill="none" class="fadein" style="--d:.6s"/>
          <rect x="14" y="144" width="336" height="64" rx="14" fill="none" stroke="${C.sun}" stroke-width="1.8" class="fadein" style="--d:.6s"/>
          ${bottom}
          ${pill(98, 232, '4 bytes in all', { bg: C.ink, size: 10.5, d: 1.4 })}${pill(278, 232, 'IDs 1 to 4094', { bg: C.sky, size: 10.5, d: 1.5 })}
        `, { label: 'An Ethernet frame with a 4-byte 802.1Q tag after the MAC addresses; the tag holds 0x8100, priority, CFI and a 12-bit VLAN ID' });
      },
    },
    {
      tag: 'Try it',
      title: 'Who hears the broadcast?',
      body: `<p>Six devices share one switch, mixed up on the ports. Pick a sender and see who receives its broadcast. Then switch the VLANs off.</p>`,
      key: 'With VLANs, only devices in the sender’s VLAN hear it.',
      mount(el) {
        const D = [['lap', 10, 'finance'], ['phone', 20, 'guest'], ['cam', 30, 'camera'], ['lap', 10, 'finance'], ['cam', 30, 'camera'], ['phone', 20, 'guest']];
        const st = { from: 0, on: true };
        const xs = portX(6, 300).map((x) => 30 + x), dx = [34, 92, 150, 210, 268, 326];
        const paint = widget(el, {
          view: '0 0 360 210', label: 'Six devices on one switch; a broadcast reaches only the sender’s VLAN when VLANs are on',
          controls: `<div class="w-row"><button class="w-pill" data-f="0">Finance laptop</button><button class="w-pill" data-f="1">Guest phone</button><button class="w-pill" data-f="2">Camera</button></div>
                     <div class="w-row"><button class="w-pill" data-on>VLANs on</button></div>`,
        }, (sv, ro) => {
          const sv0 = D[st.from][1];
          const gets = D.map(([, v], i) => i !== st.from && (!st.on || v === sv0));
          const colOf = (v) => (st.on ? V[v] : C.muted);
          sv.innerHTML = `${D.map(([, v], i) => `<path d="M${dx[i]} 84 C${dx[i]} 120, ${xs[i]} 118, ${xs[i]} 150" stroke="${colOf(v)}" stroke-width="2.4" fill="none" opacity=".55"/>`).join('')}
            ${flow(`M${dx[st.from]} 84 C${dx[st.from]} 120, ${xs[st.from]} 118, ${xs[st.from]} 150`, { color: C.sun, dur: 0.7, dots: 1, r: 4 })}
            ${D.map((_, i) => gets[i] ? flow(`M${xs[st.from]} 150 C${xs[st.from]} 128, ${dx[i]} 124, ${dx[i]} 86`, { color: C.sun, dur: 0.9, dots: 1, delay: 0.5, r: 4 }) : '').join('')}
            <g transform="translate(30 148)">${sw(D.map(([, v]) => colOf(v)), 300)}</g>
            ${D.map(([k, v], i) => `<g transform="translate(${dx[i]} 74)">${dev(k, V[v])}</g>${tx(dx[i], 22, `VLAN ${v}`, { size: 10.5, color: st.on ? tone(V[v], -18) : C.muted, weight: 800 })}
              ${i === st.from ? `<circle cx="${dx[i]}" cy="58" r="24" fill="none" stroke="${C.sun}" stroke-width="2.4" stroke-dasharray="4 3"/>` : gets[i] ? `<g transform="translate(${dx[i] + 6} 30) scale(.75)">${check()}</g>` : `<g transform="translate(${dx[i] + 6} 30) scale(.75)">${cross(C.muted)}</g>`}`).join('')}`;
          const n = gets.filter(Boolean).length;
          ro.innerHTML = st.on ? good(`VLAN ${sv0} only: ${n} device heard it. The other ${5 - n} never saw it.`) : bad(`No VLANs: all ${n} other devices heard it, cameras and guests included.`);
          el.querySelectorAll('[data-f]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.f === st.from)));
          const t = el.querySelector('[data-on]'); t.setAttribute('aria-pressed', String(st.on)); t.textContent = st.on ? 'VLANs on' : 'VLANs off';
        });
        el.onclick = (e) => {
          const f = e.target.closest('[data-f]'); if (f) { st.from = +f.dataset.f; paint(); }
          if (e.target.closest('[data-on]')) { st.on = !st.on; paint(); }
        };
      },
    },
    {
      tag: 'Big idea',
      title: 'Crossing between VLANs',
      body: `<p>Because VLANs are separate networks, a switch will not pass frames from one VLAN to another. To cross, traffic must be <b>routed</b>: sent to a [[router]] (or a switch with routing built in), which forwards it into the other VLAN.</p>
             <p>That crossing point is a good place to decide what is allowed, for example letting finance reach the printer but not the cameras.</p>`,
      key: 'Between VLANs, a router decides.',
      scene: () => {
        const cols = [C.coral, C.coral, C.sun, C.sky, C.sky], xs = portX(5, 220).map((x) => 70 + x);
        return svg(`${ground(244)}
          ${at(148, 22, router({ color: C.lilac }), { s: 1, d: 0.1 })}${pill(276, 30, 'router decides', { bg: C.lilac, size: 10.5, d: 0.3 })}
          <path d="M180 64 L${xs[2]} 160" stroke="${C.ink2}" stroke-width="6" stroke-linecap="round" class="fadein" style="--d:.2s"/>
          ${at(70, 156, sw(cols, 220), { d: 0 })}
          ${at(30, 126, dev('phone', C.coral), { d: 0.2 })}${at(330, 126, dev('lap', C.sky), { d: 0.3 })}
          ${drawLine(`M30 130 C30 150, ${xs[0]} 140, ${xs[0]} 160`, { color: C.coral, width: 2.4, d: 0.3, len: 90 })}${drawLine(`M330 130 C330 150, ${xs[4]} 140, ${xs[4]} 160`, { color: C.sky, width: 2.4, d: 0.3, len: 90 })}
          ${flow(`M30 100 C30 140, ${xs[2] - 8} 150, 172 64`, { color: C.coral, dur: 1.4, dots: 1, delay: 0.7 })}
          ${flow(`M188 64 C${xs[2] + 8} 150, 330 140, 330 100`, { color: C.sky, dur: 1.4, dots: 1, delay: 1.3 })}
          ${pill(48, 74, 'VLAN 20', { bg: C.coral, size: 10.5, d: 0.5 })}${pill(312, 74, 'VLAN 10', { bg: C.sky, size: 10.5, d: 0.6 })}
          ${pill(180, 226, 'switch alone: no crossing', { bg: C.ink, size: 10, d: 1 })}
        `, { label: 'A phone in VLAN 20 reaches a laptop in VLAN 10 only by going up to the router and back down' });
      },
    },
    {
      tag: 'Careful',
      title: 'The untagged lane',
      body: `<p>On a trunk, one VLAN travels <b>without</b> a tag. It is called the <b>[[native VLAN|native-vlan]]</b>, and on many switches it is VLAN 1 by default.</p>
             <p>Both ends of a trunk must agree on it. If one end says VLAN 1 and the other says VLAN 20, untagged frames land in the wrong network.</p>`,
      key: 'Set the same native VLAN on both ends of a trunk.',
      scene: () => svg(`
        ${at(14, 140, sw([C.muted, C.muted, C.sun], 120), { d: 0 })}${at(226, 140, sw([C.coral, C.coral, C.sun], 120), { d: 0.1 })}
        <path d="M114 166 C150 204, 210 204, 246 166" stroke="${C.ink2}" stroke-width="7" fill="none" stroke-linecap="round" class="fadein" style="--d:.3s"/>
        ${flow('M114 166 C150 204, 210 204, 246 166', { color: C.muted, dur: 1.5, dots: 1, delay: 0.6, r: 4, width: 1 })}
        ${pill(180, 118, 'no tag', { bg: C.muted, size: 10.5, d: 0.5 })}
        ${pill(74, 116, 'native VLAN 1', { bg: C.muted, size: 10.5, d: 0.4 })}${pill(286, 116, 'native VLAN 20', { bg: C.coral, size: 10.5, d: 0.6 })}
        ${at(274, 26, warn(), { s: 1.3, d: 1 })}${bubble(166, 30, ['wrong network!'], { w: 100, d: 1.2, size: 10.5, tail: 'r' })}
        ${pill(180, 232, 'both ends must match', { bg: C.ink, size: 10.5, d: 1.3 })}
      `, { label: 'An untagged frame leaves a switch whose native VLAN is 1 and arrives at one whose native VLAN is 20, landing in the wrong network' }),
    },
    {
      tag: 'Fact',
      title: 'Servers can tag too',
      body: `<p>VLANs are not only for switches. A Linux server on a trunk port can make one virtual network card per VLAN:</p>
             <p><code>ip link add link eth0 name eth0.10 type vlan id 10</code></p>
             <p>Frames sent through <code>eth0.10</code> leave tagged with VLAN 10. You need admin rights (<code>sudo</code>), and your network card name may differ from <code>eth0</code>.</p>`,
      key: 'One cable, one virtual card per VLAN.',
      scene: () => svg(`
        ${at(14, 18, terminal(['$ sudo ip link add link eth0 \\', '    name eth0.10 type vlan id 10', '$ sudo ip link set eth0.10 up', '$ ip -d link show eth0.10', ['    vlan protocol 802.1Q id 10', '#FFD98A']], { w: 332, h: 128, size: 10.5 }))}
        ${pill(52, 210, 'eth0.10', { bg: C.ink2, size: 10.5, d: 1.6 })}${flow('M96 210 L300 210', { color: C.sky, dur: 1.4, dots: 2, delay: 1.8 })}
        ${pill(300, 186, 'tagged 10', { bg: C.sky, size: 10.5, d: 1.9 })}
      `, { label: 'A terminal creates eth0.10, a VLAN 10 interface on eth0, and frames leave tagged with VLAN 10' }),
    },
    {
      tag: 'Recap',
      title: 'Many networks, one switch',
      body: `<ul><li>A <b>VLAN</b> splits a switch into separate networks and broadcast domains.</li><li><b>Access ports</b>: one VLAN, no tag. <b>Trunks</b>: many VLANs, tagged with <b>802.1Q</b>.</li><li>Crossing VLANs needs a <b>router</b>.</li><li>Match the <b>native VLAN</b> on both ends.</li></ul>`,
      scene: () => svg(`${ground()}
        ${at(60, 168, sw([C.sky, C.sky, C.coral, C.coral, C.mint, C.mint]), { d: 0 })}
        ${[[34, 'lap', C.sky], [96, 'lap', C.sky], [150, 'phone', C.coral], [210, 'phone', C.coral], [268, 'cam', C.mint], [328, 'cam', C.mint]].map(([x, k, c], i) => `${at(x, 140, dev(k, c), { d: 0.2 + i * 0.08 })}`).join('')}
        ${at(144, 14, nimbus({ mood: 'happy' }), { s: 1, anim: 'float', d: 0.8 })}
      `, { label: 'Recap: one switch with three coloured groups of devices, and Nimbus above' }),
    },
  ],
  quiz: [
    { q: 'A guest phone in VLAN 20 sends a broadcast. Who receives it?', options: ['Every device on the switch', 'Only devices in VLAN 20', 'Only the router', 'Nobody'], answer: 1, why: 'Each VLAN is its own [[broadcast domain|broadcast-domain]].' },
    { q: 'Two switches must carry VLANs 10, 20 and 30 between them over one cable. What kind of port is that?', options: ['An access port', 'A console port', 'A trunk port', 'A power port'], answer: 2, why: 'A [[trunk port|trunk-port]] carries many VLANs, using 802.1Q tags to tell them apart.' },
    { q: 'A finance laptop (VLAN 10) needs to reach a printer in VLAN 40. What must happen?', options: ['The traffic is routed between the VLANs', 'The switch merges the VLANs', 'The laptop changes its MAC address', 'Nothing, VLANs always talk'], answer: 0, why: 'A switch keeps VLANs apart; a router (or a routing switch) forwards between them.' },
    { q: 'How many bits hold the VLAN ID in an 802.1Q tag?', options: ['4', '8', '16', '12'], answer: 3, why: 'Twelve bits, which is why VLAN numbers stop at 4094.' },
  ],
  recap: 'A <b>VLAN</b> turns one switch into separate networks. <b>Access ports</b> carry one VLAN untagged; <b>trunks</b> carry many, tagged with <b>802.1Q</b>. Crossing VLANs needs a <b>router</b>.',
  sources: [
    { label: 'Cisco: Inter-Switch Link and IEEE 802.1Q frame format', url: 'https://www.cisco.com/c/en/us/support/docs/lan-switching/8021q/17056-741-4.html' },
    { label: 'Cisco: Configuring Layer 2 interfaces (access and trunk ports), Nexus 9000', url: 'https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/6-x/interfaces/configuration/guide/b_Cisco_Nexus_9000_Series_NX-OS_Interfaces_Configuration_Guide/b_Cisco_Nexus_9000_Series_NX-OS_Interfaces_Configuration_Guide_chapter_011.html' },
    { label: 'Cisco: Routing between VLANs overview', url: 'https://www.cisco.com/en/US/docs/ios/lanswitch/configuration/guide/lsw_rtng_vlan_ovw_ps6350_TSD_Products_Configuration_Guide_Chapter.html' },
    { label: 'man7.org: ip-link(8)', url: 'https://man7.org/linux/man-pages/man8/ip-link.8.html' },
  ],
};
