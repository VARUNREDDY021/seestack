import { svg, at, C, person, laptop, office, globe, server, check, cross, warn, lock, flow, pill, txt, bubble, nimbus, ground, drawLine } from '../art.js';
import { router, wifi, tower, terminal, key, shield } from '../art2.js';
import { tone, glow } from '../light.js';
import { tx, widget, good, bad, note, code, versus } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
const F = 'font-family="DM Sans, sans-serif"';

/** A glowing tunnel along path d. */
const tube = (d, c = C.lilac, { w = 22, delay = 0 } = {}) => `<g class="fadein" style="--d:${delay}s">
  <path d="${d}" fill="none" stroke="${glow(c, 0.35)}" stroke-width="${w + 12}" stroke-linecap="round"/>
  <path d="${d}" fill="none" stroke="${tone(c, 30)}" stroke-width="${w}" stroke-linecap="round"/>
  <path d="${d}" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2" stroke-linecap="round" stroke-dasharray="2 9"/></g>`;

/** Address card used for packets: header line + body line. */
const label = (x, y, w, h, head, body, c, { d = 0, locked = false } = {}) => `<g transform="translate(${x} ${y})"><g class="pop" style="--d:${d}s">
  <rect width="${w}" height="${h}" rx="12" fill="#fff" stroke="${c}" stroke-width="2"/><rect width="${w}" height="22" rx="11" fill="${c}"/><rect y="11" width="${w}" height="11" fill="${c}"/>
  <text x="${w / 2}" y="15.5" text-anchor="middle" font-size="10" font-weight="800" fill="#fff" ${F}>${head}</text>
  <text x="${locked ? 34 : w / 2}" y="${22 + (h - 22) / 2 + 4}" text-anchor="${locked ? 'start' : 'middle'}" font-size="10" font-weight="700" fill="${C.ink}" ${MONO}>${body}</text>
  ${locked ? `<g transform="translate(8 ${22 + (h - 22) / 2 - 12}) scale(.78)">${lock(C.ink2)}</g>` : ''}</g></g>`;

