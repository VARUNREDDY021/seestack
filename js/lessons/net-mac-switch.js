import { svg, at, C, laptop, phone, person, chip, check, flow, pill, txt, bubble, nimbus, ground, shadow } from '../art.js';
import { switchBox, router, packet, shield } from '../art2.js';
import { area, tx, versus, widget, good, bad, note } from '../kit.js';
import { lit, round, tone, glow, ball } from '../light.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
const mono = (x, y, s, { size = 12, color = C.ink, anchor = 'middle', weight = 800 } = {}) => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${color}" ${MONO}>${s}</text>`;
/** Address tag centred on x. */
const tag = (x, y, s, { c = C.sky, d = 0, size = 10.5 } = {}) => {
  const w = Math.round(s.length * size * 0.62 + 16);
  return `<g transform="translate(${x - w / 2} ${y})"><g class="pop" style="--d:${d}s"><rect width="${w}" height="${size + 10}" rx="6" fill="#fff" stroke="${c}" stroke-width="1.8"/><rect width="5" height="${size + 10}" rx="2.5" fill="${c}"/>${mono(w / 2 + 2, size + 4, s, { size, color: tone(c, -24) })}</g></g>`;
};
/** Printer, ~48 x 40. */
const printer = () => `${shadow(52, 24, 40)}<rect x="10" y="0" width="28" height="12" rx="2" fill="#fff" stroke="#CDD5F2" stroke-width="1.2"/>
  <rect y="10" width="48" height="22" rx="6" fill="${round(C.steel2)}"/><rect x="6" y="15" width="36" height="4" rx="2" fill="#0E1640" opacity=".35"/>
  <circle cx="40" cy="24" r="2" fill="${C.mint}"/><rect x="10" y="28" width="28" height="12" rx="1.5" fill="#fff" stroke="#CDD5F2" stroke-width="1.2"/><path d="M14 33 h18 M14 36 h12" stroke="#C6CDEA" stroke-width="1.4" stroke-linecap="round"/>`;
/** Round device badge with a letter. */
const badge = (letter, c) => `<circle r="19" fill="${glow(c, 0.35)}"/><circle r="15" fill="${ball(c)}" stroke="#fff" stroke-width="2.4"/><text y="5.5" text-anchor="middle" font-size="15" font-weight="800" fill="#fff" font-family="DM Sans, sans-serif">${letter}</text>`;
/** Notebook card, ~110 x n rows. */
const notebook = (rows, { w = 118, title = 'clerk’s notebook' } = {}) => `${shadow(w, w / 2, 30 + rows.length * 22)}
  <rect width="${w}" height="${30 + rows.length * 22}" rx="12" fill="${lit(C.sun2)}" stroke="#E9C86A" stroke-width="1.4"/>
  <text x="${w / 2}" y="18" text-anchor="middle" font-size="10" font-weight="800" fill="#8A5A00" font-family="DM Sans, sans-serif">${title}</text>
  ${rows.map(([a, b], i) => `<path d="M10 ${26 + i * 22} H${w - 10}" stroke="#E9C86A" stroke-width="1"/><text x="12" y="${42 + i * 22}" font-size="11" font-weight="700" fill="${C.ink}" font-family="DM Sans, sans-serif">${a}</text><text x="${w - 12}" y="${42 + i * 22}" text-anchor="end" font-size="11" font-weight="800" fill="#B5321E" font-family="DM Sans, sans-serif">${b}</text>`).join('')}`;

