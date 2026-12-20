import { svg, at, C, server, db, bucket, person, coin, clock, check, cross, warn, globe, flow, pill, txt, nimbus, ground, gear } from '../art.js';
import { card, list, grid, area, tx, widget, good, bad, note, pills, press, sortGame } from '../kit.js';
import { eye } from '../icons.js';

export default {
  id: 'cost-at-scale',
  title: 'Cutting big bills',
  steps: [
    {
      tag: 'Story',
      title: 'The lights nobody switched off',
      body: `<p>A company’s bill grew every month. Nobody had done anything wrong. But test servers ran all weekend, old disks stayed after their servers were gone, and everyone thought someone else was watching.</p>
             <p>With one server, waste is pocket money. With a thousand, it’s a salary, or several.</p>`,
      key: 'At scale, small waste becomes big money.',
      scene: () => svg(`${ground()}<rect x="54" y="34" width="252" height="168" rx="12" fill="${C.ink}"/>
        ${Array.from({ length: 20 }, (_, i) => `<rect x="${70 + (i % 5) * 46}" y="${50 + Math.floor(i / 5) * 37}" width="36" height="26" rx="5" fill="${i === 7 ? C.mint : '#FFD97A'}" class="pop" style="--d:${(i % 7) * .09}s"/>`).join('')}${at(328, 10, `<path d="M8 2 a15 15 0 1 0 14 20 a12 12 0 0 1 -14 -20z" fill="#C9CFEA"/>`, { d: .5 })}${txt(180, 226, 'Sunday, 3 am: one room is in use', { size: 12.5, d: .8 })}
      `, { label: 'An office block at night with all the lights on and only one room in use' }),
    },
    {
      tag: 'Big idea',
      title: 'See, trim, repeat',
      body: `<p>Looking after cloud costs as a team is often called <b>[[FinOps|finops]]</b>. Engineers, finance and managers do it <b>together</b>, all year round:</p>
             <ul><li><b>See:</b> who spends what? [[Tags|tag]] and separate accounts show it.</li><li><b>Trim:</b> remove waste, then get discounts.</li><li><b>Repeat:</b> make it a habit, with a name next to every cost.</li></ul>`,
      key: 'Every cost needs an owner.',
      scene: () => svg(`
        <circle cx="180" cy="128" r="72" fill="none" stroke="#DDE3F7" stroke-width="16"/><circle cx="180" cy="128" r="72" fill="none" stroke="${C.mint}" stroke-width="16" stroke-linecap="round" class="draw" style="--len:460;--d:.2s"/>
        ${[['See', C.sky, 180, 56, eye('#fff')], ['Trim', C.coral, 246, 168, ''], ['Repeat', C.lilac, 114, 168, '']].map(([t, c, x, y], i) => at(x - 42, y - 22, `<rect width="84" height="44" rx="22" fill="${c}"/>${tx(42, 28, t, { size: 14.5, color: '#fff', weight: 800 })}`, { d: .4 + i * .3 })).join('')}${at(165, 108, coin('$'), { s: 1.3, d: 1.2 })}
      `, { label: 'A circle of see, trim and repeat around a coin' }),
    },
    {
      tag: 'Try it',
      title: 'Go home, servers!',
      body: `<p>A week has <b>168 hours</b>. An office uses its test servers for about 50. Choose the hours and see what’s left of the bill.</p>
             <p><small>(Example: 20 test servers at $0.10 an hour each.)</small></p>`,
      key: 'Switch off test systems at night and at weekends.',
      mount(el) {
        let h = 24, d = 7;
        const paint = widget(el, {
          view: '0 0 360 176', label: 'Hours per week that test servers run',
          controls: `<label class="w-ctrl">Hours a day <input type="range" data-h min="8" max="24" value="${h}"></label><label class="w-ctrl">Days <input type="range" data-d min="5" max="7" value="${d}"></label>`,
        }, (sv, ro) => {
          const s = 8 - Math.max(0, Math.min(8, h - 16)), tot = h * d, cost = tot * 52 / 12 * 20 * .1, save = Math.round((1 - tot / 168) * 100);
          sv.innerHTML = 'MTWTFSS'.split('').map((t, r) => `${tx(24, 25 + r * 18, t, { size: 11, color: C.muted })}${Array.from({ length: 24 }, (_, c) => `<rect x="${38 + c * 13}" y="${14 + r * 18}" width="11.5" height="14" rx="3" fill="${r < d && c >= s && c < s + h ? C.sun : '#E6EAF8'}"/>`).join('')}`).join('') + tx(38, 162, `${tot} of 168 hours`, { size: 13, anchor: 'start', weight: 800 }) + tx(348, 162, `$${Math.round(cost)} a month`, { size: 13, anchor: 'end', weight: 800 });
          ro.innerHTML = save < 5 ? bad('Always on: you pay for empty nights') : save < 50 ? note(`${save}% saved`) : good(`${save}% saved, and nobody noticed`);
        });
        el.oninput = (e) => { if (e.target.matches('[data-h]')) h = +e.target.value; else d = +e.target.value; paint(); };
        return () => { el.oninput = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'Trim first, then commit',
      body: `<p>The order matters:</p>
             <ul><li><b>Delete</b> what nobody uses.</li><li><b>Rightsize:</b> AWS [[Compute Optimizer|compute-optimizer]] watches how busy your servers are and suggests better sizes.</li>
             <li><b>Commit:</b> a [[Savings Plan|savings-plan]] gives a discount of up to 72% if you promise to spend a fixed amount per hour for 1 or 3 years.</li></ul>
             <p>Commit first, and you’ve promised to pay for your waste too.</p>`,
      key: 'Delete → resize → then promise.',
      scene: () => svg(`
        ${[['Today', 100, C.coral], ['Delete', 78, '#C98A00'], ['Resize', 55, C.sky], ['Commit', 36, '#0E9C7B']].map(([t, v, c], i) => `<g transform="translate(${26 + i * 80} 0)"><g class="rise" style="--d:${i * .3}s"><rect y="${204 - v * 1.5}" width="62" height="${v * 1.5}" rx="12" fill="${c}"/>${tx(31, 196 - v * 1.5, `$${v}`, { size: 14, weight: 800 })}${tx(31, 222, t, { size: 12 })}</g></g>`).join('')}${txt(232, 46, 'an example bill', { size: 11.5, color: C.muted, d: 1 })}
      `, { label: 'An example bill falls from 100 to 78, 55 and 36 dollars after deleting, resizing and committing' }),
    },
    {
      tag: 'Try it',
      title: 'How much should you promise?',
      body: `<p>Your use goes up and down through the day. A Savings Plan is a promise to pay a fixed amount <b>every hour</b>, used or not. Slide the line.</p>
             <p><small>(Example with a 40% discount. Anything above the line costs the normal price.)</small></p>`,
      key: 'Promise the part that never goes away. Leave the peaks flexible.',
      mount(el) {
        const U = [30, 28, 27, 27, 28, 32, 40, 55, 70, 80, 85, 88, 90, 88, 86, 84, 82, 80, 76, 70, 60, 48, 38, 33]; let c = 0;
        const cost = (c) => U.reduce((a, u) => a + c * .6 + Math.max(0, u - c), 0), full = cost(0);
        const paint = widget(el, {
          view: '0 0 360 176', label: 'Use over a day and a promised amount',
          controls: `<label class="w-ctrl">Promise <input type="range" data-c min="0" max="100" step="2" value="${c}"></label>`,
        }, (sv, ro) => {
          const Y = (v) => 150 - v * 1.35, sv2 = Math.round((1 - cost(c) / full) * 100);
          sv.innerHTML = `${U.map((u, i) => { const x = 18 + i * 13.6; return `${c > u ? `<rect x="${x}" y="${Y(c)}" width="11.5" height="${(c - u) * 1.35}" fill="${C.coral2}" stroke="${C.coral}" stroke-width=".8"/>` : ''}<rect x="${x}" y="${Y(Math.min(u, c))}" width="11.5" height="${Math.min(u, c) * 1.35}" fill="${C.mint}"/>${u > c ? `<rect x="${x}" y="${Y(u)}" width="11.5" height="${(u - c) * 1.35}" rx="2" fill="${C.sun}"/>` : ''}`; }).join('')}<path d="M12 ${Y(c)} H348" stroke="${C.ink}" stroke-width="2.6" stroke-dasharray="7 5"/>${[['promised', C.mint], ['normal price', C.sun], ['paid, not used', C.coral2]].map(([t, f], i) => `<rect x="${24 + i * 112}" y="160" width="12" height="12" rx="4" fill="${f}" ${i === 2 ? `stroke="${C.coral}"` : ''}/>${tx(41 + i * 112, 170, t, { size: 11, anchor: 'start' })}`).join('')}`;
          ro.innerHTML = sv2 <= 0 ? (c ? bad(`You pay ${-sv2}% more than with no plan`) : note('No promise, no discount')) : sv2 >= 22 ? good(`${sv2}% cheaper: a good spot`) : note(`${sv2}% cheaper`);
        });
        el.oninput = (e) => { c = +e.target.value; paint(); };
        return () => { el.oninput = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'The sneaky cost: moving data',
      body: `<p>Data itself is cheap to keep, but <b>moving</b> it costs money. Per GB in Mumbai, December 2026:</p>
             <ul><li>from the internet <b>into</b> AWS: free</li><li>inside one zone, over private addresses: free</li><li>between two zones: $0.01 each way</li><li>to another Region: $0.086</li><li>out to the internet: $0.1093, after the first 100 GB a month, which are free</li></ul>`,
      key: 'Before you draw an arrow, ask what it costs per GB.',
      scene: () => svg(`
        ${area(16, 84, 172, 128, 'Mumbai', { color: C.sky, size: 12 })}${[0, 1].map((i) => `<rect x="${28 + i * 78}" y="112" width="70" height="84" rx="13" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/>${tx(63 + i * 78, 186, `zone ${'AB'[i]}`, { size: 11 })}`).join('')}${at(43, 122, server(), { s: .85, d: .1 })}${at(121, 122, server(), { s: .85, d: .2 })}${flow('M84 144 H 118', { color: C.sun, dur: .8, dots: 1, delay: .5 })}${pill(101, 123, '$0.01', { bg: C.sun, fg: C.ink, size: 10.5, d: .6 })}
        ${at(264, 52, globe(24))}${txt(264, 94, 'internet', { size: 11.5, d: .6 })}${flow('M140 84 C 150 48, 190 46, 236 50', { color: C.coral, dur: 1.4, dots: 2, delay: .8 })}${pill(164, 44, '$0.1093', { bg: C.coral, size: 10.5, d: .9 })}
        ${at(250, 138, `<rect width="94" height="66" rx="15" fill="#fff" stroke="${C.lilac}" stroke-width="2.2"/>${tx(47, 30, 'another', { size: 12 })}${tx(47, 47, 'Region', { size: 12 })}`, { d: .7 })}${flow('M190 170 H 246', { color: C.lilac, dur: 1.2, dots: 1, delay: 1 })}${pill(219, 152, '$0.086', { bg: C.lilac, size: 10.5, d: 1.1 })}
      `, { label: 'Price per GB: between zones 1 cent, to another Region 8.6 cents, to the internet about 11 cents' }),
    },
    {
      tag: 'Try it',
      title: 'Find the waste',
      body: `<p>You’re reviewing a big bill. What’s the right action for each finding?</p>`,
      mount: (el) => sortGame(el, {
        prompt: 'What do you do?',
        bins: [{ id: 'del', name: 'Delete', sub: 'not needed' }, { id: 'size', name: 'Resize', sub: 'too big' }, { id: 'time', name: 'Schedule', sub: 'off at night' }, { id: 'plan', name: 'Commit', sub: 'steady use' }],
        items: [
          ['A disk whose server was deleted a year ago', 'del', 'Keep a snapshot if you’re unsure, then delete it.'],
          ['A database server that’s never more than 6% busy', 'size', 'A smaller one would do the job.'],
          ['Training servers used from 9 to 5', 'time', 'Nobody learns at 3 am.'],
          ['30 right-sized servers, busy day and night for two years', 'plan', 'Steady and needed: a Savings Plan fits well.'],
          ['A load balancer with nothing behind it', 'del', 'It charges by the hour even when it’s idle.'],
        ],
      }),
    },
    {
      tag: 'Recap',
      title: 'Spend on purpose',
      body: `<ul><li>Give each cost an <b>owner</b>.</li><li><b>Delete, resize, schedule</b>, then commit.</li><li>Watch <b>data transfer</b>.</li>
             <li><b>Cost Optimization Hub</b> collects saving tips from all accounts. <b>Cost Anomaly Detection</b> warns you about strange jumps.</li></ul>
             <p>A bigger bill isn’t always bad. If cost <b>per customer</b> falls, you’re doing well.</p>`,
      scene: () => svg(`${ground()}${[0, 1, 2, 3].map((i) => `<g transform="translate(${52 + i * 50} 0)"><g class="rise" style="--d:${i * .15}s"><rect y="${92 + i * 26}" width="38" height="${108 - i * 26}" rx="9" fill="${[C.coral, C.sun, C.sky, C.mint][i]}"/></g></g>`).join('')}${txt(146, 222, 'cost per customer', { size: 12.5, d: .7 })}${at(260, 92, nimbus({ mood: 'wink' }), { s: 1.15, anim: 'float', d: .8 })}${at(282, 156, coin('$'), { s: 1.3, d: 1 })}`, { label: 'Recap: cost per customer falls step by step' }),
    },
  ],
  quiz: [
    { q: 'What should you do before buying a Savings Plan?', options: ['Buy more servers', 'Delete and resize first', 'Nothing', 'Switch off billing alerts'], answer: 1, why: 'Otherwise you promise to pay for waste.' },
    { q: 'Test servers run only 10 hours on 5 days instead of always. About how much of the server hours do you save?', options: ['10%', '30%', '70%', '100%'], answer: 2, why: '50 hours instead of 168 is about 70% less.' },
    { q: 'Which is free in Mumbai?', options: ['Data from the internet into AWS', 'Data to another Region', '10 TB out to the internet', 'Data between two zones'], answer: 0, why: 'Coming in is free. Leaving usually isn’t.' },
    { q: 'Your bill doubled, and your customers grew four times. Is that bad?', options: ['Yes, every rise is bad', 'No, the cost per customer halved', 'You can’t know anything', 'Close the company'], answer: 1, why: 'Look at cost per customer, not just the total.' },
  ],
  recap: 'Give every cost an <b>owner</b>. <b>Delete, resize, schedule</b>, then <b>commit</b>, and watch where your data travels.',
  sources: [
    { label: 'AWS: Cost optimization design principles', url: 'https://docs.aws.amazon.com/wellarchitected/latest/cost-optimization-pillar/design-principles.html' },
    { label: 'AWS Docs: What is AWS Compute Optimizer?', url: 'https://docs.aws.amazon.com/compute-optimizer/latest/ug/what-is-compute-optimizer.html' },
    { label: 'AWS Docs: What are Savings Plans?', url: 'https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html' },
    { label: 'AWS Docs: Cost Optimization Hub', url: 'https://docs.aws.amazon.com/cost-management/latest/userguide/cost-optimization-hub.html' },
    { label: 'AWS Docs: Cost Anomaly Detection', url: 'https://docs.aws.amazon.com/cost-management/latest/userguide/manage-ad.html' },
    { label: 'AWS: EC2 pricing (data transfer)', url: 'https://aws.amazon.com/ec2/pricing/on-demand/' },
    { label: 'AWS blog: Data transfer costs for common designs', url: 'https://aws.amazon.com/blogs/architecture/overview-of-data-transfer-costs-for-common-architectures/' },
  ],
};