export default {
  id: 'net-vpn',
  title: 'VPNs: private tunnels',
  steps: [
    {
      tag: 'Story',
      title: 'A tunnel under a busy street',
      body: `<p>You are working from a café. Its Wi-Fi is shared with strangers, and you don’t know who runs it. Your office files feel very far away.</p>
             <p>Imagine a private tunnel running from your seat straight to the office door. People in the street can see that the tunnel exists, but not what passes through it. That is a <b>[[VPN|vpn]]</b>: a virtual private network.</p>`,
      key: 'A VPN is a private tunnel across a public network.',
      scene: () => svg(`${ground()}
        ${tube('M70 176 C140 176, 180 120, 284 150', C.lilac, { delay: 0.3 })}
        ${flow('M70 176 C140 176, 180 120, 284 150', { color: C.lilac, dur: 1.4, dots: 2, delay: 0.8, width: 1 })}
        ${at(14, 150, laptop(), { s: 0.8 })}${at(28, 110, wifi(C.sky), { s: 0.9, d: 0.2 })}
        ${at(272, 118, office({ accent: C.lilac }), { s: 1, d: 0.2 })}
        ${at(150, 120, lock(C.ink2), { s: 1.1, d: 1 })}
        ${at(128, 30, person({ color: C.coral }), { s: 0.95, d: 0.5 })}${bubble(168, 18, ['what’s inside?'], { w: 96, d: 1.2, size: 10.5, tail: 'l' })}
        ${pill(60, 232, 'café Wi-Fi', { bg: C.sky, size: 10, d: 0.3 })}${pill(306, 232, 'office', { bg: C.lilac, size: 10, d: 0.4 })}
      `, { label: 'A laptop on café Wi-Fi is joined to the office by a glowing locked tunnel; a stranger cannot see inside' }),
    },
    {
      tag: 'Big idea',
      title: 'A packet inside a packet',
      body: `<p>A VPN doesn’t dig a real tunnel. It uses <b>[[encapsulation]]</b>: your packet is <b>[[encrypted|encryption]]</b> and placed inside a new packet, addressed to the <b>[[VPN gateway|vpn-gateway]]</b>.</p>
             <p>The internet only sees the outer label. The gateway unwraps it, checks it, and sends your original packet on to the office server.</p>`,
      key: 'Encrypt the packet, wrap it, unwrap it at the far end.',
      scene: () => svg(`
        <g class="rise" style="--d:.1s"><rect x="74" y="20" width="212" height="128" rx="18" fill="${tone(C.lilac, 36)}" stroke="${C.lilac}" stroke-width="2.2"/></g>
        ${txt(180, 42, 'outer packet', { size: 11, color: tone(C.lilac, -26), d: 0.2 })}
        ${txt(180, 62, 'to: VPN gateway 198.51.100.1', { size: 10.5, color: C.ink, d: 0.3 })}
        ${label(98, 78, 164, 56, 'inner packet (encrypted)', 'to: 10.0.0.5', C.ink2, { d: 0.6, locked: true })}
        ${at(14, 176, laptop(), { s: 0.7 })}${at(160, 172, router({ color: C.lilac }), { s: 0.62, d: 0.3 })}${at(294, 166, server(), { s: 0.8, d: 0.4 })}
        ${flow('M70 196 L156 196', { color: C.lilac, dur: 1, dots: 1, delay: 0.9 })}${flow('M204 196 L290 196', { color: C.mint, dur: 1, dots: 1, delay: 1.3 })}
        ${pill(112, 226, 'wrapped', { bg: C.lilac, size: 10, d: 1 })}${pill(246, 226, 'unwrapped', { bg: tone(C.mint, -16), size: 10, d: 1.4 })}
        ${pill(180, 246, 'gateway', { bg: C.ink2, size: 9.5, d: 0.5 })}
      `, { label: 'An encrypted inner packet to 10.0.0.5 sits inside an outer packet to the VPN gateway, which unwraps it and sends it to the server' }),
    },
    {
      tag: 'Big idea',
      title: 'Two shapes of VPN',
      body: `<ul><li><b>[[Site-to-site|site-to-site-vpn]]</b>: a gateway at each office joins two whole networks, such as head office and a branch. Users don’t notice it.</li>
             <li><b>[[Remote access|remote-access-vpn]]</b>: one device, like a travelling worker’s laptop, runs a VPN app, logs in, and connects to the office gateway.</li></ul>`,
      key: 'Office to office, or one person to the office.',
      scene: () => svg(versus(
        { title: 'Site-to-site', color: C.sky, icon: `<g transform="translate(-26 4) scale(.5)">${office({ accent: C.sky })}</g><g transform="translate(26 4) scale(.5)">${office({ accent: C.sky })}</g><path d="M8 26 H40" stroke="${C.sky}" stroke-width="5" stroke-linecap="round"/>`, lines: ['office ↔ office', 'gateway to gateway', 'always on', 'users don’t notice'] },
        { title: 'Remote access', color: C.coral, icon: `<g transform="translate(-14 10) scale(.7)">${laptop()}</g><g transform="translate(46 8) scale(.42)">${office({ accent: C.coral })}</g><path d="M42 30 H50" stroke="${C.coral}" stroke-width="5" stroke-linecap="round"/>`, lines: ['one device ↔ office', 'VPN app on device', 'log in first', 'for people on the move'] },
        { y: 20, h: 214 }), { label: 'Site-to-site VPNs join two offices through their gateways; remote access VPNs join one device to the office' }),
    },
    {
      tag: 'Try it',
      title: 'Who can see what?',
      body: `<p>You visit a website that uses HTTPS. Pick someone along the way and see what they can learn, with the VPN off and on.</p>`,
      key: 'A VPN moves who can see your traffic. It doesn’t make it vanish.',
      mount(el) {
        const N = [['you', 30, C.sky], ['café Wi-Fi', 102, C.sky], ['your ISP', 174, C.sun], ['VPN server', 246, C.lilac], ['website', 318, C.mint]];
        const W = {
          off: {
            1: ['bad', 'Can usually see which sites you visit. HTTPS hides what is on the pages.'],
            2: ['bad', 'Can usually see which sites you visit, like the café can.'],
            3: ['note', 'Not involved: the VPN is off.'],
            4: ['note', 'Sees the public IP address you come from: here, the café’s.'],
          },
          on: {
            1: ['good', 'Sees only scrambled traffic going to a VPN server.'],
            2: ['good', 'Sees that you connect to a VPN server, when, and how much data. Not which sites.'],
            3: ['bad', 'Can see which sites you visit, as your ISP could before. You must trust it.'],
            4: ['note', 'Sees the VPN server’s address. If you log in, it still knows it’s you.'],
          },
        };
        const st = { on: false, who: 1 };
        const paint = widget(el, {
          view: '0 0 360 180', label: 'The path from you through café Wi-Fi, your ISP and a VPN server to a website',
          controls: `<div class="w-row">${N.slice(1).map(([n], i) => `<button class="w-pill" data-w="${i + 1}">${n}</button>`).join('')}</div>
                     <div class="w-row"><button class="w-pill" data-v>VPN off</button></div>`,
        }, (sv, ro) => {
          const y = 96, ic = [
            `<g transform="translate(-30 -26) scale(.8)">${laptop()}</g>`,
            `<g transform="translate(-18 -22)">${wifi(C.sky)}</g>`,
            `<g transform="translate(-16 -40) scale(.8)">${tower(C.ink2)}</g>`,
            `<g transform="translate(-22 -26) scale(.7)">${router({ color: C.lilac })}</g>`,
            `<g transform="translate(-18 -30) scale(.8)">${server({ led: C.mint })}</g>`,
          ];
          sv.innerHTML = `${st.on ? tube(`M30 ${y} L246 ${y}`, C.lilac, { w: 14 }) : ''}
            ${flow(`M30 ${y} L318 ${y}`, { color: st.on ? C.lilac : C.coral, dur: 2.2, dots: 2, width: 2 })}
            ${st.on ? `<g transform="translate(130 ${y - 34}) scale(.75)">${lock(C.ink2)}</g>` : ''}
            ${N.map(([n, x, c], i) => `<g transform="translate(${x} ${y})">${ic[i]}</g>${tx(x, 150, n, { size: 10.5, weight: 800, color: i === st.who ? C.ink : C.muted })}
              ${i === st.who ? `<circle cx="${x}" cy="${y - 4}" r="30" fill="none" stroke="${C.coral}" stroke-width="2.4" stroke-dasharray="5 4"/><g transform="translate(${x - 15} 8) scale(.9)">${person({ color: C.coral })}</g>` : ''}`).join('')}`;
          const [k, msg] = W[st.on ? 'on' : 'off'][st.who];
          ro.innerHTML = (k === 'good' ? good : k === 'bad' ? bad : note)(`${N[st.who][0]}: ${msg}`);
          el.querySelectorAll('[data-w]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.w === st.who)));
          const v = el.querySelector('[data-v]'); v.textContent = st.on ? 'VPN on' : 'VPN off'; v.setAttribute('aria-pressed', String(st.on));
        });
        el.onclick = (e) => {
          const b = e.target.closest('[data-w]'); if (b) { st.who = +b.dataset.w; paint(); }
          if (e.target.closest('[data-v]')) { st.on = !st.on; paint(); }
        };
      },
    },
    {
      tag: 'Fact',
      title: 'IPsec: the long-standing standard',
      body: `<p><b>[[IPsec|ipsec]]</b> is a family of IETF standards that protects traffic at the IP layer, so everything above it is covered.</p>
             <ul><li><b>ESP</b> encrypts packets and checks they weren’t changed.</li><li>In <b>tunnel mode</b> the whole original packet is wrapped, which is what gateways use.</li><li>The two ends agree on keys with <b>IKE</b>, over UDP port 500 (4500 when NAT is in the way).</li></ul>`,
      key: 'IPsec: ESP protects, IKE sets up the keys.',
      scene: () => svg(`${ground()}
        ${at(10, 124, office({ accent: C.sky }), { s: 0.9 })}${at(282, 124, office({ accent: C.sky }), { s: 0.9, d: 0.1 })}
        ${at(84, 152, router({ color: C.sky }), { s: 0.75, d: 0.2 })}${at(228, 152, router({ color: C.sky }), { s: 0.75, d: 0.3 })}
        ${tube('M134 172 L226 172', C.lilac, { w: 18, delay: 0.4 })}${flow('M134 172 L226 172', { color: C.lilac, dur: 1, dots: 2, delay: 0.7, width: 1 })}
        ${pill(180, 140, 'ESP tunnel', { bg: C.lilac, size: 10.5, d: 0.6 })}
        ${flow('M110 140 C130 70, 230 70, 252 140', { color: C.sun, dur: 1.8, dots: 1, delay: 1 })}
        ${pill(180, 58, 'IKE: UDP 500 / 4500', { bg: tone(C.sun, -18), size: 10.5, d: 0.9 })}
        ${at(166, 18, key(C.sun), { s: 0.7, d: 1.2 })}
        ${pill(48, 232, 'gateway', { bg: C.ink2, size: 10, d: 0.3 })}${pill(312, 232, 'gateway', { bg: C.ink2, size: 10, d: 0.4 })}
      `, { label: 'Two office gateways agree on keys with IKE over UDP 500 or 4500, then send traffic through an ESP tunnel' }),
    },
    {
      tag: 'Fact',
      title: 'WireGuard: small and modern',
      body: `<p><b>[[WireGuard|wireguard]]</b> is a newer VPN that sends wrapped packets over <b>UDP</b>. Each side has a key pair, and they swap <b>public keys</b>, much like SSH keys.</p>
             <p>Each peer gets a list of <code>AllowedIPs</code>: the addresses whose traffic goes through that peer, and the only addresses it may send from.</p>`,
      key: 'WireGuard peers are known by their public keys.',
      scene: () => svg(`
        ${at(14, 14, terminal(['$ umask 077', '$ wg genkey | tee privatekey \\', '    | wg pubkey > publickey'], { w: 332, h: 86, size: 10.5 }))}
        ${code(14, 116, 200, [['[Peer]', '#FFD98A'], 'PublicKey = <their key>', ['AllowedIPs = 10.0.0.0/24', '#5BE3B5']], { size: 10, d: 1.2 })}
        ${at(236, 128, key(C.sun), { s: 1.4, d: 1.4 })}${pill(268, 170, 'private: keep', { bg: tone(C.sun, -20), size: 10, d: 1.5 })}
        ${at(236, 192, key(C.mint), { s: 1.4, d: 1.6 })}${pill(268, 234, 'public: share', { bg: tone(C.mint, -16), size: 10, d: 1.7 })}
      `, { label: 'Terminal commands make a WireGuard key pair; a config lists a peer’s public key and allowed IPs; the private key is kept and the public key is shared' }),
    },
    {
      tag: 'Careful',
      title: 'What a VPN does not do',
      body: `<p>A VPN protects the trip from you to the <b>VPN server</b>. After that, traffic crosses the normal internet. And the VPN provider can see what you send, so pick one you trust: some apps don’t even encrypt everything.</p>
             <p>A VPN won’t stop a fake login page (<b>[[phishing]]</b>), a harmful download, or a site that knows you because you logged in.</p>`,
      key: 'A VPN guards the road, not where you go or what you do there.',
      scene: () => svg(`
        ${tube('M60 70 L210 70', C.lilac, { w: 16 })}${flow('M60 70 L210 70', { color: C.lilac, dur: 1, dots: 2, delay: 0.4, width: 1 })}
        ${at(8, 46, laptop(), { s: 0.7 })}${at(212, 48, router({ color: C.lilac }), { s: 0.7, d: 0.2 })}
        ${flow('M262 70 L312 70', { color: C.coral, dur: 0.9, dots: 1, delay: 0.8 })}${at(316, 42, server(), { s: 0.7, d: 0.3 })}
        ${pill(134, 32, 'protected', { bg: C.lilac, size: 10, d: 0.5 })}${pill(288, 32, 'normal', { bg: C.coral, size: 10, d: 0.7 })}
        ${[['fake login pages', 0], ['harmful downloads', 1], ['sites knowing it’s you', 2]].map(([t, i]) => `<g class="rise" style="--d:${(1 + i * 0.2).toFixed(1)}s"><rect x="40" y="${124 + i * 42}" width="280" height="34" rx="12" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>
          <text x="80" y="${146 + i * 42}" font-size="11.5" font-weight="700" fill="${C.ink}" ${F}>${t}</text><text x="306" y="${146 + i * 42}" text-anchor="end" font-size="10.5" font-weight="700" fill="${C.muted}" ${F}>not stopped</text></g>
          ${at(48, 130 + i * 42, cross(), { s: 0.95, d: 1.1 + i * 0.2 })}`).join('')}
      `, { label: 'The tunnel ends at the VPN server; after it traffic is normal. A VPN does not stop fake login pages, harmful downloads or sites knowing it is you after you log in' }),
    },
    {
      tag: 'Recap',
      title: 'Private tunnels',
      body: `<ul><li>A <b>VPN</b> wraps and encrypts packets between two ends.</li><li><b>Site-to-site</b> joins networks; <b>remote access</b> joins one device.</li><li><b>IPsec</b> and <b>WireGuard</b> are common ways to build one.</li><li>It protects the road to the VPN server, not everything you do.</li></ul>`,
      scene: () => svg(`${ground()}
        ${tube('M74 178 C150 178, 210 150, 280 166', C.lilac)}${flow('M74 178 C150 178, 210 150, 280 166', { color: C.lilac, dur: 1.3, dots: 2, delay: 0.5, width: 1 })}
        ${at(14, 150, laptop(), { s: 0.8 })}${at(272, 120, office({ accent: C.lilac }), { s: 0.95, d: 0.2 })}
        ${at(162, 136, shield(C.lilac), { s: 0.9, d: 0.6 })}
        ${at(144, 14, nimbus({ mood: 'happy' }), { s: 1, anim: 'float', d: 0.8 })}
      `, { label: 'Recap: a laptop joined to an office by a shielded tunnel, with Nimbus above' }),
    },
  ],
  quiz: [
    { q: 'On café Wi-Fi with a VPN on, what can the café’s network see?', options: ['Every page you read', 'Your passwords', 'Scrambled traffic going to a VPN server', 'Nothing at all, not even that you are online'], answer: 2, why: 'The traffic is encrypted inside the tunnel, so only the outer label to the VPN server shows.' },
    { q: 'A company wants its branch office and head office networks joined all the time, without users doing anything. Which fits?', options: ['A bigger router', 'A remote access VPN on each laptop', 'A CDN', 'A site-to-site VPN'], answer: 3, why: 'A [[site-to-site VPN|site-to-site-vpn]] links the two gateways, so it is invisible to users.' },
    { q: 'You use a VPN and click a link to a fake bank login page. Does the VPN protect you?', options: ['No, the fake site still receives what you type', 'Yes, the password is encrypted so it is safe', 'Only on Wi-Fi', 'Yes, VPNs block fake sites'], answer: 0, why: 'A VPN protects the road, not the destination. [[Phishing|phishing]] works the same with or without it.' },
    { q: 'In WireGuard, how does one side know the other?', options: ['By its email address', 'By its public key', 'By a shared password typed each time', 'By its MAC address'], answer: 1, why: 'Peers swap public keys, much like SSH keys, and each key gets a list of allowed IPs.' },
  ],
  recap: 'A <b>VPN</b> wraps and encrypts traffic between you and a <b>VPN gateway</b>. <b>Site-to-site</b> joins networks, <b>remote access</b> joins a device; <b>IPsec</b> and <b>WireGuard</b> build them. It protects the road, not where you go.',
  sources: [
    { label: 'NIST SP 800-77 Rev. 1: Guide to IPsec VPNs', url: 'https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-77r1.pdf' },
    { label: 'RFC 4301: Security Architecture for the Internet Protocol', url: 'https://www.rfc-editor.org/rfc/rfc4301.html' },
    { label: 'WireGuard: fast, modern, secure VPN tunnel', url: 'https://www.wireguard.com/' },
    { label: 'WireGuard: Quick Start', url: 'https://www.wireguard.com/quickstart/' },
    { label: 'FTC: In the market for a VPN app?', url: 'https://www.ftc.gov/node/54271' },
  ],
};