export default {
  id: 'net-mac-switch',
  title: 'MAC addresses and switches',
  steps: [
    {
      tag: 'Story',
      title: 'The mailroom clerk',
      body: `<p>In a big apartment block, a clerk in the mailroom hands out letters. At first the clerk doesn’t know who lives where.</p>
             <p>But every time someone drops off a letter at a hatch, the clerk notes: “Asha uses hatch 1.” Soon every letter goes straight to the right hatch. A network <b>[[switch]]</b> learns in exactly this way.</p>`,
      key: 'A switch learns who sits behind each socket.',
      scene: () => svg(`${ground(236)}
        ${at(20, 100, switchBox(), { s: 1.8 })}${pill(101, 166, 'the mailroom (a switch)', { bg: C.ink, size: 10, d: .3 })}
        ${[[C.coral, 'Asha', 1], [C.sky, 'Ravi', 3], [C.mint, 'Meena', 6]].map(([c, n, p], i) => `${at(14 + i * 62, 22, person({ color: c }), { s: 1.05, d: .2 + i * .15 })}${txt(30 + i * 62, 90, n, { size: 10.5, color: C.ink2, d: .3 + i * .15 })}
          ${flow(`M${30 + i * 62} 96 C ${30 + i * 62} 104, ${20 + (8 + (p - 1) * 9.6 + 3.5) * 1.8} 104, ${20 + (8 + (p - 1) * 9.6 + 3.5) * 1.8} 114`, { color: c, dur: 1, dots: 1, delay: .6 + i * .2, r: 3.6 })}`).join('')}
        ${at(226, 54, notebook([['Asha', 'hatch 1'], ['Ravi', 'hatch 3'], ['Meena', 'hatch 6']]), { d: 1 })}
        ${at(230, 176, nimbus({ mood: 'wink' }), { s: .8, anim: 'float', d: 1.3 })}
      `, { label: 'Three residents connected to a mailroom switch; the clerk’s notebook lists which hatch each one uses' }),
    },
    {
      tag: 'Big idea',
      title: 'A MAC address: the adapter’s name tag',
      body: `<p>Every network adapter (the Wi-Fi chip or cable socket in a device) has a <b>[[MAC address|mac-address]]</b>. It is 48 bits, written as six pairs of hexadecimal digits (0 to 9 and a to f).</p>
             <p>The first half is a maker’s ID handed out by the <b>IEEE</b>, a standards body. The maker numbers the second half, so each adapter it builds gets its own.</p>`,
      key: '48 bits: maker’s ID + the maker’s own number.',
      scene: () => svg(`
        ${at(152, 26, chip(), { s: 1.6 })}${txt(180, 104, 'network adapter', { size: 10.5, color: C.muted, d: .2 })}
        <g class="rise" style="--d:.4s"><rect x="24" y="122" width="312" height="52" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/>
          ${['3c', '22', 'fb', '1a', '07', '9e'].map((p, i) => `<rect x="${38 + i * 49}" y="132" width="40" height="32" rx="8" fill="${i < 3 ? C.lilac2 : C.mint2}"/>${mono(58 + i * 49, 154, p, { size: 15, color: i < 3 ? '#5638C9' : '#0B6B54' })}${i < 5 ? mono(82.5 + i * 49, 154, ':', { size: 14, color: C.muted }) : ''}`).join('')}</g>
        <path d="M38 184 v6 H174 v-6 M186 184 v6 H322 v-6" fill="none" stroke="${C.ink2}" stroke-width="1.8" stroke-linecap="round" class="fadein" style="--d:.9s"/>
        ${pill(106, 210, 'maker’s ID (from IEEE)', { bg: C.lilac, size: 10.5, d: 1 })}${pill(254, 210, 'this adapter', { bg: C.mint, size: 10.5, d: 1.2 })}
        ${txt(180, 244, 'example address', { size: 10, color: C.muted, d: 1.3 })}
      `, { label: 'A network chip with the example MAC address 3c:22:fb:1a:07:9e; the first half is the maker’s ID, the second half numbers this adapter' }),
    },
    {
      tag: 'Big idea',
      title: 'MAC for the next step, IP for the whole trip',
      body: `<p>Think of the IP address as the full postal address and the MAC address as the name the mailroom uses for the very next hand-over.</p>
             <p>When a packet crosses a local network it is wrapped in a <b>[[frame]]</b> with MAC addresses on the outside. At each [[router]], that outer wrapper is replaced for the next hop. The IP addresses inside stay the same for the whole trip.</p>`,
      key: 'MAC: one local hop. IP: start to finish.',
      scene: () => svg(versus(
        { title: 'MAC address', color: C.lilac, icon: `<g transform="translate(-2 2) scale(1.2)">${chip()}</g>`, lines: ['next hand-over only', 'set by the maker', '48 bits', 'replaced every hop'] },
        { title: 'IP address', color: C.sky, icon: `<g transform="translate(-2 6) scale(1.45)">${packet({ color: C.sky, label: 'IP' })}</g>`, lines: ['the whole journey', 'given by the network', '32 or 128 bits', 'stays on the packet'] },
        { y: 20, h: 214 }), { label: 'Comparison: a MAC address is for the next local hand-over; an IP address is for the whole journey' }),
    },
    {
      tag: 'Big idea',
      title: 'The switch: one box, many sockets',
      body: `<p>A <b>[[switch]]</b> joins the wired devices of a [[LAN|lan]]. It reads the destination MAC address on each frame and sends it <b>only</b> out of the socket (port) that leads to that device.</p>
             <p>The other devices never see it, so many pairs can talk at the same time.</p>`,
      key: 'A switch sends each frame only where it needs to go.',
      scene: () => {
        const D = [[laptop(), 14, 24, .9, 'laptop'], [laptop({ screen: C.mint2 }), 270, 24, .9, 'desktop'], [printer(), 32, 186, 1.1, 'printer'], [phone(), 296, 170, .9, 'phone']];
        return svg(`
          ${at(115, 116, switchBox(), { s: 1.45 })}${pill(180, 172, 'switch', { bg: C.ink, size: 10.5, d: .2 })}
          ${D.map(([a, x, y, s, n], i) => `${at(x, y, a, { s, d: .2 + i * .12 })}`).join('')}
          ${flow('M84 72 C 110 90, 140 100, 150 118', { color: C.coral, dur: 1.1, dots: 2, delay: .6 })}
          ${flow('M216 148 C 200 190, 120 196, 92 202', { color: C.coral, dur: 1.1, dots: 2, delay: 1.1 })}
          <path d="M290 72 C 270 90, 240 100, 228 118 M300 190 C 280 170, 250 160, 236 150" stroke="#C9D2F2" stroke-width="2" stroke-dasharray="4 5" fill="none" class="fadein" style="--d:.5s"/>
          ${tag(84, 88, 'to: printer’s MAC', { c: C.coral, d: .8, size: 9.5 })}
          ${txt(300, 120, 'not sent here', { size: 10, color: C.muted, d: 1.2 })}
        `, { label: 'A switch passes a frame from the laptop only to the printer; the desktop and phone do not receive it' });
      },
    },
    {
      tag: 'Try it',
      title: 'Teach the switch',
      body: `<p>The switch starts with an empty table. Send frames and watch it learn. When it doesn’t know where the receiver is, it <b>floods</b>: it sends the frame out of every other port.</p>`,
      key: 'Learn from the sender, flood when unsure, then go direct.',
      mount(el) {
        const DEV = { A: [C.coral, 40, 36, 1], B: [C.sky, 160, 36, 3], C: [C.mint, 40, 194, 6], D: [C.lilac, 160, 194, 8] };
        const MAC = { A: 'aa:aa', B: 'bb:bb', C: 'cc:cc', D: 'dd:dd' };
        let table = {}, last = null;
        const sends = [['A', 'C'], ['C', 'A'], ['B', 'A'], ['D', 'B']];
        const portX = (p) => 46 + (8 + (p - 1) * 9.6 + 3.5) * 1.3;
        const paint = widget(el, {
          view: '0 0 360 230', label: 'A switch with four devices and its learned MAC address table',
          controls: `<div class="w-row">${sends.map(([a, b]) => `<button class="w-pill" data-s="${a}${b}">${a} → ${b}</button>`).join('')}<button class="w-pill" data-s="reset">↺ Empty table</button></div>`,
        }, (sv, ro) => {
          const out = last ? (table[last[1]] && last.flood === false ? [last[1]] : Object.keys(DEV).filter((k) => k !== last[0])) : [];
          const line = (k) => { const [c, x, y, p] = DEV[k]; const top = y < 100; return `M${x} ${top ? y + 22 : y - 22} C ${x} ${top ? 80 : 150}, ${portX(p)} ${top ? 80 : 150}, ${portX(p)} ${top ? 100 : 134}`; };
          sv.innerHTML = `
            ${Object.keys(DEV).map((k) => `<path d="${line(k)}" fill="none" stroke="#CBD3F1" stroke-width="2.4"/>`).join('')}
            <g transform="translate(46 100) scale(1.3)">${switchBox()}</g>
            ${last ? flow(line(last[0]), { color: DEV[last[0]][0], dur: .9, dots: 1 }) : ''}
            ${out.map((k) => { const [c, x, y, p] = DEV[k]; const top = y < 100; return flow(`M${portX(p)} ${top ? 100 : 134} C ${portX(p)} ${top ? 80 : 150}, ${x} ${top ? 80 : 150}, ${x} ${top ? y + 22 : y - 22}`, { color: DEV[last[0]][0], dur: .9, dots: 1, delay: .5 }); }).join('')}
            ${Object.entries(DEV).map(([k, [c, x, y, p]]) => `<g transform="translate(${x} ${y})" opacity="${last && k !== last[0] && !out.includes(k) ? .45 : 1}">${badge(k, c)}</g>${tx(x, y < 100 ? y - 24 : y + 34, `port ${p}`, { size: 10.5, color: C.muted })}`).join('')}
            <g transform="translate(222 26)"><rect width="128" height="${44 + 4 * 30}" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><rect width="128" height="30" rx="14" fill="${C.ink2}"/><rect y="16" width="128" height="14" fill="${C.ink2}"/>
              ${tx(14, 20, 'MAC', { size: 11, color: '#fff', anchor: 'start' })}${tx(114, 20, 'port', { size: 11, color: '#fff', anchor: 'end' })}
              ${Object.keys(DEV).map((k, i) => table[k] ? `<g class="pop"><circle cx="20" cy="${54 + i * 30}" r="8" fill="${DEV[k][0]}"/><text x="34" y="${58 + i * 30}" font-size="11" font-weight="800" fill="${C.ink}" ${MONO}>${MAC[k]}</text>${tx(114, 58 + i * 30, String(table[k]), { size: 12, anchor: 'end', weight: 800, color: '#0B6B54' })}</g>` : `<path d="M14 ${54 + i * 30} H114" stroke="#E2E5F6" stroke-width="2" stroke-dasharray="4 4"/>`).join('')}
            </g>`;
          if (!last) ro.innerHTML = note('Table is empty. Tap a button to send a frame.');
          else if (last.flood) ro.innerHTML = bad(`Learned ${last[0]} is on port ${DEV[last[0]][3]}. ${last[1]} unknown, so it flooded to every other port.`);
          else ro.innerHTML = good(`${last[1]} is in the table: sent only to port ${table[last[1]]}.`) + (last.learned ? note(` Also learned ${last[0]}.`) : '');
          el.querySelectorAll('[data-s]').forEach((b) => b.setAttribute('aria-pressed', String(!!last && b.dataset.s === last.join(''))));
        });
        el.onclick = (e) => {
          const b = e.target.closest('[data-s]'); if (!b) return;
          if (b.dataset.s === 'reset') { table = {}; last = null; paint(); return; }
          const [a, d] = b.dataset.s.split('');
          const learned = !table[a];
          table[a] = DEV[a][3];
          last = [a, d]; last.flood = !table[d]; last.learned = learned;
          paint();
        };
      },
    },
    {
      tag: 'Big idea',
      title: 'ARP: “Who has this address?”',
      body: `<p>Your laptop wants to print to <code>192.168.1.30</code>. It knows the printer’s IP address but not its MAC address.</p>
             <p>So it uses <b>[[ARP|arp]]</b>: it <b>[[broadcasts|broadcast]]</b> “Who has 192.168.1.30?” to everyone on the LAN. Only the printer answers, with its MAC. The laptop remembers the answer for a while. On Linux, <code>ip neigh</code> shows that memory.</p>`,
      key: 'ARP turns a local IP address into a MAC address.',
      scene: () => svg(`${ground(236)}
        ${at(18, 150, laptop(), { s: 1.05 })}
        ${bubble(10, 72, ['Who has', '192.168.1.30?'], { w: 116, d: .3, tail: 'bl' })}
        ${[[160, 40, phone(), .9], [252, 34, laptop({ screen: C.mint2 }), .85]].map(([x, y, a, s], i) => at(x, y, a, { s, d: .4 + i * .15 })).join('')}
        ${at(262, 160, printer(), { s: 1.3, d: .6 })}${tag(294, 222, '192.168.1.30', { c: C.coral, d: .7, size: 9.5 })}
        ${flow('M98 160 C 120 120, 150 90, 168 86', { color: C.sun, dur: 1.2, dots: 1, delay: .5, r: 3.6 })}
        ${flow('M98 164 C 150 130, 230 110, 270 84', { color: C.sun, dur: 1.3, dots: 1, delay: .6, r: 3.6 })}
        ${flow('M100 176 C 160 170, 220 180, 258 182', { color: C.sun, dur: 1.2, dots: 1, delay: .7, r: 3.6 })}
        ${bubble(150, 118, ['That’s me:', '3c:22:fb:1a:07:9e'], { w: 132, d: 1.4, tail: 'br', bg: C.mint2 })}
        ${pill(214, 20, 'question goes to everyone', { bg: C.sun, fg: C.ink, size: 10, d: 1 })}
      `, { label: 'A laptop broadcasts who has 192.168.1.30; every device hears it and only the printer replies with its MAC address' }),
    },
    {
      tag: 'Careful',
      title: 'Your phone may change its MAC',
      body: `<p>A fixed MAC address could let anyone track a device from Wi-Fi to Wi-Fi. So modern phones use a <b>private (random) MAC address</b> for each Wi-Fi network, on by default since iOS 14 and Android 10.</p>
             <p>So a MAC address is not a permanent ID for a phone. Don’t build anything that assumes it is.</p>`,
      key: 'Phones often show each Wi-Fi network a different MAC.',
      scene: () => svg(`${ground(236)}
        ${area(10, 36, 140, 186, 'HOME WI-FI', { color: C.sky, fill: C.sky2, size: 9.5 })}${at(62, 70, phone(), { s: 1.15, d: .1 })}${tag(80, 150, '3a:91:5c:e2:40:1b', { c: C.sky, d: .3, size: 9.5 })}
        ${area(210, 36, 140, 186, 'CAFÉ WI-FI', { color: C.coral, fill: C.coral2, size: 9.5 })}${at(264, 70, phone({ screen: C.coral2 }), { s: 1.15, d: .4 })}${tag(280, 150, 'd6:07:aa:19:8c:72', { c: C.coral, d: .6, size: 9.5 })}
        ${at(163, 90, shield(C.mint), { s: .95, d: .8 })}${txt(180, 150, 'privacy', { size: 10, color: '#0B7A60', d: .9 })}
        ${pill(180, 20, 'same phone, different MAC', { bg: C.ink, size: 10.5, d: 1 })}
        ${txt(80, 196, 'example', { size: 9.5, color: C.muted, d: .5 })}${txt(280, 196, 'example', { size: 9.5, color: C.muted, d: .7 })}
      `, { label: 'The same phone shows one MAC address to the home Wi-Fi and a different one to the café Wi-Fi' }),
    },
    {
      tag: 'Recap',
      title: 'Names on the local street',
      body: `<ul><li>A <b>MAC address</b> (48 bits) names a network adapter on the local network.</li><li>A <b>switch</b> learns which port each MAC is on and sends frames only there; it floods when unsure.</li><li><b>ARP</b> asks everyone “who has this IP?” to find a MAC.</li><li>IP gets you across networks: next, <b>routers</b>.</li></ul>`,
      scene: () => svg(`${ground(232)}
        ${at(110, 150, switchBox(), { s: 1.55 })}
        ${[[C.coral, 'A'], [C.sky, 'B'], [C.mint, 'C'], [C.lilac, 'D']].map(([c, l], i) => `${at(60 + i * 80, 96, badge(l, c), { d: .2 + i * .1 })}${flow(`M${60 + i * 80} 118 C ${60 + i * 80} 136, ${130 + i * 34} 134, ${130 + i * 34} 152`, { color: c, dur: 1.1, dots: 1, delay: .6 + i * .15, r: 3.6 })}`).join('')}
        ${at(144, 10, nimbus(), { s: .95, anim: 'float', d: .9 })}
      `, { label: 'Recap: four devices A to D connected to one switch, with Nimbus above' }),
    },
  ],
  quiz: [
    { q: 'A switch gets a frame for a MAC address that is not in its table yet. What does it do?', options: ['Throws the frame away', 'Sends it out of every port except the one it came in on', 'Sends it back to the sender', 'Asks the ISP'], answer: 1, why: 'Unsure where the receiver is, a [[switch]] floods. When the receiver replies, the switch learns its port.' },
    { q: 'Which address does a switch use to decide where to send a frame?', options: ['The website’s name', 'The IP address', 'The destination MAC address', 'The Wi-Fi password'], answer: 2, why: 'Switches work inside one LAN using [[MAC addresses|mac-address]].' },
    { q: 'Your laptop knows the printer’s IP address but not its MAC address. What happens next?', options: ['It broadcasts an ARP question and the printer replies with its MAC', 'It guesses a MAC', 'It asks the IEEE', 'It cannot print'], answer: 0, why: '[[ARP|arp]] asks everyone on the local network; only the owner of that IP answers.' },
    { q: 'Your phone shows one MAC address on your home Wi-Fi and another at a café. Why?', options: ['The phone is broken', 'Cafés change your SIM', 'MAC addresses wear out', 'Phones use a private, random MAC for each Wi-Fi network by default'], answer: 3, why: 'iOS 14+ and Android 10+ do this by default to make tracking harder.' },
  ],
  recap: 'A <b>MAC address</b> names a network adapter on the local network. A <b>switch</b> learns which port each MAC sits behind, and <b>ARP</b> finds the MAC for a local IP address.',
  sources: [
    { label: 'IEEE Registration Authority: FAQs (EUI-48, OUI)', url: 'https://standards.ieee.org/faqs/regauth/' },
    { label: 'RFC 826: An Ethernet Address Resolution Protocol (ARP)', url: 'https://www.rfc-editor.org/rfc/rfc826' },
    { label: 'Cisco: Unicast flooding in switched networks', url: 'https://www.cisco.com/c/en/us/support/docs/switches/catalyst-6000-series-switches/23563-143.html' },
    { label: 'Apple Support: Use private Wi-Fi addresses', url: 'https://support.apple.com/en-us/102509' },
    { label: 'Android Open Source Project: MAC randomization behavior', url: 'https://source.android.com/docs/core/connect/wifi-mac-randomization-behavior' },
  ],
};
