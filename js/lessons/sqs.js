import { svg, at, C, server, person, crowd, check, cross, warn, clock, coin, gear, flow, pill, txt, nimbus, ground, phone } from '../art.js';
import { card, list, area, tx, widget, good, bad, note, versus } from '../kit.js';
import { tube, doc } from '../icons.js';

const chef = (c = '#fff') => `${person({ color: c === '#fff' ? C.coral : c })}<path d="M5 8 a6 6 0 0 1 4 -10 a7 7 0 0 1 12 0 a6 6 0 0 1 4 10z" fill="#fff" stroke="#D5DCF7" stroke-width="1.5"/>`;

export default {
  id: 'sqs',
  title: 'SQS: the waiting line',
  steps: [
    {
      tag: 'Story',
      title: 'The order slips on the rail',
      body: `<p>In a busy restaurant, waiters don’t stand in the kitchen until each dish is ready. They pin a slip on the rail and go back to the guests. The cooks take slips when they’re free.</p>
             <p>That rail is a <b>[[queue]]</b>. On AWS it’s called <b>Amazon [[SQS|sqs]]</b>, the Simple Queue Service.</p>`,
      key: 'Drop it in the queue and move on.',
      scene: () => svg(`${ground()}
        ${at(22, 128, person({ color: C.sky }), { s: 1.5 })}${at(290, 128, chef(), { s: 1.5, d: .3 })}
        ${at(82, 42, `<rect width="196" height="10" rx="5" fill="${C.ink2}"/>${[0, 1, 2, 3, 4].map((i) => `<g transform="translate(${8 + i * 38} 6)"><rect width="30" height="42" rx="4" fill="#fff" stroke="#D5DCF7" stroke-width="1.5"/><path d="M6 12 h18 M6 20 h14 M6 28 h16" stroke="${[C.coral, C.sky, C.mint, C.lilac, C.sun][i]}" stroke-width="2.6" stroke-linecap="round"/></g>`).join('')}`, { d: .4 })}
        ${flow('M64 130 C 72 110, 78 100, 92 96', { color: C.sky, dur: 1, dots: 1, delay: .5 })}${flow('M270 96 C 286 100, 292 112, 300 124', { color: C.coral, dur: 1, dots: 1, delay: .9 })}
        ${pill(46, 112, 'waiter', { bg: C.sky, size: 10, d: .3 })}${txt(180, 116, 'orders wait here', { size: 11.5, color: C.muted, d: .8 })}
      `, { label: 'A waiter pins order slips on a rail and a cook takes them when free' }),
    },
    {
      tag: 'Big idea',
      title: 'Nobody waits for anybody',
      body: `<p>The shop puts a message in the queue and replies to the customer at once. A <b>worker</b> picks it up later.</p>
             <p>If the worker breaks for an hour, orders aren’t lost. They wait. SQS keeps messages for <b>4 days</b> unless you choose otherwise, and up to <b>14 days</b>.</p>
             <p>Keeping parts independent like this is called <b>[[decoupling]]</b>.</p>`,
      key: 'One part can fail or be slow without stopping the other.',
      scene: () => svg(`
        ${at(16, 98, server({ led: C.sky }), { s: 1.15 })}${txt(42, 188, 'shop', { size: 12, d: .1 })}
        ${flow('M72 136 L 98 136', { color: C.sky, dur: .8, dots: 1, delay: .3 })}${at(100, 114, tube(152, 4, { d: .5 }), { d: .2, anim: 'fadein' })}${txt(176, 188, 'queue', { size: 12, d: .3 })}
        ${flow('M256 136 L 284 136', { color: C.muted, dur: .8, dots: 0, delay: .4 })}${at(290, 98, server({ off: true }), { s: 1.15, d: .4 })}${txt(316, 188, 'worker', { size: 12, d: .5 })}${at(324, 82, cross(), { d: .8 })}
        ${pill(176, 78, 'orders are safe here', { bg: C.mint, d: 1.1 })}
      `, { label: 'The worker is down, but orders wait safely in the queue' }),
    },
    {
      tag: 'Try it',
      title: 'Survive the rush',
      body: `<p>Each worker finishes <b>2 orders a second</b>. Press <b>Rush</b> to send 30 at once. Then add workers and watch the line shrink.</p>`,
      key: 'The queue absorbs the rush. Workers catch up.',
      mount(el) {
        let q = 0, w = 1, done = 0, peak = 0;
        const paint = widget(el, {
          view: '0 0 360 180', label: 'Orders waiting in a queue while workers process them',
          controls: `<div class="w-row"><button class="w-pill" data-a="rush">⚡ Rush: +30</button><button class="w-pill" data-a="plus">+ Worker</button><button class="w-pill" data-a="minus">− Worker</button></div>`,
        }, (sv, ro) => {
          sv.innerHTML = `<rect x="16" y="26" width="222" height="104" rx="22" fill="#fff" stroke="${C.sky}" stroke-width="2.4"/>${Array.from({ length: Math.min(q, 50) }, (_, i) => `<rect x="${28 + (i % 10) * 20}" y="${36 + Math.floor(i / 10) * 18}" width="16" height="14" rx="4" fill="${C.sun}"/>`).join('')}${q === 0 ? tx(127, 82, 'empty', { size: 13, color: C.muted }) : ''}${tx(127, 152, `${q} waiting`, { size: 14, weight: 800 })}
            ${Array.from({ length: w }, (_, i) => `<g transform="translate(${254 + (i % 2) * 48} ${24 + Math.floor(i / 2) * 54}) scale(.78)">${server({ off: q === 0, led: C.mint })}</g>`).join('')}${tx(298, 152, `${done} done`, { size: 14, weight: 800, color: '#0B7A60' })}`;
          ro.innerHTML = q ? note(`About ${Math.ceil(q / (w * 2))} s until empty with ${w} worker${w > 1 ? 's' : ''}`) : done ? good('All caught up. Nothing lost!') : note('Press Rush');
        });
        el.onclick = (e) => { const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return; if (a === 'rush') q = Math.min(50, q + 30); if (a === 'plus') w = Math.min(4, w + 1); if (a === 'minus') w = Math.max(1, w - 1); paint(); };
        const t = setInterval(() => { if (q > 0) { const d = Math.min(q, w); q -= d; done += d; paint(); } }, 500);
        return () => { clearInterval(t); el.onclick = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'Hide it, then delete it',
      body: `<p>When a worker takes a message, SQS doesn’t delete it. It <b>hides</b> it, for 30 seconds unless you change it (12 hours at most). This is the <b>[[visibility timeout|visibility-timeout]]</b>.</p>
             <ul><li>Job finished? The worker <b>deletes</b> the message.</li><li>Worker crashed? Time runs out, the message <b>appears again</b>, and another worker takes it.</li></ul>`,
      key: 'Set the hiding time longer than the job takes.',
      scene: () => svg(`
        ${[['1', 'taken', 'hidden from others', C.sky], ['2', 'finished?', 'delete the message', C.mint], ['3', 'crashed?', 'it comes back', C.coral]].map(([n, t, s, c], i) => `<g transform="translate(20 ${20 + i * 68})"><g class="rise" style="--d:${.1 + i * .4}s"><rect width="248" height="58" rx="17" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><circle cx="32" cy="29" r="17" fill="${c}"/>${tx(32, 34, n, { size: 15, color: '#fff', weight: 800 })}${tx(62, 26, t, { size: 13.5, anchor: 'start', weight: 800 })}${tx(62, 43, s, { size: 11, anchor: 'start', color: C.muted })}</g></g>`).join('')}
        ${at(288, 30, clock(C.sky), { s: 1.5, d: .4 })}${at(290, 100, check(), { s: 1.6, d: .8 })}${flow('M276 186 C 332 186, 344 100, 344 60', { color: C.coral, dur: 1.4, dots: 1, delay: 1.2 })}
      `, { label: 'A message is hidden when taken, deleted when finished, and comes back if the worker crashes' }),
    },
    {
      tag: 'Big idea',
      title: 'Standard or FIFO?',
      body: `<ul><li><b>Standard</b>: almost unlimited speed. Now and then a message arrives <b>twice</b> or <b>out of order</b>.</li>
             <li><b>FIFO</b> (first in, first out): keeps the order and doesn’t add duplicates. Its normal speed limit is 300 calls a second, or 3,000 messages in batches, and you can raise it.</li></ul>
             <p><small>Mumbai, December 2026: first million requests each month free, then $0.40 (standard) or $0.50 (FIFO) per million.</small></p>`,
      key: 'Order matters? FIFO. Otherwise Standard.',
      scene: () => svg(`
        ${[['Standard', [1, 3, 2, 4, 4], C.sky, 'fast, sometimes mixed up or twice'], ['FIFO', [1, 2, 3, 4, 5], C.mint, 'always in order']].map(([t, ns, c, s], i) => `${txt(30, 40 + i * 106, t, { size: 14, anchor: 'start', weight: 800, d: i * .3 })}<g transform="translate(24 ${50 + i * 106})"><g class="rise" style="--d:${.1 + i * .3}s"><rect width="300" height="46" rx="23" fill="#fff" stroke="${c}" stroke-width="2.2"/>${ns.map((n, k) => { const odd = !i && (k === 1 || k === 2 || k === 4); return `<rect x="${22 + k * 54}" y="9" width="40" height="28" rx="9" fill="${odd ? C.coral : c}"/>${tx(42 + k * 54, 28, n, { size: 14, color: '#fff', weight: 800 })}`; }).join('')}</g></g>${txt(174, 112 + i * 106, s, { size: 11, color: C.muted, d: .5 + i * .3 })}`).join('')}
      `, { label: 'A standard queue may mix up or repeat messages; a FIFO queue keeps order' }),
    },
    {
      tag: 'Try it',
      title: 'The message that came twice',
      body: `<p>On a standard queue the same order can arrive twice. Send it again and look at the bill. Then switch on the <b>order-number check</b> and try once more.</p>
             <p>Work that’s safe to repeat is called <b>[[idempotent]]</b>.</p>`,
      key: 'Check “have I done this one already?” first.',
      mount(el) {
        let chk = false, times = 0, charged = 0;
        const paint = widget(el, {
          view: '0 0 360 180', label: 'The same order delivered several times',
          controls: `<div class="w-row"><button class="w-pill" data-a="send">📨 Deliver order 812</button></div><div class="w-row"><button class="w-pill" data-a="chk" aria-pressed="false">Check order number</button><button class="w-pill" data-a="reset">↺ Reset</button></div>`,
        }, (sv, ro) => {
          sv.innerHTML = `<rect x="20" y="20" width="148" height="140" rx="18" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/>${tx(94, 44, 'delivered', { size: 12, color: C.muted })}${tx(94, 100, `${times}×`, { size: 40, weight: 800 })}${tx(94, 138, 'order 812, ₹500', { size: 11.5 })}
            <rect x="192" y="20" width="148" height="140" rx="18" fill="${charged > 1 ? C.coral2 : charged ? C.mint2 : '#fff'}" stroke="${charged > 1 ? C.coral : charged ? C.mint : '#D5DCF7'}" stroke-width="2"/>${tx(266, 44, 'customer paid', { size: 12, color: C.muted })}${tx(266, 98, `₹${(charged * 500).toLocaleString('en-IN')}`, { size: 30, weight: 800 })}${tx(266, 138, charged > 1 ? 'angry customer!' : charged ? 'correct' : 'nothing yet', { size: 11.5 })}`;
          ro.innerHTML = charged > 1 ? bad(`Charged ${charged} times for one order`) : times > 1 ? good('Repeats ignored: charged once') : note('Deliver it more than once');
          el.querySelector('[data-a=chk]')?.setAttribute('aria-pressed', String(chk));
        });
        el.onclick = (e) => { const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return; if (a === 'send') { times++; if (!chk || charged === 0) charged++; } if (a === 'chk') { chk = !chk; times = 0; charged = 0; } if (a === 'reset') { times = 0; charged = 0; } paint(); };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Careful',
      title: 'The poison message',
      body: `<p>One broken message can crash every worker that touches it, again and again, all night.</p>
             <p>So set a limit: after, say, 3 failed tries, SQS moves it to a side queue called a <b>[[dead-letter queue|dlq]]</b>. The good messages carry on, and you can look at the bad one in the morning. Add an [[alarm]] so you notice.</p>`,
      key: 'After a few failures, set it aside.',
      scene: () => svg(`
        ${at(20, 62, `<rect width="206" height="48" rx="24" fill="#fff" stroke="${C.sky}" stroke-width="2.2"/>${[C.mint, C.mint, C.coral, C.mint, C.mint].map((c, i) => `<rect x="${20 + i * 35}" y="12" width="26" height="24" rx="7" fill="${c}"/>${c === C.coral ? tx(33 + i * 35, 29, '!', { size: 15, color: '#fff', weight: 800 }) : ''}`).join('')}`)}${txt(123, 48, 'main queue', { size: 12, d: .1 })}
        ${flow('M230 86 L 278 86', { color: C.mint, dur: .9, dots: 2, delay: .4 })}${at(282, 50, server(), { s: 1.15, d: .3 })}
        ${flow('M103 114 L 103 160', { color: C.coral, dur: 1, dots: 1, delay: .9 })}${pill(152, 138, 'failed 3 times', { bg: C.coral, size: 10, d: 1 })}
        ${at(46, 164, `<rect width="116" height="48" rx="24" fill="${C.coral2}" stroke="${C.coral}" stroke-width="2.2"/><rect x="45" y="12" width="26" height="24" rx="7" fill="${C.coral}"/>${tx(58, 29, '!', { size: 15, color: '#fff', weight: 800 })}`, { d: 1.2 })}${txt(172, 192, 'dead-letter queue', { size: 12, anchor: 'start', d: 1.3 })}
      `, { label: 'A bad message moves to the dead-letter queue after three failures while good ones continue' }),
    },
    {
      tag: 'Recap',
      title: 'The waiting line',
      body: `<ul><li>A <b>queue</b> lets one part hand over work and move on.</li><li>Taken messages are <b>hidden</b>, then <b>deleted</b> when done.</li><li><b>Standard</b> is fastest, <b>FIFO</b> keeps order.</li><li>Make work safe to repeat, and use a <b>dead-letter queue</b>.</li></ul>`,
      scene: () => svg(`${ground()}${at(18, 112, server({ led: C.sky }), { s: 1.2 })}${at(96, 126, tube(160, 4, { d: .4 }), { d: .2 })}${at(284, 112, server(), { s: 1.2, d: .5 })}${flow('M74 148 L 94 148', { color: C.sky, dur: .6, dots: 1, delay: .4 })}${flow('M258 148 L 280 148', { color: C.mint, dur: .6, dots: 1, delay: .8 })}${at(140, 34, nimbus(), { s: 1.05, anim: 'float', d: .9 })}`, { label: 'Recap: a shop, a queue and a worker' }),
    },
  ],
  quiz: [
    { q: 'Your worker is down for two hours. What happens to orders in the queue?', options: ['They’re lost', 'They wait until a worker is back', 'They’re sent back to the customer', 'They run twice at once'], answer: 1, why: 'SQS keeps messages for 4 days by default, up to 14.' },
    { q: 'A worker takes a message, then crashes. What next?', options: ['The message is gone', 'It becomes visible again after the visibility timeout', 'SQS finishes the job itself', 'The queue stops'], answer: 1, why: 'It was only hidden, not deleted. See [[visibility timeout|visibility-timeout]].' },
    { q: 'Bank transactions must be handled in exact order. Which queue?', options: ['Standard', 'FIFO', 'Either', 'A dead-letter queue'], answer: 1, why: 'FIFO keeps the order strictly.' },
    { q: 'What makes a job “idempotent”?', options: ['It’s very fast', 'Doing it twice has the same result as doing it once', 'It runs at night', 'It never fails'], answer: 1, why: 'That makes repeated messages harmless.' },
    { q: 'What is a dead-letter queue for?', options: ['Old emails', 'Messages that keep failing', 'The fastest messages', 'Backups'], answer: 1, why: 'It keeps bad messages aside so that good ones can continue.' },
  ],
  recap: '<b>SQS</b> holds work until someone is ready for it. Messages are hidden while being handled, deleted when done, and set aside if they keep failing.',
  sources: [
    { label: 'AWS Docs: What is Amazon SQS?', url: 'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html' },
    { label: 'AWS Docs: Visibility timeout', url: 'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html' },
    { label: 'AWS Docs: Queue types', url: 'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-queue-types.html' },
    { label: 'AWS Docs: Message quotas (4 and 14 days)', url: 'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/quotas-messages.html' },
    { label: 'AWS Docs: Dead-letter queues', url: 'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html' },
    { label: 'AWS: SQS pricing', url: 'https://aws.amazon.com/sqs/pricing/' },
  ],
};
