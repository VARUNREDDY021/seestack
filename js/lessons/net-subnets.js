import { svg, at, C, laptop, phone, server, nimbus, check, cross, flow, pill, txt, ground } from '../art.js';
import { router } from '../art2.js';
import { mega, eye } from '../icons.js';
import { tone } from '../light.js';
import { tx, widget, note, card } from '../kit.js';

/** Little house, ~40 x 46. */
const house = (roof = C.coral, door = C.sky) => `<path d="M0 20 L20 2 L40 20z" fill="${roof}"/><rect x="4" y="18" width="32" height="28" rx="3" fill="#fff" stroke="#D5DCF7" stroke-width="1.2"/><rect x="16" y="30" width="9" height="16" rx="2" fill="${door}"/><rect x="8" y="23" width="6" height="6" rx="1" fill="${C.sky2}"/><rect x="27" y="23" width="6" height="6" rx="1" fill="${C.sky2}"/>`;
/** Street sign on a pole, board w wide. */
const sign = (text, w = 76, c = C.sky) => `<rect x="${w / 2 - 2}" y="20" width="4" height="44" rx="2" fill="${C.ink2}"/><rect width="${w}" height="24" rx="6" fill="${c}"/>${tx(w / 2, 16, text, { size: 10.5, color: '#fff' })}`;

/** 32 bit cells in four octets. Returns svg markup; netBits coloured sky, rest mint. */
const bits = (x0, y, netBits, { h = 16, colA = C.sky, colB = C.mint } = {}) => {
  let o = '';
  for (let i = 0; i < 32; i++) {
    const x = x0 + i * 10 + Math.floor(i / 8) * 4;
    o += `<rect x="${x}" y="${y}" width="8.5" height="${h}" rx="2.4" fill="${i < netBits ? colA : colB}"/>`;
  }
  return o;
};
const octX = (x0, k) => x0 + k * 84 + 40;

const mask = (n) => [0, 1, 2, 3].map((k) => { const b = Math.max(0, Math.min(8, n - k * 8)); return 256 - 2 ** (8 - b); }).join('.');
const lastAddr = (n) => { const total = 2 ** (32 - n) - 1; const a = [Math.floor(total / 16777216) % 256, Math.floor(total / 65536) % 256, Math.floor(total / 256) % 256, total % 256]; return `${10 + a[0]}.${a[1]}.${a[2]}.${a[3]}`; };

