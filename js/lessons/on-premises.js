import { svg, at, C, server, rack, office, flow, bubble, pill, txt, nimbus, person, truck, boxPkg, clock, coin, bolt, snow, lock, wrench, warn, tile, ground, panel, check } from '../art.js';

const calendar = (label) => `<rect x="0" y="4" width="46" height="44" rx="7" fill="#fff" stroke="${C.coral}" stroke-width="2"/>
  <rect x="0" y="4" width="46" height="13" rx="7" fill="${C.coral}"/><rect x="0" y="12" width="46" height="5" fill="${C.coral}"/>
  <rect x="11" y="0" width="3" height="9" rx="1.5" fill="${C.ink}"/><rect x="32" y="0" width="3" height="9" rx="1.5" fill="${C.ink}"/>
  <text x="23" y="38" text-anchor="middle" font-size="11" font-weight="800" fill="${C.ink}" font-family="DM Sans, sans-serif">${label}</text>`;

const generator = () => `<rect x="0" y="6" width="40" height="26" rx="5" fill="${C.sun}"/><rect x="5" y="11" width="16" height="16" rx="3" fill="#E0A21B"/>
  <rect x="25" y="11" width="10" height="3" rx="1.5" fill="${C.ink}"/><rect x="25" y="17" width="10" height="3" rx="1.5" fill="${C.ink}"/><rect x="8" y="0" width="6" height="7" rx="2" fill="${C.ink2}"/>`;

const coinStack = (n, x0, d0 = 0) => Array.from({ length: n }, (_, i) => at(x0, 190 - i * 9, coin(), { anim: 'rise', d: d0 + i * 0.06 })).join('');

