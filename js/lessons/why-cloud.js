import { svg, at, C, server, rack, laptop, phone, flow, bubble, pill, txt, nimbus, bigCloud, datacenter, coin, crowd, office, truck, boxPkg, clock, worldMap, pin, warn, fire, lock, tile, ground, panel, person, check, cross, wrench } from '../art.js';
import { onMap } from '../geo.js';

const stack = (n, x, y, d = 0) => Array.from({ length: n }, (_, i) => at(x, y - i * 7, coin(), { anim: 'rise', d: d + i * .05 })).join('');

export default {
  id: 'why-cloud',
  title: 'Why cloud? (and the catches)',
  steps: [
    {
      tag: 'Story',
      title: 'Two friends, two apps',
      body: `<p>Priya and Arjun each build a food-delivery app in Hyderabad.</p>
             <p>Priya buys her own servers: a <b>big payment upfront</b>, then <b>weeks</b> waiting for delivery and setup. Arjun uses the cloud: <b>a few clicks</b>, live the same day, and a small bill for what he used.</p>
             <p>AWS sums up the reasons to choose the cloud in <b>six advantages</b>. Let’s go through them.</p>`,
      key: 'Same app, very different start.',
      scene: () => svg(`${ground()}
        ${at(36, 40, person({ color: C.coral }), { d: .05 })}${txt(52, 106, 'Priya', { size: 12, d: .15 })}
        ${at(20, 132, truck(), { d: .3 })}${at(96, 140, boxPkg(), { d: .45 })}
        ${pill(74, 200, 'Weeks to set up', { bg: C.coral, d: .6 })}
        ${`<path d="M180 30 V220" stroke="#D5DCF7" stroke-width="2" stroke-dasharray="5 6"/>`}
        ${at(258, 40, person({ color: C.sky }), { d: .2 })}${txt(274, 106, 'Arjun', { size: 12, d: .3 })}
        ${at(216, 140, phone(), { d: .4 })}
        ${flow('M252 160 Q 272 140 290 140', { color: C.sky, dur: 1.2, dots: 1, delay: .6 })}
        ${at(286, 118, nimbus(), { s: .55, d: .7 })}
        ${pill(268, 200, 'Live in minutes', { bg: C.mint, d: .8 })}
      `, { label: 'Priya waits weeks for servers; Arjun launches in minutes on the cloud' }),
    },
    {
      tag: 'Big idea',
      title: '1. Pay as you go',
      body: `<p>Owning servers means a big <b>[[CapEx|capex]]</b> payment before you even know if your app will succeed.</p>
             <p>The cloud swaps that for <b>[[OpEx|opex]]</b>: smaller, variable payments for what you actually use. AWS calls this <b>trading fixed expense for variable expense</b>.</p>`,
      key: 'No giant bill on day one.',
      scene: () => svg(`
        ${`<path d="M40 200 H330" stroke="${C.ink2}" stroke-width="2" stroke-linecap="round"/>`}
        ${stack(14, 62, 180, .1)}
        ${pill(74, 216, 'Buy upfront', { bg: C.coral, d: .5 })}
        ${[1, 2, 2, 3, 2, 3, 4].map((n, i) => stack(n, 150 + i * 26, 180, .7 + i * .12)).join('')}
        ${pill(240, 216, 'Pay monthly for use', { bg: C.mint, d: 1.4 })}
        ${txt(76, 60, 'CapEx', { size: 16, head: true, d: .4 })}
        ${txt(240, 130, 'OpEx', { size: 16, head: true, d: 1.2 })}
      `, { label: 'One tall pile of coins upfront versus small piles each month' }),
    },
    {
      tag: 'Big idea',
      title: '2. Giant-scale savings',
      body: `<p>AWS serves a huge number of customers, so it buys hardware, electricity and network capacity in enormous amounts.</p>
             <p>Buying at that scale lowers the cost of each unit, and AWS says this helps it offer <b>lower pay-as-you-go prices</b>. This is called <b>economies of scale</b>.</p>`,
      key: 'Bulk buying makes each unit cheaper.',
      scene: () => svg(`${ground()}
        ${at(115, 120, datacenter(), { d: .1 })}
        ${at(26, 200, crowd(6), { anim: 'rise', d: .4 })}
        ${at(226, 200, crowd(6, [C.sun, C.lilac, C.coral, C.mint, C.pink, C.sky]), { anim: 'rise', d: .5 })}
        ${flow('M70 200 Q 100 170 130 160', { color: C.coral, dur: 1.4, delay: .7 })}
        ${flow('M282 200 Q 260 170 236 160', { color: C.mint, dur: 1.4, delay: .8 })}
        ${pill(180, 92, 'Many customers → huge scale', { bg: C.ink, d: 1 })}
        ${pill(180, 54, 'Lower cost per unit ↓', { bg: C.mint, d: 1.3 })}
      `, { label: 'Many customers using one huge data center, lowering cost per unit' }),
    },
    {
      tag: 'Big idea',
      title: '3. Stop guessing capacity',
      body: `<p>Buy too few servers and your app crashes during a big sale. Buy too many and they sit idle, wasting money.</p>
             <p>In the cloud you don’t have to guess: add capacity when demand rises and remove it when it falls.</p>`,
      key: 'Capacity can follow demand instead of a guess.',
      scene: () => {
        const demand = 'M40 176 C 80 168, 100 156, 130 160 S 180 164, 200 146 S 228 62, 250 70 S 282 156, 320 156';
        return svg(`
          ${`<path d="M40 30 V200 H330" stroke="${C.ink2}" stroke-width="2" fill="none" stroke-linecap="round"/>`}
          ${txt(185, 218, 'time →', { size: 10, color: C.muted })}
          ${txt(30, 24, 'users', { size: 10, color: C.muted, anchor: 'start' })}
          ${`<path d="M40 118 H320" stroke="${C.coral}" stroke-width="3" stroke-dasharray="8 6" class="fadein" style="--d:.6s"/>`}
          ${pill(98, 104, 'Fixed guess', { bg: C.coral, d: .7 })}
          ${`<path d="${demand}" stroke="${C.ink}" stroke-width="3" fill="none" stroke-linecap="round" class="draw" style="--len:420;--d:.1s"/>`}
          ${`<path d="${demand}" transform="translate(0 -10)" stroke="${C.sky}" stroke-width="3" fill="none" stroke-linecap="round" class="draw" style="--len:420;--d:1.3s"/>`}
          ${pill(130, 140, 'Wasted (idle)', { bg: C.sun, fg: C.ink, d: 1 })}
          ${pill(240, 40, 'Crash!', { bg: C.coral, d: 1.1 })}
          ${pill(272, 186, 'Cloud follows demand', { bg: C.sky, d: 2 })}
        `, { label: 'Chart: a fixed capacity guess versus cloud capacity that follows demand' });
      },
    },
    {
      tag: 'Big idea',
      title: '4 & 5. Move faster, skip the chores',
      body: `<p><b>Speed and agility:</b> new servers, databases and tools are ready in minutes, so trying an idea is cheap and quick. If it fails, switch it off.</p>
             <p><b>Stop running data centers:</b> no racking servers, replacing disks or fixing cooling. Your team spends its time on <b>your customers</b>, not on hardware.</p>`,
      key: 'Experiment quickly; let the provider do the heavy lifting.',
      scene: () => svg(`
        ${tile(40, 34, `${clock(C.sky)}`, { bg: C.sky2, size: 84, d: .05 })}
        ${txt(82, 142, 'Minutes, not weeks', { size: 12, d: .2 })}
        ${tile(236, 34, `<g transform="translate(0 0)">${wrench()}</g>`, { bg: C.coral2, size: 84, d: .2 })}
        ${at(290, 30, cross(), { d: .6 })}
        ${txt(278, 142, 'No hardware chores', { size: 12, d: .35 })}
        ${at(140, 160, nimbus({ mood: 'happy' }), { s: 1, anim: 'float', d: .6 })}
        ${bubble(214, 168, ['More time for', 'your customers!'], { w: 110, d: .9, tail: 'l' })}
      `, { label: 'A clock for speed and a crossed-out wrench for no hardware maintenance' }),
    },
    {
      tag: 'Big idea',
      title: '6. Go global in minutes',
      body: `<p>Cloud providers have data centers in many countries. With a few clicks you can run your app close to users in India, Europe or America.</p>
             <p>Closer servers mean lower <b>[[latency]]</b>, so your app feels faster. Building your own data centers abroad would take years.</p>`,
      key: 'Reach users worldwide without building anything.',
      scene: () => {
        const W = 336, P = (c) => { const p = onMap(c, W); return [12 + p.x, 58 + p.y]; };
        const cities = [['Mumbai', [19.08, 72.88], C.coral, 20], ['Frankfurt', [50.11, 8.68], C.sky, -18], ['N. Virginia', [39.04, -77.49], C.mint, -18], ['Sydney', [-33.87, 151.21], C.lilac, -18], ['São Paulo', [-23.55, -46.63], C.sun, 20]];
        const [hx, hy] = P(cities[0][1]);
        return svg(`
        ${at(12, 58, worldMap(W), { anim: 'fadein' })}
        ${cities.slice(1).map(([, c, col], i) => { const [x, y] = P(c); return flow(`M${hx} ${hy} Q ${(hx + x) / 2} ${Math.min(hy, y) - 34} ${x} ${y}`, { color: col, dur: 2, dots: 1, delay: .5 + i * .2 }); }).join('')}
        ${cities.map(([n, c, col, dy], i) => { const [x, y] = P(c); return `${at(x, y, pin(col), { d: .2 + i * .15 })}${pill(x, y + dy, n, { bg: col, fg: i === 4 ? C.ink : '#fff', size: 10.5, d: .35 + i * .15 })}`; }).join('')}
      `, { label: 'A world map with app copies running in several cities' });
      },
    },
    {
      tag: 'Careful',
      title: 'Catch 1: bills and lock-in',
      body: `<p><b>Surprise bills.</b> Pay-as-you-go also means pay-if-you-forget. A server left running, or a mistake that creates many resources, keeps costing money. Set up spending alerts like <b>[[AWS Budgets|budget]]</b> from day one.</p>
             <p><b>[[Vendor lock-in|vendor-lock-in]].</b> The more you build on one provider’s special services, the harder it can be to move later. Choose with your eyes open.</p>`,
      key: 'Watch your bill; know what’s hard to move.',
      scene: () => svg(`${ground()}
        ${at(40, 100, server(), { s: 1.2, d: .1 })}
        ${pill(86, 86, 'Forgot to switch off', { bg: C.ink2, d: .3 })}
        ${[1, 2, 4, 7, 11].map((n, i) => stack(n, 120 + i * 30, 200, .4 + i * .15)).join('')}
        ${at(278, 60, warn(), { s: 1.4, anim: 'pop', d: 1.3 })}
        ${pill(278, 112, 'Bill keeps growing', { bg: C.coral, d: 1.5 })}
      `, { label: 'A forgotten server and a coin pile that keeps growing' }),
    },
    {
      tag: 'Careful',
      title: 'Catch 2: internet, outages, security',
      body: `<ul><li><b>You need the internet.</b> If your connection to the cloud drops, you can’t reach your systems.</li>
        <li><b>Outages still happen</b>, even at the biggest providers. Good cloud designs plan for failure, for example by running in more than one location.</li>
        <li><b>Security is still partly your job.</b> The provider protects its buildings and hardware; you protect your data, passwords and settings. That’s the <b>[[shared responsibility model|shared-responsibility]]</b>, coming up in Chapter 5.</li></ul>`,
      key: 'The cloud is powerful, not magic. Plan for failure.',
      scene: () => svg(`${ground()}
        ${at(110, 30, bigCloud(), { s: .95, anim: 'float' })}
        ${at(64, 150, laptop(), { d: .2 })}
        ${`<path d="M110 150 L 150 116" stroke="${C.coral}" stroke-width="3" stroke-dasharray="6 6" class="fadein" style="--d:.4s"/>`}
        ${at(118, 120, cross(), { d: .7 })}
        ${pill(96, 220, 'No internet', { bg: C.coral, d: .8 })}
        ${at(240, 150, server({ off: true }), { d: .4 })}${at(254, 130, fire(), { s: .9, d: 1 })}
        ${pill(262, 228, 'Outage', { bg: C.ink2, d: 1.1 })}
        ${at(198, 108, lock(), { d: 1.3 })}
      `, { label: 'A broken internet link, a server outage and a lock for security' }),
    },
    {
      tag: 'Recap',
      title: 'The full picture',
      body: `<p><b>The six advantages (AWS):</b> pay as you go, economies of scale, stop guessing capacity, speed and agility, no data centers to run, go global in minutes.</p>
             <p><b>The catches:</b> surprise bills, vendor lock-in, needing the internet, outages, and security that is still partly yours.</p>`,
      key: 'Huge benefits, real trade-offs. Smart teams use both lists.',
      scene: () => svg(`
        ${panel(18, 22, 196, 200, { fill: '#fff', stroke: C.mint, r: 16, anim: 'rise' })}
        ${txt(116, 46, 'Advantages', { size: 14, head: true, d: .1 })}
        ${['Pay as you go', 'Economies of scale', 'No capacity guessing', 'Speed & agility', 'No data centers to run', 'Global in minutes'].map((t, i) => `${at(30, 58 + i * 26, check(), { s: .75, d: .2 + i * .1 })}${txt(54, 72 + i * 26, t, { size: 11, anchor: 'start', d: .25 + i * .1 })}`).join('')}
        ${panel(222, 22, 122, 150, { fill: '#fff', stroke: C.coral, r: 16, anim: 'rise', d: .4 })}
        ${txt(283, 46, 'Catches', { size: 14, head: true, d: .5 })}
        ${['Surprise bills', 'Lock-in', 'Needs internet', 'Outages', 'Your security'].map((t, i) => `${txt(234, 72 + i * 22, '• ' + t, { size: 11, anchor: 'start', d: .6 + i * .1 })}`).join('')}
      `, { label: 'Recap: six advantages and five catches' }),
    },
  ],
  quiz: [
    { q: 'What does “trade fixed expense for variable expense” mean?', options: ['Pay a big amount upfront for servers', 'Pay for what you use, as you use it', 'Never pay for anything', 'Pay only once a year'], answer: 1, why: 'Instead of a big upfront [[CapEx|capex]] purchase, you pay variable [[OpEx|opex]] for actual use.' },
    { q: 'Why can a big provider offer lower prices per unit?', options: ['Economies of scale: it buys in huge amounts', 'Its servers never break', 'Governments pay for it', 'It uses older hardware'], answer: 0, why: 'Serving huge numbers of customers lets AWS buy at massive scale, lowering cost per unit.' },
    { q: 'Which of these is a real risk of using the cloud?', options: ['You must buy servers upfront', 'Bills can surprise you if you forget running resources', 'You can never go global', 'You can’t scale down'], answer: 1, why: 'Pay-as-you-go cuts both ways. Use alerts like [[AWS Budgets|budget]] to stay in control.' },
    { q: 'Big cloud providers never have outages. True?', options: ['True, the cloud never fails', 'False, outages can happen, so design for failure', 'True, but only in India', 'False, the cloud is always down'], answer: 1, why: 'Even the largest providers have outages. Good designs spread across locations to survive them.' },
  ],
  recap: 'The cloud lets you <b>pay as you go, scale on demand, move fast and go global</b>, but you must still watch costs, plan for failure and secure your own stuff.',
  sources: [
    { label: 'AWS whitepaper: Six advantages of cloud computing', url: 'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html' },
    { label: 'AWS: What is cloud computing?', url: 'https://aws.amazon.com/what-is-cloud-computing/' },
    { label: 'AWS shared responsibility model', url: 'https://aws.amazon.com/compliance/shared-responsibility-model/' },
  ],
};
