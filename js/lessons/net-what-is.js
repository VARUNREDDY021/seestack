import { svg, at, C, server, laptop, phone, person, globe, check, cross, flow, pill, txt, bubble, nimbus, ground, shadow, panel } from '../art.js';
import { router, packet, envelope, wifi, doc, robot } from '../art2.js';
import { tx, widget, pills, press, good, note } from '../kit.js';
import { lit, round, tone, glow } from '../light.js';

// ---- local pieces (flat fills; light.js shades them) ----
/** Little house, ~56 x 52. */
const house = (c = C.coral) => `${shadow(60, 28, 52)}
  <rect x="7" y="20" width="42" height="32" rx="4" fill="${lit('#F4F6FF')}"/>
  <path d="M1 24 L28 3 L55 24" fill="none" stroke="${tone(c, -8)}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M28 6 L52 24 H4z" fill="${round(c)}"/>
  <rect x="13" y="29" width="11" height="9" rx="2" fill="${lit(C.sun2)}"/><rect x="11" y="27" width="15" height="13" rx="4" fill="${glow(C.sun, 0.35)}"/>
  <rect x="31" y="33" width="11" height="19" rx="2.5" fill="${lit(C.ink2)}"/><circle cx="39" cy="43" r="1" fill="${C.sun}"/>`;
/** Photo card, ~60 x 46. */
const photo = (w = 60, h = 46) => `${shadow(w, w / 2, h + 1)}<rect width="${w}" height="${h}" rx="6" fill="#fff" stroke="#CDD5F2" stroke-width="1.2"/>
  <rect x="4" y="4" width="${w - 8}" height="${h - 8}" rx="3.5" fill="${lit(C.sky2)}"/>
  <circle cx="${w * 0.72}" cy="${h * 0.3}" r="${h * 0.11}" fill="${C.sun}"/>
  <path d="M4 ${h - 4} L${w * 0.33} ${h * 0.42} L${w * 0.55} ${h * 0.68} L${w * 0.7} ${h * 0.52} L${w - 4} ${h - 4}z" fill="${C.mint}"/>`;
/** Coil of cable, ~56 x 30. */
const cable = (c = C.sky) => `<path d="M2 22 C14 -2, 26 30, 38 8 S 52 6, 54 16" fill="none" stroke="${tone(c, -14)}" stroke-width="5" stroke-linecap="round"/><path d="M2 22 C14 -2, 26 30, 38 8 S 52 6, 54 16" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/>
  <rect x="-6" y="17" width="12" height="11" rx="2.5" fill="${round(C.steel2)}"/><rect x="50" y="12" width="12" height="11" rx="2.5" fill="${round(C.steel2)}"/>`;

