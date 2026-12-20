import { svg, at, C, server, laptop, person, check, cross, warn, lock, flow, pill, txt, nimbus, ground, drawLine, bubble } from '../art.js';
import { packet, terminal, doc, shield, token } from '../art2.js';
import { tx, card, widget, note, good, versus, pills, press } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
const mono = (x, y, s, { size = 10, color = C.ink, anchor = 'start', weight = 600 } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${color}" ${MONO}>${s}</text>`;

// Magnifying glass, ~50 x 50.
const lens = (c = C.lilac) => `<circle cx="20" cy="20" r="17" fill="#fff" fill-opacity=".35" stroke="${c}" stroke-width="5"/><path d="M8 13 a13 13 0 0 1 8 -7" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/><path d="M33 33 L48 48" stroke="${C.ink2}" stroke-width="7" stroke-linecap="round"/>`;

// Funnel, ~56 x 60.
const funnel = (c = C.sun) => `<path d="M0 2 H56 L36 34 V58 H20 V34z" fill="${c}" stroke="#D08E10" stroke-width="1.4" stroke-linejoin="round"/><path d="M6 6 H50" stroke="#fff" stroke-opacity=".6" stroke-width="1.6" stroke-linecap="round"/>`;

// Wireshark-style row colours (light, by protocol).
const ROW = { DNS: '#DCEBFF', TCP: '#EAE4FF', TLS: '#E2F7EE', ARP: '#FFF1C9', HTTP: '#DFF5E8' };

// The packets in the filter game.
const PK = [
  [1, '192.168.1.20', '192.168.1.1', 'DNS', 53, 'query'],
  [2, '192.168.1.1', '192.168.1.20', 'DNS', 53, 'answer'],
  [3, '192.168.1.20', '203.0.113.10', 'TCP', 443, 'SYN'],
  [4, '203.0.113.10', '192.168.1.20', 'TCP', 443, 'SYN, ACK'],
  [5, '192.168.1.20', '203.0.113.10', 'TCP', 443, 'ACK'],
  [6, '192.168.1.20', '203.0.113.10', 'TLS', 443, 'Client Hello'],
  [7, '192.168.1.31', '192.168.1.1', 'DNS', 53, 'query'],
  [8, '192.168.1.1', '192.168.1.31', 'DNS', 53, 'answer'],
  [9, '(router)', 'broadcast', 'ARP', 0, 'Who has .31?'],
  [10, '192.168.1.31', '198.51.100.7', 'TCP', 80, 'SYN'],
];
const FILTERS = [
  ['', () => true, 'No filter: every captured packet is listed.'],
  ['dns', (p) => p[3] === 'DNS', 'Only DNS lookups and answers.'],
  ['tcp.port == 443', (p) => p[4] === 443, 'TLS rides on TCP, so its packets match too.'],
  ['ip.addr == 192.168.1.31', (p) => p[1] === '192.168.1.31' || p[2] === '192.168.1.31', 'ARP isn’t IP, so the “Who has .31?” row doesn’t match.'],
  ['arp', (p) => p[3] === 'ARP', 'ARP asks which device owns an IP address.'],
];

export default {
  id: 'net-packet-capture',
  title: 'Seeing packets: capture and Wireshark',
  steps: [
    {
      tag: 'Story',
      title: 'The traffic counter',
      body: `<p>Town planners sometimes put a person by a busy road with a clipboard. They don’t stop the cars. They only write down what passes: when, which way, what kind.</p>
             <p>A <b>[[packet capture|packet-capture]]</b> does that for a network. It copies each packet passing your network card, so you can study the traffic later.</p>`,
      key: 'Capture copies packets; it doesn’t change or stop them.',
      scene: () => svg(`${ground()}
        ${at(12, 160, laptop(), { s: .9 })}${at(300, 140, server(), { s: 1, d: .1 })}
        ${flow('M84 192 L 296 192', { color: C.sky, dur: 1.8, dots: 3, delay: .3 })}
        ${at(156, 94, person({ color: C.lilac }), { s: 1.3, d: .3 })}${at(196, 124, doc({ lines: 4, accent: C.lilac }), { s: .7, d: .5 })}
        ${at(110, 108, lens(), { s: .8, d: .6, anim: 'float' })}
        ${bubble(200, 30, ['I only write', 'down what passes'], { w: 126, d: .8 })}
        ${pill(190, 226, 'traffic keeps moving', { bg: C.mint, size: 10, d: 1.1 })}
      `, { label: 'A person with a clipboard and magnifier watches packets flow from a laptop to a server without stopping them' }),
    },
    {
      tag: 'Big idea',
      title: 'What a capture holds',
      body: `<p>Each captured packet is saved with a <b>timestamp</b>, where it came from, where it went, its protocol and size. Tools save this in a <b>[[pcap file|pcap]]</b>, which other tools can open.</p>
             <p>On a switched office network, your computer usually sees only its own traffic plus broadcasts. The switch doesn’t send you other people’s packets.</p>`,
      key: 'A capture is a timed list of copied packets, saved as pcap.',
      scene: () => svg(`
        ${flow('M10 52 L 350 52', { color: C.ink2, dur: 2.6, dots: 2, width: 2 })}
        ${[['DNS', C.sky], ['DNS', C.sky], ['TCP', C.lilac]].map(([l, c], i) => `${at(58 + i * 90, 38, packet({ color: c, label: l }), { s: 1.3, d: .2 + i * .2 })}${drawLine(`M${77 + i * 90} 70 V102`, { color: c, width: 2, len: 40, d: .6 + i * .2 })}`).join('')}
        ${pill(312, 84, 'capture file', { bg: C.ink, size: 10, d: .9 })}
        <g class="rise" style="--d:.8s"><rect x="14" y="104" width="332" height="128" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/>
        ${[['No.', 22], ['Time', 46], ['Source', 102], ['Destination', 196], ['Proto', 292]].map(([h, x]) => tx(x, 124, h, { size: 10, anchor: 'start', color: C.muted, weight: 800 })).join('')}
        ${[['1', '0.000', '192.168.1.20', '192.168.1.1', 'DNS', ROW.DNS], ['2', '0.031', '192.168.1.1', '192.168.1.20', 'DNS', ROW.DNS], ['3', '0.040', '192.168.1.20', '203.0.113.10', 'TCP', ROW.TCP]].map((r, i) => `<rect x="20" y="${132 + i * 30}" width="320" height="24" rx="6" fill="${r[5]}"/>${mono(26, 148 + i * 30, r[0], { size: 10 })}${mono(46, 148 + i * 30, r[1], { size: 10 })}${mono(102, 148 + i * 30, r[2], { size: 10 })}${mono(196, 148 + i * 30, r[3], { size: 10 })}${mono(292, 148 + i * 30, r[4], { size: 10, weight: 800 })}`).join('')}</g>
      `, { label: 'Packets on a wire are copied into a table with number, time, source, destination and protocol' }),
    },
    {
      tag: 'Big idea',
      title: 'tcpdump: capture in a terminal',
      body: `<p><b>[[tcpdump|tcpdump]]</b> is a command-line capture tool. Reading packets from a network card usually needs admin rights, hence <code>sudo</code>.</p>
             <ul><li><code>sudo tcpdump -D</code> lists the cards you can capture on.</li>
             <li><code>sudo tcpdump -i eth0 -n -c 2 port 53</code> shows two DNS packets, with numbers instead of names.</li>
             <li><code>sudo tcpdump -i eth0 -w office.pcap</code> saves to a file to open later.</li></ul>`,
      key: '-i picks the card, -n skips name lookups, -c stops, -w saves.',
      scene: () => svg(`
        ${at(10, 12, terminal([
          '$ sudo tcpdump -i eth0 -n -c 2 port 53',
          ['IP 192.168.1.20.50112 > 192.168.1.1.53:', '#9FB2FF'],
          ['  4021+ A? printer.office.lan. (36)', '#DCE2FF'],
          ['IP 192.168.1.1.53 > 192.168.1.20.50112:', '#9FB2FF'],
          ['  4021* 1/0/0 A 192.168.1.50 (52)', '#5BE3B5'],
          '$ sudo tcpdump -i eth0 -w office.pcap',
        ], { w: 340, h: 158, size: 10, title: 'tcpdump' }), { anim: 'rise' })}
        ${pill(64, 196, '-i: which card', { bg: C.sky, size: 10, d: 1.4 })}${pill(180, 196, '-n: numbers only', { bg: C.lilac, size: 10, d: 1.5 })}${pill(296, 196, '-w: save a file', { bg: C.mint, size: 10, d: 1.6 })}
        ${pill(122, 230, '-c 2: stop after 2', { bg: C.ink2, size: 10, d: 1.7 })}${pill(244, 230, 'port 53: only DNS', { bg: C.coral, size: 10, d: 1.8 })}
      `, { label: 'A terminal running tcpdump shows a DNS question and answer, then a command that saves to a file' }),
    },
    {
      tag: 'Big idea',
      title: 'Wireshark: three panes',
      body: `<p><b>[[Wireshark|wireshark]]</b> is a free, open-source packet analyser with windows. It can capture, or open files from tcpdump.</p>
             <ul><li><b>Packet list</b>: one row per packet (time, source, destination, protocol…).</li><li><b>Details</b>: the chosen packet unfolded layer by layer.</li><li><b>Bytes</b>: the raw data in hex.</li></ul>
             <p>It only watches. It doesn’t change traffic, and it isn’t an alarm system.</p>`,
      key: 'List, details, bytes: from overview to the raw data.',
      scene: () => svg(`
        <g class="rise"><rect x="10" y="12" width="258" height="236" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/>
        <path d="M10 26 a14 14 0 0 1 14 -14 h230 a14 14 0 0 1 14 14 v8 h-258z" fill="${C.steel}"/>${[0, 1, 2].map((i) => `<circle cx="${24 + i * 11}" cy="23" r="3.4" fill="${[C.coral, C.sun, C.mint][i]}"/>`).join('')}
        <rect x="18" y="40" width="242" height="18" rx="6" fill="#E8FBF5" stroke="${C.mint}" stroke-width="1.2"/>${mono(26, 53, 'ip.addr == 203.0.113.10', { size: 10, color: '#0B6B54', weight: 700 })}
        ${[['192.168.1.20', '203.0.113.10', 'TCP', ROW.TCP], ['203.0.113.10', '192.168.1.20', 'TCP', ROW.TCP], ['192.168.1.20', '203.0.113.10', 'HTTP', C.sky], ['203.0.113.10', '192.168.1.20', 'HTTP', ROW.HTTP]].map((r, i) => `<rect x="18" y="${64 + i * 16}" width="242" height="14" rx="3" fill="${r[3]}"/>${mono(22, 75 + i * 16, r[0], { size: 9.5, color: i === 2 ? '#fff' : C.ink })}${mono(104, 75 + i * 16, r[1], { size: 9.5, color: i === 2 ? '#fff' : C.ink })}${mono(190, 75 + i * 16, r[2], { size: 9.5, weight: 800, color: i === 2 ? '#fff' : C.ink })}`).join('')}
        <path d="M18 134 H260" stroke="#D5DCF7" stroke-width="1.4"/>
        ${['Ethernet II', 'Internet Protocol Version 4', 'Transmission Control Protocol', 'Hypertext Transfer Protocol'].map((t, i) => `<path d="M${22 + (i === 3 ? 0 : 0)} ${143 + i * 15} l6 3.5 l-6 3.5z" fill="${i === 3 ? C.sky : C.muted}"/>${tx(34, 150 + i * 15, t, { size: 10, anchor: 'start', color: i === 3 ? '#2448B8' : C.ink2, weight: i === 3 ? 800 : 600 })}`).join('')}
        <path d="M18 204 H260" stroke="#D5DCF7" stroke-width="1.4"/>
        ${mono(22, 220, '0000  00 1a 2b 3c 4d 5e 00 1f', { size: 9.5, color: C.ink2 })}${mono(22, 236, '0010  00 3c 1c 46 40 00 40 06', { size: 9.5, color: C.ink2 })}</g>
        ${pill(314, 96, 'packet list', { bg: C.lilac, size: 10, d: .6 })}${drawLine('M272 96 H262', { color: C.lilac, width: 2, len: 20, d: .6 })}
        ${pill(314, 168, 'details', { bg: C.sky, size: 10, d: .8 })}
        ${pill(314, 226, 'raw bytes', { bg: C.ink2, size: 10, d: 1 })}
        ${at(302, 14, shield(C.mint), { s: .7, d: 1.2 })}${txt(314, 62, 'watch only', { size: 10, color: '#0B7A60', d: 1.3 })}
      `, { label: 'A Wireshark-style window with a filter bar, a packet list, a details tree of layers and raw bytes' }),
    },
    {
      tag: 'Try it',
      title: 'Display filters',
      body: `<p>A busy capture has thousands of rows. A <b>[[display filter|display-filter]]</b> shows only the ones you ask for. Try each filter and watch the list.</p>`,
      key: 'Filters hide rows. The packets are still in the file.',
      mount(el) {
        let f = 0;
        const paint = widget(el, {
          view: '0 0 360 236', label: 'A list of ten captured packets that a display filter narrows down',
          controls: pills(FILTERS.map((x, i) => [String(i), x[0] || 'no filter']), '0'),
        }, (sv, ro) => {
          const [ftext, fn, why] = FILTERS[f];
          const shown = PK.filter(fn);
          let o = `<rect x="6" y="4" width="348" height="24" rx="8" fill="${ftext ? '#E8FBF5' : '#fff'}" stroke="${ftext ? C.mint : '#D5DCF7'}" stroke-width="1.4"/>${mono(16, 21, ftext || 'Apply a display filter…', { size: 11, color: ftext ? '#0B6B54' : C.muted, weight: 700 })}`;
          o += [['No.', 10], ['Source', 32], ['Destination', 120], ['Proto', 208], ['Info', 250]].map(([h, x]) => tx(x, 44, h, { size: 10.5, anchor: 'start', color: C.muted, weight: 800 })).join('');
          o += shown.map((p, i) => { const y = 50 + i * 18; return `<rect x="6" y="${y}" width="348" height="16" rx="4" fill="${ROW[p[3]]}"/>${mono(12, y + 12, String(p[0]), { size: 10.5 })}${mono(32, y + 12, p[1], { size: 10.5 })}${mono(120, y + 12, p[2], { size: 10.5 })}${mono(208, y + 12, p[3], { size: 10.5, weight: 800 })}${tx(250, y + 12, p[5], { size: 10.5, anchor: 'start', color: C.ink2, weight: 600 })}`; }).join('');
          sv.innerHTML = o;
          ro.innerHTML = (shown.length === PK.length ? note(`Showing all ${PK.length} packets`) : good(`Showing ${shown.length} of ${PK.length}`)) + note(why);
          press(el, String(f));
        });
        el.onclick = (e) => { const b = e.target.closest('[data-v]'); if (b) { f = +b.dataset.v; paint(); } };
      },
    },
    {
      tag: 'Fact',
      title: 'Two kinds of filter',
      body: `<ul><li>A <b>[[capture filter|capture-filter]]</b> decides what gets saved at all. It uses the same language as tcpdump, such as <code>port 53</code>. Anything else is never recorded.</li>
             <li>A <b>display filter</b> works after capture, such as <code>dns</code>. It only hides rows, so you can change it any time.</li></ul>
             <p>Capture filters keep files small. Display filters keep your options open.</p>`,
      key: 'Capture filter: before saving. Display filter: only what you see.',
      scene: () => svg(`
        ${[[C.sky, 76], [C.coral, 106], [C.mint, 136]].map(([c, y], i) => at(12, y, packet({ color: c }), { s: 1, d: .1 + i * .1 })).join('')}
        ${flow('M46 116 L 92 116', { color: C.ink2, dur: .8, dots: 1, delay: .3 })}
        ${at(94, 88, funnel(), { d: .3 })}${pill(122, 70, 'capture filter', { bg: C.sun, fg: C.ink, size: 10, d: .4 })}${token(90, 156, 'port 53', { color: '#D08E10', d: .5, size: 10.5 })}
        ${flow('M152 116 L 184 116', { color: C.mint, dur: .8, dots: 1, delay: .7 })}
        ${at(186, 92, doc({ lines: 3, accent: C.mint }), { d: .7 })}${txt(206, 158, '.pcap file', { size: 10, color: C.ink2, d: .8 })}
        ${flow('M232 116 L 262 116', { color: C.mint, dur: .8, dots: 1, delay: 1 })}
        ${at(266, 92, lens(), { d: 1 })}${pill(296, 70, 'display filter', { bg: C.lilac, size: 10, d: 1.1 })}${token(272, 156, 'dns', { color: C.lilac, d: 1.2, size: 10.5 })}
        ${card(12, 194, 164, 52, { title: 'Before saving', lines: ['the rest is never kept'], d: 1.3, size: 12 })}
        ${card(184, 194, 164, 52, { title: 'After saving', lines: ['only hides rows'], d: 1.4, size: 12 })}
      `, { label: 'Mixed packets pass a capture filter funnel into a pcap file, then a display filter lens shows a subset' }),
    },
    {
      tag: 'Big idea',
      title: 'What encryption hides',
      body: `<p>Most traffic today is encrypted with TLS, as in HTTPS. A capture still shows the <b>envelope</b>: addresses, ports, timing and sizes.</p>
             <p>The <b>letter inside</b> (the page, the password, the message) appears only as scrambled bytes. That’s why captures are great for “who talked to whom, and how fast?” and poor for reading content.</p>`,
      key: 'Captures show the envelope; TLS hides the letter.',
      scene: () => svg(`
        ${pill(104, 34, 'visible', { bg: C.mint, size: 10.5, d: .2 })}${pill(256, 34, 'hidden', { bg: C.ink, size: 10.5, d: .3 })}
        <g class="rise" style="--d:.1s"><rect x="24" y="52" width="312" height="140" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/>
        <path d="M184 52 h136 a16 16 0 0 1 16 16 v108 a16 16 0 0 1 -16 16 h-136z" fill="${C.steel}"/>
        ${[['from', '192.168.1.20'], ['to', '203.0.113.10'], ['port', '443'], ['size', '1,250 bytes']].map(([k, v], i) => `${tx(38, 82 + i * 28, k, { size: 10.5, anchor: 'start', color: C.muted })}${mono(76, 82 + i * 28, v, { size: 10.5, weight: 700 })}`).join('')}
        ${['9f 3a c1 7e 08 b2', 'e4 51 0d 9c 2f 77', 'a8 13 6b f0 c5 4e'].map((t, i) => mono(206, 86 + i * 22, t, { size: 10.5, color: '#7D86C7' })).join('')}</g>
        ${at(248, 142, lock(C.sun), { s: 1.1, d: .8 })}
        ${txt(180, 224, 'HTTPS hides the content, not the envelope', { size: 11, color: C.ink2, d: 1 })}
      `, { label: 'A packet split in two: addresses, port and size are readable; the content is scrambled and locked' }),
    },
    {
      tag: 'Careful',
      title: 'Only capture where you’re allowed',
      body: `<p>Captures can hold private things: who visits what, and anything sent without encryption. Only capture on <b>your own devices and networks</b>, or with <b>clear permission</b> from the owner, ideally in writing.</p>
             <p>Reading other people’s traffic without consent can also break the law. In the US, for example, the Wiretap Act forbids intercepting others’ communications. Keep capture files safe and delete them when done.</p>`,
      key: 'Your network, or written permission. Nothing else.',
      scene: () => svg(versus(
        { title: 'Fine', color: C.mint, icon: `<g transform="translate(3 -2)">${shield(C.mint)}</g>`, lines: ['your own devices', 'your home lab', 'a work task you', 'were asked to do'] },
        { title: 'Not without OK', color: C.coral, icon: `<g transform="translate(7 4) scale(1.1)">${warn()}</g>`, lines: ['café or school Wi-Fi', 'a neighbour’s network', 'other people’s', 'devices'] },
        { y: 20, h: 214 }), { label: 'Fine: your own devices, your lab, an assigned work task. Not without permission: café, school or neighbour networks' }),
    },
    {
      tag: 'Recap',
      title: 'Seeing the invisible',
      body: `<ul><li>A <b>capture</b> copies packets with times; files are <b>pcap</b>.</li><li><b>tcpdump</b> in a terminal, <b>Wireshark</b> with windows.</li><li><b>Capture filters</b> decide what’s saved; <b>display filters</b> only hide.</li><li>Encryption hides content. Capture only with <b>permission</b>.</li></ul>`,
      scene: () => svg(`${ground()}
        ${at(18, 116, nimbus({ mood: 'happy' }), { s: 1.05, anim: 'float' })}
        ${[[C.sky, 'DNS'], [C.lilac, 'TCP'], [C.mint, 'TLS'], [C.sun, 'ARP']].map(([c, l], i) => at(132 + i * 52, 118, packet({ color: c, label: l }), { s: 1.4, d: .2 + i * .12 })).join('')}
        ${at(176, 40, lens(), { s: 1.3, d: .8, anim: 'float' })}
        ${pill(150, 206, 'capture', { bg: C.sky, size: 10.5, d: 1 })}${pill(226, 206, 'filter', { bg: C.lilac, size: 10.5, d: 1.1 })}${pill(306, 206, 'permission', { bg: C.mint, size: 10.5, d: 1.2 })}
      `, { label: 'Recap: Nimbus beside a row of packets under a magnifying glass' }),
    },
  ],
  quiz: [
    { q: 'You type the display filter dns and only 4 of 1,000 rows remain. What happened to the rest?', options: ['They were deleted from the file', 'They are still in the file, only hidden', 'They were sent again', 'They were encrypted'], answer: 1, why: 'A [[display filter|display-filter]] changes what you see, not what was captured.' },
    { q: 'You capture on your laptop in an office with switches. Why don’t you see a colleague’s web traffic?', options: ['Their traffic was lost', 'Wireshark is broken', 'The switch sends their packets only to their port', 'You need a faster laptop'], answer: 2, why: 'A switch forwards packets only towards the right device. You see your own traffic plus broadcasts.' },
    { q: 'You open a capture of an HTTPS visit. What can you still read?', options: ['The password typed', 'The page text', 'Nothing at all', 'Addresses, ports and sizes'], answer: 3, why: 'TLS encrypts the content, but the IP and TCP “envelope” stays readable.' },
    { q: 'A friend asks you to capture the café Wi-Fi “just to see”. What should you do?', options: ['Say no: you don’t have the owner’s permission', 'Capture for only five minutes', 'Use -n so it’s anonymous', 'Do it quietly'], answer: 0, why: 'Only capture networks you own or are clearly allowed to. Other people’s traffic is private, and intercepting it can be illegal.' },
  ],
  recap: 'A <b>packet capture</b> copies traffic into a <b>pcap</b> file. Use <b>tcpdump</b> or <b>Wireshark</b>, narrow it with <b>capture</b> and <b>display filters</b>, and only capture where you have <b>permission</b>.',
  sources: [
    { label: 'tcpdump.org: tcpdump(1) manual page', url: 'https://www.tcpdump.org/manpages/tcpdump.1.html' },
    { label: 'Wireshark User’s Guide: Introduction', url: 'https://www.wireshark.org/docs/wsug_html_chunked/ChapterIntroduction.html' },
    { label: 'Wireshark User’s Guide: Building display filter expressions', url: 'https://www.wireshark.org/docs/wsug_html_chunked/ChWorkBuildDisplayFilterSection.html' },
    { label: 'Wireshark Wiki: Capture setup on Ethernet (switched networks)', url: 'https://wiki.wireshark.org/CaptureSetup/Ethernet' },
    { label: 'US Code 18 § 2511 (Cornell LII): Interception of communications', url: 'https://www.law.cornell.edu/uscode/text/18/2511' },
  ],
};
