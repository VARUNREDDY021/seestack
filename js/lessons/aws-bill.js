import { svg, at, C, server, db, bucket, person, phone, coin, clock, check, cross, warn, globe, lock, flow, pill, txt, bubble, nimbus, ground, fire } from '../art.js';
import { card, list, grid, area, tx, widget, good, bad, note, sortGame, bar } from '../kit.js';

// Mumbai Region list prices, Dec 2026. 730 hours = an average month.
const H = 730;
const PARTS = [
  { id: 'ec2', n: 'Server', s: 't3.micro', c: 0.0112 * H, col: C.sky },
  { id: 'ebs', n: 'Disk', s: '20 GB gp3', c: 0.0912 * 20, col: C.mint },
  { id: 'ip', n: 'Public IP', s: '1 IPv4', c: 0.005 * H, col: C.pink },
  { id: 'rds', n: 'Database', s: 'db.t4g.micro', c: 0.021 * H, col: C.lilac },
  { id: 'alb', n: 'Balancer', s: 'ALB', c: 0.0239 * H, col: C.sun },
  { id: 'nat', n: 'NAT', s: 'gateway', c: 0.056 * H, col: C.coral },
];
const bill = `<path d="M0 0 h60 v84 l-7.5 -6 l-7.5 6 l-7.5 -6 l-7.5 6 l-7.5 -6 l-7.5 6 l-7.5 -6 l-7.5 6z" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><path d="M10 16 h24 M10 30 h30 M10 44 h20 M10 58 h26" stroke="#B4BFE6" stroke-width="4" stroke-linecap="round"/><path d="M46 16 h5 M46 30 h5 M46 44 h5 M46 58 h5" stroke="${C.coral}" stroke-width="4" stroke-linecap="round"/>`;

