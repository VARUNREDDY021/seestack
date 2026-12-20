import { svg, at, C, server, laptop, phone, flow, bubble, pill, txt, nimbus, shadow, panel, ground, cross } from '../art.js';

// ---- local pieces ----
const router = () => `${shadow(48, 22, 30)}
  <path d="M9 9 l-4 -9 M35 9 l4 -9" stroke="${C.ink2}" stroke-width="2.6" stroke-linecap="round"/>
  <rect x="0" y="8" width="44" height="20" rx="6" fill="${C.ink2}"/>
  ${[0, 1, 2, 3].map((i) => `<circle cx="${10 + i * 8}" cy="18" r="2" fill="${i % 2 ? C.sky : C.mint}" class="blink" style="--d:${i * 0.2}s"/>`).join('')}`;

const net = (color, label) => `<circle r="36" fill="${color}" opacity=".14"/>
  <circle r="36" fill="none" stroke="${color}" stroke-width="2" stroke-dasharray="5 5"/>
  <circle cx="-14" cy="-10" r="5" fill="${color}"/><circle cx="12" cy="-14" r="5" fill="${color}"/><circle cx="4" cy="12" r="5" fill="${color}"/>
  <path d="M-14 -10 L12 -14 L4 12 Z" fill="none" stroke="${color}" stroke-width="1.6"/>
  <text y="52" text-anchor="middle" font-size="10" stroke="#EEF1FF" stroke-width="4" stroke-linejoin="round" paint-order="stroke" font-weight="700" fill="${C.ink}" font-family="DM Sans, sans-serif">${label}</text>`;

const envelope = (to) => `<rect x="0" y="0" width="70" height="40" rx="5" fill="#fff" stroke="${C.sky}" stroke-width="2"/>
  <path d="M0 4 L35 24 L70 4" fill="none" stroke="${C.sky}" stroke-width="2"/>
  <text x="35" y="52" text-anchor="middle" font-size="9" font-weight="700" fill="${C.ink}" font-family="monospace">${to}</text>`;

const packetBox = (n, color) => `<rect width="20" height="20" rx="5" fill="${color}"/><text x="10" y="14" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" font-family="DM Sans, sans-serif">${n}</text>`;

