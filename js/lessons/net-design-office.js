import { svg, at, C, server, rack, laptop, phone, person, crowd, check, cross, lock, globe, flow, pill, txt, nimbus, ground, drawLine, office } from '../art.js';
import { switchBox, wifi, firewall, key as keyArt } from '../art2.js';
import { tx, card, grid, area, widget, good, bad, note, sortGame } from '../kit.js';

// Ceiling Wi-Fi access point, ~44 x 16.
const ap = (c = '#FFFFFF') => `<rect width="44" height="16" rx="8" fill="${c}" stroke="#CDD7F6" stroke-width="1.4"/><circle cx="22" cy="8" r="3" fill="${C.mint}"/>`;
// Encrypted tunnel tube, w x 30.
const tube = (w = 120, c = C.ink2) => `<rect width="${w}" height="30" rx="15" fill="${c}"/><rect x="5" y="5" width="${w - 10}" height="20" rx="10" fill="#fff" opacity=".18"/>`;

// The address plan used through the lesson (private 10.x.x.x space, RFC 1918).
const PLAN = [
  { name: 'Staff', vlan: 10, net: '10.10.0.0/23', color: C.sky },
  { name: 'Guest', vlan: 20, net: '10.20.0.0/24', color: C.sun },
  { name: 'Devices', vlan: 30, net: '10.30.0.0/24', color: C.lilac },
  { name: 'Servers', vlan: 40, net: '10.40.0.0/26', color: C.mint },
];

// Firewall rule game: [label, ideal allow?, why]
const RULES = [
  ['Staff → Servers', true, 'Staff need their files and apps. Allow only the ports those apps use.'],
  ['Guest → Servers', false, 'Guests must never reach company servers.'],
  ['Guest → Internet', true, 'That is the whole point of guest Wi-Fi.'],
  ['Internet → Servers', false, 'Nothing here needs to be reached from outside. Remote staff use the VPN.'],
];

