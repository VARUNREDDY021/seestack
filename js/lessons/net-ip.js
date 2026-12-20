import { svg, at, C, laptop, phone, globe, check, cross, flow, pill, txt, nimbus, ground, shadow } from '../art.js';
import { router, envelope, terminal } from '../art2.js';
import { area, tx, widget, pills, press, good, bad, note, F } from '../kit.js';
import { lit, round, tone, glow, ball } from '../light.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
const mono = (x, y, s, { size = 12, color = C.ink, anchor = 'middle', weight = 800 } = {}) => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${color}" ${MONO}>${s}</text>`;

/** Little house, ~56 x 52. */
const house = (c = C.coral) => `${shadow(60, 28, 52)}
  <rect x="7" y="20" width="42" height="32" rx="4" fill="${lit('#F4F6FF')}"/>
  <path d="M1 24 L28 3 L55 24" fill="none" stroke="${tone(c, -8)}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M28 6 L52 24 H4z" fill="${round(c)}"/>
  <rect x="13" y="29" width="11" height="9" rx="2" fill="${lit(C.sun2)}"/><rect x="11" y="27" width="15" height="13" rx="4" fill="${glow(C.sun, 0.35)}"/>
  <rect x="31" y="33" width="11" height="19" rx="2.5" fill="${lit(C.ink2)}"/><circle cx="39" cy="43" r="1" fill="${C.sun}"/>`;
/** Address tag on a string, centred on x. */
const tag = (x, y, s, { c = C.sky, d = 0, size = 10.5 } = {}) => {
  const w = Math.round(s.length * size * 0.62 + 16);
  return `<g transform="translate(${x - w / 2} ${y})"><g class="pop" style="--d:${d}s"><rect width="${w}" height="${size + 10}" rx="6" fill="#fff" stroke="${c}" stroke-width="1.8"/><rect width="5" height="${size + 10}" rx="2.5" fill="${c}"/>${mono(w / 2 + 2, size + 4, s, { size, color: tone(c, -24) })}</g></g>`;
};
/** Big envelope with To / From lines, ~230 x 130. */
const bigLetter = () => `${shadow(230, 115, 132)}<rect width="230" height="128" rx="10" fill="${lit('#FFFFFF')}" stroke="#CBD3F1" stroke-width="1.6"/>
  <path d="M4 6 L115 70 L226 6" fill="none" stroke="#D3DAF3" stroke-width="2" stroke-linejoin="round"/>
  <rect x="180" y="12" width="36" height="40" rx="4" fill="${lit(C.coral2)}" stroke="${C.coral}" stroke-width="1.6" stroke-dasharray="3 2"/><circle cx="198" cy="32" r="9" fill="${ball(C.coral)}"/>`;

