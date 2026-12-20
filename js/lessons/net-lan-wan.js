import { svg, at, C, server, laptop, phone, globe, office, datacenter, check, flow, pill, txt, nimbus, ground, shadow } from '../art.js';
import { router, switchBox, wifi, packet } from '../art2.js';
import { area, tx, sortGame } from '../kit.js';
import { lit, round, tone, glow, ball } from '../light.js';

// ---- local pieces ----
/** Little house, ~56 x 52. */
const house = (c = C.coral) => `${shadow(60, 28, 52)}
  <rect x="7" y="20" width="42" height="32" rx="4" fill="${lit('#F4F6FF')}"/>
  <path d="M1 24 L28 3 L55 24" fill="none" stroke="${tone(c, -8)}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M28 6 L52 24 H4z" fill="${round(c)}"/>
  <rect x="13" y="29" width="11" height="9" rx="2" fill="${lit(C.sun2)}"/><rect x="11" y="27" width="15" height="13" rx="4" fill="${glow(C.sun, 0.35)}"/>
  <rect x="31" y="33" width="11" height="19" rx="2.5" fill="${lit(C.ink2)}"/><circle cx="39" cy="43" r="1" fill="${C.sun}"/>`;
/** Flat-screen TV, ~54 x 40. */
const tv = () => `${shadow(46, 27, 40)}<rect width="54" height="33" rx="4" fill="${round(C.ink)}"/><rect x="3" y="3" width="48" height="27" rx="2" fill="${lit(C.lilac2)}"/>
  <path d="M5 26 L18 14 L26 21 L34 12 L49 26z" fill="${C.lilac}" opacity=".7"/><rect x="22" y="33" width="10" height="5" fill="${C.ink2}"/><rect x="15" y="37" width="24" height="3" rx="1.5" fill="${lit(C.ink2)}"/>`;
/** Printer, ~48 x 40. */
const printer = () => `${shadow(52, 24, 40)}<rect x="10" y="0" width="28" height="12" rx="2" fill="#fff" stroke="#CDD5F2" stroke-width="1.2"/>
  <rect y="10" width="48" height="22" rx="6" fill="${round(C.steel2)}"/><rect x="6" y="15" width="36" height="4" rx="2" fill="#0E1640" opacity=".35"/>
  <circle cx="40" cy="24" r="2" fill="${C.mint}"/><rect x="10" y="28" width="28" height="12" rx="1.5" fill="#fff" stroke="#CDD5F2" stroke-width="1.2"/><path d="M14 33 h18 M14 36 h12" stroke="#C6CDEA" stroke-width="1.4" stroke-linecap="round"/>`;