export default {
  id: 'aws-bill',
  title: 'Understanding your AWS bill',
  steps: [
    {
      tag: 'Story',
      title: 'The tap left running',
      body: `<p>A student follows a tutorial, makes some servers, closes the laptop and forgets. A month later: a bill.</p>
             <p>AWS works like the water meter at home. It doesn’t care whether you’re <b>using</b> the water. If the tap is open, the meter turns. This lesson shows you where the taps are.</p>`,
      key: 'You pay for what’s switched on, used or not.',
      scene: () => svg(`${ground()}
        ${at(40, 66, `<path d="M0 22 h44 v-10 h18 v10 h12 a14 14 0 0 1 14 14 v14 h-20 v-10 h-68z" fill="${C.ink2}"/><rect x="38" y="0" width="30" height="10" rx="5" fill="${C.coral}"/>`, { s: 1.3 })}
        ${[0, 1, 2].map((i) => `<g><animateTransform attributeName="transform" type="translate" from="128 132" to="128 206" dur="1.5s" begin="${i * .5}s" repeatCount="indefinite"/><g transform="scale(.8)">${coin('$')}</g></g>`).join('')}
        ${at(224, 84, bill, { s: 1.35, d: .4 })}${pill(264, 66, 'surprise!', { bg: C.coral, d: .8 })}
      `, { label: 'A running tap drips coins next to a surprise bill' }),
    },
    {
      tag: 'Big idea',
      title: 'Three big meters',
      body: `<p>Most AWS costs come from three things:</p>
             <ul><li><b>Compute</b>: how long things run. Servers, databases, load balancers.</li>
             <li><b>Storage</b>: how many GB you keep, each month.</li>
             <li><b>[[Data transfer out|data-transfer-out]]</b>: GB sent to the internet. Data coming <b>in</b> from the internet is free. The first <b>100 GB out</b> each month is free too.</li></ul>`,
      key: 'Time running, GB stored, GB sent out.',
      scene: () => svg(`
        ${[['Compute', 'per hour or second', clock(C.sky), C.sky], ['Storage', 'per GB a month', `<g transform="scale(.62) translate(3 0)">${db(C.mint)}</g>`, C.mint], ['Data out', 'per GB sent', `<path d="M2 13 h20 M14 4 l9 9 l-9 9" stroke="${C.coral}" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, C.coral]].map(([t, s, ic, c], i) => `<g transform="translate(${12 + i * 114} 44)"><g class="rise" style="--d:${.1 + i * .25}s"><rect width="108" height="152" rx="22" fill="#fff" stroke="#D5DCF7" stroke-width="2"/><circle cx="54" cy="54" r="34" fill="${c}" fill-opacity=".16"/><g transform="translate(33 33) scale(1.6)">${ic}</g>${tx(54, 114, t, { size: 14, weight: 800 })}${tx(54, 132, s, { size: 10, color: C.muted })}</g></g>`).join('')}
      `, { label: 'Three meters: compute time, storage and data sent out' }),
    },
    {
      tag: 'Try it',
      title: 'Build a bill',
      body: `<p>Switch on the parts of a small website and watch the monthly total. These are real Mumbai list prices from <b>December 2026</b>, left running all month, before tax.</p>
             <p>Not included: traffic, requests, the database’s own storage, and any credits you have.</p>`,
      key: 'The server is often not the most expensive part.',
      mount(el) {
        const on = new Set(['ec2', 'ebs', 'ip']);
        const paint = widget(el, {
          view: '0 0 360 178', label: 'Monthly cost of the chosen parts',
          controls: `<div class="w-row">${PARTS.map((p) => `<button class="w-pill" data-p="${p.id}">${p.n}</button>`).join('')}</div>`,
        }, (sv, ro) => {
          const tot = PARTS.filter((p) => on.has(p.id)).reduce((a, p) => a + p.c, 0);
          const big = PARTS.filter((p) => on.has(p.id)).sort((a, b) => b.c - a.c)[0];
          sv.innerHTML = PARTS.map((p, i) => on.has(p.id) ? bar(4 + i * 29, p.n, `$${p.c.toFixed(2)}`, p.c / 41, p.col, { x: 84, w: 208 }) : `<g opacity=".4">${bar(4 + i * 29, p.n, 'off', 0, '#C9D3F5', { x: 84, w: 208 })}</g>`).join('');
          ro.innerHTML = `<span style="font-size:15px;background:${C.ink};color:#fff;border-color:${C.ink}">Total: $${tot.toFixed(2)} a month</span>${big ? note(`Biggest: ${big.n} (${big.s})`) : ''}`;
          el.querySelectorAll('[data-p]').forEach((b) => b.setAttribute('aria-pressed', String(on.has(b.dataset.p))));
        });
        el.onclick = (e) => { const b = e.target.closest('[data-p]'); if (b) { const k = b.dataset.p; on.has(k) ? on.delete(k) : on.add(k); paint(); } };
      },
    },
    {
      tag: 'Big idea',
      title: 'Your four money tools',
      body: `<ul><li><b>Pricing Calculator</b>: estimate <b>before</b> you build.</li><li><b>AWS [[Budgets|budget]]</b>: get an alert when spending reaches, or is forecast to reach, your limit.</li><li><b>[[Cost Explorer|cost-explorer]]</b>: charts of what you spent, for up to 13 months back.</li><li><b>Cost Anomaly Detection</b>: spots unusual spending for you.</li></ul>`,
      key: 'Calculate first, set a budget, then look every month.',
      scene: () => svg(grid([{ title: 'Calculator', lines: ['before you', 'build'], icon: `<rect x="3" y="1" width="20" height="24" rx="4" fill="${C.sky}"/><rect x="6.5" y="4.5" width="13" height="5" rx="1.5" fill="#fff"/><path d="M8 14 h.1 M13 14 h.1 M18 14 h.1 M8 20 h.1 M13 20 h.1 M18 20 h.1" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>`, color: C.sky }, { title: 'Budgets', lines: ['alert me', 'at $10'], icon: warn(), color: C.sun }, { title: 'Explorer', lines: ['where did', 'it go?'], icon: `<path d="M4 24 v-8 M13 24 v-20 M22 24 v-13" stroke="${C.lilac}" stroke-width="5" stroke-linecap="round"/>`, color: C.lilac }, { title: 'Anomaly', lines: ['that looks', 'strange!'], icon: `<g transform="scale(.85) translate(2 0)">${fire()}</g>`, color: C.coral }], { y: 26, h: 94 }), { label: 'Pricing Calculator, Budgets, Cost Explorer and Cost Anomaly Detection' }),
    },
    {
      tag: 'Careful',
      title: 'A budget is a smoke alarm, not a sprinkler',
      body: `<p>A normal budget <b>tells</b> you. It does <b>not</b> switch things off. You can set up budget actions, but that’s an extra step.</p>
             <p>It’s also not instant: budget information is updated up to <b>three times a day</b>. So set it <b>low</b>, add an early alert at 50%, and read the emails.</p>`,
      key: 'Alerts warn you. You still have to turn things off.',
      scene: () => svg(`
        ${at(24, 40, `<circle cx="36" cy="36" r="36" fill="#fff" stroke="${C.ink2}" stroke-width="4"/><circle cx="36" cy="36" r="8" fill="${C.coral}" class="blink"/><path d="M18 22 a22 22 0 0 1 36 0 M18 50 a22 22 0 0 0 36 0" stroke="#C9D3F5" stroke-width="4" fill="none" stroke-linecap="round"/>`, { s: 1.1 })}${txt(64, 148, 'beep!', { size: 14, d: .4 })}
        ${flow('M112 80 L 168 80', { color: C.coral, dur: 1, dots: 2, delay: .4 })}${at(174, 46, phone(), { s: 1.2, d: .5 })}${flow('M216 80 L 262 80', { color: C.ink2, dur: 1, dots: 1, delay: .8 })}${at(268, 44, person({ color: C.mint }), { s: 1.4, d: .8 })}
        ${card(40, 170, 280, 50, { title: 'You switch off the server', lines: ['the alarm doesn’t do it for you'], icon: check(), color: C.mint, d: 1.1 })}
      `, { label: 'A budget alert beeps your phone; you are the one who switches the server off' }),
    },
    {
      tag: 'Try it',
      title: 'Hunt the waste',
      body: `<p>You’ve been given a messy AWS account. For each thing you find: keep it, or clean it up?</p>`,
      key: 'Unattached, unused and idle: the three usual suspects.',
      mount: (el) => sortGame(el, {
        prompt: 'What do you do?',
        bins: [{ id: 'bin', name: 'Clean up', sub: 'costs, no use' }, { id: 'keep', name: 'Keep', sub: 'needed' }],
        items: [
          ['A 200 GB disk not attached to any server, left from an old test', 'bin', 'It bills every month. Take a snapshot first if you might want the data.'],
          ['Last night’s backup of the live database', 'keep', 'Backups cost a little. Losing the data costs much more.'],
          ['A NAT gateway in an empty practice network', 'bin', 'About $41 a month in Mumbai for doing nothing.'],
          ['The second server behind the live site’s load balancer', 'keep', 'It looks like a spare, but it keeps the site up if the first one fails.'],
          ['A reserved public IP address nobody uses', 'bin', 'Idle public IPv4 addresses are charged too: $0.005 an hour.'],
        ],
      }),
    },
    {
      tag: 'Big idea',
      title: 'Label everything',
      body: `<p>When ten projects share an account, who spent the money? Put <b>[[tags|tag]]</b> on your resources, such as <code>project = shop</code>. Turn them on as <b>cost allocation tags</b> and Cost Explorer can split the bill by project.</p>
             <p>Tags help with cleaning up as well. See <code>project = test-2024</code>? It can probably go.</p>`,
      key: 'A label today saves a mystery next month.',
      scene: () => svg(`
        ${[['shop', C.coral, 64, 24], ['blog', C.sky, 30, 110], ['test', C.sun, 16, 178]].map(([t, c, v], i) => `${at(24 + i * 54, 34, server(), { s: .95, d: i * .12 })}${pill(45 + i * 54, 112, t, { bg: c, fg: i === 2 ? C.ink : '#fff', size: 10, d: .4 + i * .15 })}`).join('')}
        ${flow('M188 74 L 226 74', { color: C.ink2, dur: .8, dots: 1, delay: .9 })}
        <g class="pop" style="--d:1s">${[[0, .58, C.coral], [.58, .85, C.sky], [.85, 1, C.sun]].map(([a, b, c]) => { const p = (t) => `${(286 + 50 * Math.sin(t * 2 * Math.PI)).toFixed(1)} ${(82 - 50 * Math.cos(t * 2 * Math.PI)).toFixed(1)}`; return `<path d="M286 82 L${p(a)} A50 50 0 ${b - a > .5 ? 1 : 0} 1 ${p(b === 1 ? .9999 : b)}z" fill="${c}" stroke="#fff" stroke-width="2.5"/>`; }).join('')}</g>
        ${card(30, 160, 270, 52, { title: 'Now you know who spent what', lines: ['shop 58%, blog 27%, test 15%'], icon: check(), color: C.mint, d: 1.4 })}
      `, { label: 'Tagged servers let the bill be split: shop 58 percent, blog 27, test 15' }),
    },
    {
      tag: 'Recap',
      title: 'You finished Intermediate! 🎉',
      body: `<ul><li>Watch <b>time running, GB stored, GB sent out</b>.</li><li>Set a <b>budget</b> on day one.</li><li>Practice over? <b>Delete</b> servers, disks, NAT gateways, load balancers and IPs.</li></ul>
             <p>You can now explain how a real website runs on AWS: who can touch it, where it lives, how it grows and what it costs. That’s a big step from “what is a server?”</p>`,
      scene: () => svg(`${ground()}
        ${at(40, 118, server(), { s: 1.1 })}${at(106, 130, db(), { s: 1.05, d: .15 })}${at(168, 130, bucket(), { s: 1.05, d: .3 })}${at(230, 128, lock(), { s: 1.5, d: .45 })}
        ${at(124, 20, nimbus({ mood: 'wow' }), { s: 1.4, anim: 'float', d: .6 })}
        ${[[40, 40, C.coral], [78, 78, C.sun], [282, 46, C.mint], [314, 92, C.sky], [254, 88, C.lilac], [92, 26, C.pink]].map(([x, y, c], i) => `<g class="pop" style="--d:${.8 + i * .1}s"><rect x="${x}" y="${y}" width="12" height="7" rx="2" fill="${c}" transform="rotate(${i * 40} ${x} ${y})"/></g>`).join('')}
      `, { label: 'Nimbus celebrates above a server, a database, a bucket and a lock' }),
    },
  ],
  quiz: [
    { q: 'Which of these is normally free?', options: ['Data coming in from the internet', 'A NAT gateway', 'An unused public IPv4 address', 'An empty 100 GB EBS disk'], answer: 0, why: 'Data in from the internet isn’t charged. The other three bill even when idle.' },
    { q: 'Your budget alert says you’ve reached $10. What has AWS done to your servers?', options: ['Stopped them', 'Deleted them', 'Nothing, it only told you', 'Made them smaller'], answer: 2, why: 'A normal [[budget]] is an alert. Turning things off is up to you, unless you set up budget actions.' },
    { q: 'You finished practising. Which leftovers quietly cost the most here?', options: ['An empty VPC', 'A NAT gateway left running', 'An IAM role', 'A route table'], answer: 1, why: 'VPCs, roles and route tables are free. A [[NAT gateway|nat-gateway]] bills every hour.' },
    { q: 'How do you see which project spent the money?', options: ['Guess', 'Use tags and Cost Explorer', 'Ask each server', 'Check Route 53'], answer: 1, why: '[[Tags|tag]] label resources, and [[Cost Explorer|cost-explorer]] groups the bill by them.' },
  ],
  recap: 'You pay for <b>time running</b>, <b>GB stored</b> and <b>GB sent out</b>. Set a budget, label things, and delete what you don’t use.',
  sources: [
    { label: 'AWS: EC2 On-Demand pricing (and 100 GB free data out)', url: 'https://aws.amazon.com/ec2/pricing/on-demand/' },
    { label: 'AWS: VPC pricing (NAT gateway, public IPv4)', url: 'https://aws.amazon.com/vpc/pricing/' },
    { label: 'AWS: Elastic Load Balancing pricing', url: 'https://aws.amazon.com/elasticloadbalancing/pricing/' },
    { label: 'AWS: RDS for MySQL pricing', url: 'https://aws.amazon.com/rds/mysql/pricing/' },
    { label: 'AWS Docs: Managing your costs with AWS Budgets', url: 'https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html' },
    { label: 'AWS Docs: Cost Explorer', url: 'https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html' },
    { label: 'AWS Docs: Cost allocation tags', url: 'https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html' },
  ],
};
