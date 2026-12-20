import { svg, at, C, server, laptop, phone, person, crowd, check, cross, clock, flow, pill, txt, bubble, nimbus, ground, panel } from '../art.js';
import { router, envelope, doc, firewall } from '../art2.js';
import { card, area, tx, widget, good, bad, note } from '../kit.js';

// The DHCP "reception desk": a mint tile holding an admission ticket.
const desk = (c = C.mint) => `<rect width="56" height="56" rx="18" fill="${c}"/>
  <path d="M12 18 H44 V24 A4 4 0 0 0 44 32 V38 H12 V32 A4 4 0 0 0 12 24 Z" fill="#fff"/>
  <path d="M33 19.5 V36.5" stroke="${c}" stroke-width="2" stroke-dasharray="2.6 2.4"/>
  <path d="M17 24.5 h11 M17 28.5 h11 M17 32.5 h7" stroke="${c}" stroke-width="2.2" stroke-linecap="round"/>`;

// A small row of the "welcome pack": coloured dot, label, monospace value.
const row = (y, label, value, c, d) => `<g class="rise" style="--d:${d}s"><circle cx="150" cy="${y}" r="5" fill="${c}"/>
  ${tx(162, y + 4, label, { size: 10.5, anchor: 'start', color: C.muted, weight: 700 })}
  <text x="336" y="${y + 4}" text-anchor="end" font-size="11.5" font-weight="700" fill="${C.ink}" font-family="ui-monospace, Menlo, monospace">${value}</text></g>`;