export default {
  id: 'net-ip',
  title: 'IP addresses',
  steps: [
    {
      tag: 'Story',
      title: 'Every letter needs an address',
      body: `<p>A letter without an address goes nowhere. A good letter has two: <b>to</b> on the front and <b>from</b> on the back, so a reply can find its way home.</p>
             <p>On a network, the address is an <b>[[IP address|ip-address]]</b>. Every [[packet]] carries two of them: where it is going and where it came from.</p>`,
      key: 'Every packet carries a “to” and a “from” IP address.',
      scene: () => svg(`${ground(236)}
        ${at(64, 40, bigLetter(), { d: 0 })}
        ${txt(86, 92, 'TO', { size: 10, color: C.muted, anchor: 'start', d: .3 })}${tag(150, 98, '198.51.100.24', { c: C.coral, d: .4, size: 12 })}
        ${txt(86, 136, 'FROM', { size: 10, color: C.muted, anchor: 'start', d: .5 })}${tag(150, 142, '192.168.1.20', { c: C.sky, d: .6, size: 12 })}
        ${at(16, 184, phone(), { s: .85, d: .7 })}${at(310, 172, globe(22), { anim: 'fadein', d: .8 })}
        ${flow('M50 206 C 120 230, 220 230, 290 190', { color: C.mint, dur: 1.6, dots: 2, delay: 1 })}
        ${txt(180, 30, 'example addresses', { size: 10, color: C.muted, d: .9 })}
      `, { label: 'A big envelope labelled to 198.51.100.24 and from 192.168.1.20, travelling from a phone to the world' }),
    },
    {
      tag: 'Big idea',
      title: 'Four numbers, 32 bits',
      body: `<p>The classic kind, <b>[[IPv4|ipv4]]</b>, is written as four numbers separated by dots, like <code>192.168.1.20</code>.</p>
             <p>Each number is stored in 8 bits (eight on/off switches), so it can only go from <b>0 to 255</b>. Four of them make <b>32 bits</b> in total.</p>`,
      key: 'IPv4 = four numbers from 0 to 255 = 32 bits.',
      scene: () => svg(`
        ${['192', '168', '1', '20'].map((n, i) => `<g transform="translate(${18 + i * 84} 62)"><g class="rise" style="--d:${(i * .15).toFixed(2)}s">
          <rect width="72" height="70" rx="16" fill="${round([C.sky, C.mint, C.lilac, C.coral][i])}"/><path d="M12 2 H60" stroke="#fff" stroke-opacity=".45" stroke-width="1.4" stroke-linecap="round"/>
          <text x="36" y="45" text-anchor="middle" font-size="26" font-weight="800" fill="#fff" font-family="Bricolage Grotesque, sans-serif">${n}</text></g></g>
          ${i < 3 ? `<circle cx="${96 + i * 84}" cy="122" r="4.5" fill="${C.ink}" class="pop" style="--d:${(.1 + i * .15).toFixed(2)}s"/>` : ''}
          ${txt(54 + i * 84, 156, '8 bits', { size: 11, color: C.ink2, d: .5 + i * .1 })}${txt(54 + i * 84, 172, '0 to 255', { size: 10, color: C.muted, d: .6 + i * .1 })}`).join('')}
        <path d="M18 190 v8 H342 v-8" fill="none" stroke="${C.ink2}" stroke-width="2" stroke-linecap="round" class="draw" style="--len:360;--d:.9s"/>
        ${pill(180, 216, '32 bits in total', { bg: C.ink, size: 11.5, d: 1.2 })}
        ${txt(180, 36, 'one IPv4 address', { size: 12, color: C.ink2, d: .2 })}
      `, { label: 'The address 192.168.1.20 as four coloured tiles; each part is 8 bits from 0 to 255, 32 bits in total' }),
    },
    {
      tag: 'Try it',
      title: 'Why 255 is the top',
      body: `<p>One part of an address is 8 switches. Each switch is worth double the one to its right. Slide the number and watch which switches turn on.</p>`,
      key: 'All 8 switches on = 128+64+32+16+8+4+2+1 = 255.',
      mount(el) {
        let n = 168;
        const paint = widget(el, {
          view: '0 0 360 190', label: 'Eight on/off switches showing one part of an IP address in binary',
          controls: '<div class="w-ctrl"><label for="ipn">Number</label><input id="ipn" type="range" min="0" max="255" value="168"/><b id="ipv">168</b></div>',
        }, (sv, ro) => {
          const bits = [...Array(8)].map((_, i) => (n >> (7 - i)) & 1);
          sv.innerHTML = `${tx(180, 30, `192.${n}.1.20`, { size: 22, weight: 800 })}
            ${bits.map((b, i) => { const x = 20 + i * 41; return `<rect x="${x}" y="58" width="34" height="56" rx="10" fill="${b ? C.mint : '#fff'}" stroke="${b ? C.mint : '#CBD3F1'}" stroke-width="2"/>
              ${b ? `<circle cx="${x + 17}" cy="86" r="14" fill="${glow(C.mint, 0.5)}"/>` : ''}
              ${tx(x + 17, 92, String(b), { size: 18, weight: 800, color: b ? '#fff' : '#B7BEDF' })}
              ${tx(x + 17, 136, String(2 ** (7 - i)), { size: 11.5, color: b ? '#0B6B54' : C.muted })}`; }).join('')}
            ${tx(180, 168, bits.some(Boolean) ? bits.map((b, i) => (b ? 2 ** (7 - i) : 0)).filter(Boolean).join(' + ') + ` = ${n}` : '0: every switch off', { size: 12.5, color: C.ink2 })}`;
          ro.innerHTML = n === 255 ? good('255: every switch is on. There is no room for 256.') : note(`${n} uses ${bits.filter(Boolean).length} of the 8 switches`);
        });
        const r = el.querySelector('#ipn');
        r.oninput = () => { n = +r.value; el.querySelector('#ipv').textContent = n; paint(); };
      },
    },
    {
      tag: 'Big idea',
      title: 'Street and house number',
      body: `<p>An IP address has two parts, like a street name and a house number. The first part names the <b>network</b>. The last part names the <b>device</b> on it.</p>
             <p>In many home networks, every device shares the first three numbers, such as <code>192.168.1</code>, and only the last number differs. (Where the split falls can change: see the Subnets lesson later.)</p>`,
      key: 'Network part + device part.',
      scene: () => svg(`
        ${area(14, 16, 332, 226, 'ONE HOME NETWORK', { color: C.sky, fo: .5 })}
        ${[[laptop(), 36, 58, '20'], [phone(), 168, 50, '21'], [laptop({ screen: C.mint2 }), 254, 58, '30']].map(([art, x, y, last], i) => {
          const cx = [74, 184, 292][i];
          return `${at(x, y, art, { s: i === 1 ? 1 : .95, d: i * .15 })}
            <g class="pop" style="--d:${(.4 + i * .15).toFixed(2)}s"><rect x="${cx - 52}" y="128" width="104" height="26" rx="8" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>
            <rect x="${cx - 49}" y="131" width="67" height="20" rx="5" fill="${C.sky2}"/>
            ${mono(cx - 16, 145, '192.168.1.', { size: 10.5, color: '#2448B8' })}<rect x="${cx + 21}" y="131" width="28" height="20" rx="5" fill="${C.coral2}"/>${mono(cx + 35, 145, last, { size: 10.5, color: '#B5321E' })}</g>`;
        }).join('')}
        ${pill(120, 190, 'same street: 192.168.1', { bg: C.sky, size: 10.5, d: .9 })}${pill(282, 190, 'house: 20, 21, 30', { bg: C.coral, size: 10.5, d: 1.1 })}
        ${txt(180, 226, 'network part + device part', { size: 11, color: C.ink2, d: 1.3 })}
      `, { label: 'Three devices on one home network share 192.168.1 and differ only in the last number: 20, 21 and 30' }),
    },
    {
      tag: 'Big idea',
      title: 'Private and public addresses',
      body: `<p>Three ranges are set aside as <b>[[private addresses|private-ip]]</b> for use inside homes and companies: <code>10.x.x.x</code>, <code>172.16.x.x</code> to <code>172.31.x.x</code>, and <code>192.168.x.x</code>. Millions of networks reuse them, so they only mean something inside their own network.</p>
             <p>To reach the internet, your [[router]] uses a <b>[[public address|public-ip]]</b> from your ISP and shares it with all your devices (a trick called NAT, covered later).</p>`,
      key: 'Private inside, one public address outside.',
      scene: () => svg(`${ground(236)}
        ${area(10, 26, 196, 206, 'PRIVATE: INSIDE YOUR HOME', { color: C.sky, fill: C.sky2, size: 9.5 })}
        ${at(22, 56, laptop(), { s: .8, d: .1 })}${tag(54, 104, '192.168.1.20', { c: C.sky, d: .3, size: 9.5 })}
        ${at(122, 50, phone(), { s: .8, d: .2 })}${tag(146, 104, '192.168.1.21', { c: C.sky, d: .4, size: 9.5 })}
        ${at(76, 158, router(), { s: .95, d: .3 })}${tag(106, 206, '192.168.1.1', { c: C.sky, d: .5, size: 9.5 })}
        ${flow('M56 132 C 70 150, 86 160, 96 170', { color: C.sky, dur: 1, dots: 1, delay: .6 })}${flow('M140 132 C 130 150, 120 160, 114 170', { color: C.sky, dur: 1, dots: 1, delay: .7 })}
        ${flow('M146 180 C 200 180, 230 160, 270 150', { color: C.mint, dur: 1.2, dots: 2, delay: .9 })}
        ${tag(272, 186, '203.0.113.7', { c: C.mint, d: 1, size: 10 })}${txt(278, 226, 'public, from your ISP', { size: 10, color: '#0B7A60', d: 1.1 })}
        ${at(302, 120, globe(32), { anim: 'fadein', d: .6 })}${pill(302, 62, 'internet', { bg: C.lilac, size: 10, d: .8 })}
      `, { label: 'Devices inside a home have private 192.168 addresses; the router faces the internet with one public address' }),
    },
    {
      tag: 'Try it',
      title: 'Where does this address live?',
      body: `<p>Tap an address. Is it private, public, or something special?</p>`,
      key: 'Private ranges stay at home; 127.0.0.1 is always “this device”.',
      mount(el) {
        const A = {
          '192.168.1.20': ['home', 'Private (192.168.x.x): only meaningful inside one local network'],
          '10.0.0.5': ['home', 'Private (10.x.x.x): popular in offices and clouds'],
          '172.20.3.4': ['home', 'Private: 172.16.x.x to 172.31.x.x is the third private range'],
          '8.8.8.8': ['net', 'Public: unique on the whole internet, so it can be reached from anywhere'],
          '127.0.0.1': ['self', 'Loopback: it always means “this same device”; data never leaves it'],
        };
        let sel = '192.168.1.20';
        const paint = widget(el, {
          view: '0 0 360 200', label: 'Shows whether a chosen IP address is private, public or loopback',
          controls: pills(Object.keys(A).map((k) => [k, k]), sel),
        }, (sv, ro) => {
          const [where, msg] = A[sel];
          const hl = (k) => (where === k ? 1 : 0.35);
          sv.innerHTML = `
            <g opacity="${hl('home')}"><rect x="12" y="34" width="150" height="150" rx="16" fill="${C.sky2}" stroke="${C.sky}" stroke-width="2" stroke-dasharray="6 5"/>${tx(87, 54, 'inside one home', { size: 11, color: '#2448B8' })}<g transform="translate(59 80)">${house(C.sky)}</g></g>
            <g opacity="${hl('net')}"><rect x="198" y="34" width="150" height="150" rx="16" fill="${C.mint2}" stroke="${C.mint}" stroke-width="2" stroke-dasharray="6 5"/>${tx(273, 54, 'the whole internet', { size: 11, color: '#0B6B54' })}<g transform="translate(273 118)">${globe(30)}</g></g>
            ${where === 'self' ? `<rect x="104" y="40" width="152" height="140" rx="18" fill="#fff" stroke="${C.lilac}" stroke-width="2.4"/>${tx(180, 60, 'this device only', { size: 11, color: '#5638C9' })}<g transform="translate(142 82)">${laptop()}</g>${flow('M206 108 C 236 100, 236 150, 196 150 C 160 150, 150 130, 160 112', { color: C.lilac, dur: 1.4, dots: 2 })}` : ''}
            <g transform="translate(${where === 'net' ? 273 : where === 'home' ? 87 : 180} 188)">${(() => { const w = sel.length * 7.4 + 18; return `<rect x="${-w / 2}" y="-6" width="${w}" height="20" rx="7" fill="${C.ink}"/><text x="0" y="8.5" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff" ${MONO}>${sel}</text>`; })()}</g>
            ${tx(180, 20, where === 'home' ? 'PRIVATE' : where === 'net' ? 'PUBLIC' : 'LOOPBACK', { size: 13, weight: 800, color: where === 'home' ? '#2448B8' : where === 'net' ? '#0B6B54' : '#5638C9' })}`;
          ro.innerHTML = where === 'net' ? good(msg) : note(msg);
          press(el, sel);
        });
        el.onclick = (e) => { const b = e.target.closest('[data-v]'); if (b) { sel = b.dataset.v; paint(); } };
      },
    },
    {
      tag: 'Fact',
      title: 'IPv4 ran out, so IPv6 arrived',
      body: `<p>32 bits allow about <b>4.3 billion</b> addresses (2 multiplied by itself 32 times). The central pool that hands out IPv4 blocks ran dry on <b>3 February 2011</b>.</p>
             <p>The fix is <b>[[IPv6|ipv6]]</b>: 128-bit addresses written in hexadecimal, like <code>2001:db8::1</code>. That is about 340 trillion trillion trillion addresses. Today IPv4 and IPv6 run side by side.</p>`,
      key: 'IPv4: 32 bits. IPv6: 128 bits, enough for everything.',
      scene: () => {
        const row = (y, n, c, d) => Array.from({ length: n }, (_, i) => `<rect x="${24 + (i % 32) * 9.8}" y="${y + Math.floor(i / 32) * 12}" width="7.6" height="9" rx="2" fill="${c}" class="pop" style="--d:${(d + i * 0.006).toFixed(3)}s"/>`).join('');
        return svg(`
          ${tx(24, 34, 'IPv4', { size: 14, anchor: 'start', weight: 800, color: '#2448B8' })}${tx(336, 34, '32 bits', { size: 11, anchor: 'end', color: C.muted })}
          ${row(44, 32, C.sky, 0)}${tag(100, 62, '192.168.1.20', { c: C.sky, d: .3, size: 10 })}
          ${tx(24, 112, 'IPv6', { size: 14, anchor: 'start', weight: 800, color: '#0B6B54' })}${tx(336, 112, '128 bits', { size: 11, anchor: 'end', color: C.muted })}
          ${row(122, 128, C.mint, .4)}${tag(92, 176, '2001:db8::1', { c: C.mint, d: 1.2, size: 10 })}
          ${pill(266, 186, 'four times longer', { bg: C.ink, size: 10.5, d: 1.3 })}
          ${txt(180, 236, 'IPv4 central pool ran out: 3 Feb 2011', { size: 10.5, color: '#B5321E', d: 1.5 })}
        `, { label: 'An IPv4 address is a row of 32 bits; an IPv6 address is four rows, 128 bits' });
      },
    },
    {
      tag: 'Careful',
      title: 'Your address is not fixed',
      body: `<p>An IP address belongs to <b>where you are connected</b>, not to your device. The network usually lends your device an address when it joins (a system called DHCP, covered later).</p>
             <p>Take your laptop from home to a café and it gets a different address. Your home’s public address comes from your ISP and can change too.</p>`,
      key: 'New network, new IP address.',
      scene: () => svg(`${ground(234)}
        ${area(10, 40, 150, 182, 'AT HOME', { color: C.sky, fill: C.sky2, size: 9.5 })}${at(46, 92, laptop(), { s: 1, d: .1 })}${tag(85, 160, '192.168.1.20', { c: C.sky, d: .3 })}
        ${area(200, 40, 150, 182, 'AT THE CAFÉ', { color: C.coral, fill: C.coral2, size: 9.5 })}${at(236, 92, laptop({ screen: C.coral2 }), { s: 1, d: .5 })}${tag(275, 160, '10.24.0.37', { c: C.coral, d: .7 })}
        ${flow('M126 120 C 150 96, 176 96, 200 120', { color: C.ink2, dur: 1.4, dots: 1, delay: .4 })}
        ${pill(180, 26, 'same laptop, new address', { bg: C.ink, size: 10.5, d: .9 })}
        ${txt(85, 204, 'lent by the home router', { size: 9.5, color: C.muted, d: .6 })}${txt(275, 204, 'lent by the café router', { size: 9.5, color: C.muted, d: .8 })}
      `, { label: 'The same laptop has 192.168.1.20 at home and 10.24.0.37 at a café' }),
    },
    {
      tag: 'Recap',
      title: 'Addresses for every packet',
      body: `<ul><li>Every packet carries a <b>to</b> and a <b>from</b> IP address.</li><li><b>IPv4</b>: four numbers, 0 to 255, 32 bits.</li><li><b>Private</b> ranges stay inside a network; the router uses a <b>public</b> one outside.</li><li><b>IPv6</b>: 128 bits, because IPv4 ran out.</li></ul>
             <p>On Linux, see your addresses with <code>ip address</code>.</p>`,
      scene: () => svg(`${at(18, 34, terminal(['$ ip -4 address', ['inet 127.0.0.1/8 scope host lo', '#A9B2E6'], ['inet 192.168.1.20/24 ... wlan0', '#5BE3B5']], { w: 236, h: 110, size: 9.5 }), { d: 0 })}
        ${at(262, 120, nimbus({ mood: 'wink' }), { s: .95, anim: 'float', d: .8 })}
        ${tag(80, 172, '192.168.1.20', { c: C.sky, d: 1 })}${tag(204, 206, '2001:db8::1', { c: C.mint, d: 1.2 })}${at(150, 168, envelope(), { d: 1.1 })}
      `, { label: 'Recap: a terminal running ip -4 address shows the loopback address and 192.168.1.20' }),
    },
  ],
  quiz: [
    { q: 'Which of these is a valid IPv4 address?', options: ['192.168.1.300', '192.168.1', '192.168.1.30', '192.168.1.30.5'], answer: 2, why: 'IPv4 needs exactly four numbers, each from 0 to 255. 300 is too big, and the others have the wrong count.' },
    { q: 'Your laptop is 192.168.1.20, and so is your friend’s laptop in another city. What happens?', options: ['Nothing bad: private addresses are reused in many separate networks', 'Both laptops stop working', 'The internet merges them into one', 'One of them must buy a new address'], answer: 0, why: '[[Private addresses|private-ip]] only mean something inside their own network, so millions of homes reuse the same ones.' },
    { q: 'Why was IPv6 created?', options: ['IPv4 was too fast', 'IPv4’s 32 bits allow only about 4.3 billion addresses, and they ran out', 'To make addresses shorter', 'Phones can’t use IPv4'], answer: 1, why: '[[IPv6|ipv6]] uses 128 bits, so it will not run out.' },
    { q: 'You carry your laptop from home to a café and join its Wi-Fi. What usually happens to its IP address?', options: ['It takes the café owner’s address', 'It stays exactly the same forever', 'It loses all addresses and works anyway', 'The café’s network lends it a different address'], answer: 3, why: 'An IP address belongs to the network you join, so a new network usually means a new address.' },
  ],
  recap: 'An <b>IP address</b> tells packets where to go and where they came from. <b>IPv4</b> is four numbers from 0 to 255; <b>private</b> ranges stay inside a network, and <b>IPv6</b> exists because IPv4 ran out.',
  sources: [
    { label: 'RFC 791: Internet Protocol (32-bit addresses, source and destination)', url: 'https://www.rfc-editor.org/rfc/rfc791' },
    { label: 'RFC 1918: Address Allocation for Private Internets', url: 'https://www.rfc-editor.org/rfc/rfc1918' },
    { label: 'RFC 8200: IPv6 Specification (128-bit addresses)', url: 'https://www.rfc-editor.org/rfc/rfc8200' },
    { label: 'NRO: Free pool of IPv4 address space depleted (3 Feb 2011)', url: 'https://www.nro.net/ipv4-free-pool-depleted' },
    { label: 'RFC 6890: Special-purpose IP address registries (loopback)', url: 'https://www.rfc-editor.org/rfc/rfc6890' },
  ],
};
