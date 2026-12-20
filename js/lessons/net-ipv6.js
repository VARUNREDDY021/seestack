import { svg, at, C, laptop, phone, server, globe, crowd, check, cross, flow, pill, txt, bubble, nimbus, ground, panel } from '../art.js';
import { router, wifi, token, tokenW } from '../art2.js';
import { card, list, tx, widget, good, bad, note } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, monospace"';
const mono = (x, y, s, { size = 12, color = C.ink, anchor = 'middle', weight = 700 } = {}) => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${color}" ${MONO}>${s}</text>`;

// Row of bit cells: n cells, w wide each.
const bits = (x, y, n, c, { w = 8, h = 11, gap = 1, d = 0 } = {}) => `<g class="rise" style="--d:${d}s">${Array.from({ length: n }, (_, i) => `<rect x="${x + i * (w + gap)}" y="${y}" width="${w}" height="${h}" rx="2.2" fill="${c}" opacity="${0.72 + ((i * 7) % 5) * 0.07}"/>`).join('')}</g>`;

// Little house for the "street and house" picture.
const house = (c) => `<path d="M0 18 L16 4 L32 18 V40 H0z" fill="${c}"/><path d="M-3 19 L16 2 L35 19" stroke="${C.ink2}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="12" y="26" width="9" height="14" rx="1.5" fill="#fff"/>`;