export default {
  id: 'on-premises',
  title: 'Running your own servers',
  steps: [
    {
      tag: 'Story',
      title: 'You’re launching an app',
      body: `<p>Say you’re starting <b>ChaiCart</b>, an app to order tea and snacks. It needs servers to run.</p>
             <p>Before the cloud, the usual answer was: <b>buy your own</b>. Put them in a room in your office, or in space you rent in a data center, and run everything yourself.</p>`,
      key: 'Before cloud: if you needed servers, you bought them.',
      scene: () => svg(`${ground()}
        ${at(40, 130, office(), { s: 1.15 })}
        ${pill(82, 118, 'ChaiCart HQ', { bg: C.ink, d: .3 })}
        ${panel(170, 96, 160, 122, { fill: '#fff', stroke: '#D5DCF7', r: 16, d: .2 })}
        ${txt(250, 116, 'Server room', { size: 12, d: .3, head: true })}
        ${at(184, 126, rack({ units: 4 }), { s: .8, d: .4 })}
        ${at(246, 134, server(), { s: .9, d: .5 })}
        ${at(288, 134, server({ led: C.sun }), { s: .9, d: .6 })}
        ${at(130, 22, nimbus({ mood: 'happy' }), { s: .9, anim: 'float', d: .7 })}
        ${bubble(200, 24, ['All ours!'], { w: 80, tail: 'l', d: 1 })}
      `, { label: 'An office with its own server room' }),
    },
    {
      tag: 'Big idea',
      title: 'On-premises = you own it, you run it',
      body: `<p><b>[[on-premises]]</b> (often shortened to <b>on-prem</b>) means the servers belong to you and your team looks after them.</p>
             <p>The building may be your own office or a rented data center space, but the machines, and every problem with them, are <b>yours</b>.</p>`,
      key: 'On-prem: your hardware, your responsibility.',
      scene: () => svg(`${ground()}
        ${at(60, 100, rack({ units: 5 }), { s: 1.1 })}
        ${at(150, 140, person({ color: C.sky }), { s: 1.3, d: .3 })}
        ${at(210, 140, person({ color: C.mint, hair: '#5A3A22' }), { s: 1.3, d: .4 })}
        ${pill(180, 112, 'Your team', { bg: C.ink, d: .6 })}
        ${pill(96, 82, 'Your servers', { bg: C.coral, d: .5 })}
        ${at(274, 140, `<g transform="scale(1.6)">${wrench()}</g>`, { d: .8 })}
      `, { label: 'A rack of servers and the team that looks after it' }),
    },
    {
      tag: 'Story',
      title: 'Step 1: buy and wait',
      body: `<p>Need more servers? You choose models, get price quotes, pay, and wait for delivery. Then they’re unpacked, mounted in racks, cabled up and set up.</p>
             <p>This can take <b>weeks or even months</b>. And you pay a big amount <b>up front</b>, before the app earns a rupee.</p>`,
      key: 'New capacity is slow to get and paid for in advance.',
      scene: () => svg(`${ground()}
        ${at(10, 150, truck(), { s: 1.15, anim: 'rise' })}
        ${at(100, 158, boxPkg(), { d: .3 })}${at(110, 132, boxPkg(), { d: .4 })}
        ${flow('M150 170 L 240 170', { color: C.muted, dur: 2, dots: 2 })}
        ${at(254, 120, server(), { s: 1, d: .7 })}
        ${at(150, 40, calendar('Week 1'), { d: .5 })}
        ${at(206, 40, calendar('Week 6'), { d: .8 })}
        ${at(262, 40, calendar('Week 10'), { d: 1.1 })}
        ${pill(80, 64, '₹₹₹ paid now', { bg: C.coral, d: .3 })}
      `, { label: 'Servers delivered by truck while weeks pass on calendars' }),
    },
    {
      tag: 'Fact',
      title: 'Step 2: everything servers need',
      body: `<p>Servers don’t just sit there. To run 24×7 they need:</p>
        <ul><li><b>Space</b>: a room or rented data center racks.</li>
        <li><b>Power</b>, plus backup batteries ([[ups]]) and generators for power cuts.</li>
        <li><b>Cooling</b>, because servers get very hot.</li>
        <li><b>Network</b> links, often from more than one provider.</li>
        <li><b>Physical security</b>: locks, cameras, access control.</li></ul>`,
      key: 'Owning servers means owning their whole environment.',
      scene: () => svg(`
        ${tile(26, 30, `<rect x="2" y="2" width="22" height="22" rx="3" fill="none" stroke="${C.ink2}" stroke-width="2.4"/><path d="M2 13 H24 M13 2 V24" stroke="${C.ink2}" stroke-width="2"/>`, { bg: C.sky2, size: 56, d: .05 })}
        ${txt(54, 104, 'Space', { size: 11, d: .1 })}
        ${tile(96, 30, `<g transform="translate(3 -2)">${bolt()}</g>`, { bg: C.sun2, size: 56, d: .15 })}
        ${txt(124, 104, 'Power', { size: 11, d: .2 })}
        ${tile(166, 30, `<g transform="translate(1 1)">${snow()}</g>`, { bg: C.sky2, size: 56, d: .25 })}
        ${txt(194, 104, 'Cooling', { size: 11, d: .3 })}
        ${tile(236, 30, `<path d="M2 13 a11 11 0 1 0 22 0 a11 11 0 1 0 -22 0 M2 13 H24 M13 2 c-6 7 -6 15 0 22 M13 2 c6 7 6 15 0 22" fill="none" stroke="${C.mint}" stroke-width="2"/>`, { bg: C.mint2, size: 56, d: .35 })}
        ${txt(264, 104, 'Network', { size: 11, d: .4 })}
        ${tile(96, 124, `<g transform="translate(-1 -3)">${lock()}</g>`, { bg: C.lilac2, size: 56, d: .45 })}
        ${txt(124, 198, 'Security', { size: 11, d: .5 })}
        ${tile(166, 124, `<g transform="translate(-7 -3)">${generator()}</g>`, { bg: C.coral2, size: 56, d: .55 })}
        ${txt(194, 198, 'Backup power', { size: 11, d: .6 })}
        ${at(246, 130, nimbus({ mood: 'wow' }), { s: .75, anim: 'float', d: .8 })}
      `, { label: 'Six needs: space, power, cooling, network, security, backup power' }),
    },
    {
      tag: 'Careful',
      title: 'Step 3: keep it all running',
      body: `<p>Then the daily work begins, done by your own <b>staff</b>:</p>
        <ul><li>Install updates and security fixes (<b>[[patching]]</b>).</li>
        <li>Replace broken disks, fans and power supplies, sometimes at 3 a.m.</li>
        <li>Take <b>[[backups|backup]]</b> and test that they work.</li>
        <li>Replace old hardware every few years.</li></ul>`,
      key: 'Running servers is a never-ending job.',
      scene: () => svg(`${ground()}
        ${at(150, 90, server({ off: true }), { s: 1.4, anim: 'shake' })}
        ${at(206, 72, warn(), { d: .3 })}
        ${at(78, 128, person({ color: C.sky }), { s: 1.3, d: .2 })}
        ${at(116, 150, `<g transform="scale(1.2)">${wrench()}</g>`, { d: .4 })}
        ${at(36, 40, clock(), { d: .5 })}
        ${txt(50, 88, '3:00 a.m.', { size: 11, d: .6 })}
        ${pill(276, 120, 'Disk failed', { bg: C.coral, d: .7 })}
        ${pill(276, 152, 'Update needed', { bg: C.ink2, d: .85 })}
        ${pill(276, 184, 'Backup check', { bg: C.lilac, d: 1 })}
      `, { label: 'A failed server at 3 a.m. with an engineer fixing it' }),
    },
    {
      tag: 'Big idea',
      title: 'CapEx vs OpEx',
      body: `<p>Buying servers is a <b>[[capex]]</b>: a large payment up front for something you own.</p>
             <p>Paying monthly for what you use, like an electricity bill, is <b>[[opex]]</b>. As you’ll see, the cloud turns most of that big up-front payment into a pay-as-you-go bill.</p>`,
      key: 'CapEx = pay big, first. OpEx = pay as you go.',
      scene: () => svg(`${ground(226)}
        ${coinStack(9, 58)}
        ${pill(70, 92, 'CapEx', { bg: C.coral, d: .7 })}
        ${txt(70, 248, 'Big payment, day 1', { size: 10, color: C.ink2, d: .8 })}
        ${[0, 1, 2, 3, 4, 5].map((m) => coinStack(2, 172 + m * 26, .9 + m * .12)).join('')}
        ${pill(250, 150, 'OpEx', { bg: C.mint, d: 1.6 })}
        ${txt(250, 248, 'Small payments, monthly', { size: 10, color: C.ink2, d: 1.7 })}
      `, { label: 'A tall stack of coins paid at once versus small monthly stacks' }),
    },
    {
      tag: 'Fact',
      title: 'On-prem still makes sense sometimes',
      body: `<p>On-prem isn’t “wrong”. Many organisations still run their own servers, often alongside the cloud, when:</p>
        <ul><li><b>Rules</b> say certain data must stay in specific places or systems.</li>
        <li>They need <b>special hardware</b> or very low delay to nearby machines, like in a factory.</li>
        <li>Their workload is <b>steady and predictable</b>, so owning can cost less over time.</li>
        <li>They’ve already invested heavily in their own data centers.</li></ul>`,
      key: 'Pick the right tool for the job.',
      scene: () => svg(`${ground()}
        ${at(36, 112, rack({ units: 4 }), { s: .95 })}
        ${pill(66, 98, 'On-prem', { bg: C.ink, d: .3 })}
        <g transform="translate(180 150)"><g class="pop" style="--d:.2s">
          <path d="M-60 0 H60" stroke="${C.ink2}" stroke-width="4" stroke-linecap="round"/>
          <path d="M0 0 V60 M-20 60 H20" stroke="${C.ink2}" stroke-width="4" stroke-linecap="round"/>
          <circle r="6" fill="${C.sun}"/>
        </g></g>
        ${at(236, 104, `<path d="M12 38 a11 11 0 0 1 -1 -22 a15 15 0 0 1 27 -8 a12 12 0 0 1 19 9 a10.5 10.5 0 0 1 -2 21 z" fill="#fff" stroke="#CBD5FA" stroke-width="2"/>`, { s: 1.3, d: .4 })}
        ${pill(276, 98, 'Cloud', { bg: C.sky, d: .5 })}
        ${at(130, 40, check(), { d: .8 })}${at(206, 40, check(), { d: .9 })}
        ${txt(180, 30, 'both have their place', { size: 11, color: C.muted, d: 1 })}
      `, { label: 'A balance between on-prem and cloud' }),
    },
    {
      tag: 'Recap',
      title: 'The on-prem trade-off',
      body: `<ul><li><b>On-prem</b> = you buy, house and run your own servers.</li>
        <li>You pay <b>up front (CapEx)</b> and wait weeks for new hardware.</li>
        <li>You handle space, power, cooling, network, security, staff, repairs and upgrades.</li>
        <li>It gives full control and still suits some cases.</li></ul>
        <p>But there’s one problem that’s really hard on-prem: guessing how many servers you’ll need. Let’s play that game next!</p>`,
      scene: () => svg(`${ground()}
        ${at(50, 118, office(), { s: .95 })}
        ${at(150, 140, rack({ units: 3 }), { s: .7, d: .2 })}
        ${pill(220, 70, 'Control ✓', { bg: C.mint, d: .4 })}
        ${pill(220, 100, 'Up-front cost', { bg: C.coral, d: .55 })}
        ${pill(220, 130, 'Slow to grow', { bg: C.coral, d: .7 })}
        ${pill(220, 160, 'Lots to manage', { bg: C.coral, d: .85 })}
        ${at(258, 16, nimbus({ mood: 'wink' }), { s: .7, anim: 'float', d: 1 })}
      `, { label: 'Recap: control versus cost, speed and effort' }),
    },
  ],
  quiz: [
    { q: 'What does “on-premises” mean?', options: ['Renting servers from AWS', 'Owning and running your own servers', 'Using apps in a browser', 'Working from home'], answer: 1, why: '[[on-premises]] means the hardware is yours and your team runs it, whether in your office or a rented data center space.' },
    { q: 'Buying ₹50 lakh of servers before launch is an example of…', options: ['OpEx', 'CapEx', 'SaaS', 'DNS'], answer: 1, why: 'A large up-front purchase of something you own is a [[capex]].' },
    { q: 'Which is NOT something you handle yourself with on-prem servers?', options: ['Cooling', 'Replacing failed disks', 'Power backup', 'None of these: you handle all of them'], answer: 3, why: 'On-prem, the whole environment is yours: power, cooling, repairs, security, and more.' },
    { q: 'When can on-prem still be a good choice?', options: ['Never', 'For steady, predictable workloads or strict data rules', 'Only for tiny websites', 'Only for games'], answer: 1, why: 'Steady loads, special hardware and strict rules are real reasons some teams keep servers on-prem.' },
  ],
  recap: '<b>On-prem</b> means buying (CapEx), housing and running your own servers: full control, but slow to grow and a lot to manage.',
  sources: [
    { label: 'IBM: What is on-premises?', url: 'https://www.ibm.com/think/topics/on-premises' },
    { label: 'IBM: CapEx vs OpEx', url: 'https://www.ibm.com/think/topics/capex-vs-opex' },
    { label: 'AWS: What is a data center?', url: 'https://aws.amazon.com/what-is/data-center/' },
    { label: 'AWS whitepaper: Six advantages of cloud computing', url: 'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html' },
  ],
};
