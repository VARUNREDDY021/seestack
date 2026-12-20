import { svg, at, C, server, db, bucket, person, lock, check, cross, warn, coin, flow, pill, txt, nimbus, ground } from '../art.js';
import { card, list, area, tx, widget, good, bad, note, pills, press, sortGame, code } from '../kit.js';
import { shield } from '../icons.js';

const vpc = (t, c = C.sky, cidr = '') => `<rect width="74" height="58" rx="14" fill="#fff" stroke="${c}" stroke-width="2.6"/>${tx(37, cidr ? 27 : 34, t, { size: 13, weight: 800 })}${cidr ? tx(37, 43, cidr, { size: 10, color: C.muted }) : ''}`;
const hub = `<circle cx="30" cy="30" r="29" fill="${C.ink}"/><path d="M14 22 h24 M32 15 l7 7 l-7 7 M46 39 H22 M28 32 l-7 7 l7 7" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;

export default {
  id: 'connecting-vpcs',
  title: 'Connecting many networks',
  steps: [
    {
      tag: 'Story',
      title: 'Islands that need bridges',
      body: `<p>You gave each team its own account and its own [[VPC|vpc]]. They’re like islands: safe, but alone.</p>
             <p>Now the shop island needs data from the payments island. You could shout across the open sea (the internet). Or you could build a <b>private bridge</b>.</p>`,
      key: 'VPCs are separate by default. You decide which ones get a bridge.',
      scene: () => svg(`<rect y="150" width="360" height="110" fill="${C.sky}" opacity=".35"/>
        ${[[70, 'shop', server(), C.mint], [290, 'payments', db(C.lilac), C.lilac]].map(([x, t, ic, c], i) => `<ellipse cx="${x}" cy="168" rx="64" ry="20" fill="#F2CB95"/><ellipse cx="${x}" cy="160" rx="60" ry="16" fill="${C.mint}"/>${at(x - 22, 98, ic, { d: i * .2 })}${txt(x, 206, t, { size: 13, d: .2 + i * .2 })}`).join('')}
        <path d="M122 152 Q180 112 238 152" fill="none" stroke="${C.ink2}" stroke-width="5" class="draw" style="--len:140;--d:.7s"/>${flow('M122 146 Q180 106 238 146', { color: C.sun, dur: 1.6, dots: 2, delay: 1.2 })}${pill(180, 92, 'private bridge', { bg: C.ink, d: 1.1 })}
      `, { label: 'Two islands, shop and payments, joined by a private bridge' }),
    },
    {
      tag: 'Big idea',
      title: 'VPC peering: one bridge, two islands',
      body: `<p><b>[[VPC peering|vpc-peering]]</b> connects two VPCs privately, even in different accounts or Regions. It has two rules:</p>
             <ul><li>The address ranges ([[CIDR|cidr]]) <b>must not overlap</b>. Two houses with the same address confuse the postman.</li><li>It’s <b>not passed on</b>: if A connects to B and B to C, then A still can’t reach C.</li></ul>`,
      key: 'Peering joins exactly two VPCs. Friends of friends don’t count.',
      scene: () => svg(`
        ${at(18, 84, vpc('A', C.sky, '10.1.0.0/16'))}${at(143, 84, vpc('B', C.mint, '10.2.0.0/16'), { d: .2 })}${at(268, 84, vpc('C', C.lilac, '10.3.0.0/16'), { d: .4 })}
        <path d="M92 112 H143 M217 112 H268" stroke="${C.ink2}" stroke-width="4"/>${at(107, 76, check(), { d: .6 })}${at(232, 76, check(), { d: .7 })}
        <path d="M55 146 Q180 226 305 146" fill="none" stroke="${C.coral}" stroke-width="3" stroke-dasharray="7 6" class="fadein" style="--d:1s"/>${at(169, 175, cross(), { d: 1.2 })}${pill(180, 222, 'A can’t reach C through B', { bg: C.coral, d: 1.4 })}${txt(180, 46, 'each VPC has its own address range', { size: 11.5, color: C.muted, d: .5 })}
      `, { label: 'A is peered with B and B with C, but A cannot reach C' }),
    },
    {
      tag: 'Try it',
      title: 'The bridge explosion',
      body: `<p>Every VPC should reach every other one. Add VPCs and count the links you need with peering. Then switch to a <b>hub</b>.</p>`,
      key: 'Peering for a few. A hub for many.',
      mount(el) {
        let n = 4, k = 'peer';
        const paint = widget(el, {
          view: '0 0 360 212', label: 'VPCs connected by peering or through a hub',
          controls: `${pills([['peer', 'Peering'], ['hub', 'Hub']], k)}<label class="w-ctrl">VPCs <input type="range" data-n min="2" max="12" value="${n}"></label>`,
        }, (sv, ro) => {
          const P = Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + i / n * Math.PI * 2; return [180 + Math.cos(a) * 128, 106 + Math.sin(a) * 82]; });
          let l = ''; if (k === 'hub') P.forEach(([x, y]) => (l += `M${x} ${y}L180 106`)); else P.forEach((p, i) => P.slice(i + 1).forEach((q) => (l += `M${p}L${q}`)));
          const links = k === 'hub' ? n : n * (n - 1) / 2;
          sv.innerHTML = `<path d="${l}" stroke="${k === 'hub' ? C.mint : links > 10 ? C.coral : C.sky}" stroke-width="2.4" opacity=".75"/>${P.map(([x, y], i) => `<rect x="${x - 17}" y="${y - 14}" width="34" height="28" rx="9" fill="#fff" stroke="${C.sky}" stroke-width="2.2"/>${tx(x, y + 4.5, String.fromCharCode(65 + i), { size: 12.5, weight: 800 })}`).join('')}${k === 'hub' ? `<g transform="translate(156 82) scale(.8)">${hub}</g>` : ''}`;
          ro.innerHTML = (links > 10 && k === 'peer' ? bad : good)(`${n} VPCs need ${links} link${links > 1 ? 's' : ''}`); press(el, k);
        });
        el.onclick = (e) => { const b = e.target.closest('[data-v]'); if (b) { k = b.dataset.v; paint(); } };
        el.oninput = (e) => { n = +e.target.value; paint(); };
        return () => { el.onclick = null; el.oninput = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'Transit Gateway: the main station',
      body: `<p><b>AWS [[Transit Gateway|transit-gateway]]</b> is that hub. Each network plugs in once, like train lines meeting at a central station. Your own office can plug in too.</p>
             <p>The station also has <b>route tables</b>, so you decide which line may go where. Testing and the real shop can share a station and still never meet.</p>
             <p><small>Mumbai, December 2026: $0.07 per attachment per hour, plus $0.02 per GB.</small></p>`,
      key: 'Plug in once. Control who reaches whom in one place.',
      scene: () => svg(`
        ${[[20, 24, 'shop', C.mint], [266, 24, 'payments', C.mint], [20, 156, 'testing', C.coral], [266, 156, 'office', C.sky]].map(([x, y, t, c], i) => `<path d="M${x + 37} ${y + 29} L180 119" stroke="${c}" stroke-width="4" class="fadein" style="--d:${.3 + i * .15}s"/>${at(x, y, `<rect width="74" height="58" rx="14" fill="#fff" stroke="${c}" stroke-width="2.6"/>${tx(37, 34, t, { size: 12.5, weight: 800 })}`, { d: i * .15 })}`).join('')}
        ${flow('M94 62 L160 106', { color: C.sun, dur: 1, dots: 1, delay: 1 })}${flow('M200 106 L266 62', { color: C.sun, dur: 1, dots: 1, delay: 1.5 })}${at(147, 86, hub, { s: 1.1, d: .5 })}${at(116, 130, cross(), { s: .85, d: 1.4 })}${txt(180, 182, 'testing can’t', { size: 11, color: '#B5321E', d: 1.6 })}${txt(180, 197, 'enter the shop', { size: 11, color: '#B5321E', d: 1.6 })}${txt(180, 72, 'Transit Gateway', { size: 12, d: .8 })}
      `, { label: 'Shop, payments, testing and office plug into a transit gateway; testing is kept out of the shop' }),
    },
    {
      tag: 'Big idea',
      title: 'PrivateLink: a serving window',
      body: `<p>Sometimes you don’t want a bridge at all. The payments team only wants to offer <b>one service</b>, not open its whole island.</p>
             <p><b>AWS [[PrivateLink|privatelink]]</b> puts a small private door, an <b>interface endpoint</b>, inside <b>your</b> VPC. You can use that one service and see nothing else. Many AWS services can be reached this way too, without using the internet.</p>`,
      key: 'A bridge opens a network. PrivateLink opens one service.',
      scene: () => svg(`
        ${area(14, 40, 146, 168, 'your VPC', { color: C.sky, size: 11.5 })}${area(200, 40, 146, 168, 'payments VPC', { color: C.lilac, size: 11.5, d: .2 })}
        ${at(32, 92, server(), { d: .3 })}${at(122, 92, `<rect width="38" height="52" rx="10" fill="${C.sun}"/><rect x="8" y="9" width="22" height="20" rx="4" fill="#fff"/><rect x="4" y="33" width="30" height="5" rx="2" fill="#C98F4E"/>`, { d: .5 })}${txt(112, 166, 'private door', { size: 11, d: .6 })}
        ${flow('M78 116 L 120 116', { color: C.mint, dur: .7, dots: 1, delay: .8 })}${flow('M164 116 L 222 92', { color: C.mint, dur: .8, dots: 1, delay: 1.1 })}${card(222, 70, 112, 46, { title: 'payment', icon: check(), color: C.mint, d: .7, size: 11 })}${card(222, 124, 112, 34, { title: 'other servers', d: .9, size: 11, fill: '#F1F3FC' })}${card(222, 164, 112, 34, { title: 'databases', d: 1, size: 11, fill: '#F1F3FC' })}${at(186, 132, cross(), { s: .9, d: 1.3 })}
      `, { label: 'A private door in your VPC leads only to the payment service, not to other servers or databases' }),
    },
    {
      tag: 'Try it',
      title: 'Pick the connection',
      body: `<p>Which one fits best?</p>`,
      mount: (el) => sortGame(el, {
        prompt: 'What fits?',
        bins: [{ id: 'peer', name: 'VPC peering', sub: 'two networks' }, { id: 'tgw', name: 'Transit Gateway', sub: 'a hub' }, { id: 'pl', name: 'PrivateLink', sub: 'one service' }],
        items: [
          ['30 VPCs and two offices must be connected', 'tgw', 'Peering would need hundreds of links. A hub needs one plug each.'],
          ['Two VPCs swap a lot of data, and nothing else is planned', 'peer', 'Simple, direct, and with no hourly charge.'],
          ['A company sells an API to customers with their own VPCs', 'pl', 'Customers get one private door and don’t see the seller’s network.'],
          ['You use a partner’s service, and both use the range 10.0.0.0/16', 'pl', 'Peering can’t work with overlapping ranges. PrivateLink can.'],
          ['Security wants one place to control traffic between all teams', 'tgw', 'Its route tables decide who may reach whom.'],
        ],
      }),
    },
    {
      tag: 'Careful',
      title: 'Two classic mistakes',
      body: `<ul><li><b>Same addresses everywhere.</b> If every team picks 10.0.0.0/16, you can’t simply join them later. Make an <b>address plan</b> for the whole company on day one.</li>
             <li><b>Paying to visit S3.</b> Private servers often reach S3 through a [[NAT gateway|nat-gateway]], which charges $0.056 for each GB. A <b>gateway endpoint</b> for S3 or DynamoDB does the same job at <b>no extra charge</b>.</li></ul>
             <p><small>Price: Mumbai, December 2026.</small></p>`,
      key: 'Plan addresses early. Add the free S3 endpoint.',
      scene: () => svg(`
        ${at(16, 100, server(), { s: 1.05 })}${txt(39, 180, 'private', { size: 11, d: .1 })}${at(290, 98, bucket(), { s: 1.15 })}${txt(314, 180, 'S3', { size: 12, d: .1 })}
        ${flow('M66 112 C 110 60, 130 60, 150 60 L 210 60 C 240 60, 250 70, 286 112', { color: C.coral, dur: 2, dots: 3, delay: .4 })}${card(118, 36, 124, 46, { title: 'NAT gateway', lines: ['$56 per 1,000 GB'], d: .3, size: 12, fill: C.coral2 })}
        ${flow('M66 136 C 110 186, 130 186, 150 186 L 210 186 C 240 186, 250 176, 286 140', { color: C.mint, dur: 1.4, dots: 3, delay: .7 })}${card(118, 163, 124, 46, { title: 'S3 endpoint', lines: ['no extra charge'], d: .6, size: 12, fill: C.mint2 })}${txt(180, 127, 'same files, two paths', { size: 11, color: C.muted, d: .9 })}
      `, { label: 'Files travel to S3 through a paid NAT gateway or a free endpoint' }),
    },
    {
      tag: 'Recap',
      title: 'Bridges, stations, windows',
      body: `<ul><li><b>Peering</b>: a direct link between two VPCs. Not passed on.</li><li><b>Transit Gateway</b>: a hub for many networks.</li><li><b>PrivateLink</b>: a private door to one service.</li><li>Addresses must <b>not overlap</b>, so plan them early.</li></ul>`,
      scene: () => svg(`${ground()}${[0, 1, 2, 3].map((i) => `<path d="M180 138 L ${[66, 112, 248, 294][i]} ${[118, 186, 186, 118][i]}" stroke="${C.mint}" stroke-width="4"/>${at([40, 86, 222, 268][i], [100, 166, 166, 100][i], `<rect width="52" height="38" rx="12" fill="#fff" stroke="${C.sky}" stroke-width="2.6"/>${tx(26, 24, 'ABCD'[i], { size: 15, weight: 800 })}`, { d: i * .15 })}`).join('')}${at(147, 106, hub, { s: 1.1, d: .5 })}${at(146, 18, nimbus(), { s: 1, anim: 'float', d: .8 })}`, { label: 'Recap: four networks joined by one hub' }),
    },
  ],
  quiz: [
    { q: 'A is peered with B, and B with C. Can A reach C?', options: ['Yes, through B', 'No, peering isn’t passed on', 'Only at night', 'Only with a bigger server'], answer: 1, why: 'A and C would need their own link, or a hub such as [[Transit Gateway|transit-gateway]].' },
    { q: 'You have 25 VPCs that should all be connected. What’s the sensible choice?', options: ['300 peering links', 'A Transit Gateway', 'A very long cable', 'Public IP addresses for all'], answer: 1, why: 'Each VPC plugs in once.' },
    { q: 'Two VPCs both use 10.0.0.0/16. What’s the problem?', options: ['They’re too big', 'They can’t be peered because addresses overlap', 'They cost more', 'Nothing'], answer: 1, why: 'The same address would exist on both sides.' },
    { q: 'You want to share just one service with another company’s VPC. What do you use?', options: ['PrivateLink', 'VPC peering with everything', 'A shared password', 'A public S3 bucket'], answer: 0, why: 'They get a private door to that service and nothing more.' },
  ],
  recap: 'Use <b>peering</b> for two networks, a <b>Transit Gateway</b> for many, and <b>PrivateLink</b> for one service. Plan your addresses early.',
  sources: [
    { label: 'AWS Docs: What is VPC peering?', url: 'https://docs.aws.amazon.com/vpc/latest/peering/what-is-vpc-peering.html' },
    { label: 'AWS Docs: How VPC peering works (limits)', url: 'https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html' },
    { label: 'AWS Docs: What is a transit gateway?', url: 'https://docs.aws.amazon.com/vpc/latest/tgw/what-is-transit-gateway.html' },
    { label: 'AWS: Transit Gateway pricing', url: 'https://aws.amazon.com/transit-gateway/pricing/' },
    { label: 'AWS Docs: What is AWS PrivateLink?', url: 'https://docs.aws.amazon.com/vpc/latest/privatelink/what-is-privatelink.html' },
    { label: 'AWS Docs: Gateway endpoints', url: 'https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html' },
    { label: 'AWS: VPC pricing (NAT gateway)', url: 'https://aws.amazon.com/vpc/pricing/' },
  ],
};