export default {
  id: 'net-dhcp',
  title: 'DHCP: addresses on arrival',
  steps: [
    {
      tag: 'Story',
      title: 'Check in at the front desk',
      body: `<p>When you arrive at a hotel you don’t pick a room yourself. Reception hands you a <b>room number</b>, tells you where breakfast is, and says when you must check out.</p>
             <p>Networks have a reception desk too. It’s called <b>[[DHCP|dhcp]]</b>, and it hands every new device an IP address the moment it joins.</p>`,
      key: 'DHCP is the network’s reception desk.',
      scene: () => svg(`${ground()}
        ${at(26, 132, phone(), { s: 1.45 })}${bubble(10, 70, ['Hi, I’m new!'], { w: 96, d: .2 })}
        ${flow('M80 172 L 140 172', { color: C.sky, dur: 1, dots: 1, delay: .4 })}
        ${at(144, 128, desk(), { s: 1.25, d: .3 })}${pill(179, 112, 'DHCP server', { bg: C.ink, size: 10, d: .4 })}
        ${flow('M220 172 L 240 172', { color: C.mint, dur: .7, dots: 1, delay: .9 })}
        ${card(244, 136, 106, 72, { title: '192.168.1.23', lines: ['your address', 'for 24 hours'], size: 12, d: 1 })}
        ${at(258, 22, nimbus({ mood: 'wink' }), { s: .95, anim: 'float', d: 1.2 })}
      `, { label: 'A new phone says hi to the DHCP server, which hands it the address 192.168.1.23 for 24 hours' }),
    },
    {
      tag: 'Big idea',
      title: 'A whole welcome pack',
      body: `<p>DHCP gives more than an address. The device also learns:</p>
             <ul><li>the <b>[[subnet mask|subnet-mask]]</b>: which addresses are neighbours;</li><li>the <b>[[default gateway|default-gateway]]</b>: the router that leads out;</li><li>the <b>DNS servers</b> to ask for names;</li><li>the <b>[[lease|dhcp-lease]]</b>: how long it may keep all this.</li></ul>
             <p>At home, your Wi-Fi router is usually the DHCP server.</p>`,
      key: 'One answer sets up everything a device needs to get online.',
      scene: () => svg(`
        ${at(22, 104, router(), { s: 1.25 })}${txt(62, 176, 'home router', { size: 10.5, color: C.muted, d: .2 })}${txt(62, 190, 'runs DHCP', { size: 10.5, color: C.muted, d: .3 })}
        ${flow('M106 128 L 128 128', { color: C.mint, dur: .8, dots: 1, delay: .4 })}
        ${panel(132, 26, 216, 210, { d: .2 })}<rect x="132" y="26" width="216" height="34" rx="14" fill="${C.mint}" class="fadein" style="--d:.2s"/><rect x="132" y="46" width="216" height="14" fill="${C.mint}" class="fadein" style="--d:.2s"/>
        ${tx(240, 48, 'Welcome pack', { size: 12.5, color: '#fff', weight: 800 })}
        ${row(84, 'IP address', '192.168.1.23', C.sky, .4)}${row(118, 'subnet mask', '255.255.255.0', C.lilac, .55)}${row(152, 'gateway', '192.168.1.1', C.coral, .7)}${row(186, 'DNS server', '192.168.1.1', C.sun, .85)}${row(220, 'lease', '24 hours', C.mint, 1)}
      `, { label: 'A home router sends a welcome pack: IP address, subnet mask, gateway, DNS server and a 24-hour lease' }),
    },
    {
      tag: 'Try it',
      title: 'D-O-R-A: four short messages',
      body: `<p>Getting an address takes four messages, often remembered as <b>DORA</b>. Step through them.</p>
             <p>They travel over [[UDP|udp]]: the server listens on [[port|port]] <code>67</code>, the device on <code>68</code>.</p>`,
      key: 'Discover, Offer, Request, Acknowledge.',
      mount(el) {
        const S = [
          { n: 'Discover', to: 's', all: true, say: 'Is there a DHCP server here?', c: C.sky, ro: () => note('No address yet, so it shouts to everyone: 255.255.255.255') },
          { n: 'Offer', to: 'c', all: false, say: 'You can have 192.168.1.23', c: C.mint, ro: () => note('The server picks a free address and offers it, with the settings') },
          { n: 'Request', to: 's', all: true, say: 'I’ll take .23, please', c: C.lilac, ro: () => note('Shouted again, so any other DHCP server knows its offer wasn’t picked') },
          { n: 'Ack', to: 'c', all: false, say: 'It’s yours for 24 hours', c: C.coral, ro: () => good('Done! The laptop now uses 192.168.1.23') },
        ];
        let i = 0;
        const paint = widget(el, {
          view: '0 0 360 232', label: 'The four DHCP messages between a laptop and a DHCP server',
          controls: `<div class="w-row">${S.map((s, k) => `<button class="w-pill" data-i="${k}">${k + 1}. ${s.n}</button>`).join('')}</div>`,
        }, (sv, ro) => {
          const s = S[i], toS = s.to === 's', done = i === 3;
          const main = toS ? 'M100 122 L 286 122' : 'M286 122 L 100 122';
          sv.innerHTML = `
            <g transform="translate(14 96)">${laptop()}</g>
            <rect x="8" y="154" width="92" height="22" rx="11" fill="${done ? C.mint2 : '#fff'}" stroke="${done ? C.mint : '#D5DCF7'}" stroke-width="1.5"/>${tx(54, 169, done ? '192.168.1.23' : 'no address', { size: 10.5, color: done ? '#0B6B54' : C.muted })}
            <g transform="translate(296 90)">${server()}</g>${tx(318, 170, 'DHCP server', { size: 10.5, color: C.muted })}
            ${flow(main, { color: s.c, dur: 1.4, dots: 1 })}
            ${s.all ? `${[0, 1].map((k) => `<g transform="translate(${158 + k * 52} 160) scale(.78)">${phone()}</g>`).join('')}${flow('M100 128 C 130 150, 150 156, 166 160', { color: s.c, dur: 1.4, dots: 1 })}${flow('M100 128 C 150 150, 200 150, 218 160', { color: s.c, dur: 1.4, dots: 1 })}${tx(196, 224, 'everyone nearby hears it', { size: 10.5, color: C.muted })}` : ''}
            <rect x="118" y="12" width="124" height="26" rx="13" fill="${s.c}"/>${tx(180, 29.5, `${i + 1}. ${s.n}`, { size: 12.5, color: '#fff', weight: 800 })}
            <rect x="${toS ? 64 : 106}" y="50" width="190" height="32" rx="12" fill="#fff" stroke="#D5DCF7" stroke-width="1.4"/>
            <path d="${toS ? 'M84 82 l-8 12 l16 -12' : 'M234 82 l12 12 l-4 -12'}" fill="#fff" stroke="#D5DCF7" stroke-width="1.4" stroke-linejoin="round"/><path d="${toS ? 'M85 81 h6' : 'M235 81 h6'}" stroke="#fff" stroke-width="2.4"/>
            ${tx(toS ? 159 : 201, 70.5, s.say, { size: 11.5 })}`;
          ro.innerHTML = s.ro();
          el.querySelectorAll('[data-i]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.i === i)));
        });
        el.onclick = (e) => { const b = e.target.closest('[data-i]'); if (b) { i = +b.dataset.i; paint(); } };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Try it',
      title: 'Borrowed, not owned',
      body: `<p>An address from DHCP is a <b>[[lease|dhcp-lease]]</b>, like a library book. By default the device:</p>
             <ul><li>at <b>half</b> the lease, asks its server to renew;</li><li>at <b>87.5%</b>, asks <i>any</i> DHCP server;</li><li>at the end, must stop using the address.</li></ul>
             <p>Drag through a 24-hour lease. The server has stopped answering.</p>`,
      key: 'Renew at half time. Give it back if nobody answers.',
      mount(el) {
        let h = 6;
        const paint = widget(el, {
          view: '0 0 360 190', label: 'A 24-hour lease with renew at 12 hours and rebind at 21 hours',
          controls: `<label class="w-ctrl">Hours <input type="range" data-h min="0" max="24" value="${h}"></label>`,
        }, (sv, ro) => {
          const st = h < 12 ? 0 : h < 21 ? 1 : h < 24 ? 2 : 3;
          const col = [C.mint, C.sun, C.coral, C.muted][st];
          const X = (t) => 24 + t * 13;
          sv.innerHTML = `
            ${tx(180, 24, ['Using the address', 'Renewing with its server', 'Asking any DHCP server', 'Lease over: address given back'][st], { size: 14, weight: 800 })}
            <rect x="24" y="66" width="312" height="22" rx="11" fill="#fff" stroke="#D5DCF7" stroke-width="1.5"/>
            <rect x="24" y="66" width="156" height="22" rx="11" fill="${C.mint2}"/><rect x="180" y="66" width="117" height="22" fill="${C.sun2}"/><rect x="297" y="66" width="39" height="22" rx="0" fill="${C.coral2}"/>
            <rect x="24" y="66" width="312" height="22" rx="11" fill="none" stroke="#D5DCF7" stroke-width="1.5"/>
            ${[[0, '0 h'], [12, '12 h · renew'], [21, '21 h · rebind'], [24, '24 h']].map(([t, l], k) => `<path d="M${X(t)} ${k === 1 || k === 2 ? 60 : 66} V${k === 1 || k === 2 ? 88 : 94}" stroke="${C.ink2}" stroke-width="1.5" stroke-dasharray="3 3"/>${tx(X(t), k === 1 || k === 2 ? 54 : 108, l, { size: 10.5, color: C.ink2, anchor: k === 0 ? 'start' : k === 3 ? 'end' : 'middle' })}`).join('')}
            <circle cx="${X(h)}" cy="77" r="11" fill="${col}" stroke="#fff" stroke-width="3"/>
            <g transform="translate(70 134)">${laptop()}</g>
            ${st === 3 ? `<g transform="translate(130 128)">${cross()}</g>` : st === 0 ? `<g transform="translate(130 128)">${check()}</g>` : ''}
            <rect x="168" y="146" width="170" height="30" rx="15" fill="${st === 3 ? '#F1F2F8' : '#fff'}" stroke="${col}" stroke-width="1.8"/>${tx(253, 165.5, st === 3 ? 'no address' : '192.168.1.23', { size: 12, color: st === 3 ? C.muted : C.ink })}`;
          ro.innerHTML = st === 0 ? good(`Hour ${h}: all fine, nothing to do`) : st === 1 ? note(`Hour ${h}: “Can I keep it?” sent to its own server`) : st === 2 ? bad(`Hour ${h}: no reply, so it asks every DHCP server`) : bad('Nobody renewed it: start again with Discover');
        });
        el.oninput = (e) => { h = +e.target.value; paint(); };
        return () => { el.oninput = null; };
      },
    },
    {
      tag: 'Fact',
      title: 'Same printer, same address',
      body: `<p>Phones can get a different address each visit and nobody minds. But a printer or a camera is easier to find if its address never changes.</p>
             <p>So you can tell the DHCP server: “always give <b>this</b> device <code>192.168.1.50</code>”. Home routers usually call this a <b>reservation</b>. The device still asks with DORA; the answer is always the same.</p>`,
      key: 'A reservation ties one device to one address.',
      scene: () => svg(`
        ${at(22, 90, desk(), { s: 1.3 })}${pill(58, 176, 'DHCP server', { bg: C.ink, size: 10, d: .2 })}
        ${area(118, 18, 230, 104, 'phones: any free address', { color: C.sky, fill: C.sky2, d: .3 })}
        ${[0, 1, 2].map((k) => `${at(140 + k * 70, 46, phone(), { s: .85, d: .4 + k * .12 })}${pill(153 + k * 70, 106, ['.23', '.31', '.40'][k], { bg: C.sky, size: 10, d: .6 + k * .12 })}`).join('')}
        ${area(118, 136, 230, 104, 'printer: always the same', { color: C.coral, fill: C.coral2, d: .5 })}
        ${at(144, 172, `<rect width="60" height="34" rx="8" fill="${C.steel2}"/><rect x="10" y="-12" width="40" height="16" rx="3" fill="#fff"/><rect x="10" y="22" width="40" height="18" rx="3" fill="#fff"/><path d="M16 29 h28 M16 34 h20" stroke="${C.muted}" stroke-width="2" stroke-linecap="round"/><circle cx="50" cy="12" r="3" fill="${C.mint}"/>`, { d: .7 })}
        ${pill(266, 190, '192.168.1.50', { bg: C.coral, size: 11, d: .9 })}${at(316, 179, check(), { s: .9, d: 1.1 })}
        ${flow('M98 118 C 108 90, 112 72, 132 70', { color: C.sky, dur: 1.1, dots: 1, delay: .6 })}${flow('M98 128 C 108 160, 112 186, 138 188', { color: C.coral, dur: 1.1, dots: 1, delay: .8 })}
      `, { label: 'Phones get any free address, while a reserved printer always gets 192.168.1.50' }),
    },
    {
      tag: 'Big idea',
      title: 'One desk for many floors',
      body: `<p>The Discover shout is a <b>[[broadcast|broadcast]]</b>: it only reaches devices on the <b>same local network</b>. Routers don’t pass broadcasts on.</p>
             <p>So a company with many floors would need a DHCP server on every floor… unless the router helps. A <b>[[DHCP relay|dhcp-relay]]</b> on the router hears the shout and forwards it to one central DHCP server, then passes the answer back.</p>`,
      key: 'A relay carries DHCP across routers.',
      scene: () => svg(`
        ${[0, 1].map((k) => `${area(14, 20 + k * 120, 170, 102, `floor ${k + 1}`, { color: [C.sky, C.lilac][k], fill: [C.sky2, C.lilac2][k], d: k * .2 })}${at(30, 56 + k * 120, laptop(), { s: .8, d: .2 + k * .2 })}${at(104, 50 + k * 120, crowd(3), { s: 1.1, d: .3 + k * .2 })}`).join('')}
        ${at(196, 104, router({ color: C.coral }), { s: 1, d: .4 })}${pill(228, 92, 'relay', { bg: C.coral, size: 10, d: .5 })}
        ${flow('M96 88 C 150 88, 170 120, 198 124', { color: C.sky, dur: 1.2, dots: 1, delay: .6 })}${flow('M96 206 C 150 206, 170 140, 198 134', { color: C.lilac, dur: 1.2, dots: 1, delay: .8 })}
        ${flow('M262 128 L 290 128', { color: C.mint, dur: .8, dots: 2, delay: 1 })}
        ${at(296, 98, server({ led: C.mint }), { s: .95, d: .6 })}${txt(317, 174, 'one DHCP', { size: 10.5, color: C.muted, d: .8 })}${txt(317, 188, 'server', { size: 10.5, color: C.muted, d: .8 })}
      `, { label: 'Laptops on two floors shout for an address; a relay on the router forwards both to one central DHCP server' }),
    },
    {
      tag: 'Careful',
      title: 'Two desks, wrong directions',
      body: `<p>DHCP trusts the first answer it gets. If someone plugs a second router into the office network, it may start answering too and hand out a wrong gateway or DNS server. The DHCP standard itself warns that fake servers are easy to set up.</p>
             <p>And if your device shows an address starting <code>169.254</code>, it gave itself one because <b>no DHCP server answered</b>. It can only reach devices on the same local network.</p>`,
      key: 'One network, one DHCP service.',
      scene: () => svg(`
        ${at(150, 22, laptop(), { s: 1 })}${txt(188, 96, 'Which one?', { size: 11.5, d: .2 })}
        ${at(22, 136, desk(), { s: 1.15, d: .3 })}${pill(54, 214, 'real server', { bg: C.mint, size: 10, d: .4 })}${at(88, 126, check(), { s: .9, d: .9 })}
        ${at(274, 136, desk(C.coral), { s: 1.15, d: .5 })}${pill(306, 214, 'rogue router', { bg: C.coral, size: 10, d: .6 })}${at(262, 126, cross(), { s: .9, d: 1.1 })}
        ${flow('M90 160 C 130 160, 150 110, 174 76', { color: C.mint, dur: 1.2, dots: 1, delay: .7 })}${flow('M270 160 C 230 160, 210 110, 202 76', { color: C.coral, dur: 1.2, dots: 1, delay: .9 })}
        ${bubble(120, 190, ['gateway: 10.9.9.9', 'DNS: 10.9.9.9'], { w: 116, tail: 'r', size: 10.5, d: 1.2 })}
      `, { label: 'A laptop gets answers from a real DHCP server and a rogue router that hands out wrong settings' }),
    },
    {
      tag: 'Recap',
      title: 'Reception, sorted',
      body: `<ul><li><b>DHCP</b> hands out addresses and settings automatically.</li><li><b>DORA</b>: Discover, Offer, Request, Ack.</li><li>Addresses are <b>leased</b> and renewed at half time.</li><li>Reservations fix an address; relays cross routers.</li></ul>`,
      scene: () => svg(`${ground()}
        ${at(150, 120, desk(), { s: 1.3 })}
        ${[['D', C.sky], ['O', C.mint], ['R', C.lilac], ['A', C.coral]].map(([l, c], k) => `<g transform="translate(${44 + k * 80} 52)"><g class="pop" style="--d:${.2 + k * .2}s"><circle cx="16" cy="16" r="18" fill="${c}"/>${tx(16, 22, l, { size: 16, color: '#fff', weight: 800 })}</g></g>`).join('')}
        ${[0, 1, 2].map((k) => flow(`M${82 + k * 80} 68 L ${118 + k * 80} 68`, { color: C.ink2, dur: .9, dots: 1, delay: .9 + k * .2 })).join('')}
        ${at(36, 150, phone(), { s: 1.1, d: .6 })}${at(268, 158, laptop(), { s: .95, d: .8 })}
        ${flow('M78 178 L 142 162', { color: C.sky, dur: 1, dots: 1, delay: 1.1 })}${flow('M224 162 L 266 176', { color: C.mint, dur: 1, dots: 1, delay: 1.3 })}
      `, { label: 'Recap: D, O, R, A letters above a DHCP desk serving a phone and a laptop' }),
    },
  ],
  quiz: [
    { q: 'A laptop joins Wi-Fi and has no address yet. How does it find the DHCP server?', options: ['It looks it up in DNS', 'It broadcasts a Discover to everyone nearby', 'It already knows the server’s address', 'It asks a website'], answer: 1, why: 'With no address and no idea where the server is, it shouts (broadcasts) a Discover on the local network.' },
    { q: 'Your laptop has a 10-hour lease. When does it first try to renew?', options: ['After 1 hour', 'After 5 hours', 'After 10 hours', 'Never'], answer: 1, why: 'By default it renews at half the [[lease|dhcp-lease]] (T1 = 0.5 × lease).' },
    { q: 'Your PC shows the address 169.254.12.7. What most likely happened?', options: ['It got a public address', 'Its lease was renewed', 'No DHCP server answered, so it picked its own local-only address', 'DNS is broken'], answer: 2, why: '169.254.x.x addresses are self-assigned and only reach devices on the same local network.' },
    { q: 'Someone plugs a spare home router into the office network and people lose internet. Why?', options: ['It also answers DHCP and hands out wrong settings', 'It uses too much electricity', 'It blocks port 443', 'It slows down Wi-Fi'], answer: 0, why: 'A second (rogue) DHCP server can give out a wrong gateway or DNS server.' },
  ],
  recap: '<b>DHCP</b> gives each new device an address, gateway and DNS servers in four messages (<b>DORA</b>), as a <b>lease</b> it renews at half time.',
  sources: [
    { label: 'RFC 2131: Dynamic Host Configuration Protocol (DORA, leases, T1/T2, relays, security)', url: 'https://www.rfc-editor.org/rfc/rfc2131' },
    { label: 'RFC 2132: DHCP Options (subnet mask, router, DNS servers, lease time)', url: 'https://www.rfc-editor.org/rfc/rfc2132' },
    { label: 'RFC 3927: Dynamic Configuration of IPv4 Link-Local Addresses (169.254/16)', url: 'https://www.rfc-editor.org/rfc/rfc3927' },
  ],
};