export default {
  id: 'how-computers-talk',
  title: 'How computers talk',
  steps: [
    {
      tag: 'Story',
      title: 'How does your phone find the server?',
      body: `<p>You type <b>example.com</b> and press Go. Somewhere in the world, one server out of millions has that website.</p>
             <p>How does your phone know <b>which</b> one, and how does the data get there? Let’s follow the journey.</p>`,
      key: 'Data needs a road and an address.',
      scene: () => svg(`${ground()}
        ${at(36, 140, phone({ content: `<text x="16" y="30" text-anchor="middle" font-size="3.9" font-weight="700" fill="${C.ink}" font-family="monospace">example.com</text>` }), { s: 1.3 })}
        ${[[200, 50], [250, 120], [300, 60], [190, 140], [290, 150]].map(([x, y], i) => at(x, y, server({ led: i === 2 ? C.sun : C.mint }), { s: .62, d: .15 * i })).join('')}
        ${pill(318, 40, 'which one?', { bg: C.coral, d: .9 })}
        ${at(96, 34, nimbus({ mood: 'worried' }), { s: .9, anim: 'float', d: .5 })}
      `, { label: 'A phone wondering which of many servers has example.com' }),
    },
    {
      tag: 'Big idea',
      title: 'A network = computers joined together',
      body: `<p>When devices are connected so they can send data to each other, they form a <b>[[network]]</b>.</p>
             <p>Your home Wi-Fi is a small network. A box called a <b>[[router]]</b> connects your phone, laptop and TV, and links your home to the outside world.</p>`,
      key: 'Connected devices = a network.',
      scene: () => svg(`${ground()}
        ${panel(40, 28, 280, 190, { fill: '#fff', stroke: '#D5DCF7', r: 26, dash: true })}
        ${txt(180, 50, 'Your home network', { size: 12, color: C.muted })}
        ${at(158, 112, router(), { s: 1.1, d: .2 })}
        ${flow('M90 160 Q 120 140 160 132', { color: C.sky, dur: 1.4 })}
        ${flow('M270 160 Q 240 140 205 132', { color: C.coral, dur: 1.6 })}
        ${flow('M180 90 L 180 112', { color: C.mint, dur: 1.2 })}
        ${at(58, 150, laptop(), { s: .75, d: .3 })}
        ${at(258, 146, phone(), { s: .85, d: .4 })}
        ${at(162, 64, `<rect width="36" height="24" rx="3" fill="${C.ink}"/><rect x="3" y="3" width="30" height="16" rx="1.5" fill="${C.lilac2}"/><rect x="14" y="24" width="8" height="4" fill="${C.ink}"/>`, { d: .5 })}
        ${pill(180, 168, 'Router', { bg: C.ink, d: .6 })}
      `, { label: 'A home network: laptop, phone and TV connected through a router' }),
    },
    {
      tag: 'Big idea',
      title: 'The internet is a network of networks',
      body: `<p>Your home network connects to your internet provider’s network. That connects to other providers, companies, universities and data centers, across the whole planet.</p>
             <p>The <b>[[internet]]</b> is all of these separate networks agreeing to pass data along for each other.</p>`,
      key: 'Internet = many networks, linked together.',
      scene: () => svg(`
        ${flow('M80 80 L 180 130', { color: C.sky, dur: 1.6 })}
        ${flow('M180 130 L 290 80', { color: C.coral, dur: 1.8 })}
        ${flow('M180 130 L 110 200', { color: C.mint, dur: 1.5 })}
        ${flow('M180 130 L 270 200', { color: C.lilac, dur: 1.7 })}
        ${flow('M80 80 L 290 80', { color: C.sun, dur: 2.2 })}
        ${at(80, 72, net(C.coral, 'Home'), { d: 0 })}
        ${at(290, 72, net(C.sky, 'Company'), { d: .15 })}
        ${at(180, 124, net(C.ink2, 'Internet provider'), { d: .3 })}
        ${at(108, 188, net(C.mint, 'University'), { s: .8, d: .45 })}
        ${at(272, 188, net(C.lilac, 'Data center'), { s: .8, d: .6 })}
      `, { label: 'Five networks linked together to form the internet' }),
    },
    {
      tag: 'Big idea',
      title: 'Every device gets an address',
      body: `<p>Letters need a postal address. Data needs one too. Each device on a network gets an <b>[[ip address|ip-address]]</b>, a number like <b>203.0.113.10</b>.</p>
             <p>Every chunk of data carries the address it’s going to and the address it came from, so replies can find their way back.</p>`,
      key: 'IP address = the postal address of a device.',
      scene: () => svg(`${ground()}
        ${at(30, 140, phone(), { s: 1.1 })}
        ${pill(12, 222, 'From: 198.51.100.7', { bg: C.coral, size: 9, align: 'start', d: .2 })}
        ${at(118, 70, envelope('To: 203.0.113.10'), { anim: 'rise', d: .4 })}
        ${flow('M78 170 C 140 170, 200 160, 258 150', { color: C.sky, dur: 1.6, delay: .6 })}
        ${at(262, 110, server({ led: C.sun }), { s: 1.05, d: .3 })}
        ${pill(286, 92, '203.0.113.10', { bg: C.ink, size: 10, d: .7 })}
      `, { label: 'An envelope addressed to the server’s IP address' }),
    },
    {
      tag: 'Big idea',
      title: 'DNS: the internet’s contacts app',
      body: `<p>Nobody remembers numbers like 203.0.113.10. We remember names like <b>example.com</b>.</p>
             <p><b>[[dns]]</b> works like the contacts app on your phone: you look up a name and get the number. Your device asks a DNS server, gets the IP address, then connects.</p>
             <p>Answers are saved for a while (cached), so the next visit is quicker.</p>`,
      key: 'DNS turns names into IP addresses.',
      scene: () => svg(`${ground()}
        ${at(26, 130, phone(), { s: 1.1 })}
        ${flow('M70 150 Q 125 110 172 110', { color: C.sky, dur: 1.4, dots: 1 })}
        ${bubble(46, 70, ['Who is', 'example.com?'], { w: 92, d: .2, bg: C.sky2 })}
        ${panel(172, 40, 180, 120, { fill: '#fff', stroke: C.sky, r: 16, anim: 'pop', d: .3 })}
        ${txt(262, 62, 'DNS contacts', { size: 12, d: .4, head: true })}
        ${['example.com', 'shop.example', 'games.example'].map((n, i) => `
          <g class="rise" style="--d:${.5 + i * .15}s"><rect x="182" y="${74 + i * 26}" width="160" height="20" rx="6" fill="${i === 0 ? C.sun2 : C.sky2}"/>
          <text x="188" y="${88 + i * 26}" font-size="8.5" font-weight="700" fill="${C.ink}" font-family="DM Sans, sans-serif">${n}</text>
          <text x="336" y="${88 + i * 26}" text-anchor="end" font-size="8" font-weight="700" fill="${C.ink2}" font-family="monospace">${['203.0.113.10', '198.51.100.20', '192.0.2.44'][i]}</text></g>`).join('')}
        ${flow('M200 150 Q 140 190 76 170', { color: C.mint, dur: 1.4, dots: 1, delay: .8 })}
        ${pill(150, 206, 'It’s 203.0.113.10', { bg: C.mint, d: 1.1 })}
      `, { label: 'A DNS lookup: example.com becomes 203.0.113.10' }),
    },
    {
      tag: 'Big idea',
      title: 'Data travels in small packets',
      body: `<p>A photo or video is too big to send in one piece. It’s chopped into many small chunks called <b>[[packets|packet]]</b>, each labelled with addresses and a number.</p>
             <p>Packets can take <b>different routes</b> and arrive out of order. The receiver puts them back together using the numbers.</p>`,
      key: 'Big data → small numbered packets → rebuilt at the end.',
      scene: () => svg(`
        ${panel(18, 92, 64, 64, { fill: C.coral, stroke: C.coral, r: 10, anim: 'pop' })}
        ${txt(50, 176, 'Photo', { size: 11 })}
        ${flow('M90 124 C 140 60, 220 60, 270 110', { color: C.sky, dur: 2, dots: 2 })}
        ${flow('M90 124 C 140 190, 220 190, 270 136', { color: C.lilac, dur: 2.4, dots: 2, delay: .3 })}
        ${at(130, 64, packetBox(1, C.coral), { d: .3 })}${at(160, 52, packetBox(3, C.coral), { d: .4 })}
        ${at(140, 170, packetBox(2, C.coral), { d: .5 })}${at(176, 176, packetBox(4, C.coral), { d: .6 })}
        ${txt(180, 36, 'route A', { size: 10, color: C.sky })}${txt(180, 220, 'route B', { size: 10, color: C.lilac })}
        <g transform="translate(278 92)"><g class="pop" style="--d:1.2s">
          <rect width="64" height="64" rx="10" fill="${C.coral}"/>
          <path d="M32 0 V64 M0 32 H64" stroke="#fff" stroke-width="2" stroke-dasharray="3 3"/>
          ${[1, 2, 3, 4].map((n, i) => `<text x="${16 + (i % 2) * 32}" y="${22 + Math.floor(i / 2) * 32}" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" font-family="DM Sans, sans-serif">${n}</text>`).join('')}
        </g></g>
        ${txt(310, 176, 'Rebuilt', { size: 11, d: 1.3 })}
      `, { label: 'A photo split into four packets that take two routes and are rebuilt' }),
    },
    {
      tag: 'Fact',
      title: 'Routers pass packets hop by hop',
      body: `<p>No single machine knows the whole road. Each <b>[[router]]</b> just looks at a packet’s address and sends it one step (a “hop”) closer.</p>
             <p>A packet to a far-away server might pass through many routers in a fraction of a second. Like a parcel moving from sorting centre to sorting centre.</p>`,
      key: 'Each router only picks the next step.',
      scene: () => svg(`${ground()}
        ${flow('M70 170 L 110 130 L 170 160 L 230 120 L 290 140', { color: C.sky, dur: 2.4, dots: 3 })}
        ${at(26, 140, phone(), { s: 1 })}
        ${at(88, 112, router(), { d: .2 })}${at(148, 142, router(), { d: .35 })}${at(208, 102, router(), { d: .5 })}
        ${at(286, 108, server(), { s: .9, d: .65 })}
        ${pill(110, 100, 'hop 1', { bg: C.ink2, size: 10, d: .3 })}
        ${pill(170, 196, 'hop 2', { bg: C.ink2, size: 10, d: .45 })}
        ${pill(230, 90, 'hop 3', { bg: C.ink2, size: 10, d: .6 })}
      `, { label: 'A packet passing through three routers to reach a server' }),
    },
    {
      tag: 'Fact',
      title: 'Most data crosses oceans by cable',
      body: `<p>Surprise: when data travels between continents, it mostly goes through <b>[[undersea cables|undersea-cable]]</b> lying on the sea floor, not through satellites.</p>
             <p>Inside are thin glass fibres that carry data as pulses of light. Hundreds of these cables link the world, including several that land in India.</p>`,
      key: 'The internet between continents is mostly cables under the sea.',
      scene: () => svg(`
        <rect x="0" y="120" width="360" height="140" fill="#CFE0FF" class="fadein"/>
        <path d="M0 110 Q 40 96 82 112 L 96 128 L 0 128z" fill="${C.mint}" fill-opacity=".85" class="rise"/>
        <path d="M360 108 Q 320 94 276 112 L 262 128 L 360 128z" fill="${C.mint}" fill-opacity=".85" class="rise" style="--d:.1s"/>
        <path d="M0 250 Q 180 226 360 250 V260 H0z" fill="#B7CCF5"/>
        ${flow('M88 124 C 120 230, 240 230, 270 124', { color: C.sun, dur: 2.2, dots: 3, width: 3.6, dashed: false })}
        ${pill(180, 212, 'fibre-optic cable on the sea floor', { bg: C.ink, size: 10, d: .6 })}
        ${at(30, 74, server(), { s: .7, d: .2 })}${at(300, 74, server({ led: C.sun }), { s: .7, d: .3 })}
        ${at(168, 22, `<rect x="0" y="6" width="22" height="14" rx="3" fill="${C.steel3}"/><rect x="-18" y="9" width="16" height="8" fill="${C.sky}"/><rect x="24" y="9" width="16" height="8" fill="${C.sky}"/>`, { anim: 'float', d: .4 })}
        ${at(196, 22, cross(), { s: .7, d: .8 })}
        ${txt(182, 62, 'not mostly satellites', { size: 10, color: C.muted, d: .9 })}
      `, { label: 'Two coasts linked by a fibre-optic cable on the sea floor' }),
    },
    {
      tag: 'Recap',
      title: 'The whole journey',
      body: `<ul><li>Devices join into <b>networks</b>; the <b>internet</b> is a network of networks.</li>
        <li>Every device has an <b>IP address</b>. <b>DNS</b> turns names into those addresses.</li>
        <li>Data moves as <b>packets</b>, forwarded hop by hop by <b>routers</b>, often through <b>undersea cables</b>.</li></ul>
        <p>Now you know how a client reaches a server. Next: what it takes to <b>own</b> those servers yourself.</p>`,
      scene: () => svg(`${ground()}
        ${at(22, 140, phone(), { s: 1 })}
        ${pill(70, 110, '1 · DNS lookup', { bg: C.sky, size: 10, d: .2 })}
        ${pill(170, 80, '2 · packets', { bg: C.coral, size: 10, d: .4 })}
        ${pill(258, 110, '3 · routers', { bg: C.ink2, size: 10, d: .6 })}
        ${flow('M64 160 C 120 130, 220 130, 286 150', { color: C.sky, dur: 1.8, dots: 3 })}
        ${at(286, 126, server(), { s: .9, d: .3 })}
        ${at(140, 160, nimbus({ mood: 'wink' }), { s: .9, anim: 'float', d: .8 })}
      `, { label: 'Recap of the journey from phone to server' }),
    },
  ],
  quiz: [
    { q: 'What does DNS do?', options: ['Speeds up your Wi-Fi', 'Turns names like example.com into IP addresses', 'Stores your photos', 'Blocks viruses'], answer: 1, why: '[[dns]] is like a contacts app: you give it a name, it gives back the number (IP address).' },
    { q: 'Why is a big file split into packets?', options: ['To make it smaller in total', 'So small chunks can travel separately and be rebuilt at the end', 'Because servers can’t read big files', 'To hide it from routers'], answer: 1, why: 'Small numbered [[packets|packet]] can travel (even by different routes) and be put back in order by the receiver.' },
    { q: 'How does most data travel between continents?', options: ['Satellites', 'Radio towers', 'Undersea fibre-optic cables', 'Mobile phone towers'], answer: 2, why: 'Most intercontinental data runs through [[undersea cables|undersea-cable]] that carry light through glass fibres.' },
    { q: 'What is an IP address most like?', options: ['A password', 'A postal address', 'A file name', 'A phone’s brand'], answer: 1, why: 'An [[ip address|ip-address]] tells data where to go, just like an address on a letter.' },
  ],
  recap: 'Devices find each other with <b>IP addresses</b> (looked up by <b>DNS</b>), and data travels as <b>packets</b> passed router to router, often across the sea floor.',
  sources: [
    { label: 'MDN Web Docs: How does the Internet work?', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work' },
    { label: 'MDN Web Docs: What is a domain name?', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name' },
    { label: 'IETF RFC 1034: Domain names, concepts and facilities', url: 'https://www.rfc-editor.org/rfc/rfc1034' },
    { label: 'TeleGeography: Submarine cable FAQs', url: 'https://www2.telegeography.com/submarine-cable-faqs-frequently-asked-questions' },
  ],
};