export default {
  id: 'net-design-office',
  title: 'Design a company network',
  steps: [
    {
      tag: 'Story',
      title: 'Your first client',
      body: `<p>A company of <b>200 people</b> is moving into a three-floor office. They need Wi-Fi, desks, printers, a few servers, a place for visitors and a way to work from home.</p>
             <p>Think of it like planning a building: rooms for each group, locked doors between them, and one guarded front entrance. You’ll make the choices.</p>`,
      key: 'A network design is a building plan: rooms, doors, one guarded entrance.',
      scene: () => svg(`${ground()}
        ${pill(180, 18, 'Brief: 200 people, one office', { bg: C.ink, size: 10.5 })}
        <g class="rise" style="--d:.1s"><rect x="70" y="34" width="220" height="198" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/>
        <path d="M70 100 H290 M70 166 H290" stroke="#D5DCF7" stroke-width="1.8"/></g>
        ${at(92, 52, crowd(7), { s: 1.05, d: .3 })}${at(204, 56, laptop(), { s: .62, d: .4 })}
        ${at(92, 118, crowd(6, [C.mint, C.coral, C.sky, C.lilac, C.pink, C.sun]), { s: 1.05, d: .5 })}${at(214, 116, ap(), { d: .6 })}${at(218, 128, wifi(C.sky), { s: .7, d: .6 })}
        ${at(88, 172, person({ color: C.sun }), { s: .95, d: .7 })}${pill(150, 212, 'visitors', { bg: C.sun, fg: C.ink, size: 10, d: .8 })}
        ${area(192, 172, 90, 54, 'server room', { color: C.mint, d: .8, size: 9.5 })}${at(206, 192, rack(), { s: .32, d: .9 })}${at(244, 194, lock(C.ink), { s: .9, d: 1 })}
        ${txt(36, 70, '3', { size: 22, head: true, color: C.sky, d: .2 })}${txt(36, 86, 'floors', { size: 10, color: C.muted, d: .2 })}
        ${txt(324, 70, '200', { size: 22, head: true, color: C.coral, d: .3 })}${txt(324, 86, 'people', { size: 10, color: C.muted, d: .3 })}
      `, { label: 'A three-floor office: staff on upper floors, Wi-Fi, visitors in the lobby and a locked server room' }),
    },
    {
      tag: 'Big idea',
      title: 'Layers, from the door inwards',
      body: `<ul><li><b>Edge</b>: the internet link and a [[firewall|firewall]], the guarded entrance.</li>
             <li><b>Core</b>: fast [[switches|switch]] that join everything together.</li>
             <li><b>Access</b>: a switch on each floor, where desks and Wi-Fi access points plug in.</li></ul>
             <p>Larger campuses often add a middle “distribution” layer between core and access. This small design keeps it simple.</p>`,
      key: 'Edge, core, access: every device is a few hops from the door.',
      scene: () => svg(`
        ${at(180, 24, globe(15), { anim: 'fadein' })}${txt(202, 28, 'internet', { size: 10.5, anchor: 'start', color: C.muted })}
        ${flow('M180 42 L 180 58', { color: C.ink2, dur: .6, dots: 1, delay: .2 })}
        ${at(152, 58, firewall(), { s: .8, d: .2 })}
        ${flow('M180 96 L 180 112', { color: C.ink2, dur: .6, dots: 1, delay: .4 })}
        ${at(108, 114, switchBox({ color: C.steel }), { s: .7, d: .4 })}${at(190, 114, switchBox({ color: C.steel }), { s: .7, d: .5 })}
        ${drawLine('M171 123 H190', { color: C.steel3, width: 3, len: 30, d: .6 })}
        ${[97, 180, 263].map((cx, i) => `${flow(`M${i === 0 ? 140 : i === 1 ? 180 : 222} 134 C ${i === 0 ? 140 : i === 1 ? 180 : 222} 150, ${cx} 148, ${cx} 166`, { color: [C.sky, C.mint, C.lilac][i], dur: 1, dots: 1, delay: .7 + i * .15 })}${at(cx - 27, 166, switchBox({ color: C.steel2, ports: 6 }), { s: .6, d: .7 + i * .15 })}`).join('')}
        ${at(64, 198, laptop(), { s: .42, d: 1 })}${at(104, 194, phone(), { s: .42, d: 1.05 })}
        ${at(156, 198, ap(), { s: .9, d: 1.1 })}${at(196, 194, phone(), { s: .42, d: 1.15 })}
        ${at(230, 198, laptop(), { s: .42, d: 1.2 })}${at(270, 194, phone(), { s: .42, d: 1.25 })}
        ${pill(324, 76, 'edge', { bg: C.coral, size: 10, d: .3 })}${pill(320, 123, 'core', { bg: C.steel, size: 10, d: .5 })}${pill(320, 174, 'access', { bg: C.steel2, size: 10, d: .8 })}${pill(320, 212, 'devices', { bg: C.sky, size: 10, d: 1.1 })}
      `, { label: 'A tree: internet to firewall, to two core switches, to three access switches, to laptops, phones and Wi-Fi' }),
    },
    {
      tag: 'Try it',
      title: 'Choice 1: split into VLANs',
      body: `<p>Don’t put everyone in one big room. Use <b>[[VLANs|vlan]]</b> to make separate networks on the same switches. Here there are four. Where does each device belong?</p>`,
      key: 'Group devices by who they are and how much you trust them.',
      mount(el) {
        return sortGame(el, {
          prompt: 'Which VLAN?',
          bins: [
            { id: 'staff', name: 'Staff', sub: 'VLAN 10' },
            { id: 'guest', name: 'Guest', sub: 'VLAN 20' },
            { id: 'dev', name: 'Devices', sub: 'VLAN 30' },
            { id: 'srv', name: 'Servers', sub: 'VLAN 40' },
          ],
          items: [
            ['A designer’s work laptop', 'staff', 'Company laptops used by employees go in the staff network.'],
            ['A visitor’s phone on Wi-Fi', 'guest', 'Visitors only need the internet, so they stay apart from everything else.'],
            ['The office printer', 'dev', 'Printers, cameras and similar boxes go together, in their own network apart from people’s laptops.'],
            ['The file server', 'srv', 'Servers hold the company’s data, so they get their own, tightly guarded room.'],
            ['A security camera', 'dev', 'Cameras are devices: they talk to their recorder, not to staff laptops.'],
            ['A delivery driver’s tablet', 'guest', 'Anyone who doesn’t work here is a guest.'],
            ['The payroll database', 'srv', 'The most sensitive data of all: server room.'],
            ['The accountant’s laptop', 'staff', 'An employee’s company laptop: staff.'],
          ],
        });
      },
    },
    {
      tag: 'Try it',
      title: 'Choice 2: size the staff subnet',
      body: `<p>200 people, each with a laptop and a phone, is about <b>400 devices</b>. You also want room to grow. Each VLAN gets its own <b>[[subnet|ip-subnet]]</b> from the private <code>10.0.0.0/8</code> range. Pick a [[prefix|prefix-length]] for staff.</p>`,
      key: 'Usable addresses = 2^(32 − prefix) − 2. Leave room to grow.',
      mount(el) {
        const OPTS = [25, 24, 23, 22, 16];
        let p = 24;
        const paint = widget(el, {
          view: '0 0 360 200', label: 'Address blocks for the staff subnet compared with 400 devices',
          controls: `<div class="w-row">${OPTS.map((o) => `<button class="w-pill" data-p="${o}">/${o}</button>`).join('')}</div>`,
        }, (sv, ro) => {
          const usable = 2 ** (32 - p) - 2, NEED = 400, blocks = Math.min(32, 2 ** (32 - p) / 32), need = NEED / 32;
          let o = `${tx(180, 24, `10.10.0.0/${p}`, { size: 18, weight: 800 })}${tx(180, 44, `${usable.toLocaleString('en')} usable addresses`, { size: 12, color: C.ink2 })}`;
          for (let i = 0; i < 32; i++) {
            const x = 20 + (i % 16) * 20.5, y = 62 + Math.floor(i / 16) * 24, inCap = i < blocks;
            const fill = i < Math.floor(need) || (i === Math.floor(need) && need % 1) ? (inCap ? C.mint : C.coral) : '#fff';
            o += `<rect x="${x}" y="${y}" width="18" height="20" rx="5" fill="${fill}" stroke="${inCap ? '#AFC0EE' : C.coral}" stroke-width="1.4" ${inCap ? '' : 'stroke-dasharray="3 3"'} opacity="${inCap || i < need ? 1 : .25}"/>`;
          }
          o += `<g transform="translate(20 124)"><rect width="14" height="14" rx="4" fill="${C.mint}"/>${tx(20, 12, '400 devices fit', { size: 11, anchor: 'start', color: C.ink2 })}<rect x="128" width="14" height="14" rx="4" fill="${C.coral}"/>${tx(148, 12, 'no address left', { size: 11, anchor: 'start', color: C.ink2 })}<rect x="258" width="14" height="14" rx="4" fill="#fff" stroke="#AFC0EE"/>${tx(278, 12, 'free', { size: 11, anchor: 'start', color: C.ink2 })}</g>`;
          o += tx(180, 166, 'each square = 32 addresses', { size: 11, color: C.muted });
          if (p === 16) o += tx(180, 186, '… and 2,016 more squares not shown', { size: 11, color: '#B5321E' });
          sv.innerHTML = o;
          ro.innerHTML = usable < NEED ? bad(`Too small: ${NEED - usable} devices get no address`)
            : p === 23 ? good('Good fit: 400 used, about 110 spare to grow')
            : p === 22 ? note('Fits easily, with 600+ spare. Fine if you expect to double.')
            : bad('Far too big: one flat network of 65,534 addresses');
          el.querySelectorAll('[data-p]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.p === p)));
        });
        el.onclick = (e) => { const b = e.target.closest('[data-p]'); if (b) { p = +b.dataset.p; paint(); } };
      },
    },
    {
      tag: 'Big idea',
      title: 'Two Wi-Fi networks',
      body: `<p>The same access points can broadcast two network names (<b>[[SSIDs|ssid]]</b>):</p>
             <ul><li><b>Staff</b>: each person signs in with their own account using <b>[[802.1X|802-1x]]</b>, with WPA2 or WPA3 encryption. When someone leaves, you turn off one account.</li>
             <li><b>Guest</b>: a <b>[[sign-in page|captive-portal]]</b>, then internet only. It never touches company servers.</li></ul>`,
      key: 'Staff log in as themselves; guests get the internet and nothing else.',
      scene: () => svg(`
        ${at(162, 10, wifi(C.sky), { s: 1 })}${at(158, 40, ap(), { d: .1 })}
        ${flow('M168 58 C 150 80, 110 80, 92 96', { color: C.sky, dur: 1.2, dots: 1, delay: .3 })}${flow('M192 58 C 210 80, 250 80, 268 96', { color: C.sun, dur: 1.2, dots: 1, delay: .4 })}
        ${pill(76, 30, 'SSID: Staff', { bg: C.sky, size: 10.5, d: .3 })}${pill(284, 30, 'SSID: Guest', { bg: C.sun, fg: C.ink, size: 10.5, d: .4 })}
        ${at(64, 98, person({ color: C.sky }), { s: 1.1, d: .5 })}${at(100, 120, keyArt(C.sun), { s: .8, d: .7 })}${pill(84, 170, 'own login (802.1X)', { bg: C.ink, size: 10, d: .8 })}
        ${at(266, 98, person({ color: C.sun }), { s: 1.1, d: .6 })}${pill(282, 170, 'sign-in page', { bg: C.ink, size: 10, d: .9 })}
        ${area(12, 190, 152, 58, 'staff zone', { color: C.sky, d: 1, size: 10 })}${at(70, 212, server(), { s: .45, d: 1.1 })}${at(100, 214, server(), { s: .45, d: 1.15 })}
        ${at(166, 206, firewall(), { s: .4, d: 1.2 })}
        ${area(196, 190, 152, 58, 'guest zone', { color: '#D08E10', d: 1.1, size: 10 })}${at(250, 228, globe(13), { anim: 'fadein', d: 1.2 })}${txt(272, 232, 'internet only', { size: 10.5, anchor: 'start', color: C.ink2, d: 1.3 })}
      `, { label: 'One access point, two networks: staff sign in with their own account; guests get internet only' }),
    },
    {
      tag: 'Try it',
      title: 'Choice 3: firewall rules',
      body: `<p>The firewall sits between the zones. A good starting point is <b>[[deny by default|deny-by-default]]</b>: block everything, then allow only what is needed. Set each rule and see if your design is safe <i>and</i> usable.</p>`,
      key: 'Block by default, allow on purpose.',
      mount(el) {
        const allow = [true, true, true, true];
        const paint = widget(el, {
          view: '0 0 360 252', label: 'Four zones around a firewall with four rules you can allow or block',
          controls: `<div class="w-row">${RULES.map((r, i) => `<button class="w-pill" data-r="${i}"></button>`).join('')}</div>`,
        }, (sv, ro) => {
          const P = [
            ['M80 136 C 90 170, 120 186, 140 188', [104, 176]],
            ['M280 136 C 270 170, 240 186, 220 188', [256, 176]],
            ['M290 78 C 280 40, 230 26, 200 26', [262, 44]],
            ['M180 44 L 180 160', [180, 140]],
          ];
          let o = `${tx(180, 14, 'Internet', { size: 11, color: C.muted })}<g transform="translate(180 30)"><circle r="12" fill="${C.sky2}" stroke="${C.sky}" stroke-width="2"/></g>
            <g transform="translate(150 78) scale(.85)">${firewall()}</g>
            <rect x="12" y="70" width="110" height="64" rx="14" fill="${C.sky2}" stroke="${C.sky}" stroke-width="1.6"/>${tx(67, 90, 'Staff', { size: 12, weight: 800, color: '#2448B8' })}<g transform="translate(30 98)">${crowd(5)}</g>
            <rect x="238" y="70" width="110" height="64" rx="14" fill="${C.sun2}" stroke="${C.sun}" stroke-width="1.6"/>${tx(293, 90, 'Guest', { size: 12, weight: 800, color: '#8A5B00' })}<g transform="translate(270 98)">${crowd(3, [C.sun, C.pink, C.coral])}</g>
            <rect x="130" y="160" width="100" height="54" rx="14" fill="${C.mint2}" stroke="${C.mint}" stroke-width="1.6"/>${tx(180, 178, 'Servers', { size: 12, weight: 800, color: '#0B6B54' })}<g transform="translate(152 184)"><rect width="56" height="8" rx="3" fill="${C.steel}"/><rect y="12" width="56" height="8" rx="3" fill="${C.steel}"/></g>`;
          P.forEach(([d, [mx, my]], i) => {
            const a = allow[i], ok = a === RULES[i][1];
            o += a ? `<path d="${d}" fill="none" stroke="${C.mint}" stroke-width="3" stroke-linecap="round" class="dash"/>` : `<path d="${d}" fill="none" stroke="${C.coral}" stroke-width="2" stroke-linecap="round" stroke-dasharray="3 5" opacity=".7"/>`;
            o += ``; o += `<circle cx="${mx}" cy="${my}" r="10" fill="${ok ? '#fff' : C.coral2}" stroke="${ok ? C.ink2 : C.coral}" stroke-width="1.6"/>${tx(mx, my + 4, String(i + 1), { size: 11, weight: 800, color: ok ? C.ink : '#B5321E' })}`;
          });
          o += ['1 Staff → Servers', '2 Guest → Servers', '3 Guest → Internet', '4 Internet → Servers'].map((t, i) => tx(i % 2 ? 268 : 92, 234 + Math.floor(i / 2) * 15, t, { size: 10.5, color: C.ink2 })).join('');
          sv.innerHTML = o;
          const wrong = RULES.map((r, i) => (allow[i] === r[1] ? null : i)).filter((x) => x !== null);
          ro.innerHTML = wrong.length === 0 ? good('Safe and usable: 4 of 4 rules right') + note('Everything else stays blocked by default')
            : bad(`${4 - wrong.length} of 4 right`) + note(`Rule ${wrong[0] + 1}: ${RULES[wrong[0]][2]}`);
          el.querySelectorAll('[data-r]').forEach((b) => { const i = +b.dataset.r; b.textContent = `${i + 1}: ${allow[i] ? 'allow' : 'block'}`; b.setAttribute('aria-pressed', String(!allow[i])); });
        });
        el.onclick = (e) => { const b = e.target.closest('[data-r]'); if (b) { allow[+b.dataset.r] = !allow[+b.dataset.r]; paint(); } };
      },
    },
    {
      tag: 'Big idea',
      title: 'Working from home: the VPN',
      body: `<p>Staff at home connect through a <b>[[VPN|vpn]]</b>: an encrypted tunnel across the internet to the office firewall.</p>
             <p>After they sign in, the firewall treats them like the staff zone, so the same rules apply. That’s why rule 4 could stay “block”: the VPN is the only door in from outside.</p>`,
      key: 'Remote staff come in through one locked, encrypted door.',
      scene: () => svg(`${ground()}
        ${at(14, 110, person({ color: C.sky }), { s: 1.1 })}${at(44, 140, laptop(), { s: .55, d: .1 })}${pill(52, 92, 'at home', { bg: C.sky, size: 10, d: .2 })}
        ${at(168, 56, globe(16), { anim: 'fadein', d: .2 })}${txt(168, 90, 'internet', { size: 10, color: C.muted, d: .3 })}
        ${at(96, 132, tube(146), { d: .3 })}${flow('M104 147 L 236 147', { color: C.mint, dur: 1.2, dots: 2, delay: .6 })}
        ${at(156, 112, lock(C.sun), { s: .95, d: .7 })}${pill(169, 186, 'encrypted tunnel', { bg: C.ink, size: 10, d: .8 })}
        ${at(246, 126, firewall(), { s: .62, d: .5 })}${at(292, 96, office(), { s: .72, d: .4 })}
        ${pill(264, 212, 'sign in, then staff rules', { bg: C.mint, size: 10, d: 1 })}
      `, { label: 'A remote worker reaches the office through an encrypted tunnel that ends at the firewall' }),
    },
    {
      tag: 'Careful',
      title: 'One cable shouldn’t stop 200 people',
      body: `<p>Look for any single part whose failure takes everyone down. Common fixes:</p>
             <ul><li>Two <b>uplinks</b> from each floor switch, to two different core switches.</li><li>Two core switches, linked together.</li><li>Consider a second internet link from a different provider.</li></ul>
             <p>Then write the design down: VLANs, subnets, rules. Future you will thank you.</p>`,
      key: 'Double the paths that everyone depends on.',
      scene: () => svg(`
        ${pill(110, 22, 'internet link A', { bg: C.sky, size: 10, d: .1 })}${pill(250, 22, 'internet link B', { bg: C.lilac, size: 10, d: .2 })}
        ${flow('M110 34 L 110 94', { color: C.sky, dur: 1, dots: 1, delay: .3 })}${flow('M250 34 L 250 94', { color: C.lilac, dur: 1, dots: 1, delay: .4 })}
        ${at(78, 96, switchBox(), { s: .72, d: .3 })}${at(218, 96, switchBox(), { s: .72, d: .4 })}
        ${drawLine('M144 105 H218', { color: C.steel3, width: 3, len: 80, d: .5 })}${txt(180, 98, 'core pair', { size: 10, color: C.muted, d: .5 })}
        ${drawLine('M168 172 L 116 116', { color: C.coral, width: 2.4, len: 80, d: .6 })}${at(130, 132, cross(), { s: .9, d: .9 })}
        ${flow('M192 172 L 246 116', { color: C.mint, dur: .9, dots: 2, delay: .8 })}
        ${at(153, 172, switchBox({ color: C.steel2, ports: 6 }), { s: .6, d: .6 })}${txt(180, 202, 'floor switch', { size: 10, color: C.muted, d: .7 })}
        ${at(124, 212, crowd(8), { s: .85, d: .8 })}
        ${pill(296, 156, 'still working', { bg: C.mint, size: 10.5, d: 1.1 })}${pill(64, 156, 'cable cut', { bg: C.coral, size: 10.5, d: 1 })}
      `, { label: 'A floor switch has two uplinks to two core switches; one is cut, traffic uses the other' }),
    },
    {
      tag: 'Recap',
      title: 'Your finished design',
      body: `<ul><li><b>Edge, core, access</b> layers.</li><li>Four <b>VLANs</b>, each with a right-sized <b>subnet</b>.</li><li>Staff Wi-Fi with <b>802.1X</b>; guest Wi-Fi gets internet only.</li><li>Firewall: <b>deny by default</b>. VPN for home. No single cable that stops everyone.</li></ul>`,
      scene: () => svg(`
        ${at(46, 34, globe(16), { anim: 'fadein' })}${flow('M66 34 L 140 34', { color: C.ink2, dur: .8, dots: 1, delay: .2 })}
        ${at(142, 14, firewall(), { s: .8, d: .2 })}${pill(266, 34, '+ VPN for home', { bg: C.mint, size: 10.5, d: .4 })}
        ${flow('M170 54 L 170 72', { color: C.ink2, dur: .6, dots: 1, delay: .5 })}${at(126, 72, switchBox(), { s: .96, d: .5 })}
        ${grid(PLAN.map((v) => ({ title: `${v.name} · VLAN ${v.vlan}`, lines: [v.net], color: v.color, icon: `<rect x="3" y="3" width="20" height="20" rx="6" fill="${v.color}"/>` })), { x: 14, y: 112, w: 162, h: 60, gap: 8, step: .15, d: .6 })}
      `, { label: 'The finished design: internet, firewall and core switch above four VLANs with their subnets' }),
    },
  ],
  quiz: [
    { q: 'Staff need about 400 addresses, with room to grow. Which subnet fits best?', options: ['/24 (254 usable)', '/23 (510 usable)', '/16 (65,534 usable)', '/25 (126 usable)'], answer: 1, why: 'A /23 holds 510 usable addresses: enough for 400 devices with room to spare, without one giant network.' },
    { q: 'A visitor on guest Wi-Fi tries to open the file server. What should happen?', options: ['The firewall blocks it: guests get internet only', 'It opens, since they are in the building', 'The switch restarts', 'They are asked for the staff password'], answer: 0, why: 'Guest traffic is kept apart from company servers. With [[deny by default|deny-by-default]], it is blocked unless a rule allows it.' },
    { q: 'Why give each employee their own Wi-Fi login (802.1X) instead of one shared password?', options: ['It makes Wi-Fi faster', 'So guests can use it too', 'When someone leaves, you switch off only their account', 'Phones need it'], answer: 2, why: 'With a shared password, everyone would need a new one each time someone leaves. Personal logins avoid that and show who connected.' },
    { q: 'One floor switch has a single cable to the core. What is the usual fix?', options: ['A bigger switch', 'Turn Wi-Fi off', 'Give everyone a VPN', 'Two uplinks, to two different core switches'], answer: 3, why: 'Two paths mean one cut cable or one failed core switch does not take the floor offline.' },
  ],
  recap: 'A good office network has <b>layers</b> (edge, core, access), <b>VLANs</b> with right-sized <b>subnets</b>, separate <b>staff and guest Wi-Fi</b>, a <b>deny-by-default firewall</b>, a <b>VPN</b> for home and <b>no single point of failure</b>.',
  sources: [
    { label: 'Cisco: Campus LAN and Wireless LAN Solution Design Guide', url: 'https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-campus-lan-wlan-design-guide.html' },
    { label: 'IETF RFC 1918: Address Allocation for Private Internets', url: 'https://www.rfc-editor.org/rfc/rfc1918' },
    { label: 'NIST SP 800-41 Rev. 1: Guidelines on Firewalls and Firewall Policy', url: 'https://csrc.nist.gov/pubs/sp/800/41/r1/final' },
  ],
};