export default {
  id: 'net-ipv6',
  title: 'IPv6: never run out',
  steps: [
    {
      tag: 'Story',
      title: 'The numbers ran out',
      body: `<p>When a city runs out of phone numbers, it adds digits. The internet had the same problem.</p>
             <p>Classic addresses, <b>[[IPv4|ipv4]]</b>, are 32 bits long. That allows about <b>4.3 billion</b>, fewer than one per person on Earth. In February 2011 the central pool of unused IPv4 blocks ran dry. The fix is <b>[[IPv6|ipv6]]</b>, with far longer addresses.</p>`,
      key: 'IPv4 ran short, so IPv6 adds many more digits.',
      scene: () => svg(`
        ${at(180, 132, globe(54), { anim: 'fadein' })}
        ${[[54, 70, 'p'], [300, 74, 'l'], [36, 168, 'l'], [312, 170, 'p'], [92, 206, 'p'], [254, 208, 'p'], [110, 70, 'l'], [252, 62, 'p']].map(([x, y, k], i) => at(x - 14, y - 22, k === 'p' ? phone() : laptop(), { s: k === 'p' ? .72 : .5, d: .2 + i * .1, anim: 'float' })).join('')}
        ${pill(180, 24, 'IPv4: about 4.3 billion addresses', { bg: C.ink, size: 10.5, d: .3 })}
        ${pill(180, 236, 'central pool empty · Feb 2011', { bg: C.coral, size: 10.5, d: 1.2 })}
      `, { label: 'Phones and laptops crowd around the globe; IPv4 has about 4.3 billion addresses and the central pool ran out in 2011' }),
    },
    {
      tag: 'Big idea',
      title: '32 bits versus 128 bits',
      body: `<p>An IPv6 address is <b>128 bits</b>, four times as long as IPv4.</p>
             <p>Every extra bit doubles the count. So IPv6 has about <b>340 undecillion</b> addresses (3.4 × 10³⁸). That’s enough to give every person alive billions of billions of their own.</p>`,
      key: 'Four times the length, an unimaginable number of addresses.',
      scene: () => svg(`
        ${tx(18, 44, 'IPv4', { size: 13, anchor: 'start', weight: 800 })}${tx(18, 58, '32 bits', { size: 10, anchor: 'start', color: C.muted })}
        ${bits(68, 38, 32, C.coral, { d: .1 })}
        ${tx(18, 112, 'IPv6', { size: 13, anchor: 'start', weight: 800 })}${tx(18, 126, '128 bits', { size: 10, anchor: 'start', color: C.muted })}
        ${[0, 1, 2, 3].map((r) => bits(68, 92 + r * 15, 32, C.sky, { d: .3 + r * .15 })).join('')}
        <g class="rise" style="--d:1s"><rect x="18" y="170" width="156" height="70" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><rect x="18" y="170" width="156" height="6" rx="3" fill="${C.coral}"/>
        ${tx(96, 202, '2³² ≈ 4.3 billion', { size: 13, weight: 800, color: '#B5321E' })}${tx(96, 222, 'IPv4 addresses', { size: 10, color: C.muted })}</g>
        <g class="rise" style="--d:1.2s"><rect x="186" y="170" width="156" height="70" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><rect x="186" y="170" width="156" height="6" rx="3" fill="${C.sky}"/>
        ${tx(264, 202, '2¹²⁸ ≈ 3.4 × 10³⁸', { size: 13, weight: 800, color: '#2448B8' })}${tx(264, 222, 'IPv6 addresses', { size: 10, color: C.muted })}</g>
      `, { label: 'One row of 32 bits for IPv4 against four rows, 128 bits, for IPv6' }),
    },
    {
      tag: 'Try it',
      title: 'Write it short',
      body: `<p>IPv6 is written as <b>8 groups</b> of 4 [[hexadecimal|hexadecimal]] digits (0–9 and a–f), split by colons. Two rules make it shorter:</p>
             <ul><li>Drop the zeros at the <b>start</b> of a group.</li><li>Swap <b>one</b> run of all-zero groups for <code>::</code>. Only once, or nobody could tell how many zeros each gap hides.</li></ul>
             <p>Here is a real address in daily use. Shrink it.</p>`,
      key: 'Drop leading zeros, then one :: for a run of zero groups.',
      mount(el) {
        const G = ['2001', '4860', '4860', '0000', '0000', '0000', '0000', '8888'];
        const M = [['full', 'Full form'], ['lead', 'Drop leading zeros'], ['sq', 'Squash with ::']];
        let m = 'full';
        const paint = widget(el, {
          view: '0 0 360 200', label: 'An IPv6 address shortened step by step',
          controls: `<div class="w-row">${M.map(([v, l]) => `<button class="w-pill" data-v="${v}">${l}</button>`).join('')}</div>`,
        }, (sv, ro) => {
          const g = m === 'full' ? G : G.map((x) => x.replace(/^0+(?=.)/, ''));
          const out = m === 'sq' ? '2001:4860:4860::8888' : g.join(':');
          sv.innerHTML = `
            <rect x="10" y="14" width="340" height="50" rx="16" fill="${C.ink}"/>
            ${mono(180, 45, out, { size: m === 'full' ? 13 : 16, color: '#F4F6FF' })}
            ${tx(180, 84, `${out.length} characters`, { size: 11, color: C.muted })}
            ${g.map((x, k) => { const z = k >= 3 && k <= 6, gone = m === 'sq' && z; const X = 12 + k * 43; return `<g opacity="${gone ? .35 : 1}"><rect x="${X}" y="100" width="38" height="44" rx="10" fill="${z ? C.coral2 : C.sky2}" stroke="${z ? C.coral : C.sky}" stroke-width="1.6" ${gone ? 'stroke-dasharray="4 3"' : ''}/>${mono(X + 19, 127, x, { size: 11, color: z ? '#B5321E' : '#2448B8' })}${tx(X + 19, 158, `group ${k + 1}`, { size: 9.5, color: C.muted, weight: 600 })}</g>`; }).join('')}
            ${m === 'sq' ? `<path d="M141 172 q86 22 172 0" stroke="${C.coral}" stroke-width="2" fill="none" stroke-dasharray="4 3"/>${tx(227, 194, 'four zero groups become ::', { size: 10.5, color: '#B5321E' })}` : ''}`;
          ro.innerHTML = m === 'full' ? note('39 characters: long, but every digit is there') : m === 'lead' ? note('“0000” becomes “0”, and nothing is lost') : good('Same address, 20 characters');
          el.querySelectorAll('[data-v]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.v === m)));
        });
        el.onclick = (e) => { const b = e.target.closest('[data-v]'); if (b) { m = b.dataset.v; paint(); } };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'Street and house',
      body: `<p>For normal addresses the 128 bits split down the middle:</p>
             <ul><li>The first <b>64 bits</b> are the <b>network prefix</b>, like a street name. Every device on your network shares it.</li><li>The last <b>64 bits</b> are the <b>interface ID</b>, like the house number.</li></ul>
             <p>A single home network usually gets a whole <code>/64</code>: about 18 billion billion addresses.</p>`,
      key: 'Prefix = street (64 bits). Interface ID = house (64 bits).',
      scene: () => svg(`
        <g class="rise" style="--d:.1s"><rect x="14" y="26" width="164" height="40" rx="14" fill="${C.sky}"/><rect x="182" y="26" width="164" height="40" rx="14" fill="${C.mint}"/>
        ${mono(96, 51, '2001:db8:1:2', { size: 12.5, color: '#fff' })}${mono(264, 51, '1a2b:3c4d:5e6f:7a8b', { size: 11, color: '#fff' })}</g>
        ${tx(96, 86, 'network prefix · 64 bits', { size: 10.5, color: '#2448B8' })}${tx(264, 86, 'interface ID · 64 bits', { size: 10.5, color: '#0B6B54' })}
        <g class="fadein" style="--d:.5s"><rect x="10" y="206" width="340" height="26" rx="8" fill="#7D86B8"/><path d="M22 219 H338" stroke="#fff" stroke-width="2.4" stroke-dasharray="14 10"/></g>
        ${pill(180, 246, 'the street: 2001:db8:1:2', { bg: C.sky, size: 10, d: .7 })}
        ${[0, 1, 2, 3].map((k) => `${at(36 + k * 84, 150, house([C.coral, C.sun, C.lilac, C.pink][k]), { s: 1.2, d: .6 + k * .15 })}${pill(55 + k * 84, 130, ['::1a2b…', '::9f04…', '::c3e1…', '::77d2…'][k], { bg: C.mint, size: 9.5, d: .8 + k * .15 })}`).join('')}
      `, { label: 'An IPv6 address split into a 64-bit network prefix, like a street, and a 64-bit interface ID, like a house number' }),
    },
    {
      tag: 'Big idea',
      title: 'Devices name themselves',
      body: `<p>IPv6 devices often don’t need a DHCP server at all. The router announces the street: “the prefix here is <code>2001:db8:1:2::/64</code>”.</p>
             <p>Each device adds its own house number, checks that no neighbour already uses it, and starts talking. This is <b>[[SLAAC|slaac]]</b>. Networks that want more control can still use DHCPv6.</p>`,
      key: 'Router says the prefix; the device makes the rest.',
      scene: () => svg(`
        ${at(148, 52, router(), { s: 1 })}${at(162, 14, wifi(C.sky), { d: .2 })}
        ${bubble(232, 18, ['prefix here:', '2001:db8:1:2::/64'], { w: 118, tail: 'l', size: 10, d: .3 })}
        ${[[20, 'p'], [140, 'l'], [270, 'p']].map(([x, k], i) => `${flow(`M180 96 C 180 120, ${x + 34} 112, ${x + 34} 138`, { color: C.sky, dur: 1.2, dots: 1, delay: .5 + i * .15 })}${at(k === 'p' ? x + 20 : x, 142, k === 'p' ? phone() : laptop(), { s: k === 'p' ? .9 : .9, d: .6 + i * .15 })}`).join('')}
        ${[[58, '::a1'], [180, '::b2'], [302, '::c3']].map(([x, id], i) => `<g class="pop" style="--d:${1 + i * .15}s"><rect x="${x - 52}" y="208" width="104" height="26" rx="13" fill="#fff" stroke="#D5DCF7" stroke-width="1.5"/>${mono(x - 11.4, 225.5, '2001:db8:1:2', { size: 9.5, color: '#2448B8' })}${mono(x + 34.2, 225.5, id, { size: 9.5, color: '#0B6B54' })}</g>`).join('')}
      `, { label: 'A router announces the prefix 2001:db8:1:2::/64 and three devices build their own addresses from it' }),
    },
    {
      tag: 'Fact',
      title: 'Three addresses worth knowing',
      body: `<ul><li><code>::1</code> is <b>loopback</b>: the device talking to itself.</li><li>Addresses starting <code>fe80:</code> are <b>[[link-local|link-local]]</b>. Every IPv6 interface has one, and it only works on the local network.</li><li>Addresses starting <code>ff</code> are <b>multicast</b>: one message for a group.</li></ul>
             <p>IPv6 has <b>no broadcast</b>. Multicast does that job, so a message only reaches devices that asked for it.</p>`,
      key: '::1 is me, fe80 is this network, ff is a group.',
      scene: () => svg(`
        ${[[`::1`, 'loopback', 'talk to myself', C.lilac], ['fe80::…', 'link-local', 'this network only', C.mint], ['ff02::1', 'multicast', 'a group of devices', C.coral]].map(([a, t, s, c], i) => `<g transform="translate(16 ${22 + i * 74})"><g class="rise" style="--d:${.1 + i * .2}s"><rect width="328" height="62" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><rect x="10" y="10" width="108" height="42" rx="12" fill="${c}"/>${mono(64, 36, a, { size: 13, color: '#fff' })}${tx(134, 28, t, { size: 13, anchor: 'start', weight: 800 })}${tx(134, 45, s, { size: 10.5, anchor: 'start', color: C.muted, weight: 600 })}</g></g>`).join('')}
        ${at(272, 32, `<path d="M8 22 a14 14 0 1 1 6 11" stroke="${C.lilac}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M3 18 l5 5 l5 -5" stroke="${C.lilac}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, { d: .4 })}
        ${at(266, 110, `<circle cx="20" cy="20" r="18" fill="none" stroke="${C.mint}" stroke-width="2.5" stroke-dasharray="4 4"/><circle cx="12" cy="20" r="4.5" fill="${C.mint}"/><circle cx="28" cy="20" r="4.5" fill="${C.mint}"/>`, { d: .6 })}
        ${at(262, 184, `${[0, 1, 2].map((k) => `<circle cx="${8 + k * 16}" cy="20" r="6" fill="${C.coral}"/>`).join('')}<circle cx="24" cy="5" r="4" fill="${C.ink2}"/><path d="M24 9 L8 14 M24 9 V14 M24 9 L40 14" stroke="${C.ink2}" stroke-width="1.8"/>`, { d: .8 })}
      `, { label: 'Three special IPv6 addresses: ::1 loopback, fe80 link-local and ff02::1 multicast' }),
    },
    {
      tag: 'Fact',
      title: 'How far along are we?',
      body: `<p>Google measures how many of its users reach it over IPv6. As of <b>December 2026</b> it’s around <b>half</b> worldwide, moving between about 47% and 51% from day to day.</p>
             <p>Countries differ a lot. In India it’s about three in four.</p>`,
      key: 'About half the world’s users already use IPv6 (Dec 2026).',
      scene: () => svg(`
        ${tx(180, 26, 'Google users on IPv6 · December 2026', { size: 12, weight: 800 })}
        ${[['France', 89.5, C.lilac], ['Germany', 77.3, C.sky], ['India', 73.7, C.coral], ['USA', 54.0, C.mint], ['World', 50.2, C.sun]].map(([n, v, c], i) => `<g class="rise" style="--d:${.15 + i * .15}s">${tx(78, 62 + i * 38, n, { size: 11.5, anchor: 'end', color: C.ink2 })}<rect x="88" y="${46 + i * 38}" width="220" height="24" rx="9" fill="#fff" stroke="#DCE2F5"/><rect x="88" y="${46 + i * 38}" width="${(220 * v / 100).toFixed(1)}" height="24" rx="9" fill="${c}"/>${tx(316, 63 + i * 38, `${Math.round(v)}%`, { size: 12, anchor: 'start', weight: 800 })}</g>`).join('')}
        ${tx(180, 248, 'World figure: 18 Dec 2026. Source: Google IPv6 statistics', { size: 9.5, color: C.muted, weight: 600 })}
      `, { label: 'Bar chart of IPv6 use by Google users in December 2026: France 90%, Germany 77%, India 74%, USA 54%, world about 50%' }),
    },
    {
      tag: 'Careful',
      title: 'Two roads, side by side',
      body: `<p>IPv4 and IPv6 are separate protocols. A device that only speaks IPv6 can’t talk straight to a server that only speaks IPv4.</p>
             <p>So most devices run <b>both at once</b>. This is called <b>[[dual stack|dual-stack]]</b>. Your phone probably has an IPv4 and an IPv6 address right now, and uses whichever the other side supports.</p>`,
      key: 'For now, most of the internet runs both.',
      scene: () => svg(`
        <g class="fadein"><rect x="96" y="58" width="174" height="30" rx="10" fill="#E8D9D5"/><path d="M106 73 H260" stroke="#fff" stroke-width="2.4" stroke-dasharray="12 9"/><rect x="96" y="150" width="174" height="30" rx="10" fill="#D2DDFB"/><path d="M106 165 H260" stroke="#fff" stroke-width="2.4" stroke-dasharray="12 9"/></g>
        ${pill(183, 44, 'IPv4 road', { bg: C.coral, size: 10, d: .2 })}${pill(183, 136, 'IPv6 road', { bg: C.sky, size: 10, d: .3 })}
        ${at(14, 100, laptop(), { s: .95, d: .3 })}${pill(50, 166, 'dual stack', { bg: C.ink, size: 10, d: .5 })}
        ${flow('M86 104 C 92 84, 96 74, 110 73', { color: C.coral, dur: 1, dots: 1, delay: .6 })}${flow('M86 134 C 92 156, 96 164, 110 165', { color: C.sky, dur: 1, dots: 1, delay: .7 })}
        ${flow('M112 73 L 270 73', { color: C.coral, dur: 1.4, dots: 1, delay: .9 })}${flow('M112 165 L 270 165', { color: C.sky, dur: 1.4, dots: 1, delay: 1 })}
        ${at(286, 44, server({ led: C.coral }), { s: .8, d: .6 })}${at(292, 136, phone(), { s: .85, d: .7 })}
        ${tx(304, 108, 'IPv4 only', { size: 10, color: C.muted })}${tx(306, 196, 'IPv6 only', { size: 10, color: C.muted })}
        <path d="M306 116 V128" stroke="${C.coral}" stroke-width="2.4" stroke-dasharray="3 3"/>${at(331, 111, cross(), { s: .75, d: 1.2 })}
        ${at(132, 206, nimbus({ mood: 'happy' }), { s: .7, anim: 'float', d: 1.2 })}
      `, { label: 'A dual-stack laptop uses both the IPv4 road and the IPv6 road; an IPv4-only server and an IPv6-only phone cannot talk directly' }),
    },
    {
      tag: 'Recap',
      title: 'Room for everything',
      body: `<ul><li><b>IPv6</b> addresses are <b>128 bits</b>, written as 8 hex groups.</li><li>Shorten with leading-zero drops and one <code>::</code>.</li><li>First 64 bits: network. Last 64: the device.</li><li>Devices can build their own address (<b>SLAAC</b>).</li><li>Most networks run IPv4 and IPv6 together.</li></ul>`,
      scene: () => svg(`${ground()}
        ${at(180, 120, globe(48), { anim: 'fadein' })}
        ${at(26, 40, `<rect width="128" height="34" rx="12" fill="${C.ink}"/>${mono(64, 22, '2001:db8::1', { size: 12.5, color: '#F4F6FF' })}`, { d: .3 })}
        ${at(206, 196, `<rect width="128" height="30" rx="12" fill="#fff" stroke="#D5DCF7" stroke-width="1.5"/>${tx(64, 20, '128 bits · 8 groups', { size: 11 })}`, { d: .5 })}
        ${at(270, 22, nimbus({ mood: 'wink' }), { s: .9, anim: 'float', d: .8 })}
      `, { label: 'Recap: the globe with the IPv6 address 2001:db8::1 and the words 128 bits, 8 groups' }),
    },
  ],
  quiz: [
    { q: 'Which is the correct short form of 2001:0db8:0000:0000:0000:0000:0000:0001?', options: ['2001:db8::1', '2001:db8:1', '2001::db8::1', '21:db8::1'], answer: 0, why: 'Drop leading zeros (0db8 → db8), then replace the one run of zero groups with ::. You can’t drop trailing zeros, and :: appears only once.' },
    { q: 'Why can’t an address use :: twice?', options: ['It would be too short', 'Nobody could tell how many zero groups each :: stands for', 'Routers forbid colons', 'It would become IPv4'], answer: 1, why: 'The total is always 8 groups. With two gaps, the zeros could be split in more than one way.' },
    { q: 'Your laptop’s IPv6 address starts with fe80:. What can it reach with that address?', options: ['Any website', 'Only Google', 'Only devices on the same local network', 'Only itself'], answer: 2, why: '[[Link-local|link-local]] addresses (fe80::/10) only work on the local network.' },
    { q: 'An IPv6-only phone wants a website that only has IPv4. What’s true?', options: ['The phone switches to 5G', 'It works the same as always', 'IPv6 is faster so it connects anyway', 'They can’t talk directly; something must translate, or the site must add IPv6'], answer: 3, why: 'IPv4 and IPv6 are separate protocols. That’s why most systems run [[dual stack|dual-stack]] for now.' },
  ],
  recap: '<b>IPv6</b> uses <b>128-bit</b> addresses: a 64-bit network prefix plus a 64-bit interface ID. Devices often build their own with <b>SLAAC</b>, and most networks run IPv4 and IPv6 side by side.',
  sources: [
    { label: 'RFC 4291: IP Version 6 Addressing Architecture (text form, ::, ::1, fe80, ff, no broadcast)', url: 'https://www.rfc-editor.org/rfc/rfc4291' },
    { label: 'RFC 4862: IPv6 Stateless Address Autoconfiguration (SLAAC)', url: 'https://www.rfc-editor.org/rfc/rfc4862' },
    { label: 'RFC 4213: Basic Transition Mechanisms for IPv6 (dual stack)', url: 'https://www.rfc-editor.org/rfc/rfc4213' },
    { label: 'ARIN: The IANA IPv4 Free Pool has Depleted (3 Feb 2011)', url: 'https://www.arin.net/vault/announcements/20110203/' },
    { label: 'Google IPv6 statistics (checked December 2026)', url: 'https://www.google.com/intl/en/ipv6/statistics.html' },
  ],
};
