import { svg, at, C, server, db, person, phone, crowd, globe, check, cross, warn, clock, bolt, fire, flow, pill, txt, nimbus, ground } from '../art.js';
import { card, list, area, tx, widget, good, bad, note, code, versus } from '../kit.js';
import { doc } from '../icons.js';

const mem = (c = C.coral) => `<rect width="46" height="46" rx="13" fill="${c}"/><g transform="translate(12 8)">${bolt('#fff')}</g>`;

export default {
  id: 'caching',
  title: 'Caching: don’t ask twice',
  steps: [
    {
      tag: 'Story',
      title: 'The answer on the board',
      body: `<p>Thirty pupils ask the teacher the same question. Answering thirty times takes all morning. So the teacher writes the answer on the board, and everyone just looks up.</p>
             <p>That board is a <b>[[cache]]</b>: a fast place for answers you’ll need again. It’s one of the most powerful tricks in system design.</p>`,
      key: 'Asked often, changes rarely? Cache it.',
      scene: () => svg(`${ground()}
        ${at(60, 26, `<rect width="176" height="98" rx="10" fill="#14594A" stroke="#C98F4E" stroke-width="6"/>${tx(88, 42, 'Opening hours', { size: 13, color: '#fff' })}${tx(88, 68, '9:00 – 21:00', { size: 20, color: '#FFD97A', weight: 800 })}`)}
        ${at(268, 92, person({ color: C.lilac }), { s: 1.8, d: .2 })}${at(40, 164, `<g transform="scale(1.45)">${crowd(9)}</g>`, { d: .4 })}${pill(130, 146, 'no need to ask!', { bg: C.mint, d: .9 })}
      `, { label: 'A class reads the answer from the board instead of asking the teacher' }),
    },
    {
      tag: 'Big idea',
      title: 'Hit or miss',
      body: `<p>Your app looks in the cache first:</p>
             <ul><li><b>Cache hit:</b> the answer is there. Very fast, and the database isn’t touched.</li><li><b>Cache miss:</b> not there. Ask the database, then <b>save a copy</b> for the next person.</li></ul>
             <p>This is called <b>lazy loading</b>: only things people really ask for get stored.</p>`,
      key: 'Look in the cache. If it’s missing, fetch it and keep a copy.',
      scene: () => svg(`
        ${at(14, 96, server({ led: C.sky }), { s: 1.1 })}${txt(38, 182, 'app', { size: 12, d: .1 })}${at(140, 100, mem(), { s: 1.25, d: .2 })}${txt(169, 182, 'cache', { size: 12, d: .3 })}${at(290, 102, db(), { s: 1.2, d: .4 })}${txt(312, 182, 'database', { size: 12, d: .5 })}
        ${flow('M66 120 L 136 120', { color: C.mint, dur: .7, dots: 2, delay: .5 })}${pill(100, 90, '1. got it?', { bg: C.mint, size: 10, d: .6 })}
        ${flow('M202 120 L 286 120', { color: C.coral, dur: 1.3, dots: 1, delay: 1 })}${pill(244, 90, '2. miss: ask', { bg: C.coral, size: 10, d: 1.1 })}${flow('M286 142 L 202 142', { color: C.sun, dur: 1.3, dots: 1, delay: 1.5 })}${pill(244, 206, '3. keep a copy', { bg: C.sun, fg: C.ink, size: 10, d: 1.6 })}
      `, { label: 'The app checks the cache, and on a miss asks the database and keeps a copy' }),
    },
    {
      tag: 'Big idea',
      title: 'Caches are everywhere',
      body: `<p>Every stop between a visitor and your data can remember things:</p>
             <ul><li>the <b>browser</b> keeps pictures and fonts</li><li><b>[[CloudFront|cloudfront]]</b> keeps files near visitors</li><li><b>Amazon [[ElastiCache|elasticache]]</b> keeps answers in memory next to your app (Valkey, Redis OSS or Memcached)</li><li><b>DAX</b> sits in front of [[DynamoDB|dynamodb]] and answers in <b>microseconds</b></li></ul>
             <p>The closer to the visitor, the faster it is and the less work is left for you.</p>`,
      key: 'The best request is one that never reaches your servers.',
      scene: () => svg(`
        ${[['browser', phone(), .78, 100000], ['CloudFront', globe(22), 1, 0], ['ElastiCache', mem(), 1, 0], ['database', db(), 1, 0]].map(([t, ic, s], i) => `${at(i === 1 ? 128 : [28, 0, 196, 292][i], i === 1 ? 108 : [84, 0, 84, 84][i], ic, { s, d: i * .2 })}${txt([42, 128, 219, 310][i], 158, t, { size: 11.5, d: .1 + i * .2 })}`).join('')}
        ${[[60, 98], [156, 190], [248, 286]].map(([a, b], i) => flow(`M${a} 108 L ${b} 108`, { color: C.sky, dur: .8, dots: 3 - i, delay: .4 + i * .2 })).join('')}
        ${['1,000', '300', '40'].map((n, i) => `${txt([79, 173, 267][i], 78, n, { size: 13, weight: 800, d: .6 + i * .25 })}`).join('')}${txt(180, 46, 'requests that travel on (example)', { size: 11, color: C.muted, d: .5 })}${pill(180, 200, 'each stop answers some', { bg: C.mint, d: 1.4 })}
      `, { label: 'Of 1,000 requests, 300 pass the browser, 40 pass CloudFront and few reach the database' }),
    },
    {
      tag: 'Try it',
      title: 'How much does it help?',
      body: `<p>Your shop gets <b>2,000 reads a second</b>. In this example the database takes 20 ms and can handle 500 reads a second. The cache takes 1 ms.</p>
             <p>Slide the share of requests answered by the cache, called the <b>hit rate</b>.</p>`,
      key: 'From 90% to 95% hits, the database’s work is halved.',
      mount(el) {
        let h = 0;
        const paint = widget(el, {
          view: '0 0 360 170', label: 'Database load and response time at a given cache hit rate',
          controls: `<label class="w-ctrl">Hit rate <input type="range" data-h min="0" max="99" value="${h}"></label>`,
        }, (sv, ro) => {
          const toDb = Math.round(2000 * (1 - h / 100)), ms = h / 100 * 1 + (1 - h / 100) * 21, over = toDb > 500;
          sv.innerHTML = `${tx(180, 20, `${h}% answered by the cache`, { size: 14, weight: 800 })}
            ${tx(20, 50, 'Reads that reach the database', { size: 11.5, anchor: 'start' })}<rect x="20" y="57" width="320" height="26" rx="9" fill="#fff" stroke="#DCE2F5"/><rect x="20" y="57" width="${Math.max(5, toDb / 2000 * 320)}" height="26" rx="9" fill="${over ? C.coral : C.mint}"/><path d="M100 52 v36" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>${tx(106, 100, 'its limit: 500', { size: 10, anchor: 'start', color: C.muted })}${tx(334, 100, `${toDb.toLocaleString('en-IN')} a second`, { size: 12, anchor: 'end', weight: 800 })}
            ${tx(20, 128, 'Average wait', { size: 11.5, anchor: 'start' })}<rect x="20" y="135" width="320" height="26" rx="9" fill="#fff" stroke="#DCE2F5"/><rect x="20" y="135" width="${ms / 21 * 320}" height="26" rx="9" fill="${C.sky}"/>${tx(334, 128, `${ms.toFixed(1)} ms`, { size: 12, anchor: 'end', weight: 800 })}`;
          ro.innerHTML = over ? bad('The database is overloaded') : good(h >= 95 ? 'Calm database, quick answers' : 'The database can cope');
        });
        el.oninput = (e) => { h = +e.target.value; paint(); };
        return () => { el.oninput = null; };
      },
    },
    {
      tag: 'Try it',
      title: 'How long may it remember?',
      body: `<p>A cached answer can be <b>out of date</b>. A <b>[[TTL|ttl]]</b> (time to live) says when to forget it.</p>
             <p>A product’s price changes now. Choose a TTL and see how long some visitors may still get the old price.</p>`,
      key: 'Long TTL: less work. Short TTL: fresher.',
      mount(el) {
        const T = [[1, '1 second'], [10, '10 seconds'], [60, '1 minute'], [600, '10 minutes'], [3600, '1 hour'], [86400, '1 day']]; let i = 3;
        const paint = widget(el, {
          view: '0 0 360 150', label: 'Trade-off between fresh data and database work',
          controls: `<label class="w-ctrl">TTL <input type="range" data-i min="0" max="5" value="${i}"></label>`,
        }, (sv, ro) => {
          const [s, n] = T[i], q = Math.round(86400 / s);
          sv.innerHTML = `${tx(180, 22, `Remember for ${n}`, { size: 15, weight: 800 })}${[['Old price shown for up to', n, C.coral2, C.coral, (i + 1) / 6], ['Database asked each day', `${q.toLocaleString('en-IN')}×`, C.sky2, C.sky, (6 - i) / 6]].map(([a, b, f, c, w], k) => `<rect x="${14 + k * 170}" y="38" width="162" height="100" rx="17" fill="${f}"/>${tx(95 + k * 170, 61, a, { size: 10.5, color: C.ink2 })}${tx(95 + k * 170, 92, b, { size: 19, weight: 800 })}<rect x="${30 + k * 170}" y="112" width="130" height="11" rx="5.5" fill="#fff"/><rect x="${30 + k * 170}" y="112" width="${130 * w}" height="11" rx="5.5" fill="${c}"/>`).join('')}`;
          ro.innerHTML = i <= 1 ? note('Good for: stock left, live scores') : i <= 3 ? note('Good for: prices, product pages') : note('Good for: logos, country lists, old articles');
        });
        el.oninput = (e) => { i = +e.target.value; paint(); };
        return () => { el.oninput = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'Forget it when it changes',
      body: `<p>You don’t have to wait for the TTL. When something changes, your app can update the cache <b>at the same moment</b> it updates the database. That’s called <b>write-through</b>.</p>
             <p>Many teams use both: write-through for what matters, plus a TTL as a safety net in case an update is missed.</p>`,
      key: 'Change the data, change the cached copy too.',
      scene: () => svg(`
        ${card(16, 94, 92, 64, { title: 'New price', lines: ['₹499'], d: 0, size: 12.5 })}${flow('M112 118 C 140 118, 138 66, 168 66', { color: C.sky, dur: 1, dots: 1, delay: .4 })}${flow('M112 134 C 140 134, 138 188, 168 188', { color: C.coral, dur: 1, dots: 1, delay: .4 })}
        ${at(176, 38, db(), { s: 1.1, d: .5 })}${txt(234, 60, 'database', { size: 12.5, anchor: 'start', d: .6 })}${txt(234, 76, '₹499', { size: 12, anchor: 'start', color: C.muted, d: .7 })}${at(296, 54, check(), { d: 1 })}
        ${at(172, 162, mem(), { s: 1.1, d: .5 })}${txt(234, 184, 'cache', { size: 12.5, anchor: 'start', d: .6 })}${txt(234, 200, '₹499', { size: 12, anchor: 'start', color: C.muted, d: .7 })}${at(296, 176, check(), { d: 1.2 })}
      `, { label: 'A new price is written to the database and the cache together' }),
    },
    {
      tag: 'Careful',
      title: 'When the board is wiped',
      body: `<ul><li><b>The stampede:</b> a popular answer expires, and thousands ask the database in the same instant. Let <b>one</b> request fetch it while the others wait, and don’t let everything expire at once.</li>
             <li><b>The crutch:</b> if your system can’t survive without the cache, the cache is now a [[single point of failure|spof]]. Test what happens when it’s empty.</li>
             <li><b>The leak:</b> never store one person’s page where another person can get it.</li></ul>`,
      key: 'Ask: what happens if the cache is empty right now?',
      scene: () => svg(`
        ${at(12, 88, `<g transform="scale(1.35)">${crowd(6)}</g>`)}${at(148, 92, mem('#A5ABD0'), { s: 1.1, d: .2 })}${at(188, 82, cross(), { d: .4 })}${txt(173, 166, 'empty!', { size: 12, color: '#B5321E', d: .5 })}
        ${[0, 1, 2, 3, 4].map((i) => flow(`M208 ${92 + i * 13} L 282 ${92 + i * 13}`, { color: C.coral, dur: .7, dots: 2, delay: .6 + i * .07 })).join('')}${at(288, 86, db(C.coral), { s: 1.3, d: .3 })}${at(320, 66, fire(), { s: 1.2, d: 1 })}${pill(180, 208, 'everyone rushes to the database', { bg: C.coral, d: 1.2 })}
      `, { label: 'The cache is empty, so everyone rushes to the database at once' }),
    },
    {
      tag: 'Recap',
      title: 'Don’t ask twice',
      body: `<ul><li>A <b>cache</b> keeps answers close and fast.</li><li><b>Hit</b>: found. <b>Miss</b>: fetch it and keep a copy.</li><li>A <b>TTL</b> balances fresh data against extra work.</li><li>Plan for the day the cache is empty.</li></ul>`,
      scene: () => svg(`${ground()}${at(38, 104, phone(), { s: 1.5 })}${at(138, 108, mem(), { s: 1.7, d: .2 })}${at(270, 110, db(), { s: 1.5, d: .4 })}${flow('M92 146 L 132 146', { color: C.mint, dur: .5, dots: 2, delay: .4 })}${flow('M222 146 L 264 146', { color: C.muted, dur: 2, dots: 1, delay: .8 })}${at(142, 26, nimbus({ mood: 'wink' }), { s: 1.05, anim: 'float', d: .8 })}`, { label: 'Recap: a phone, a cache and a rarely used database' }),
    },
  ],
  quiz: [
    { q: 'What is a cache miss?', options: ['The cache is broken', 'The answer isn’t in the cache, so you fetch it elsewhere', 'The visitor left', 'A wrong password'], answer: 1, why: 'With lazy loading, the app then saves a copy for next time.' },
    { q: 'Your hit rate goes from 90% to 95%. What happens to database reads?', options: ['They drop by 5%', 'They’re halved', 'They double', 'Nothing'], answer: 1, why: 'Misses go from 10% to 5%, which is half as many.' },
    { q: 'Which is the best thing to cache for a whole day?', options: ['Your bank balance', 'The shop’s logo', 'Seats left on a bus', 'A one-time code'], answer: 1, why: 'It’s the same for everyone and hardly ever changes.' },
    { q: 'A very popular item expires, and thousands of requests hit the database at once. What helps?', options: ['Let one request refresh it while the rest wait', 'Delete the database', 'Remove all caches', 'Ask visitors to refresh'], answer: 0, why: 'That stops the stampede.' },
  ],
  recap: 'A <b>cache</b> remembers answers so you don’t ask twice. Choose a sensible <b>TTL</b>, and make sure you can survive an empty cache.',
  sources: [
    { label: 'AWS: What is caching?', url: 'https://aws.amazon.com/caching/' },
    { label: 'AWS Docs: ElastiCache caching strategies', url: 'https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Strategies.html' },
    { label: 'AWS Docs: What is Amazon ElastiCache?', url: 'https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/WhatIs.html' },
    { label: 'AWS Docs: DynamoDB Accelerator (DAX)', url: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.html' },
    { label: 'Amazon Builders’ Library: Caching challenges and strategies', url: 'https://aws.amazon.com/builders-library/caching-challenges-and-strategies/' },
  ],
};
