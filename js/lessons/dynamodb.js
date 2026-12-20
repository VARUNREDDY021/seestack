import { svg, at, C, server, db, phone, bolt, check, warn, clock, coin, gear, flow, pill, txt, nimbus, ground, crowd, boxPkg } from '../art.js';
import { card, list, area, tx, widget, good, bad, note, sortGame, code, versus, pills, press } from '../kit.js';

export default {
  id: 'dynamodb',
  title: 'DynamoDB: fast at any size',
  steps: [
    {
      tag: 'Story',
      title: 'The big sale starts at midnight',
      body: `<p>At midnight a shopping app goes from a hundred people to a million, all adding to their carts. Each cart must open <b>instantly</b>.</p>
             <p><b>[[DynamoDB|dynamodb]]</b> was built for moments like this. It answers in <b>single-digit milliseconds</b> whether the table is tiny or enormous, and there are no servers for you to manage.</p>`,
      key: 'DynamoDB stays quick, however big it gets.',
      scene: () => svg(`${ground()}
        ${at(14, 152, `<g transform="scale(1.4)">${crowd(8)}</g>`, { d: .1 })}
        ${at(250, 92, db(C.sky), { s: 2 })}${at(276, 124, bolt(), { s: 1.1, d: .5 })}
        ${[0, 1, 2, 3].map((i) => flow(`M${36 + i * 38} 150 C ${60 + i * 34} 90, 190 90, 246 ${116 + i * 9}`, { color: [C.coral, C.mint, C.lilac, C.sun][i], dur: 1.1 + i * .15, dots: 2, delay: .3 + i * .15 })).join('')}
        ${pill(90, 48, 'midnight sale!', { bg: C.coral, size: 13, d: .4 })}${pill(286, 70, 'a few ms', { bg: C.mint, d: .9 })}
      `, { label: 'A huge crowd sends requests to a DynamoDB table that answers in a few milliseconds' }),
    },
    {
      tag: 'Big idea',
      title: 'A giant locker room',
      body: `<p>Think of a wall of lockers. Say your number and you’re at your locker right away. Nobody searches the others.</p>
             <p>DynamoDB is a <b>[[NoSQL|nosql]]</b> database. A <b>table</b> holds <b>items</b>, and each item is found by its <b>key</b>. Items in one table can have different details: a shirt has a size, a book has an author. One item can be up to <b>400 KB</b>.</p>`,
      key: 'Know the key, get the item. No searching.',
      scene: () => svg(`
        ${Array.from({ length: 18 }, (_, i) => { const x = 22 + (i % 6) * 34, y = 34 + Math.floor(i / 6) * 58, on = i === 9; return `<g class="rise" style="--d:${(i % 6) * .05}s"><rect x="${x}" y="${y}" width="30" height="52" rx="6" fill="${on ? C.sun : C.steel2}"/><circle cx="${x + 23}" cy="${y + 28}" r="2.4" fill="#fff"/><path d="M${x + 8} ${y + 9} h14 M${x + 8} ${y + 14} h14" stroke="#fff" stroke-opacity=".4" stroke-width="2"/></g>`; }).join('')}
        ${code(242, 74, 106, [['user: asha', '#FFD97A'], 'cart: 3', 'city: Pune'], { size: 10.5, d: .7 })}
        ${flow('M152 118 L 240 106', { color: C.sun, dur: .9, dots: 1, delay: .6 })}${txt(296, 158, 'one item', { size: 11, color: C.muted, d: .9 })}
      `, { label: 'A wall of lockers; one opens to show an item for user asha' }),
    },
    {
      tag: 'Big idea',
      title: 'The partition key picks the shelf',
      body: `<p>DynamoDB spreads a table over many storage areas called <b>partitions</b>. It puts your <b>[[partition key|partition-key]]</b> through a maths recipe (a hash), and the result picks the partition.</p>
             <p>The same key always leads to the same place. That’s why finding it is so quick.</p>
             <p>You can add a <b>sort key</b>, such as a date, to keep several items in order under one partition key.</p>`,
      key: 'Same key, same shelf, every time.',
      scene: () => svg(`
        ${['asha', 'ravi', 'meera'].map((n, i) => pill(52, 66 + i * 58, n, { bg: [C.coral, C.sky, C.mint][i], size: 13, d: .1 + i * .15 })).join('')}
        ${at(132, 92, gear(C.lilac), { s: 1.8, d: .4 })}${txt(160, 168, 'hash', { size: 12, d: .5 })}
        ${[0, 1, 2].map((i) => `<g transform="translate(252 ${36 + i * 66})"><g class="rise" style="--d:${.6 + i * .15}s"><rect width="92" height="56" rx="12" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/>${tx(46, 17, `partition ${i + 1}`, { size: 10, color: C.muted })}<rect x="14" y="26" width="64" height="20" rx="7" fill="${[C.sky, C.mint, C.coral][i]}"/>${tx(46, 40, ['ravi', 'meera', 'asha'][i], { size: 11, color: '#fff' })}</g></g>`).join('')}
        ${[[66, 196, C.coral], [124, 64, C.sky], [182, 130, C.mint]].map(([a, b, c], i) => flow(`M84 ${a} C 120 ${a}, 130 120, 160 120 C 200 120, 220 ${b}, 250 ${b}`, { color: c, dur: 1.8, dots: 1, delay: .8 + i * .3 })).join('')}
      `, { label: 'Keys pass through a hash and land on one of three partitions' }),
    },
    {
      tag: 'Try it',
      title: 'Good key, bad key',
      body: `<p>Save 12 orders using each key and watch where they land. If most land on one partition, that one gets overloaded while the rest sit idle. It’s called a <b>hot partition</b>.</p>`,
      key: 'Choose a key with many different values.',
      mount(el) {
        const KEYS = {
          user: { vals: ['asha', 'ravi', 'meera', 'john', 'fatima', 'kiran', 'li', 'sara', 'dev', 'anu', 'omar', 'zoya'], slot: (i) => [2, 0, 3, 1, 0, 2, 1, 3, 1, 2, 3, 0][i] },
          country: { vals: ['India', 'India', 'India', 'USA', 'India', 'India', 'India', 'India', 'UK', 'India', 'India', 'India'], slot: (i, v) => ({ India: 1, USA: 2, UK: 3 }[v]) },
        };
        let k = 'user', n = 0, timer = null;
        const paint = widget(el, {
          view: '0 0 360 220', label: 'Twelve orders spread across four partitions by the chosen key',
          controls: `${pills([['user', 'Key: user_id'], ['country', 'Key: country']], k)}`,
        }, (sv, ro) => {
          const cnt = [0, 0, 0, 0]; let boxes = '';
          KEYS[k].vals.slice(0, n).forEach((v, i) => {
            const s = KEYS[k].slot(i, v), j = cnt[s]++;
            boxes += `<rect x="${24 + s * 82 + (j % 2) * 34}" y="${176 - Math.floor(j / 2) * 22}" width="32" height="19" rx="5" fill="${k === 'user' ? C.mint : C.coral}"/>${tx(40 + s * 82 + (j % 2) * 34, 189 - Math.floor(j / 2) * 22, v, { size: 8.6, color: '#fff' })}`;
          });
          const hot = Math.max(...cnt) > 6;
          sv.innerHTML = `${[0, 1, 2, 3].map((i) => `<rect x="${18 + i * 82}" y="46" width="78" height="156" rx="12" fill="${hot && cnt[i] > 6 ? C.coral2 : '#fff'}" stroke="${hot && cnt[i] > 6 ? C.coral : '#D5DCF7'}" stroke-width="1.8"/>${tx(57 + i * 82, 36, `partition ${i + 1}`, { size: 10, color: C.muted })}`).join('')}${boxes}`;
          ro.innerHTML = n < 12 ? note(`Saving order ${n} of 12…`) : hot ? bad('🔥 Hot partition: 10 of 12 in one place') : good('✅ Evenly spread: 3 orders each');
          press(el, k);
        });
        const run = () => { clearInterval(timer); n = 0; paint(); timer = setInterval(() => { n++; paint(); if (n >= 12) clearInterval(timer); }, 140); };
        el.onclick = (e) => { const b = e.target.closest('[data-v]'); if (b) { k = b.dataset.v; run(); } };
        run();
        return () => clearInterval(timer);
      },
    },
    {
      tag: 'Big idea',
      title: 'Two ways to pay',
      body: `<ul><li><b>On-demand</b>: pay for each read and write. Nothing to plan. It’s the default, and what AWS recommends for most tables.</li>
             <li><b>Provisioned</b>: say ahead how many reads and writes a second you need. Can be cheaper if traffic is steady.</li></ul>
             <p>In both cases you also pay for the data you store.</p>`,
      key: 'Not sure? On-demand.',
      scene: () => svg(`
        ${versus({ title: 'On-demand', color: C.mint, icon: `<g transform="translate(6 2) scale(1.2)">${bolt()}</g>`, lines: ['like a taxi meter', 'pay per trip', 'good for surprises'] }, { title: 'Provisioned', color: C.sky, icon: `<g transform="translate(4 4) scale(1.25)">${clock(C.sky)}</g>`, lines: ['like hiring a car', 'pay for the size', 'good when steady'] }, { y: 26, h: 184 })}
      `, { label: 'On-demand is like a taxi meter, provisioned is like hiring a car' }),
    },
    {
      tag: 'Try it',
      title: 'RDS or DynamoDB?',
      body: `<p>Neither is “better”. Ask: do I need to <b>combine tables and ask new questions</b>, or <b>fetch by key at huge scale</b>?</p>`,
      key: 'Flexible questions: RDS. Known lookups at scale: DynamoDB.',
      mount: (el) => sortGame(el, {
        prompt: 'Which fits better?',
        bins: [{ id: 'rds', name: 'RDS', sub: 'tables and SQL' }, { id: 'ddb', name: 'DynamoDB', sub: 'fetch by key' }],
        items: [
          ['Shopping carts for millions of users', 'ddb', 'Always fetched by user, at massive scale.'],
          ['Accounts, invoices and reports that combine many tables', 'rds', 'Joining tables and asking new questions is what SQL is for.'],
          ['A game that saves each player’s score, with sudden crowds', 'ddb', 'Simple lookups by player, with big spikes.'],
          ['An existing app that only works with MySQL', 'rds', 'RDS runs real MySQL, so the app keeps working.'],
          ['Login sessions looked up by session ID', 'ddb', 'One key in, one item out. Items can even expire by themselves.'],
        ],
      }),
    },
    {
      tag: 'Careful',
      title: 'Plan your questions first',
      body: `<p>With DynamoDB you design the table around the questions you’ll ask. “Get Asha’s orders” is quick if the key is the user.</p>
             <p>“Find everyone in Pune” may force a <b>Scan</b>, which reads the <b>whole table</b>. On a big table that’s slow and costly. If you need that question often, add an <b>index</b>: a second way to look things up.</p>`,
      key: 'Query by key. Avoid scanning the whole table.',
      scene: () => svg(`
        ${[0, 1].map((k) => `<g transform="translate(${16 + k * 170} 30)"><g class="rise" style="--d:${.1 + k * .5}s"><rect width="158" height="178" rx="18" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/>${tx(79, 26, k ? 'Scan' : 'Query by key', { size: 14, weight: 800 })}${Array.from({ length: 24 }, (_, i) => `<rect x="${20 + (i % 6) * 20}" y="${42 + Math.floor(i / 6) * 22}" width="16" height="17" rx="4" fill="${k ? C.coral : i === 8 ? C.mint : '#E2E7FA'}" ${k ? `class="blink" style="--d:${i * .06}s"` : ''}/>`).join('')}${tx(79, 150, k ? 'reads all 24' : 'reads 1 item', { size: 12 })}${tx(79, 166, k ? 'slow and costly' : 'quick and cheap', { size: 10.5, color: k ? '#B5321E' : '#0B7A60' })}</g></g>`).join('')}
      `, { label: 'A query by key reads one item; a scan reads every item' }),
    },
    {
      tag: 'Recap',
      title: 'DynamoDB in short',
      body: `<ul><li>Serverless <b>NoSQL</b> database with millisecond answers at any size.</li><li>Items are found by <b>key</b>.</li><li>Choose a partition key with <b>many different values</b>.</li><li><b>On-demand</b> is the easy default.</li></ul>`,
      scene: () => svg(`${ground()}${at(48, 86, db(C.sky), { s: 1.9 })}${at(72, 116, bolt(), { s: 1.1, d: .3 })}
        ${card(146, 58, 194, 46, { title: 'Know the key', lines: ['get the item'], icon: check(), color: C.mint, d: .4 })}${card(146, 114, 194, 46, { title: 'Spread the load', lines: ['many different key values'], icon: check(), color: C.mint, d: .7 })}
        ${at(204, 172, nimbus({ mood: 'wow' }), { s: .95, anim: 'float', d: 1 })}`, { label: 'Recap: know the key, spread the load' }),
    },
  ],
  quiz: [
    { q: 'How does DynamoDB find an item so quickly?', options: ['It reads the whole table', 'It uses the key to go straight to it', 'It asks the user', 'It sorts by price'], answer: 1, why: 'The [[partition key|partition-key]] tells it exactly where the item is kept.' },
    { q: 'Which is the best partition key for an orders table with millions of buyers?', options: ['country', 'user_id', 'is_paid (yes/no)', 'currency'], answer: 1, why: 'It has many different values, so the work is spread out. The others would create a hot partition.' },
    { q: 'You don’t know how busy your new app will be. Which billing mode?', options: ['On-demand', 'Provisioned for the maximum', 'Neither', 'A 3-year contract'], answer: 0, why: 'On-demand charges per request and needs no planning. It’s the default.' },
    { q: 'Why avoid a Scan on a big table?', options: ['It deletes data', 'It reads every item, so it’s slow and costly', 'It’s forbidden', 'It only works at night'], answer: 1, why: 'Query by key, or add an index for questions you ask often.' },
  ],
  recap: '<b>DynamoDB</b> finds items by <b>key</b> in milliseconds at any size. Pick a key with many values, and plan your questions first.',
  sources: [
    { label: 'AWS Docs: What is Amazon DynamoDB?', url: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html' },
    { label: 'AWS Docs: Core components (tables, items, keys)', url: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html' },
    { label: 'AWS Docs: Capacity modes', url: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/capacity-mode.html' },
    { label: 'AWS Docs: Limits (400 KB items)', url: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Constraints.html' },
    { label: 'AWS Docs: Designing partition keys', url: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-design.html' },
  ],
};