/** A network seen from far away: a soft circle with linked dots. */
const blob = (c, r = 30) => `<circle r="${r}" fill="${c}" opacity=".16"/><circle r="${r}" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="5 5"/>
  <path d="M${-r * .4} ${-r * .3} L${r * .4} ${-r * .38} L${r * .12} ${r * .38}z" fill="none" stroke="${c}" stroke-width="1.6"/>
  ${[[-r * .4, -r * .3], [r * .4, -r * .38], [r * .12, r * .38]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r * .15}" fill="${ball(c)}"/>`).join('')}`;

export default {
  id: 'net-lan-wan',
  title: 'Home, office and the internet',
  steps: [
    {
      tag: 'Story',
      title: 'Lanes, highways and the whole map',
      body: `<p>Think about roads. There are small lanes inside your neighbourhood, highways between cities, and the whole road map of the world joining them all.</p>
             <p>Networks come in the same sizes: a <b>[[LAN|lan]]</b> inside one place, a <b>[[WAN|wan]]</b> joining far-apart places, and the <b>[[internet]]</b> joining everything.</p>`,
      key: 'Local, wide, and worldwide.',
      scene: () => svg(`${ground(232)}
        ${at(14, 150, house(C.coral), { s: 1.15 })}${pill(46, 230, 'LAN', { bg: C.sky, size: 11, d: .2 })}
        ${at(128, 128, office({ accent: C.mint }), { s: .95, d: .2 })}${pill(162, 230, 'WAN', { bg: C.mint, size: 11, d: .4 })}
        ${at(292, 170, globe(38), { anim: 'fadein', d: .4 })}${pill(292, 230, 'internet', { bg: C.lilac, size: 11, d: .6 })}
        ${flow('M80 170 C 100 150, 112 150, 126 156', { color: C.sky, dur: 1, dots: 1, delay: .6 })}
        ${flow('M204 160 C 224 150, 240 150, 254 160', { color: C.mint, dur: 1, dots: 1, delay: .8 })}
        ${txt(46, 120, 'one place', { size: 11, color: C.ink2, d: .7 })}${txt(162, 108, 'far apart', { size: 11, color: C.ink2, d: .8 })}${txt(292, 114, 'everyone', { size: 11, color: C.ink2, d: .9 })}
        ${at(144, 18, nimbus({ mood: 'wow' }), { s: .9, anim: 'float', d: 1 })}
      `, { label: 'A house labelled LAN, an office labelled WAN and a globe labelled internet, joined by links' }),
    },
    {
      tag: 'Big idea',
      title: 'LAN: the network in one place',
      body: `<p>A <b>[[LAN|lan]]</b> (local area network) joins devices in one place: a home, a school, a shop or an office floor.</p>
             <p>Devices join it by cable or by Wi-Fi. A LAN using Wi-Fi is often called a <b>[[wireless LAN|wlan]]</b>. Inside, boxes such as [[switches|switch]], Wi-Fi access points and a [[router]] tie it together.</p>`,
      key: 'LAN = devices in one place, by cable or Wi-Fi.',
      scene: () => svg(`
        ${area(12, 14, 336, 232, 'YOUR HOME LAN', { color: C.sky, fill: '#fff', fo: .55 })}
        ${at(148, 106, router(), { s: 1 })}${pill(180, 160, 'router', { bg: C.ink, size: 10, d: .2 })}
        ${at(26, 54, laptop(), { s: .9, d: .2 })}${at(270, 50, tv(), { s: 1.1, d: .3 })}
        ${at(36, 172, printer(), { s: 1.05, d: .4 })}${at(282, 164, phone(), { s: .95, d: .5 })}
        ${flow('M98 86 C 120 96, 134 112, 150 122', { color: C.sky, dur: 1.2, dots: 2, delay: .6 })}
        ${flow('M266 76 C 244 92, 226 108, 212 122', { color: C.lilac, dur: 1.2, dots: 2, delay: .7 })}
        ${flow('M92 192 C 116 180, 136 156, 156 144', { color: C.mint, dur: 1.2, dots: 2, delay: .8 })}
        ${flow('M278 192 C 252 180, 226 158, 208 146', { color: C.coral, dur: 1.2, dots: 2, delay: .9 })}
        ${pill(70, 230, 'cable', { bg: C.mint, size: 10, d: 1 })}${pill(296, 232, 'Wi-Fi', { bg: C.coral, size: 10, d: 1.1 })}
      `, { label: 'A home LAN: laptop, TV, printer and phone connected to one router by cable and Wi-Fi' }),
    },
    {
      tag: 'Big idea',
      title: 'WAN: joining far-apart places',
      body: `<p>A company has an office in Hyderabad and another in Mumbai. Each office has its own LAN. To join them, it needs a <b>[[WAN|wan]]</b> (wide area network).</p>
             <p>Companies often rent these long links from telecom companies (carriers), and [[routers|router]] connect each LAN to those links.</p>`,
      key: 'A WAN joins LANs that are far apart.',
      scene: () => svg(`${ground(234)}
        ${area(10, 86, 128, 150, 'HYDERABAD LAN', { color: C.sky, fill: C.sky2, size: 9.5 })}${at(24, 128, office({ accent: C.sky }), { s: .95, d: .1 })}${at(96, 192, router(), { s: .55, d: .3 })}
        ${area(222, 86, 128, 150, 'MUMBAI LAN', { color: C.coral, fill: C.coral2, size: 9.5 })}${at(272, 128, office({ accent: C.coral }), { s: .95, d: .2 })}${at(230, 192, router({ color: C.coral }), { s: .55, d: .4 })}
        ${flow('M118 196 C 150 40, 210 40, 246 196', { color: C.mint, dur: 2.2, dots: 3, delay: .7, width: 3 })}
        ${pill(180, 30, 'WAN link', { bg: C.mint, size: 11, d: .9 })}${txt(180, 60, 'often rented from a telecom company', { size: 10, color: C.muted, d: 1.1 })}
      `, { label: 'Two office LANs in Hyderabad and Mumbai joined by a long WAN link between their routers' }),
    },
    {
      tag: 'Big idea',
      title: 'Your door to the internet: the ISP',
      body: `<p>Your home LAN joins the internet through an <b>[[ISP|isp]]</b> (internet service provider): the company you pay for broadband or mobile data.</p>
             <p>Your home router has one link out to the ISP’s network. The ISP’s network in turn connects to many other networks.</p>`,
      key: 'Home LAN → ISP → the rest of the internet.',
      scene: () => svg(`${ground(232)}
        ${at(12, 150, house(C.sky), { s: 1.2 })}${at(78, 176, router(), { s: .7, d: .2 })}
        ${flow('M126 196 C 140 196, 148 188, 160 188', { color: C.sky, dur: .9, dots: 2, delay: .5 })}
        ${at(160, 150, datacenter(), { s: .7, d: .3 })}${pill(206, 132, 'your ISP', { bg: C.ink, size: 10.5, d: .5 })}
        ${flow('M254 186 C 270 176, 280 170, 292 168', { color: C.lilac, dur: 1, dots: 2, delay: .8 })}
        ${at(318, 156, globe(28), { anim: 'fadein', d: .5 })}
        ${pill(56, 132, 'home LAN', { bg: C.sky, size: 10, d: .4 })}${pill(298, 112, 'other networks', { bg: C.lilac, size: 10, d: .9 })}
        ${at(142, 26, nimbus({ mood: 'wink' }), { s: .95, anim: 'float', d: 1 })}
      `, { label: 'A home router links to the ISP’s network, which connects onward to the rest of the internet' }),
    },
    {
      tag: 'Try it',
      title: 'LAN, WAN or internet?',
      body: `<p>Sort each connection. Is it inside one place, between one organisation’s far-apart sites, or out across the public internet?</p>`,
      key: 'Ask: one place, one organisation far apart, or anyone anywhere?',
      mount: (el) => sortGame(el, {
        prompt: 'Which kind of network?',
        bins: [{ id: 'lan', name: 'LAN', sub: 'one place' }, { id: 'wan', name: 'Private WAN', sub: 'one organisation, far apart' }, { id: 'net', name: 'Internet', sub: 'anyone, anywhere' }],
        items: [
          ['Your laptop printing to the printer in the same room', 'lan', 'Both sit in one place on the same local network.'],
          ['A bank’s branch in Vizag linked to its head office in Hyderabad over a rented line', 'wan', 'One organisation, two far-apart sites: a private WAN.'],
          ['You watch a video from a server in another country', 'net', 'You and that server belong to different organisations, so the data crosses the public internet.'],
          ['Students’ tablets on the school Wi-Fi sharing a smart board', 'lan', 'Wi-Fi inside one building is still a LAN: a wireless LAN.'],
          ['A shop chain links all its stores’ tills to one head office', 'wan', 'Many sites of one company, joined over long distances.'],
          ['You video-call a friend who uses a different internet provider', 'net', 'Your data crosses from your provider’s network into theirs: that is the internet at work.'],
        ],
      }),
    },
    {
      tag: 'Fact',
      title: 'A network of networks',
      body: `<p>The internet is not one big machine. It is a huge number of separate networks, each run by its own owner: ISPs, companies, universities and [[data centers|data-center]].</p>
             <p>They agree to pass data for each other using shared [[protocols|protocol]]. That is why it is called a <b>network of networks</b>, and the biggest WAN of all.</p>`,
      key: 'The internet = many independent networks, linked.',
      scene: () => {
        const N = [[70, 70, C.sky, 'home ISP'], [190, 52, C.coral, 'company'], [300, 92, C.mint, 'university'], [110, 180, C.lilac, 'mobile'], [250, 196, C.sun, 'data center']];
        const L = [[0, 1], [1, 2], [0, 3], [3, 4], [2, 4], [1, 4], [1, 3]];
        return svg(`
          ${L.map(([a, b], i) => flow(`M${N[a][0]} ${N[a][1]} L ${N[b][0]} ${N[b][1]}`, { color: C.ink2, dur: 1.6 + (i % 3) * .3, dots: 1, delay: .4 + i * .12, width: 2, r: 3.6 })).join('')}
          ${N.map(([x, y, c, t], i) => `${at(x, y, blob(c, 30), { d: i * .12 })}${pill(x, y + 44, t, { bg: c === C.sun ? '#B97C0B' : c, size: 10, d: .2 + i * .12 })}`).join('')}
        `, { label: 'Five separate networks, a home ISP, a company, a university, a mobile network and a data center, linked into one internet' });
      },
    },
    {
      tag: 'Careful',
      title: 'Next door is not the same network',
      body: `<p>Your neighbour’s laptop may be five metres away, but it is on <b>their</b> LAN, not yours.</p>
             <p>When you send them a photo, it usually leaves through your router, travels through your ISP’s network (and maybe theirs) and comes back in through their router. Being close in the real world does not put you on the same network.</p>`,
      key: 'Same street, different LANs: data goes the long way round.',
      scene: () => svg(`${ground(234)}
        ${area(10, 118, 150, 118, 'YOUR LAN', { color: C.sky, fill: C.sky2, size: 9.5 })}${at(24, 160, house(C.sky), { s: 1.05 })}${at(98, 190, router(), { s: .7, d: .2 })}
        ${area(200, 118, 150, 118, 'NEIGHBOUR’S LAN', { color: C.coral, fill: C.coral2, size: 9.5 })}${at(276, 160, house(C.coral), { s: 1.05, d: .1 })}${at(210, 190, router({ color: C.coral }), { s: .7, d: .3 })}
        ${at(140, 18, datacenter(), { s: .62, d: .3 })}${pill(180, 76, 'ISP network', { bg: C.ink, size: 10, d: .5 })}
        ${flow('M142 204 C 170 200, 166 120, 164 58', { color: C.mint, dur: 1.4, dots: 1, delay: .7 })}
        ${flow('M196 58 C 194 120, 190 200, 212 204', { color: C.mint, dur: 1.4, dots: 1, delay: 1.4 })}
        ${pill(62, 96, 'only 5 m apart', { bg: '#fff', fg: C.ink2, size: 10, d: 1 })}
      `, { label: 'Two neighbouring homes on separate LANs; data between them goes up through the ISP network and back down' }),
    },
    {
      tag: 'Recap',
      title: 'Three sizes of network',
      body: `<ul><li><b>LAN</b>: one place, by cable or Wi-Fi.</li><li><b>WAN</b>: joins far-apart LANs, often over rented links.</li><li><b>ISP</b>: the company that connects your LAN to the internet.</li><li><b>Internet</b>: many independent networks, linked.</li></ul>`,
      scene: () => svg(`${ground(232)}
        ${at(26, 164, house(C.sky), { s: 1 })}${at(140, 154, switchBox(), { s: .9, d: .2 })}${at(152, 108, router(), { s: .9, d: .3 })}
        ${at(300, 166, globe(30), { anim: 'fadein', d: .4 })}
        ${flow('M86 190 C 110 186, 124 176, 146 168', { color: C.sky, dur: 1, dots: 2, delay: .5 })}${flow('M220 150 C 240 150, 254 156, 268 162', { color: C.lilac, dur: 1, dots: 2, delay: .7 })}
        ${at(232, 38, nimbus(), { s: .95, anim: 'float', d: .8 })}${at(46, 84, check(), { s: 1.2, d: 1 })}${txt(78, 101, 'LAN → ISP → world', { size: 11, color: C.ink2, anchor: 'start', d: 1 })}
      `, { label: 'Recap: a home, a switch and router, and the globe, linked in a chain' }),
    },
  ],
  quiz: [
    { q: 'A laptop and a printer in the same office are plugged into the same switch. What are they on?', options: ['A WAN', 'A LAN', 'Only the internet', 'Nothing: printers can’t join networks'], answer: 1, why: 'Devices in one place joined by a [[switch]] form a [[LAN|lan]].' },
    { q: 'A hospital wants its two buildings in different cities to share one private network. What does it need?', options: ['A longer Wi-Fi antenna', 'A bigger switch', 'A WAN link between the two sites', 'A new printer'], answer: 2, why: 'A [[WAN|wan]] joins LANs that are far apart, often over links rented from a telecom company.' },
    { q: 'Your home broadband stops working. Whose network connects your home router to the rest of the internet?', options: ['Your ISP’s', 'Your phone maker’s', 'Your neighbour’s', 'The IETF’s'], answer: 0, why: 'The [[ISP|isp]] provides the link from your home to other networks.' },
    { q: 'You send a photo to your neighbour’s laptop next door. Which path is most likely?', options: ['Straight through the wall by radio', 'Through your router, out to the ISP network and back in through their router', 'It can’t be sent at all', 'Through a satellite every time'], answer: 1, why: 'Separate homes are separate LANs, so the data usually goes out through the providers and back in.' },
  ],
  recap: 'A <b>LAN</b> joins devices in one place, a <b>WAN</b> joins far-apart places, and your <b>ISP</b> connects your LAN to the <b>internet</b>: a network of networks.',
  sources: [
    { label: 'Cisco: What is a LAN?', url: 'https://www.cisco.com/site/us/en/learn/topics/networking/what-is-a-lan-local-area-network.html' },
    { label: 'Cisco: What is a WAN?', url: 'https://www.cisco.com/site/us/en/learn/topics/networking/what-is-a-wan-wide-area-network.html' },
    { label: 'Cisco: What is a router?', url: 'https://www.cisco.com/site/us/en/learn/topics/small-business/what-is-a-router.html' },
    { label: 'IETF: Introduction to the IETF', url: 'https://www.ietf.org/about/introduction/' },
  ],
};
