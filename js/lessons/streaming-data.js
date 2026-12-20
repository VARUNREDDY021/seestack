import { svg, at, C, server, db, bucket, person, phone, crowd, clock, check, cross, warn, truck, bolt, flow, pill, txt, nimbus, ground, gear } from '../art.js';
import { card, list, area, tx, widget, good, bad, note, pills, press, versus, sortGame } from '../kit.js';
import { fn, doc } from '../icons.js';

const river = (y, h, c = C.sky) => `<rect x="76" y="${y}" width="200" height="${h}" rx="${h / 2}" fill="${c}" opacity=".25"/>`;

export default {
  id: 'streaming-data',
  title: 'Streaming data: answers right now',
  steps: [
    {
      tag: 'Story',
      title: 'Yesterday’s score',
      body: `<p>You’re watching a cricket final. The scoreboard says: “Updated once a day, at midnight.” Useless!</p>
             <p>Some answers are only good <b>now</b>: the score, a stolen card, a taxi’s position. For these, data must be handled <b>as it arrives</b>. That’s <b>[[streaming data|streaming]]</b>.</p>`,
      key: 'Some data is like ice cream. Wait too long and it’s worth little.',
      scene: () => svg(`${ground()}
        ${at(58, 34, `<rect width="244" height="104" rx="18" fill="${C.ink}"/>${tx(122, 30, 'FINAL', { size: 13, color: '#A5ABD0' })}${tx(122, 68, '187 / 4', { size: 33, color: '#FFD97A', weight: 800 })}<circle cx="86" cy="87" r="5" fill="${C.coral}" class="blink"/>${tx(98, 91, 'LIVE, this second', { size: 11.5, color: '#fff', anchor: 'start' })}`)}<path d="M100 138 V200 M260 138 V200" stroke="${C.ink2}" stroke-width="6"/>${at(118, 156, `<g transform="scale(1.35)">${crowd(8)}</g>`, { d: .4 })}
      `, { label: 'A live cricket scoreboard and a crowd' }),
    },
    {
      tag: 'Big idea',
      title: 'Batch or stream?',
      body: `<ul><li><b>Batch:</b> collect for a while, then process everything together. Like washing clothes once a week. Simple and cheap.</li><li><b>Stream:</b> process each item as it comes. Like washing each cup right after use. Fast, but always running.</li></ul>
             <p>Don’t stream just because it sounds modern. Ask: <b>does anyone act on it within seconds?</b></p>`,
      key: 'If nobody acts within seconds, batch is probably fine.',
      scene: () => svg(versus(
        { title: 'Batch', color: C.sky, icon: `<g transform="translate(5 8) scale(1.2)">${clock()}</g>`, lines: ['monthly salaries', 'daily report', 'minutes to hours'] },
        { title: 'Stream', color: C.coral, icon: `<g transform="translate(8 6) scale(1.2)">${bolt(C.coral)}</g>`, lines: ['stolen card alert', 'live score', 'seconds or less'] }
      ), { label: 'Batch processing compared with stream processing' }),
    },
    {
      tag: 'Big idea',
      title: 'Kinesis: a river with lanes',
      body: `<p><b>Amazon [[Kinesis Data Streams|kinesis]]</b> is like a river. Your apps drop small records in. Other apps read them as they float by.</p>
             <ul><li>The river is split into lanes, called <b>[[shards|shard]]</b>.</li><li>A <b>[[partition key|partition-key]]</b>, such as the taxi’s number, picks the lane. So one taxi’s records stay <b>in order</b>.</li><li>Records stay for <b>24 hours</b> by default, and up to 365 days if you want.</li></ul>`,
      key: 'Same key, same lane, right order.',
      scene: () => svg(`
        ${[0, 1, 2].map((i) => `${at(22, 34 + i * 64, `<path d="M4 18 l7 -13 h22 l7 13z" fill="${[C.sun, C.coral, C.lilac][i]}"/><rect y="17" width="46" height="15" rx="5" fill="${[C.sun, C.coral, C.lilac][i]}"/><circle cx="11" cy="33" r="5" fill="${C.ink}"/><circle cx="35" cy="33" r="5" fill="${C.ink}"/><path d="M11 16 l4 -8 h6 v8z M24 16 v-8 h6 l4 8z" fill="#fff"/>`, { d: i * .15 })}<rect x="90" y="${34 + i * 64}" width="188" height="40" rx="20" fill="${C.sky2}"/>${txt(184, 88 + i * 64, `shard ${i + 1}`, { size: 10.5, color: C.muted, d: .3 })}${flow(`M96 ${54 + i * 64} H 274`, { color: [C.sun, C.coral, C.lilac][i], dur: 2.2 + i * .3, dots: 5, delay: .3 + i * .2, r: 6 })}`).join('')}
        ${at(296, 92, server(), { s: 1.1, d: .5 })}${txt(322, 176, 'reader', { size: 11.5, d: .6 })}
      `, { label: 'Three taxis send records, each into its own shard, to a reader' }),
    },
    {
      tag: 'Try it',
      title: 'Open more lanes',
      body: `<p>One shard can take in <b>1,000 records or 1 MB a second</b>, whichever comes first. Your taxis send records of 0.5 KB each. Choose the traffic and the lanes.</p>
             <p>A shard costs $0.0175 an hour (Mumbai, December 2026), plus the data you put in. On-demand mode can set the lanes for you.</p>`,
      key: 'Too few lanes: records are refused. Too many: you pay for empty ones.',
      mount(el) {
        let r = 5, n = 2;
        const paint = widget(el, {
          view: '0 0 360 190', label: 'Records per second and number of shards',
          controls: `<label class="w-ctrl">Records <input type="range" data-r min="1" max="10" value="${r}"></label><label class="w-ctrl">Shards <input type="range" data-n min="1" max="12" value="${n}"></label>`,
        }, (sv, ro) => {
          const per = r * 1000 / n, ok = per <= 1000, h = 132 / n;
          sv.innerHTML = `${tx(180, 18, `${(r * 1000).toLocaleString('en-IN')} records a second → ${n} shard${n > 1 ? 's' : ''}`, { size: 13.5, weight: 800 })}${Array.from({ length: n }, (_, i) => `<rect x="50" y="${30 + i * h}" width="260" height="${h - 3}" rx="${Math.min(12, h / 2 - 1)}" fill="${C.sky2}"/><rect x="50" y="${30 + i * h}" width="${Math.min(260, per / 1000 * 260)}" height="${h - 3}" rx="${Math.min(12, h / 2 - 1)}" fill="${ok ? C.mint : C.coral}"/>`).join('')}${tx(180, 182, `${Math.round(per).toLocaleString('en-IN')} per shard · $${(n * .0175 * 730).toFixed(0)} a month for shards`, { size: 12 })}`;
          ro.innerHTML = !ok ? bad(`Too full: ${Math.round((1 - 1000 / per) * 100)}% must wait and try again`) : n > r * 2 ? note('It works, but half the lanes are empty') : good(per > 900 ? 'It fits, with no room for a busy minute' : 'It fits, with some room to spare');
        });
        el.oninput = (e) => { if (e.target.matches('[data-r]')) r = +e.target.value; else n = +e.target.value; paint(); };
        return () => { el.oninput = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'Not the same as a queue',
      body: `<p>You know [[SQS|sqs]] queues: a message is a <b>task</b>. One worker takes it, does it and deletes it.</p>
             <p>A stream is more like a <b>diary</b>. Records stay after reading, so <b>many apps can read the same ones</b>, and even go back to read yesterday’s again.</p>`,
      key: 'Queue: do this once. Stream: this happened, whoever wants to know.',
      scene: () => svg(`
        <rect x="14" y="20" width="332" height="84" rx="18" fill="${C.sun2}"/>${txt(30, 42, 'Queue', { size: 14, anchor: 'start', weight: 800 })}${[0, 1, 2].map((i) => at(94 + i * 34, 48, `<rect width="28" height="28" rx="8" fill="${C.sun}"/>`, { d: i * .1 })).join('')}${flow('M198 62 H 244', { color: C.sun, dur: 1, dots: 1, delay: .5 })}${at(252, 34, gear(C.ink2), { s: 1, d: .4 })}${txt(266, 88, 'one worker, then gone', { size: 10.5, d: .5 })}
        <rect x="14" y="116" width="332" height="114" rx="18" fill="${C.sky2}"/>${txt(30, 140, 'Stream', { size: 14, anchor: 'start', weight: 800, d: .6 })}${[0, 1, 2, 3].map((i) => at(30 + i * 38, 158, `<rect width="32" height="32" rx="8" fill="${C.sky}"/>${tx(16, 21, i + 1, { size: 13, color: '#fff' })}`, { d: .7 + i * .1 })).join('')}
        ${['map', 'alerts', 'report'].map((t, i) => `${flow(`M186 174 C 206 174, 206 ${140 + i * 33}, 224 ${140 + i * 33}`, { color: [C.mint, C.coral, C.lilac][i], dur: 1.1, dots: 1, delay: 1 + i * .2 })}${at(228, 127 + i * 33, `<rect width="80" height="27" rx="10" fill="${['#0E9C7B', C.coral, C.lilac][i]}"/>${tx(40, 18, t, { size: 12, color: '#fff' })}`, { d: 1 + i * .15 })}`).join('')}
      `, { label: 'In a queue one worker removes each task; in a stream a map, alerts and a report read the same records' }),
    },
    {
      tag: 'Big idea',
      title: 'The family around the river',
      body: `<ul><li><b>Amazon Data [[Firehose|firehose]]</b>: just delivers the stream to a place such as S3 or Redshift. It collects a little, then writes. No code needed.</li>
             <li><b>Managed Service for Apache Flink</b>: calculates <b>while data flows</b>, such as “average speed in the last 5 minutes”.</li>
             <li><b>Amazon MSK</b>: runs <b>Apache Kafka</b>, a popular open-source streaming system, for you.</li><li><b>[[Lambda|lambda]]</b> can react to new records too.</li></ul>`,
      key: 'Kinesis carries, Firehose delivers, Flink calculates.',
      scene: () => svg(`
        <rect x="14" y="96" width="112" height="56" rx="20" fill="${C.sky}"/>${txt(70, 121, 'Kinesis', { size: 13.5, color: '#fff', weight: 800 })}${txt(70, 138, 'carries', { size: 11, color: '#fff' })}
        ${[['Firehose', 'delivers to S3', C.coral, bucket()], ['Flink', 'calculates live', C.lilac, gear('#fff')], ['Lambda', 'reacts', C.sun, fn('#fff')]].map(([t, s, c], i) => `${flow(`M128 124 C 156 124, 152 ${52 + i * 72}, 180 ${52 + i * 72}`, { color: c, dur: 1, dots: 2, delay: .4 + i * .2 })}${at(184, 24 + i * 72, `<rect width="148" height="56" rx="18" fill="${c}"/>${tx(74, 25, t, { size: 14, color: i === 2 ? C.ink : '#fff', weight: 800 })}${tx(74, 43, s, { size: 11.5, color: i === 2 ? C.ink : '#fff' })}`, { d: .3 + i * .2 })}`).join('')}
      `, { label: 'Kinesis feeds Firehose, Flink and Lambda' }),
    },
    {
      tag: 'Try it',
      title: 'Batch, queue or stream?',
      body: `<p>Choose the simplest thing that does the job.</p>`,
      mount: (el) => sortGame(el, {
        prompt: 'What fits?',
        bins: [{ id: 'batch', name: 'Batch', sub: 'together, later' }, { id: 'queue', name: 'Queue', sub: 'each task once' }, { id: 'stream', name: 'Stream', sub: 'live, many readers' }],
        items: [
          ['Pay 3,000 salaries at the end of the month', 'batch', 'It happens once a month. No need to hurry.'],
          ['Move 10,000 taxis on a live map, and watch for jams', 'stream', 'Constant data, in order, read by several apps.'],
          ['Make a small version of each uploaded photo', 'queue', 'Each photo is one task for one worker.'],
          ['Spot a stolen card while the thief is still shopping', 'stream', 'The answer is only useful within seconds.'],
          ['Last month’s sales for a meeting on Friday', 'batch', 'A simple report is enough.'],
        ],
      }),
    },
    {
      tag: 'Recap',
      title: 'Catch it while it’s fresh',
      body: `<ul><li><b>Batch</b> for later, <b>stream</b> for now.</li><li><b>Kinesis</b> has shards; the partition key keeps order.</li><li>Records stay, so many apps can read them.</li><li>Careful with <b>hot shards</b>: if one key is far busier than the rest, its lane fills up while others are empty.</li></ul>`,
      scene: () => svg(`${ground()}${[0, 1, 2].map((i) => `<rect x="30" y="${100 + i * 34}" width="300" height="26" rx="13" fill="${C.sky2}"/>${flow(`M36 ${113 + i * 34} H 324`, { color: [C.sun, C.coral, C.lilac][i], dur: 2 + i * .4, dots: 6, r: 6, delay: i * .2 })}`).join('')}${at(142, 20, nimbus({ mood: 'wow' }), { s: 1.05, anim: 'float', d: .5 })}`, { label: 'Recap: three lanes of flowing records' }),
    },
  ],
  quiz: [
    { q: 'When is streaming worth it?', options: ['Always, it’s newer', 'When someone must act on the data within seconds', 'For yearly reports', 'When you have no data'], answer: 1, why: 'Otherwise [[batch|batch]] is simpler and cheaper.' },
    { q: 'What decides which shard a record goes to?', options: ['Its partition key', 'Its colour', 'The time of day', 'The reader'], answer: 0, why: 'The same key always picks the same shard, so the order is kept.' },
    { q: 'Three different apps need the same records. What fits best?', options: ['A stream', 'One simple queue', 'A phone call', 'A bigger disk'], answer: 0, why: 'Records stay in the stream after reading.' },
    { q: 'You just want clickstream data saved in S3, with no code. What do you use?', options: ['Amazon Data Firehose', 'Direct Connect', 'An SCP', 'Route 53'], answer: 0, why: 'It collects records and delivers them for you.' },
  ],
  recap: 'Use <b>streams</b> when answers matter <b>now</b>. Kinesis carries the data, Firehose delivers it, and Flink calculates as it flows.',
  sources: [
    { label: 'AWS Docs: What is Kinesis Data Streams?', url: 'https://docs.aws.amazon.com/streams/latest/dev/introduction.html' },
    { label: 'AWS Docs: Kinesis concepts (shards, keys, retention)', url: 'https://docs.aws.amazon.com/streams/latest/dev/key-concepts.html' },
    { label: 'AWS: Kinesis Data Streams pricing', url: 'https://aws.amazon.com/kinesis/data-streams/pricing/' },
    { label: 'AWS Docs: What is Amazon Data Firehose?', url: 'https://docs.aws.amazon.com/firehose/latest/dev/what-is-this-service.html' },
    { label: 'AWS Docs: Managed Service for Apache Flink', url: 'https://docs.aws.amazon.com/managed-flink/latest/java/what-is.html' },
    { label: 'AWS Docs: What is Amazon MSK?', url: 'https://docs.aws.amazon.com/msk/latest/developerguide/what-is-msk.html' },
  ],
};