export default {
  id: 'net-what-is',
  title: 'What is a network?',
  steps: [
    {
      tag: 'Story',
      title: 'A street that swaps letters',
      body: `<p>Picture a street where every house can send letters to every other house. There are roads between them and everyone agrees how to write an address.</p>
             <p>A computer <b>[[network]]</b> is the same idea. The houses are <b>devices</b>, the roads are <b>links</b> and the letters are <b>data</b>.</p>`,
      key: 'A network is devices that can send data to each other.',
      scene: () => svg(`${ground(234)}
        ${pill(62, 28, 'house = device', { bg: C.sky, size: 10 })}${pill(180, 28, 'road = link', { bg: C.mint, size: 10, d: .15 })}${pill(298, 28, 'letter = data', { bg: C.coral, size: 10, d: .3 })}
        ${[C.coral, C.sky, C.lilac, C.mint].map((c, i) => at(10 + i * 88, 164, house(c), { s: 1.05, d: .2 + i * .12 })).join('')}
        ${flow('M40 162 Q 84 92 128 162', { color: C.coral, dur: 1.6, dots: 1, delay: .7 })}
        ${flow('M128 162 Q 172 92 216 162', { color: C.sky, dur: 1.6, dots: 1, delay: .9 })}
        ${flow('M216 162 Q 260 92 304 162', { color: C.lilac, dur: 1.6, dots: 1, delay: 1.1 })}
        ${flow('M40 162 C 90 52, 260 52, 304 162', { color: C.mint, dur: 2.4, dots: 1, delay: 1.3 })}
        ${at(162, 64, envelope(), { d: 1, anim: 'float' })}
      `, { label: 'Four houses on a street with letters travelling between them along glowing roads' }),
    },
    {
      tag: 'Big idea',
      title: 'Three ingredients',
      body: `<p>Every network, from two phones to the whole [[internet]], needs three things:</p>
             <ul><li><b>Devices</b>: phones, laptops, printers, [[servers|server]].</li><li><b>Links</b>: cables or radio waves such as Wi-Fi.</li><li><b>Rules</b> everyone follows, called <b>[[protocols|protocol]]</b>.</li></ul>`,
      key: 'Devices + links + shared rules = a network.',
      scene: () => svg(`
        ${[[C.sky, 'Devices'], [C.mint, 'Links'], [C.lilac, 'Rules']].map(([c, t], i) => `${panel(12 + i * 116, 26, 104, 196, { fill: '#fff', stroke: '#D5DCF7', r: 18, d: i * .2 })}
          <rect x="${12 + i * 116}" y="26" width="104" height="8" rx="4" fill="${c}" class="fadein" style="--d:${i * .2}s"/>
          ${pill(64 + i * 116, 196, t, { bg: c, size: 12, d: .3 + i * .2 })}`).join('')}
        ${at(26, 58, laptop(), { s: 1, d: .3 })}${at(48, 116, phone(), { s: .95, d: .45 })}
        ${at(140, 60, cable(C.sky), { s: 1.3, d: .6 })}${at(156, 116, wifi(C.mint), { s: 1.3, d: .75 })}
        ${at(254, 64, doc({ accent: C.lilac, lines: 5 }), { s: 1.35, d: .9 })}
        ${txt(296, 152, 'same for all', { size: 10, color: C.muted, d: 1.1 })}
      `, { label: 'Three panels: devices (a laptop and a phone), links (a cable and Wi-Fi waves) and rules (a rule book)' }),
    },
    {
      tag: 'Big idea',
      title: 'Data travels in packets',
      body: `<p>A photo is not sent in one piece. It is cut into many small chunks called <b>[[packets|packet]]</b>. Each packet carries a label saying where it is going and where it came from.</p>
             <p>The packets travel separately and the receiver puts them back together.</p>`,
      key: 'Big data is split into small labelled packets.',
      scene: () => svg(`
        ${at(14, 94, photo(70, 54), { d: 0 })}${txt(49, 172, 'your photo', { size: 10.5, color: C.ink2, d: .2 })}
        ${pill(180, 34, 'cut into packets', { bg: C.ink, size: 10.5, d: .3 })}
        ${[0, 1, 2, 3].map((i) => flow(`M92 ${88 + i * 22} C 150 ${70 + i * 30}, 210 ${70 + i * 30}, 266 ${88 + i * 22}`, { color: [C.sky, C.coral, C.mint, C.lilac][i], dur: 1.6 + i * .15, dots: 1, delay: .5 + i * .2 })).join('')}
        ${[0, 1, 2, 3].map((i) => at(166, 64 + i * 34, packet({ color: [C.sky, C.coral, C.mint, C.lilac][i], label: String(i + 1) }), { s: 1.3, d: .5 + i * .15 })).join('')}
        <g class="pop" style="--d:1.2s"><g transform="translate(272 92)">
          ${[0, 1, 2, 3].map((i) => `<g transform="translate(${(i % 2) * 37} ${Math.floor(i / 2) * 28})"><rect width="35" height="26" rx="4" fill="${lit([C.sky, C.coral, C.mint, C.lilac][i])}"/>${tx(17.5, 17.5, String(i + 1), { size: 11, color: '#fff', weight: 800 })}</g>`).join('')}
        </g></g>
        ${txt(308, 172, 'rebuilt', { size: 10.5, color: C.ink2, d: 1.4 })}
        ${at(286, 186, check(), { d: 1.6 })}
      `, { label: 'A photo is cut into four numbered packets that travel separately and are put back together on the right' }),
    },
    {
      tag: 'Try it',
      title: 'How many packets?',
      body: `<p>On a normal wired home network (Ethernet), one packet can carry at most <b>1,500 bytes</b>. Pick something to send and see how many packets it needs.</p>`,
      key: 'Bigger things are split into more packets.',
      mount(el) {
        const T = { msg: ['a 200-byte text', 200], pic: ['a 3 MB photo', 3e6], song: ['a 10 MB song', 1e7] };
        let sel = 'pic';
        const paint = widget(el, {
          view: '0 0 360 210', label: 'Number of 1,500-byte packets needed for a chosen file',
          controls: pills([['msg', 'Short text'], ['pic', 'Photo'], ['song', 'Song']], sel),
        }, (sv, ro) => {
          const [name, bytes] = T[sel], n = Math.ceil(bytes / 1500), per = Math.ceil(n / 200), dots = Math.ceil(n / per);
          const cols = 20;
          sv.innerHTML = `${tx(180, 26, name, { size: 15, weight: 800 })}
            <rect x="34" y="40" width="292" height="144" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>
            ${Array.from({ length: dots }, (_, i) => `<rect x="${46 + (i % cols) * 13.6}" y="${52 + Math.floor(i / cols) * 12.6}" width="10" height="9" rx="2.5" fill="${[C.sky, C.mint, C.lilac, C.coral][i % 4]}" class="pop" style="--d:${(i * 0.004).toFixed(3)}s"/>`).join('')}
            ${tx(180, 202, per > 1 ? `each square = ${per.toLocaleString('en-US')} packets` : 'each square = 1 packet', { size: 11, color: C.muted })}`;
          ro.innerHTML = n === 1 ? good('Fits in a single packet') : good(`At least ${n.toLocaleString('en-US')} packets`) + note(' plus room for address labels');
          press(el, sel);
        });
        el.onclick = (e) => { const b = e.target.closest('[data-v]'); if (b) { sel = b.dataset.v; paint(); } };
      },
    },
    {
      tag: 'Big idea',
      title: 'Rules everyone shares',
      body: `<p>A phone from one company can talk to a laptop from another because both follow the same <b>[[protocols|protocol]]</b>.</p>
             <p>Many of the internet’s core protocols are written by the <b>[[IETF|ietf]]</b>, an open group of engineers, and published as free documents called <b>[[RFCs|rfc]]</b>. Makers choose to follow them, and that is why their devices work together.</p>`,
      key: 'Same rules, so different devices understand each other.',
      scene: () => svg(`${ground(236)}
        ${at(36, 128, robot({ color: C.sky }), { s: 1.35, d: .1 })}${pill(68, 222, 'maker A', { bg: C.sky, size: 10, d: .3 })}
        ${at(260, 128, robot({ color: C.coral, mood: 'happy' }), { s: 1.35, d: .25 })}${pill(292, 222, 'maker B', { bg: C.coral, size: 10, d: .4 })}
        ${at(152, 44, doc({ accent: C.lilac, lines: 5, label: 'RFC' }), { s: 1.4, d: .5 })}
        ${pill(180, 26, 'one shared rule book', { bg: C.lilac, size: 10.5, d: .6 })}
        ${flow('M106 170 C 150 140, 210 140, 254 170', { color: C.mint, dur: 1.4, dots: 2, delay: .9 })}
        ${flow('M254 186 C 210 214, 150 214, 106 186', { color: C.sun, dur: 1.4, dots: 2, delay: 1.2 })}
      `, { label: 'Two robots from different makers exchange data because both follow one shared rule book, an RFC' }),
    },
    {
      tag: 'Big idea',
      title: 'Asking and answering',
      body: `<p>Most conversations on a network have two roles. A <b>[[client]]</b> asks for something. A <b>[[server]]</b> answers.</p>
             <p>When you open a video app, your phone is the client. A computer in a [[data center|data-center]] is the server that sends the video back, packet by packet.</p>`,
      key: 'Clients ask, servers answer.',
      scene: () => svg(`${ground(232)}
        ${at(40, 150, phone(), { s: 1.3 })}${pill(61, 236, 'client', { bg: C.sky, size: 10.5, d: .2 })}
        ${[0, 1].map((i) => at(262 + i * 48, 136, server({ led: i ? C.sky : C.mint }), { s: 1.1, d: .2 + i * .12 })).join('')}${pill(310, 232, 'server', { bg: C.lilac, size: 10.5, d: .4 })}
        ${bubble(18, 40, ['Send me', 'the video, please'], { w: 128, d: .5, tail: 'bl' })}
        ${bubble(206, 40, ['Here it is,', 'packet by packet'], { w: 128, d: 1.1, tail: 'br' })}
        ${flow('M90 166 C 150 140, 200 140, 256 162', { color: C.sky, dur: 1.3, dots: 1, delay: .8 })}
        ${flow('M256 186 C 200 210, 150 210, 90 192', { color: C.mint, dur: 1.1, dots: 3, delay: 1.3 })}
      `, { label: 'A phone, the client, asks two servers for a video; the servers send packets back' }),
    },
    {
      tag: 'Careful',
      title: 'Wi-Fi is not the internet',
      body: `<p>Full Wi-Fi bars only mean your phone is well connected to your <b>[[router]]</b>. The router has its own, separate link to the internet.</p>
             <p>If that second link is down, your phone still shows Wi-Fi, but no website loads. Wi-Fi is one link in the chain, not the whole chain.</p>`,
      key: 'Wi-Fi connects you to the router, not straight to the internet.',
      scene: () => svg(`${ground(234)}
        ${at(26, 150, phone(), { s: 1.3 })}${at(30, 100, wifi(C.sky), { s: 1.1, d: .2 })}
        ${flow('M76 186 L 138 186', { color: C.mint, dur: .9, dots: 2, delay: .3 })}
        ${at(142, 158, router(), { s: 1.15, d: .2 })}
        <path d="M222 186 H252" stroke="${C.coral}" stroke-width="3" stroke-dasharray="5 5" stroke-linecap="round" class="fadein" style="--d:.6s"/><path d="M262 186 H286" stroke="${C.coral}" stroke-width="3" stroke-dasharray="5 5" stroke-linecap="round" class="fadein" style="--d:.6s"/>
        ${at(244, 174, cross(), { d: .8 })}
        ${at(318, 178, globe(26), { anim: 'fadein', d: .4 })}
        ${pill(110, 60, 'Wi-Fi: connected', { bg: C.mint, size: 10.5, d: .9 })}${at(170, 49, check(), { s: .95, d: 1 })}
        ${pill(272, 106, 'internet: no link', { bg: C.coral, size: 10.5, d: 1.1 })}
      `, { label: 'A phone is connected to the router by Wi-Fi, but the router’s link to the internet is broken' }),
    },
    {
      tag: 'Recap',
      title: 'Your first network words',
      body: `<ul><li>A <b>network</b> is devices joined by links, following shared rules.</li><li>Data travels in small <b>packets</b>.</li><li><b>Protocols</b> are the shared rules.</li><li><b>Clients</b> ask, <b>servers</b> answer.</li></ul>
             <p>Next: the difference between your home network and the internet.</p>`,
      scene: () => svg(`${ground(232)}
        ${at(144, 150, router(), { s: 1.15 })}
        ${at(24, 162, laptop(), { s: .95, d: .2 })}${at(286, 148, phone(), { s: 1.1, d: .3 })}${at(168, 52, nimbus({ mood: 'happy' }), { s: 1, anim: 'float', d: .6 })}
        ${flow('M98 186 L 140 182', { color: C.sky, dur: .9, dots: 2, delay: .5 })}${flow('M220 182 L 280 182', { color: C.coral, dur: .9, dots: 2, delay: .7 })}
        ${at(54, 74, packet({ color: C.mint, label: '1' }), { s: 1.3, anim: 'float', d: .8 })}${at(96, 108, packet({ color: C.lilac, label: '2' }), { s: 1.3, anim: 'float', d: 1 })}
        ${at(266, 86, envelope(), { anim: 'float', d: 1.1 })}
      `, { label: 'Recap: a laptop and a phone send packets through a router, with Nimbus smiling above' }),
    },
  ],
  quiz: [
    { q: 'You send a 3 MB photo over a home Ethernet network. How does it travel?', options: ['As one big piece', 'Squeezed into a single packet', 'Split into many packets that are rebuilt at the other end', 'One letter of the file at a time'], answer: 2, why: 'One Ethernet packet carries at most 1,500 bytes, so a 3 MB photo needs thousands of [[packets|packet]].' },
    { q: 'Your phone shows full Wi-Fi bars, but no website loads. What is the most likely reason?', options: ['The router’s link to the internet is down', 'Websites close at night', 'Wi-Fi bars measure internet speed', 'The phone needs a bigger screen'], answer: 0, why: 'Wi-Fi only links your phone to the [[router]]. The router needs its own working link to the internet.' },
    { q: 'Why can a phone from one company send a file to a laptop from another company?', options: ['All devices are secretly made in one factory', 'The router rewrites everything into its own brand', 'Phones and laptops never talk to each other', 'Both follow the same published protocols'], answer: 3, why: 'Shared [[protocols|protocol]], published as [[RFCs|rfc]], let any maker’s device understand any other.' },
    { q: 'Which of these is a network?', options: ['A laptop with every cable and radio switched off', 'A phone and a printer on the same Wi-Fi, sending data to each other', 'A calculator', 'A paper notebook'], answer: 1, why: 'A [[network]] needs devices plus links that let them send data to each other.' },
  ],
  recap: 'A <b>network</b> is devices joined by links that follow shared rules called <b>protocols</b>. Data moves in small <b>packets</b>, and <b>clients</b> ask while <b>servers</b> answer.',
  sources: [
    { label: 'Cisco: What is a LAN?', url: 'https://www.cisco.com/site/us/en/learn/topics/networking/what-is-a-lan-local-area-network.html' },
    { label: 'IETF: Introduction to the IETF', url: 'https://www.ietf.org/about/introduction/' },
    { label: 'RFC 791: Internet Protocol (datagrams and their headers)', url: 'https://www.rfc-editor.org/rfc/rfc791' },
    { label: 'RFC 894: IP over Ethernet (1,500-byte maximum)', url: 'https://www.rfc-editor.org/rfc/rfc894' },
  ],
};