export default {
  id: 'net-subnets',
  title: 'Subnets and CIDR',
  steps: [
    {
      tag: 'Story',
      title: 'Where does the street end?',
      body: `<p>In the IP addresses lesson you saw that an address is a <b>street</b> (the network) plus a <b>house number</b> (one device, called the <b>host</b>).</p>
             <p>But how long is the street part? On Lake Road it might be three numbers; in a big company, only two. This lesson shows how a network says exactly where its street ends.</p>`,
      key: 'IP address = network part + host part.',
      scene: () => svg(`${ground(214)}
        <rect x="0" y="176" width="360" height="22" fill="#C3CEF0"/><path d="M8 187 H352" stroke="#fff" stroke-width="2.4" stroke-dasharray="14 10"/>
        ${[0, 1, 2, 3].map((i) => at(18 + i * 62, 124, house([C.coral, C.sun, C.lilac, C.mint][i], [C.sky, C.coral, C.sun, C.lilac][i]), { s: 1.1, d: .2 + i * .12 })).join('')}
        ${[0, 1, 2, 3].map((i) => pill(40 + i * 62, 116, `.${[21, 22, 23, 24][i]}`, { bg: i === 2 ? C.coral : C.ink2, size: 10, d: .6 + i * .1 })).join('')}
        ${at(272, 108, sign('192.168.1', 80), { d: .4 })}
        ${pill(144, 42, '192.168.1', { bg: C.sky, size: 17, d: .9 })}${pill(232, 42, '.23', { bg: C.coral, size: 17, d: 1.1 })}
        ${txt(144, 80, 'street = network', { size: 11, color: '#2448B8', d: 1 })}${txt(240, 80, 'house = host', { size: 11, color: '#B5321E', d: 1.2 })}
      `, { label: 'Houses on one street share 192.168.1; the house numbered 23 has address 192.168.1.23' }),
    },
    {
      tag: 'Big idea',
      title: 'An address is 32 bits',
      body: `<p>An IPv4 address is four numbers from 0 to 255. Each number is <b>8 bits</b> (8 ones and zeros), so the whole address is <b>32 bits</b>.</p>
             <p>Where the network part ends and the host part begins isn’t fixed. Something else has to say where the line is.</p>`,
      key: '4 numbers × 8 bits = 32 bits.',
      scene: () => {
        const b23 = '00010111';
        return svg(`
          ${txt(180, 24, '4 numbers × 8 bits = 32 bits', { size: 13, head: true, d: 0 })}
          ${['192', '168', '1', '23'].map((v, i) => at(18 + i * 84, 40, `<rect width="72" height="50" rx="12" fill="${i === 3 ? C.coral : C.sky}"/>${tx(36, 33, v, { size: 20, color: '#fff', weight: 800 })}`, { d: .1 + i * .12 })).join('')}
          <path d="M270 92 L22 142 M342 92 L338 142" stroke="${C.coral}" stroke-width="1.6" stroke-dasharray="4 4" class="fadein" style="--d:.6s"/>
          ${[...b23].map((b, i) => at(22 + i * 40, 160, `<rect width="36" height="40" rx="9" fill="${b === '1' ? C.coral : '#fff'}" stroke="${b === '1' ? 'none' : '#F3B8AD'}" stroke-width="1.6"/>${tx(18, 26, b, { size: 16, color: b === '1' ? '#fff' : '#D08B7F', weight: 800 })}`, { d: .7 + i * .06 })).join('')}
          ${[128, 64, 32, 16, 8, 4, 2, 1].map((v, i) => txt(40 + i * 40, 154, String(v), { size: 9.5, color: C.muted, d: .7 })).join('')}
          ${txt(180, 226, '16 + 4 + 2 + 1 = 23', { size: 12, color: '#B5321E', d: 1.3 })}
        `, { label: 'The address 192.168.1.23 as four numbers; 23 is shown as the eight bits 00010111' });
      },
    },
    {
      tag: 'Big idea',
      title: 'The slash says where the street ends',
      body: `<p>In <code>192.168.1.0/24</code>, the <b>/24</b> is the <b>[[prefix length|prefix-length]]</b>: the first 24 bits are the network. The other 8 bits number the devices. This way of writing it is called <b>[[CIDR|cidr]]</b>.</p>
             <p>Older tools show the same line as a <b>[[subnet mask|subnet-mask]]</b>: <code>255.255.255.0</code> means /24.</p>`,
      key: '/24 = first 24 bits fixed = mask 255.255.255.0.',
      scene: () => svg(`
        ${txt(180, 36, '192.168.1.0/24', { size: 22, head: true, d: 0 })}
        <g class="fadein" style="--d:.2s">${bits(14, 62, 24, { h: 22 })}</g>
        <path d="M14 94 v6 h258 v-6" stroke="${C.sky}" stroke-width="2" fill="none" class="fadein" style="--d:.5s"/><path d="M266 94 v6 h80 v-6" stroke="${C.mint}" stroke-width="2" fill="none" class="fadein" style="--d:.6s"/>
        ${pill(143, 116, 'network part · 24 bits', { bg: C.sky, size: 10.5, d: .6 })}${pill(306, 116, 'host · 8 bits', { bg: C.mint, size: 10.5, d: .7 })}
        ${txt(14, 162, 'mask', { size: 11, color: C.muted, anchor: 'start', d: .8 })}
        ${['255', '255', '255', '0'].map((v, k) => at(14 + k * 84, 172, `<rect width="80" height="38" rx="10" fill="${k < 3 ? '#fff' : C.mint2}" stroke="${k < 3 ? C.sky : C.mint}" stroke-width="2"/>${tx(40, 25, v, { size: 16, color: k < 3 ? '#2448B8' : '#0B7A60', weight: 800 })}`, { d: .9 + k * .1 })).join('')}
        ${txt(180, 236, '255 = all 8 bits fixed · 0 = all 8 free', { size: 10.5, color: C.ink2, d: 1.3 })}
      `, { label: 'Thirty-two bits with the first 24 marked as network and the last 8 as host; the mask 255.255.255.0 says the same' }),
    },
    {
      tag: 'Try it',
      title: 'Slide the prefix',
      body: `<p>Move the slider. Each step to the right fixes <b>one more bit</b>, so the network has <b>half as many</b> addresses. Each step left <b>doubles</b> it.</p>
             <p>A network with prefix /n has <b>2 to the power of (32 − n)</b> addresses.</p>`,
      key: 'Bigger number after the slash = smaller network.',
      mount(el) {
        let n = 24;
        const paint = widget(el, {
          view: '0 0 360 214', label: 'How many addresses a chosen prefix length gives',
          controls: '<div class="w-ctrl"><label for="pf">Prefix</label><input id="pf" type="range" min="8" max="32" value="24"/><b id="pv">/24</b></div>',
        }, (sv, ro) => {
          const total = 2 ** (32 - n);
          const usable = n === 32 ? 1 : n === 31 ? 2 : total - 2;
          const lit = n >= 24 ? total : 256, sheets = n < 24 ? Math.min(3, 24 - n) : 0;
          let o = `${tx(180, 22, `10.0.0.0/${n}`, { size: 20, weight: 800 })}${bits(14, 34, n, { h: 15 })}`;
          // grid of 256 squares = one /24
          for (let s = sheets; s >= 1; s--) o += `<rect x="${18 + s * 5}" y="${70 - s * 5}" width="110" height="110" rx="10" fill="${tone(C.mint, 10 + s * 6)}"/>`;
          o += `<rect x="18" y="70" width="110" height="110" rx="10" fill="#fff" stroke="#D5DCF7" stroke-width="1.4"/>`;
          for (let i = 0; i < 256; i++) {
            const x = 24 + (i % 16) * 6.25, y = 76 + Math.floor(i / 16) * 6.25;
            o += `<rect x="${x}" y="${y}" width="5" height="5" rx="1.2" fill="${i < lit ? C.mint : '#E6EAF6'}"/>`;
          }
          o += tx(73, 200, n < 24 ? `× ${(2 ** (24 - n)).toLocaleString('en-US')} squares like this` : `1 dot = 1 address`, { size: 10.5, color: C.ink2 });
          o += `${tx(148, 92, `${total.toLocaleString('en-US')}`, { size: 22, anchor: 'start', weight: 800, color: '#0B7A60' })}${tx(148, 108, total === 1 ? 'address' : 'addresses', { size: 11, anchor: 'start', color: C.ink2 })}
            ${tx(148, 132, `${usable.toLocaleString('en-US')} for devices`, { size: 12.5, anchor: 'start', weight: 800 })}
            ${tx(148, 156, 'range', { size: 10.5, anchor: 'start', color: C.muted })}${tx(186, 156, `10.0.0.0 – ${lastAddr(n)}`, { size: 11.5, anchor: 'start' })}
            ${tx(148, 178, 'mask', { size: 10.5, anchor: 'start', color: C.muted })}${tx(186, 178, mask(n), { size: 11.5, anchor: 'start' })}`;
          sv.innerHTML = o;
          ro.innerHTML = note(n === 32 ? '/32: one single address' : n === 31 ? '/31: just 2, for a link between two devices' : n === 8 ? '/8: the whole private 10.x.x.x range' : `/${n + 1} would have half: ${(total / 2).toLocaleString('en-US')}`);
        });
        const r = el.querySelector('#pf');
        r.oninput = () => { n = +r.value; el.querySelector('#pv').textContent = `/${n}`; paint(); };
      },
    },
    {
      tag: 'Fact',
      title: 'First and last are taken',
      body: `<p>In each subnet, two addresses are kept back:</p>
             <ul><li>The <b>first</b> (host bits all 0) is the <b>[[network address|network-address]]</b>: the street’s own name.</li><li>The <b>last</b> (host bits all 1) is the <b>[[broadcast address|broadcast-address]]</b>: a message to every house at once.</li></ul>
             <p>So a /24 has 256 addresses but <b>254</b> for devices. (Tiny /31 and /32 networks are special cases.)</p>`,
      key: 'Usable = all addresses − 2.',
      scene: () => svg(`${ground(216)}
        ${txt(180, 28, '10.0.0.0/29 · 8 addresses', { size: 14, head: true, d: 0 })}
        ${at(10, 116, sign('.0', 40, C.ink2), { d: .2 })}
        ${[1, 2, 3, 4, 5, 6].map((i) => at(10 + i * 43, 136, house([C.coral, C.sun, C.lilac, C.mint, C.pink, C.sky][i - 1], C.ink2), { s: .9, d: .3 + i * .08 })).join('')}
        ${at(310, 140, `<rect width="40" height="40" rx="12" fill="${C.coral2}"/><g transform="translate(7 7)">${mega(C.coral)}</g>`, { d: .9 })}
        ${[1, 2, 3, 4, 5, 6].map((i) => txt(28 + i * 43, 194, `.${i}`, { size: 11, color: C.ink2, d: .5 })).join('')}${txt(330, 194, '.7', { size: 11, color: '#B5321E', d: .9 })}
        <path d="M52 112 v-6 h254 v6" stroke="${C.mint}" stroke-width="2" fill="none" class="fadein" style="--d:1s"/>
        ${pill(179, 98, '6 devices', { bg: C.mint, size: 10.5, d: 1.1 })}
        ${pill(48, 70, 'network', { bg: C.ink2, size: 10, d: 1.2 })}${pill(316, 70, 'broadcast', { bg: C.coral, size: 10, d: 1.3 })}
        <path d="M30 80 V 112" stroke="${C.ink2}" stroke-width="1.6" stroke-dasharray="3 3"/><path d="M330 80 V 136" stroke="${C.coral}" stroke-width="1.6" stroke-dasharray="3 3"/>
      `, { label: 'A /29 street of eight addresses: .0 is the network sign, .7 is the broadcast megaphone, .1 to .6 are six homes' }),
    },
    {
      tag: 'Big idea',
      title: 'Cutting a network into subnets',
      body: `<p>You can split one network into smaller <b>[[subnets|ip-subnet]]</b>. Cut a /24 in half and you get two /25s. Cut again: four /26s of 64 addresses each.</p>
             <p>An office might give staff, cameras, guests and servers a subnet each. A router between them can decide what may pass from one to another.</p>`,
      key: 'Each extra prefix bit splits a network in two.',
      scene: () => {
        const parts = [['staff', '.0–.63', C.sky, laptop()], ['cameras', '.64–.127', C.lilac, `<g transform="scale(1.4)">${eye(C.lilac)}</g>`], ['guests', '.128–.191', C.sun, phone()], ['servers', '.192–.255', C.mint, server()]];
        return svg(`
          ${at(14, 24, `<rect width="332" height="34" rx="12" fill="${C.ink2}"/>${tx(166, 22, '10.0.0.0/24 · 256 addresses', { size: 12, color: '#fff' })}`, { d: 0, anim: 'rise' })}
          ${parts.map(([name, range, c], i) => `<path d="M${180} 60 C 180 80, ${55 + i * 84} 76, ${55 + i * 84} 96" stroke="${c}" stroke-width="2.2" fill="none" stroke-dasharray="4 4" class="fadein" style="--d:${.3 + i * .1}s"/>`
            + at(14 + i * 84, 98, `<rect width="80" height="62" rx="12" fill="${c}"/>${tx(40, 20, name, { size: 11.5, color: '#fff', weight: 800 })}${tx(40, 36, range, { size: 10, color: '#fff', weight: 600 })}<rect x="22" y="42" width="36" height="14" rx="7" fill="#fff" fill-opacity=".3"/>${tx(40, 53, '/26', { size: 9.5, color: '#fff' })}`, { d: .4 + i * .12, anim: 'rise' })).join('')}
          ${parts.map(([, , , icon], i) => at([32, 120, 206, 290][i], [184, 190, 176, 172][i], icon, { s: [.6, 1, .8, .9][i], d: .9 + i * .1 })).join('')}
        `, { label: 'A /24 split into four /26 subnets for staff, cameras, guests and servers' });
      },
    },
    {
      tag: 'Fact',
      title: 'Same street, or ask the router?',
      body: `<p>Before sending, your device compares the <b>network part</b> of its own address with the destination’s.</p>
             <ul><li>Same network? It sends <b>directly</b>.</li><li>Different? It hands the packet to its <b>[[default gateway|default-gateway]]</b>, the router.</li></ul>
             <p>Here the laptop is <code>10.0.0.20/26</code>, so its subnet runs from .0 to .63.</p>`,
      key: 'Same subnet: direct. Other subnet: via the router.',
      scene: () => svg(`
        ${at(14, 98, laptop(), { s: .95, d: 0 })}${pill(50, 160, '10.0.0.20', { bg: C.sky, size: 10.5, d: .2 })}
        ${at(286, 14, phone(), { s: 1, d: .3 })}${pill(300, 86, '10.0.0.40', { bg: C.sky, size: 10.5, d: .4 })}
        ${at(144, 172, router(), { s: 1, d: .5 })}
        ${at(296, 160, server(), { s: .95, d: .6 })}${pill(316, 232, '10.0.0.100', { bg: C.lilac, size: 10.5, d: .7 })}
        ${flow('M90 110 C 160 70, 220 50, 280 48', { color: C.mint, dur: 1.2, dots: 2, delay: .8 })}
        ${flow('M70 150 C 90 196, 120 200, 142 200', { color: C.lilac, dur: 1, dots: 1, delay: 1 })}${flow('M212 200 C 240 200, 260 196, 292 192', { color: C.lilac, dur: 1, dots: 1, delay: 1.2 })}
        ${pill(170, 52, 'same subnet: direct', { bg: C.mint, size: 10, d: 1.1 })}${pill(176, 148, 'other subnet: via router', { bg: C.lilac, size: 10, d: 1.3 })}
      `, { label: 'The laptop sends straight to 10.0.0.40 in its own subnet, but sends to 10.0.0.100 through the router' }),
    },
    {
      tag: 'Careful',
      title: 'Blocks start on their own boundary',
      body: `<p>A /26 is a block of 64, so /26 networks start at <b>.0, .64, .128 and .192</b>. Nothing else.</p>
             <p><code>10.0.0.70/26</code> isn’t a network of its own. It’s the device <b>.70</b> inside the network <code>10.0.0.64/26</code>. And remember: a <b>bigger</b> number after the slash means a <b>smaller</b> network.</p>`,
      key: 'Find the block a device sits in, don’t start a new one.',
      scene: () => svg(`
        ${[['/25', 128, C.sky], ['/26', 64, C.lilac], ['/27', 32, C.coral]].map(([l, sz, c], i) => at(18, 20 + i * 34, `${tx(0, 17, l, { size: 12, anchor: 'start', weight: 800, color: tone(c, -18) })}<rect x="40" y="2" width="${sz * 1.5}" height="22" rx="7" fill="${c}"/>${tx(48 + sz * 1.5, 17, `${sz} addresses`, { size: 10.5, anchor: 'start', color: C.ink2 })}`, { d: .1 + i * .15, anim: 'rise' })).join('')}
        ${[0, 1, 2, 3].map((k) => at(14 + k * 83, 150, `<rect width="80" height="38" rx="10" fill="${k === 1 ? C.lilac : '#fff'}" stroke="${k === 1 ? 'none' : '#C9C0F5'}" stroke-width="1.8"/>${tx(40, 24, `.${k * 64}–.${k * 64 + 63}`, { size: 11, color: k === 1 ? '#fff' : '#5638C9' })}`, { d: .6 + k * .1 })).join('')}
        ${at(104, 206, `<path d="M8 0 L16 -10 H0z" fill="${C.coral}" data-flat=""/>`, { d: 1.1 })}
        ${pill(112, 224, '.70 lives in 10.0.0.64/26', { bg: C.coral, size: 10.5, d: 1.2 })}
        ${txt(180, 138, '10.0.0.0/24 cut into /26 blocks', { size: 11, color: C.muted, d: .6 })}
      `, { label: 'Bars show /25, /26 and /27 getting smaller; a /24 is cut into four /26 blocks, and .70 falls inside the .64 to .127 block' }),
    },
    {
      tag: 'Recap',
      title: 'Streets of a city',
      body: `<ul><li>An IPv4 address is <b>32 bits</b>: network part + host part.</li><li>The <b>/prefix</b> says how many bits are the network.</li><li>A /n has <b>2<sup>32−n</sup></b> addresses. The first and last are reserved.</li><li>Same subnet: talk directly. Otherwise: go via the <b>router</b>.</li></ul>`,
      scene: () => svg(`
        ${[['10.0.0.0/26', C.sky], ['10.0.0.64/26', C.lilac], ['10.0.0.128/26', C.sun]].map(([l, c], i) => `
          <rect x="14" y="${54 + i * 70}" width="236" height="16" rx="8" fill="#C9D4F5" class="fadein" style="--d:${i * .15}s"/>
          ${[0, 1, 2, 3].map((k) => at(28 + k * 54, 18 + i * 70, house(c, C.ink2), { s: .78, d: .2 + i * .15 + k * .05 })).join('')}
          ${pill(70, 62 + i * 70, l, { bg: tone(c, -10), size: 9.5, d: .5 + i * .15 })}`).join('')}
        <rect x="244" y="54" width="16" height="156" rx="8" fill="#C9D4F5"/>
        ${flow('M252 62 V 202', { color: C.mint, dur: 1.4, dots: 2, delay: 1 })}
        ${at(226, 118, router(), { s: .85, d: .9 })}
        ${at(274, 34, nimbus({ mood: 'happy' }), { s: .9, anim: 'float', d: 1.1 })}
      `, { label: 'Recap: three streets, each a /26 subnet, joined by a router at the junction' }),
    },
  ],
  quiz: [
    { q: 'How many addresses does a /24 network have?', options: ['24', '254', '256', '65,536'], answer: 2, why: '2 to the power of (32 − 24) = 2<sup>8</sup> = 256. Of those, 254 can go to devices.' },
    { q: 'Which network is bigger: /25 or /24?', options: ['/24, twice as big', '/25, it’s a bigger number', 'They are the same', '/25, twice as big'], answer: 0, why: 'Each extra [[prefix|prefix-length]] bit halves the network. A bigger number means a smaller network.' },
    { q: 'In 192.168.1.0/24, which address can’t be given to a laptop?', options: ['192.168.1.1', '192.168.1.100', '192.168.1.254', '192.168.1.255'], answer: 3, why: '.255 is the [[broadcast address|broadcast-address]]: it reaches every device in the subnet.' },
    { q: 'Your laptop is 10.0.0.20/26. It sends to 10.0.0.100. What happens?', options: ['It sends directly', 'It goes to the router, because .100 is in another subnet', 'It fails: you can’t reach other subnets', 'It goes to the broadcast address'], answer: 1, why: 'The laptop’s /26 runs from .0 to .63, so .100 is elsewhere. It goes via the [[default gateway|default-gateway]].' },
  ],
  recap: 'An IPv4 address is <b>32 bits</b>: network part + host part. The <b>/prefix</b> sets the split; a /n holds <b>2<sup>32−n</sup></b> addresses, minus the first and last. Same <b>subnet</b>: talk directly; otherwise, go via the <b>router</b>.',
  sources: [
    { label: 'IETF RFC 4632: Classless Inter-domain Routing (CIDR)', url: 'https://www.rfc-editor.org/rfc/rfc4632.html' },
    { label: 'IETF RFC 1122: Requirements for Internet Hosts (addressing and the local/remote decision)', url: 'https://www.rfc-editor.org/rfc/rfc1122.html' },
    { label: 'IETF RFC 1918: Address Allocation for Private Internets', url: 'https://www.rfc-editor.org/rfc/rfc1918.html' },
  ],
};
