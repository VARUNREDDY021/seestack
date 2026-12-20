import { svg, at, C, person, check, cross, warn, clock, truck, coin, boxPkg, flow, pill, txt, nimbus, ground, server } from '../art.js';
import { card, list, grid, area, tx, widget, good, bad, note, versus, pills, press } from '../kit.js';
import { fn, steps as stepIcon, mail, doc } from '../icons.js';

const node = (x, y, w, t, { fill = '#fff', stroke = '#D5DCF7', color = C.ink, d = 0 } = {}) => `<g transform="translate(${x} ${y})"><g class="rise" style="--d:${d}s"><rect width="${w}" height="34" rx="11" fill="${fill}" stroke="${stroke}" stroke-width="2"/>${tx(w / 2, 22, t, { size: 11.5, color })}</g></g>`;

export default {
  id: 'step-functions',
  title: 'Step Functions: the recipe',
  steps: [
    {
      tag: 'Story',
      title: 'Who remembers what comes next?',
      body: `<p>An online order has many steps: take the payment, pack the box, send it, email the customer. Each is easy. The hard part is <b>keeping track</b>, above all when one step fails halfway.</p>
             <p><b>AWS [[Step Functions|step-functions]]</b> holds the recipe. It starts each step, waits for it, and remembers exactly where you are.</p>`,
      key: 'Small workers do the steps. One recipe keeps the order.',
      scene: () => svg(`${ground()}
        ${at(120, 18, `<rect width="120" height="76" rx="14" fill="${C.ink}"/><g transform="translate(14 14) scale(1.1)">${stepIcon()}</g>${tx(78, 32, 'the recipe', { size: 11.5, color: '#fff' })}${tx(78, 50, 'step 2 of 4', { size: 10.5, color: '#FFD97A' })}`)}
        ${[[14, coin('$'), 'pay', 1.7], [102, boxPkg(), 'pack', 1.5], [190, truck(), 'send', .75], [280, mail(), 'email', 1.6]].map(([x, ic, t, s], i) => `${flow(`M180 98 C 180 124, ${x + 28} 112, ${x + 28} 138`, { color: [C.mint, C.sun, C.sky, C.lilac][i], dur: 1.2, dots: i === 1 ? 2 : 0, delay: .3 })}${at(x + (i === 2 ? 2 : 6), 146, ic, { s, d: .3 + i * .15 })}${txt(x + 28, 210, t, { size: 12, d: .4 + i * .15 })}`).join('')}
      `, { label: 'A recipe guides four steps: pay, pack, send and email' }),
    },
    {
      tag: 'Big idea',
      title: 'A picture that runs',
      body: `<p>You describe your steps as a flow chart, called a <b>[[workflow]]</b> (or state machine). Each box can run a [[Lambda|lambda]] function or call another AWS service.</p>
             <p>The picture isn’t only a drawing. It’s the real program. While it runs you can see which box is busy, which is done, and which failed.</p>`,
      key: 'The flow chart is the program.',
      scene: () => svg(`
        ${node(126, 14, 108, 'Order in', { fill: C.mint2, stroke: C.mint })}${flow('M180 50 L 180 66', { color: C.mint, dur: .7, dots: 1, delay: .2 })}
        ${node(126, 68, 108, 'Take payment', { fill: C.mint2, stroke: C.mint, d: .3 })}${flow('M180 104 L 180 120', { color: C.mint, dur: .7, dots: 1, delay: .5 })}
        ${node(126, 122, 108, 'Pack', { fill: C.sun2, stroke: C.sun, d: .6 })}${flow('M180 158 L 180 174', { color: C.muted, dur: .7, dots: 0, delay: .8 })}
        ${node(126, 176, 108, 'Send', { d: .9 })}
        ${[[85, 'done', C.mint], [139, 'running now', C.sun], [193, 'waiting', C.muted]].map(([y, t, c], i) => `${at(250, y - 5, `<circle cx="5" cy="5" r="5" fill="${c}"/>`, { d: .4 + i * .3 })}${txt(264, y + 4, t, { size: 11, anchor: 'start', color: C.ink2, d: .4 + i * .3 })}`).join('')}
        ${at(30, 88, stepIcon(), { s: 2, d: .2 })}
      `, { label: 'A running workflow: payment done, packing in progress, sending still waiting' }),
    },
    {
      tag: 'Big idea',
      title: 'The building blocks',
      body: `<ul><li><b>Task</b>: do some work.</li><li><b>Choice</b>: pick a path. “Over ₹5,000? Ask a manager.”</li>
             <li><b>Parallel</b>: do different things at the same time.</li><li><b>Map</b>: do the same thing for every item in a list.</li><li><b>Wait</b>: pause for a minute, or until a date.</li></ul>`,
      key: 'Task, Choice, Parallel, Map, Wait.',
      scene: () => {
        const b = (x, y, f = C.sky) => `<rect x="${x}" y="${y}" width="22" height="14" rx="4" fill="${f}"/>`, l = (d) => `<path d="${d}" stroke="${C.muted}" stroke-width="1.8" fill="none"/>`;
        const box = [
          ['Choice', `${l('M44 22 L24 40 M44 22 L64 40')}<path d="M44 6 l11 10 l-11 10 l-11 -10z" fill="${C.sun}"/>${b(13, 40, C.mint)}${b(53, 40, '#C9D3F5')}`],
          ['Parallel', `${l('M44 14 L16 34 M44 14 V34 M44 14 L72 34')}${b(33, 4, C.ink2)}${b(5, 34, C.coral)}${b(33, 34, C.mint)}${b(61, 34, C.lilac)}`],
          ['Map', `${l('M44 14 L16 34 M44 14 V34 M44 14 L72 34')}${b(33, 4, C.ink2)}${b(5, 34)}${b(33, 34)}${b(61, 34)}`],
          ['Wait', `<g transform="translate(26 8) scale(1.4)">${clock(C.coral)}</g>`],
        ];
        return svg(box.map(([t, g], i) => `<g transform="translate(${20 + (i % 2) * 154} ${18 + Math.floor(i / 2) * 110})"><g class="rise" style="--d:${.1 + i * .2}s"><rect width="146" height="102" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><g transform="translate(29 14)">${g}</g>${tx(73, 88, t, { size: 13, weight: 800 })}</g></g>`).join(''), { label: 'Building blocks: choice, parallel, map and wait' });
      },
    },
    {
      tag: 'Try it',
      title: 'Run an order',
      body: `<p>Choose what goes wrong, then watch the recipe handle it. A <b>retry</b> tries again after a short wait. A <b>catch</b> takes a different path when trying again won’t help.</p>`,
      key: 'Retry small glitches. Catch real failures.',
      mount(el) {
        const RUN = {
          ok: [['in', 1], ['pay', 1], ['pack', 1], ['send', 1]],
          glitch: [['in', 1], ['pay', 0, 'Bank didn’t answer. Retry in 1 s…'], ['pay', 0, 'Still nothing. Retry in 2 s…'], ['pay', 1, 'Third try worked'], ['pack', 1], ['send', 1]],
          refuse: [['in', 1], ['pay', 0, 'Card refused. Trying again won’t help'], ['mail', 1, 'Catch: tell the customer']],
        };
        const POS = { in: [20, 24, 'Order in'], pay: [128, 24, 'Take payment'], pack: [236, 24, 'Pack'], send: [236, 112, 'Send'], mail: [128, 112, 'Email: card failed'] };
        let k = 'ok', n = 0, timer = null;
        const paint = widget(el, {
          view: '0 0 360 180', label: 'An order moving through the workflow',
          controls: pills([['ok', 'All fine'], ['glitch', 'Bank glitch'], ['refuse', 'Card refused']], k),
        }, (sv, ro) => {
          const done = RUN[k].slice(0, n), st = {};
          done.forEach(([id, ok]) => { st[id] = ok; });
          const tries = done.filter((x) => x[0] === 'pay').length;
          const w = 104, line = (d, on, c = C.mint) => `<path d="${d}" stroke="${on ? c : '#CBD3F0'}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
          sv.innerHTML = `${line('M124 48 H 128', 'pay' in st)}${line('M232 48 H 236', 'pack' in st)}${line('M288 72 V 112', 'send' in st)}${line('M180 72 V 112', 'mail' in st, C.coral)}
            ${Object.entries(POS).map(([id, [x, y, t]]) => { const s = st[id], f = s === undefined ? '#fff' : s ? (id === 'mail' ? C.coral2 : C.mint2) : C.sun2, c = s === undefined ? '#D5DCF7' : s ? (id === 'mail' ? C.coral : C.mint) : C.sun; return `<rect x="${x}" y="${y}" width="${w}" height="48" rx="13" fill="${f}" stroke="${c}" stroke-width="2.2"/>${tx(x + w / 2, y + 28, t, { size: 11 })}`; }).join('')}
            ${tries > 1 ? `<rect x="196" y="12" width="42" height="20" rx="10" fill="${C.sun}"/>${tx(217, 26, `try ${tries}`, { size: 10 })}` : ''}`;
          const lastMsg = n ? done[n - 1][2] : '', end = n >= RUN[k].length;
          ro.innerHTML = end ? (k === 'refuse' ? bad('Ended tidily: nothing packed, customer told') : good(k === 'glitch' ? 'Delivered, after 2 retries' : 'Delivered!')) : note(lastMsg || 'Working…');
          press(el, k);
        });
        const run = () => { clearInterval(timer); n = 0; paint(); timer = setInterval(() => { n++; paint(); if (n >= RUN[k].length) clearInterval(timer); }, 850); };
        el.onclick = (e) => { const b = e.target.closest('[data-v]'); if (b) { k = b.dataset.v; run(); } };
        run();
        return () => { clearInterval(timer); el.onclick = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'Wait a little longer each time',
      body: `<p>If a service is struggling, asking again every instant makes it worse. So wait <b>1 second, then 2, then 4</b>. This is <b>[[exponential backoff|backoff]]</b>.</p>
             <p>Add a little randomness, called <b>jitter</b>, so that thousands of callers don’t all come back at the same moment.</p>`,
      key: 'Back off, and don’t all return together.',
      scene: () => svg(`
        <path d="M24 120 H340" stroke="#CBD3F0" stroke-width="4" stroke-linecap="round"/>
        ${[[34, 0], [76, 0], [154, 0], [300, 1]].map(([x, ok], i) => `${at(x - 11, 109, ok ? check() : cross(), { d: .2 + i * .5 })}${txt(x, 96, `try ${i + 1}`, { size: 11, d: .3 + i * .5 })}`).join('')}
        ${[[55, '1 s'], [115, '2 s'], [227, '4 s']].map(([x, t], i) => `${txt(x, 148, t, { size: 13, color: C.coral, weight: 800, d: .5 + i * .5 })}`).join('')}
        ${card(60, 174, 220, 48, { title: 'Wait doubles each time', lines: ['plus a little randomness'], icon: clock(C.coral), color: C.coral, d: 1.8 })}${txt(180, 46, 'A service having a bad moment', { size: 13, d: .1 })}
      `, { label: 'Tries separated by waits of one, two and four seconds, then success' }),
    },
    {
      tag: 'Big idea',
      title: 'Standard or Express?',
      body: `<ul><li><b>Standard</b>: can run for up to <b>a year</b>. Each step runs <b>once</b> unless you ask for retries. Right for orders and payments. You pay for each step.</li>
             <li><b>Express</b>: up to <b>5 minutes</b>, for huge numbers of quick jobs. A job may occasionally run twice. You pay for runs and time.</li></ul>
             <p><small>Standard in Mumbai, December 2026: 4,000 steps free each month, then $0.0285 per thousand.</small></p>`,
      key: 'Money involved? Standard.',
      scene: () => svg(versus({ title: 'Standard', color: C.sky, icon: `<g transform="translate(2 2) scale(1.4)">${doc()}</g>`, lines: ['up to 1 year', 'each step once', 'pay per step', 'orders, approvals'] }, { title: 'Express', color: C.coral, icon: `<g transform="translate(2 2) scale(1.4)">${clock(C.coral)}</g>`, lines: ['up to 5 minutes', 'maybe more than once', 'pay per run + time', 'high-speed data'] }, { y: 18, h: 204 }), { label: 'Standard workflows compared with Express workflows' }),
    },
    {
      tag: 'Careful',
      title: 'Plan how to undo',
      body: `<p>You book a trip: the flight works, then the hotel fails. Now the customer has a flight and nowhere to sleep.</p>
             <p>Good recipes include an <b>undo step</b> for each important action: refund the card, release the seat. When a later step fails, run the undo steps <b>backwards</b>.</p>`,
      key: 'For every “do”, know the “undo”.',
      scene: () => svg(`
        ${[['Book flight', C.mint, 0], ['Book hotel', C.coral, .4]].map(([t, c, d], i) => node(30 + i * 170, 50, 130, t, { fill: i ? C.coral2 : C.mint2, stroke: c, d })).join('')}
        ${flow('M162 67 L 198 67', { color: C.mint, dur: .8, dots: 1, delay: .3 })}${at(146, 40, check(), { s: .9, d: .3 })}${at(316, 40, cross(), { s: .9, d: .8 })}
        ${flow('M264 88 C 264 130, 220 148, 164 148', { color: C.coral, dur: 1.1, dots: 2, delay: 1 })}
        ${node(30, 131, 130, 'Cancel flight', { fill: C.sun2, stroke: C.sun, d: 1.2 })}${flow('M95 168 L 95 184', { color: C.sun, dur: .7, dots: 1, delay: 1.5 })}${node(30, 186, 130, 'Refund card', { fill: C.sun2, stroke: C.sun, d: 1.6 })}${pill(246, 168, 'undo, backwards', { bg: C.ink, d: 1.4 })}
      `, { label: 'Hotel booking fails, so the workflow cancels the flight and refunds the card' }),
    },
    {
      tag: 'Recap',
      title: 'The recipe keeper',
      body: `<ul><li><b>Step Functions</b> runs many steps in order and remembers where it is.</li><li><b>Retry</b> for glitches, <b>catch</b> for real failures.</li><li><b>Back off</b> between tries.</li><li>Standard for important work, Express for fast, huge volumes.</li></ul>`,
      scene: () => svg(`${ground()}${[0, 1, 2, 3].map((i) => `${at(26 + i * 82, 128, `<rect width="56" height="56" rx="17" fill="${[C.mint, C.sun, C.sky, C.lilac][i]}"/><g transform="translate(15 15) scale(1.15)">${check('rgba(255,255,255,.25)')}</g>`, { d: i * .2 })}${i < 3 ? flow(`M${84 + i * 82} 156 L ${106 + i * 82} 156`, { color: C.ink2, dur: .7, dots: 1, delay: .3 + i * .2 }) : ''}`).join('')}${at(134, 34, nimbus(), { s: 1.15, anim: 'float', d: .8 })}`, { label: 'Recap: four steps finished in order' }),
    },
  ],
  quiz: [
    { q: 'What does Step Functions add when you already have several Lambda functions?', options: ['More memory', 'It runs them in order and remembers progress', 'Cheaper storage', 'A web address'], answer: 1, why: 'The functions do the work. The [[workflow]] keeps track.' },
    { q: 'The bank’s system didn’t answer for a second. What’s the best reaction?', options: ['Cancel the order', 'Wait a little and retry', 'Retry a thousand times at once', 'Ignore it and ship'], answer: 1, why: 'Short glitches often pass. Retry with [[backoff]].' },
    { q: 'You must resize 500 photos in the same way. Which block?', options: ['Choice', 'Wait', 'Map', 'Catch'], answer: 2, why: 'Map repeats the same steps for every item in a list.' },
    { q: 'A loan approval waits up to 10 days for a person. Which type?', options: ['Express', 'Standard', 'Either', 'Neither'], answer: 1, why: 'Standard workflows can run for up to a year. Express stops at 5 minutes.' },
  ],
  recap: '<b>Step Functions</b> runs your steps as a flow chart, remembers progress, retries glitches and takes another path when something really fails.',
  sources: [
    { label: 'AWS Docs: What is Step Functions?', url: 'https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html' },
    { label: 'AWS Docs: Standard and Express workflows', url: 'https://docs.aws.amazon.com/step-functions/latest/dg/choosing-workflow-type.html' },
    { label: 'AWS Docs: Handling errors (Retry and Catch)', url: 'https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html' },
    { label: 'AWS Docs: Workflow states', url: 'https://docs.aws.amazon.com/step-functions/latest/dg/workflow-states.html' },
    { label: 'AWS Prescriptive Guidance: Retry with backoff', url: 'https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/retry-backoff.html' },
    { label: 'AWS: Step Functions pricing', url: 'https://aws.amazon.com/step-functions/pricing/' },
  ],
};
