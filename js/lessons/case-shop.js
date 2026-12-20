import { svg, at, C, server, db, bucket, person, phone, crowd, coin, clock, globe, bolt, boxPkg, check, cross, warn, fire, flow, pill, txt, nimbus, ground, gear } from '../art.js';
import { card, list, area, tx, widget, good, bad, note, pills, press, versus, code } from '../kit.js';
import { shield, fn } from '../icons.js';

const part = (t, c, w = 84, fg = '#fff') => `<rect width="${w}" height="38" rx="12" fill="${c}"/>${tx(w / 2, 24, t, { size: 11.5, color: fg, weight: 800 })}`;

export default {
  id: 'case-shop',
  title: 'Real design: the big sale',
  steps: [
    {
      tag: 'Story',
      title: 'Midnight, one million people',
      body: `<p>Asha’s shop usually has 1,000 visitors at a time. At midnight the festival sale starts: <b>1,000 shoes at half price</b>, and a million people press “Refresh”.</p>
             <p>You’re the architect. The shop must stay up, orders mustn’t get lost, and you can’t sell 1,200 pairs when you have 1,000. Let’s design it together.</p>`,
      key: 'Stay up. Lose nothing. Never oversell.',
      scene: () => svg(`${ground()}
        ${at(120, 24, `<rect width="120" height="104" rx="20" fill="${C.coral}"/>${tx(60, 37, 'SALE', { size: 23, color: '#fff', weight: 800 })}${tx(60, 68, '00:00', { size: 25, color: '#FFE08A', weight: 800 })}${tx(60, 89, '1,000 pairs', { size: 11.5, color: '#fff' })}`)}
        ${[12, 127, 242].map((x, i) => at(x, 156, `<g transform="scale(.94)">${crowd(8)}</g>`, { d: .2 + i * .2 })).join('')}
      `, { label: 'A crowd waits for a midnight sale of 1,000 pairs of shoes' }),
    },
    {
      tag: 'Big idea',
      title: 'Step 1: serve the crowd from the edge',
      body: `<p>Most visitors only <b>look</b>. Photos, prices and the product page are the same for everyone, so [[CloudFront|cloudfront]] can answer from a place near them.</p>
             <p>Behind it, a [[cache]] holds popular product details. The database never hears from most of the million.</p>`,
      key: 'Looking is cheap if you cache it. Save your strength for buying.',
      scene: () => svg(`
        ${at(6, 88, `<g transform="scale(1.1)">${crowd(5)}</g>`)}${at(148, 112, globe(30), { d: .2 })}${txt(148, 168, 'CloudFront', { size: 12, d: .3 })}${at(212, 88, part('cache', C.lilac, 62), { d: .5 })}${at(300, 86, db(), { s: 1.05, d: .7 })}${txt(320, 168, 'database', { size: 11.5, d: .7 })}
        ${[96, 108, 120].map((y, i) => flow(`M92 ${y} H 116`, { color: C.sky, dur: .4, dots: 2, delay: .4 + i * .1 })).join('')}${flow('M180 108 H 208', { color: C.sky, dur: .9, dots: 1, delay: .8 })}${flow('M276 108 H 296', { color: C.sky, dur: 2, dots: 1, delay: 1.2 })}
        ${pill(104, 58, '1,000,000 looks', { bg: C.coral, d: .6 })}${pill(318, 58, 'very few', { bg: C.mint, d: 1.4 })}${txt(180, 212, 'most people get their page from nearby', { size: 11.5, color: C.muted, d: 1.5 })}
      `, { label: 'A million looks are answered by CloudFront and a cache; few reach the database' }),
    },
    {
      tag: 'Big idea',
      title: 'Step 2: be ready before midnight',
      body: `<p>[[Auto Scaling|auto-scaling]] adds servers when they get busy. But new servers need minutes to start, and this crowd arrives in <b>one second</b>.</p>
             <p>You know the time, so use <b>scheduled scaling</b>: at 23:30 the extra servers start, and after the sale they go away. Also check your account’s <b>limits</b> ([[quotas|quota]]) weeks before.</p>`,
      key: 'For a surprise, react. For a known date, prepare.',
      scene: () => svg(`
        <path d="M34 196 H336 M34 196 V44" stroke="#A5ABD0" stroke-width="2.4" stroke-linecap="round"/><path d="M40 182 H206 L212 70 H268 C 290 72, 300 150, 332 168" fill="none" stroke="${C.coral}" stroke-width="4.5" stroke-linejoin="round" class="draw" style="--len:560;--d:.2s"/><path d="M40 170 H150 V56 H284 V154 H332" fill="none" stroke="#0E9C7B" stroke-width="4" stroke-dasharray="8 6" class="fadein" style="--d:1s"/>
        ${txt(150, 214, '23:30', { size: 11.5, d: .4 })}${txt(211, 214, '00:00', { size: 11.5, d: .4 })}${txt(300, 214, '02:00', { size: 11.5, d: .4 })}${pill(92, 84, 'ready early', { bg: '#0E9C7B', size: 10.5, d: 1.3 })}${pill(292, 36, 'visitors', { bg: C.coral, d: 1.1 })}
      `, { label: 'The number of servers rises at 23:30, before visitors arrive at midnight' }),
    },
    {
      tag: 'Try it',
      title: 'Step 3: survive midnight',
      body: `<p>Here come <b>100,000 requests a second</b>. Switch the parts on one by one and watch what breaks next.</p>
             <p><small>(Made-up numbers: your servers handle 5,000 a second, or 20,000 when scaled; the database handles 3,000 orders a second.)</small></p>`,
      key: 'Each layer protects the one behind it.',
      mount(el) {
        const s = { cdn: false, scale: false, q: false };
        const paint = widget(el, {
          view: '0 0 360 190', label: 'Traffic passing through the parts of the shop',
          controls: `<div class="w-row"><button class="w-pill" data-a="cdn">CloudFront + cache</button><button class="w-pill" data-a="scale">Scale at 23:30</button><button class="w-pill" data-a="q">Queue for orders</button></div>`,
        }, (sv, ro) => {
          const toS = s.cdn ? 10000 : 100000, cap = s.scale ? 20000 : 5000, sOK = toS <= cap, ord = 6000, dOK = s.q || ord <= 3000, all = sOK && dOK;
          const B = (x, t, sub, ok, on = true) => `<rect x="${x}" y="52" width="82" height="82" rx="17" fill="${!on ? '#F4F6FF' : ok ? C.mint2 : C.coral2}" stroke="${!on ? '#CBD3F0' : ok ? C.mint : C.coral}" stroke-width="2.6" ${on ? '' : 'stroke-dasharray="6 5"'}/>${tx(x + 41, 88, t, { size: 12.5, weight: 800, color: on ? C.ink : C.muted })}${tx(x + 41, 107, sub, { size: 10.5, color: C.ink2 })}`;
          sv.innerHTML = `${tx(180, 22, '100,000 a second', { size: 14, weight: 800 })}${B(6, 'CloudFront', s.cdn ? 'answers 90%' : 'not used', true, s.cdn)}${B(95, 'Servers', `${toS / 1000}k of ${cap / 1000}k`, sOK)}${B(184, 'Queue', s.q ? 'orders wait' : 'not used', true, s.q)}${B(273, 'Database', !sOK ? 'no orders' : s.q ? '3k, steady' : '6k of 3k', sOK && dOK, sOK)}${flow('M10 154 H 346', { color: all ? C.mint : C.coral, dur: 1.4, dots: 8 })}${!sOK ? `<g transform="translate(160 34)">${fire()}</g>` : !dOK ? `<g transform="translate(336 34)">${fire()}</g>` : ''}${tx(180, 180, all ? 'orders wait a moment, none are lost' : !sOK ? 'many visitors see an error page' : 'the database can’t keep up', { size: 12, color: C.ink2 })}`;
          ro.innerHTML = all ? good('The shop survives midnight!') : bad(!sOK ? 'Servers overloaded' : 'Database overloaded');
          for (const a of ['cdn', 'scale', 'q']) el.querySelector(`[data-a=${a}]`)?.setAttribute('aria-pressed', String(s[a]));
        });
        paint();
        el.onclick = (e) => { const a = e.target.closest('[data-a]')?.dataset.a; if (a) { s[a] = !s[a]; paint(); } };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'Step 4: take the order, then relax',
      body: `<p>When someone presses “Buy”, do only what must happen <b>now</b>: reserve the shoes and note the order. Then put it in a [[queue]] and say “Thank you!”</p>
             <p>Emails, invoices and packing happen a little later, at a calm speed. If the email service is down, the order is still safe.</p>`,
      key: 'Do the minimum now. Queue the rest.',
      scene: () => svg(`
        ${at(14, 88, phone(), { s: 1.15 })}${txt(38, 184, 'Buy!', { size: 13, d: .1 })}${flow('M62 120 H 96', { color: C.coral, dur: .6, dots: 1, delay: .3 })}${at(100, 78, `<rect width="80" height="84" rx="17" fill="${C.mint}"/>${tx(40, 28, 'now', { size: 13, color: '#fff', weight: 800 })}${tx(40, 50, 'reserve', { size: 12, color: '#fff' })}${tx(40, 68, 'save order', { size: 12, color: '#fff' })}`, { d: .3 })}
        ${flow('M184 120 H 206', { color: C.sun, dur: .7, dots: 1, delay: .7 })}${at(208, 100, part('queue', C.sun, 60, C.ink), { d: .6 })}${['email', 'invoice', 'packing'].map((t, i) => `${flow(`M270 119 C 280 119, 272 ${64 + i * 56}, 286 ${64 + i * 56}`, { color: C.lilac, dur: 1.4, dots: 1, delay: 1 + i * .3 })}${at(286, 45 + i * 56, part(t, C.lilac, 64), { d: .9 + i * .2 })}`).join('')}${txt(270, 216, 'later, calmly', { size: 12, color: C.muted, d: 1.5 })}
      `, { label: 'The order is saved at once, while email, invoice and packing wait in a queue' }),
    },
    {
      tag: 'Try it',
      title: 'Step 5: one pair left',
      body: `<p>Asha and Ravi press “Buy” <b>at the same moment</b>. One pair is left. Try both ways of writing the code, step by step.</p>
             <p>In [[DynamoDB|dynamodb]], the safe way is a <b>condition</b>: “Take one, <b>only if</b> stock is above zero.” The database checks and changes in a single step.</p>`,
      key: 'Check and change in one step, or you’ll sell what you don’t have.',
      mount(el) {
        let k = 'naive', n = 0;
        const ST = { naive: [['Both press “Buy”', 1, '', ''], ['Both ask: how many are left?', 1, 'sees 1', 'sees 1'], ['Both think: fine, sell it!', 0, 'sold', 'sold']], cond: [['Both press “Buy”', 1, '', ''], ['Asha’s request arrives first: 1 > 0', 0, 'sold', 'waits'], ['Ravi’s request: is 0 > 0? No', 0, 'sold', 'sold out']] };
        const paint = widget(el, {
          view: '0 0 360 168', label: 'Two people buying the last pair',
          controls: `${pills([['naive', 'Look, then sell'], ['cond', 'Sell only if > 0']], k)}<div class="w-row"><button class="w-pill" data-n></button></div>`,
        }, (sv, ro) => {
          const [t, st, a, b] = ST[k][n];
          sv.innerHTML = `${tx(180, 20, t, { size: 13, weight: 800 })}${[['Asha', C.coral, a, 20], ['Ravi', C.sky, b, 282]].map(([p, c, v, x]) => `<g transform="translate(${x + 4} 44) scale(1.2)">${person({ color: c })}</g>${tx(x + 22, 126, p, { size: 12 })}${v ? `<rect x="${x - 14}" y="136" width="72" height="25" rx="12.5" fill="${v === 'sold' ? C.mint : v === 'sold out' ? '#7C84B5' : C.sun}"/>${tx(x + 22, 153, v, { size: 11.5, color: v === 'sold' || v === 'sold out' ? '#fff' : C.ink })}` : ''}`).join('')}<rect x="118" y="44" width="124" height="88" rx="18" fill="#fff" stroke="${C.lilac}" stroke-width="2.6"/>${tx(180, 67, 'pairs left', { size: 11.5, color: C.muted })}${tx(180, 112, st, { size: 36, weight: 800 })}`;
          ro.innerHTML = n < 2 ? note(`Step ${n + 1} of 3`) : k === 'naive' ? bad('2 sold, but only 1 existed. Someone will be angry') : good('1 sold, 1 polite “sold out”');
          const b2 = el.querySelector('[data-n]'); if (b2) b2.textContent = n < 2 ? 'Next step →' : '↺ Again'; press(el, k);
        });
        paint();
        el.onclick = (e) => { const b = e.target.closest('[data-v]'); if (b) { k = b.dataset.v; n = 0; } else if (e.target.closest('[data-n]')) n = (n + 1) % 3; else return; paint(); };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Careful',
      title: 'What if it’s still too much?',
      body: `<ul><li><b>Practise.</b> Send fake traffic weeks before the sale and fix what breaks.</li>
             <li><b>Say no politely.</b> A “Please wait a moment” page for some is better than a crash for all. This is called <b>[[load shedding|load-shedding]]</b>.</li>
             <li><b>Switch off extras.</b> Recommendations and reviews can rest for an hour. “Buy” can’t.</li>
             <li><b>Never charge twice.</b> Payment must be [[idempotent]], because people press the button again.</li></ul>`,
      key: 'Decide calmly, before midnight, what may be switched off.',
      scene: () => svg(`
        ${[['Buy', true], ['Basket', true], ['Reviews', false], ['“You may also like”', false]].map(([t, on], i) => `<g transform="translate(26 ${26 + i * 50})"><g class="rise" style="--d:${.1 + i * .18}s"><rect width="212" height="42" rx="14" fill="${on ? C.mint2 : '#F1F3FC'}" stroke="${on ? C.mint : '#CBD3F0'}" stroke-width="2"/>${tx(16, 26, t, { size: 13, anchor: 'start', color: on ? C.ink : C.muted })}<rect x="160" y="11" width="38" height="20" rx="10" fill="${on ? C.mint : '#A5ABD0'}"/><circle cx="${on ? 188 : 170}" cy="21" r="7.5" fill="#fff"/></g></g>`).join('')}${at(272, 52, nimbus({ mood: 'worried' }), { s: .95, d: .6 })}${txt(298, 144, 'extras rest', { size: 12, d: 1 })}${txt(298, 160, 'for an hour', { size: 12, d: 1 })}
      `, { label: 'Buy and basket stay on while reviews and suggestions are switched off' }),
    },
    {
      tag: 'Recap',
      title: 'Your sale-day design',
      body: `<ul><li><b>Edge and cache</b> for everyone who only looks.</li><li><b>Scheduled scaling</b> before midnight.</li><li>A <b>queue</b> between “Buy” and the slow work.</li><li>A <b>conditional write</b>, so you never oversell.</li><li><b>Practice</b>, and a plan for “too much”.</li></ul>`,
      scene: () => svg(`${ground()}${[['edge', C.sky], ['servers', C.mint], ['queue', '#C98A00'], ['database', C.lilac]].map(([t, c], i) => `${at(18 + i * 84, 124, part(t, c, 72), { d: i * .2 })}${i < 3 ? flow(`M${91 + i * 84} 143 H ${101 + i * 84}`, { color: C.coral, dur: .4, dots: 1, delay: .4 + i * .2 }) : ''}`).join('')}${at(142, 30, nimbus({ mood: 'wow' }), { s: 1.1, anim: 'float', d: .9 })}`, { label: 'Recap: edge, servers, queue and database' }),
    },
  ],
  quiz: [
    { q: 'Why not rely only on normal Auto Scaling for a midnight sale?', options: ['It’s forbidden', 'New servers need time to start, and the crowd comes at once', 'It only works by day', 'It costs nothing'], answer: 1, why: 'You know the time, so scale on a schedule.' },
    { q: 'Where should most of the “just looking” visits be answered?', options: ['In the main database', 'At the edge and in the cache', 'By email', 'By the warehouse'], answer: 1, why: 'The pages are the same for everyone.' },
    { q: 'How do you avoid selling the last pair twice?', options: ['Ask customers to be slow', 'Check the stock and lower it in one conditional step', 'Hide the stock number', 'Use a bigger server'], answer: 1, why: 'Between a separate “look” and “sell”, someone else can slip in.' },
    { q: 'The email service fails at 00:05. With a queue, what happens to the orders?', options: ['They’re lost', 'They’re safe, and emails go out later', 'The shop closes', 'Customers pay twice'], answer: 1, why: 'The order was saved first. The email waits in the [[queue]].' },
  ],
  recap: 'For a big rush: <b>cache</b> the looking, <b>prepare</b> servers early, <b>queue</b> the slow work and <b>check-and-change</b> stock in one step.',
  sources: [
    { label: 'AWS Docs: Scheduled scaling', url: 'https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html' },
    { label: 'AWS Docs: DynamoDB condition expressions', url: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html' },
    { label: 'Amazon Builders’ Library: Load shedding', url: 'https://aws.amazon.com/builders-library/using-load-shedding-to-avoid-overload/' },
    { label: 'AWS Docs: Improving the CloudFront cache hit ratio', url: 'https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cache-hit-ratio.html' },
    { label: 'AWS Docs: What is Service Quotas?', url: 'https://docs.aws.amazon.com/servicequotas/latest/userguide/intro.html' },
  ],
};
