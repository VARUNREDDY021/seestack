import { svg, at, C, server, phone, person, check, cross, clock, coin, gear, flow, pill, txt, nimbus, ground, boxPkg } from '../art.js';
import { card, list, area, tx, widget, good, bad, note, code, sortGame, pills, press } from '../kit.js';
import { mega, mail, fn, tube, doc, photo, shield } from '../icons.js';

const bus = (c = C.pink) => `<rect width="26" height="26" rx="8" fill="${c}"/><path d="M5 8 h16 M5 13 h16 M5 18 h16" stroke="#fff" stroke-width="2" stroke-linecap="round"/><circle cx="10" cy="8" r="2.6" fill="#fff"/><circle cx="17" cy="13" r="2.6" fill="#fff"/><circle cx="8" cy="18" r="2.6" fill="#fff"/>`;

export default {
  id: 'sns-eventbridge',
  title: 'SNS and EventBridge: spread the news',
  steps: [
    {
      tag: 'Story',
      title: 'One announcement, many listeners',
      body: `<p>At a station nobody tells each passenger personally that the train is late. Someone speaks once into the loudspeaker, and everyone who cares hears it.</p>
             <p><b>Amazon [[SNS|sns]]</b> is that loudspeaker. You speak to a <b>[[topic]]</b>, and every <b>subscriber</b> gets the message: email, text message, phone app, [[Lambda|lambda]], or a queue.</p>`,
      key: 'Say it once. Everyone who signed up hears it.',
      scene: () => svg(`${ground()}
        ${at(24, 100, mega(), { s: 3.2 })}${pill(66, 88, 'order placed!', { bg: C.coral, d: .3 })}
        ${[[224, 22, mail(), 'email'], [276, 74, phone(), 'phone'], [224, 120, fn(), 'code'], [276, 172, tube(62, 1), 'queue']].map(([x, y, ic, t], i) => `${flow(`M112 142 C 160 142, 170 ${y + 22}, ${x - 8} ${y + 22}`, { color: [C.sky, C.lilac, C.sun, C.mint][i], dur: 1.2, dots: 1, delay: .4 + i * .15 })}${at(x, y, ic, { s: i === 1 ? .8 : i === 3 ? .95 : 1.5, d: .5 + i * .15 })}`).join('')}
      `, { label: 'A loudspeaker sends one message to email, phone, code and a queue' }),
    },
    {
      tag: 'Big idea',
      title: 'Fan-out: each team gets its own copy',
      body: `<p>An order is placed. The warehouse, the email team and the reports team all need to know. If the shop called each one itself, a slow team would hold up the others.</p>
             <p>Instead: one SNS topic, with one [[SQS|sqs]] queue for each team. Everyone gets a copy and works at their own speed. This pattern is called <b>[[fan-out]]</b>.</p>`,
      key: 'SNS copies. SQS keeps each copy safe.',
      scene: () => svg(`
        ${at(12, 98, server({ led: C.sky }), { s: 1 })}${txt(34, 178, 'shop', { size: 11, d: .1 })}${flow('M62 130 L 84 130', { color: C.coral, dur: .7, dots: 1, delay: .3 })}${at(86, 106, `<rect width="50" height="50" rx="15" fill="${C.coral2}"/><g transform="translate(9 9) scale(1.2)">${mega()}</g>`, { d: .2 })}${txt(111, 178, 'topic', { size: 11, d: .3 })}
        ${['warehouse', 'email', 'reports'].map((t, i) => `${flow(`M140 130 C 154 130, 152 ${52 + i * 76}, 168 ${52 + i * 76}`, { color: [C.mint, C.sky, C.lilac][i], dur: 1.1, dots: 1, delay: .6 + i * .2 })}${at(170, 30 + i * 76, tube(98, [2, 1, 2][i], { color: [C.mint, C.sky, C.lilac][i], item: [C.mint, C.sky, C.lilac][i], d: .9 + i * .2 }), { d: .5 + i * .15, anim: 'fadein' })}${flow(`M270 ${52 + i * 76} L 288 ${52 + i * 76}`, { color: [C.mint, C.sky, C.lilac][i], dur: .7, dots: 1, delay: 1.2 + i * .2 })}${at(291, 34 + i * 76, gear([C.mint, C.sky, C.lilac][i]), { s: 1.15, d: 1 + i * .15 })}${txt(219, 24 + i * 76, t, { size: 10.5, d: .7 + i * .15 })}`).join('')}
      `, { label: 'One topic copies each order into three queues, one for each team' }),
    },
    {
      tag: 'Careful',
      title: 'A loudspeaker has no memory',
      body: `<p>If you’re not at the station, you miss the announcement. SNS works the same way: it tries several times to deliver, then gives up. It doesn’t keep messages for later.</p>
             <p>So if a message really matters, put a <b>queue</b> behind the topic. The queue remembers.</p>`,
      key: 'SNS pushes now. SQS holds until you’re ready.',
      scene: () => svg(`
        ${[0, 1].map((i) => `<g transform="translate(16 ${22 + i * 104})"><g class="rise" style="--d:${i * .5}s"><rect width="328" height="${i ? 92 : 94}" rx="18" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/></g></g>${at(34, 46 + i * 104, mega(), { s: 1.7, d: .1 + i * .5 })}${flow(`M88 ${70 + i * 104} L ${i ? 112 : 206} ${70 + i * 104}`, { color: C.coral, dur: 1, dots: 1, delay: .3 + i * .5 })}`).join('')}
        ${at(212, 44, server({ off: true }), { s: .85, d: .3 })}${at(248, 34, cross(), { s: .9, d: .6 })}${txt(264, 76, 'missed it', { size: 11.5, anchor: 'start', color: '#B5321E', d: .8 })}
        ${at(114, 150, tube(90, 2, { color: C.mint, item: C.mint, d: 1 }), { s: .9, d: .7 })}${flow('M198 170 L 214 170', { color: C.mint, dur: .6, dots: 0, delay: .9 })}${at(218, 144, server({ off: true }), { s: .85, d: .8 })}${txt(264, 176, 'gets it later', { size: 11.5, anchor: 'start', color: '#0B7A60', d: 1.3 })}
      `, { label: 'Without a queue, a sleeping server misses the message; with a queue it gets it later' }),
    },
    {
      tag: 'Big idea',
      title: 'EventBridge: the sorting office',
      body: `<p><b>Amazon [[EventBridge|eventbridge]]</b> is a post office that <b>reads each letter</b> and decides where it goes.</p>
             <p>Events come in from AWS services, other companies’ software and your own apps. You say what you’re interested in, and only matching events are delivered.</p>`,
      key: 'EventBridge looks inside the event and routes it.',
      scene: () => svg(`
        ${[['AWS services', C.sun], ['other software', C.lilac], ['your app', C.sky]].map(([t, c], i) => `${pill(62, 54 + i * 62, t, { bg: c, fg: i ? '#fff' : C.ink, size: 11, d: i * .15 })}${flow(`M116 ${54 + i * 62} C 136 ${54 + i * 62}, 134 116, 152 116`, { color: c, dur: 1.1, dots: 1, delay: .3 + i * .2 })}`).join('')}
        ${at(154, 84, bus(), { s: 2.5, d: .3 })}${txt(187, 168, 'reads and sorts', { size: 11, d: .5 })}
        ${[['send invoice', C.mint], ['warn security', C.coral], ['count visits', C.sky]].map(([t, c], i) => `${flow(`M222 116 C 238 116, 234 ${54 + i * 62}, 250 ${54 + i * 62}`, { color: c, dur: 1.1, dots: 1, delay: .8 + i * .2 })}${pill(302, 54 + i * 62, t, { bg: c, size: 10.5, d: .7 + i * .15 })}`).join('')}
      `, { label: 'Events from many sources are read, sorted and sent to the right place' }),
    },
    {
      tag: 'Try it',
      title: 'Be the sorting office',
      body: `<p>Three teams have each told EventBridge what they want. Send an event and see who receives it. One event can match several teams, or nobody.</p>`,
      key: 'Senders don’t know who’s listening. Add teams any time.',
      mount(el) {
        const EV = { big: ['🛒 order', '₹9,000', ['inv', 'vip']], small: ['🛒 order', '₹200', ['inv']], login: ['🔐 login', 'failed 5 times', ['sec']], photo: ['📷 photo', 'uploaded', []] };
        const T = [['inv', 'Invoices', 'every order', C.mint], ['vip', 'VIP desk', 'orders over ₹5,000', C.sun], ['sec', 'Security', 'failed logins', C.coral]];
        let k = 'big';
        const paint = widget(el, {
          view: '0 0 360 190', label: 'An event matched against three rules',
          controls: pills([['big', 'Big order'], ['small', 'Small order'], ['login', 'Failed logins'], ['photo', 'New photo']], k),
        }, (sv, ro) => {
          const [a, b, m] = EV[k];
          sv.innerHTML = `<rect x="10" y="62" width="104" height="62" rx="15" fill="${C.ink}"/>${tx(62, 88, a, { size: 13, color: '#fff' })}${tx(62, 107, b, { size: 11, color: '#FFD97A' })}${flow('M116 93 L 136 93', { color: C.ink2, dur: .6, dots: 1 })}<g transform="translate(138 71) scale(1.7)">${bus()}</g>
            ${T.map(([id, t, s, c], i) => { const on = m.includes(id), y = 12 + i * 60; return `${on ? flow(`M184 93 C 202 93, 196 ${y + 25}, 214 ${y + 25}`, { color: c, dur: .9, dots: 2 }) : ''}<rect x="216" y="${y}" width="136" height="50" rx="14" fill="${on ? '#fff' : '#F1F3FC'}" stroke="${on ? c : '#DCE2F5'}" stroke-width="${on ? 2.6 : 1.5}"/>${tx(228, y + 21, t, { size: 12.5, anchor: 'start', color: on ? C.ink : C.muted, weight: 800 })}${tx(228, y + 37, s, { size: 10, anchor: 'start', color: C.muted })}${on ? `<g transform="translate(330 ${y + 4}) scale(.72)">${check()}</g>` : ''}`; }).join('')}`;
          ro.innerHTML = m.length ? good(`Delivered to ${m.length} team${m.length > 1 ? 's' : ''}`) : note('Nobody asked for this one, so it goes nowhere');
          press(el, k);
        });
        el.onclick = (e) => { const b = e.target.closest('[data-v]'); if (b) { k = b.dataset.v; paint(); } };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'An alarm clock for your system',
      body: `<p>Some jobs start because of the <b>time</b>, not because something happened. <b>EventBridge Scheduler</b> can run a job:</p>
             <ul><li><b>again and again:</b> every night at 2 am</li><li><b>once:</b> “remind this customer on Friday at 10”</li></ul>
             <p>No server has to stay awake just to watch the clock.</p>`,
      key: 'Time-based jobs: use Scheduler, not a spare server.',
      scene: () => svg(`
        ${at(30, 58, clock(C.coral), { s: 3.9 })}${txt(81, 186, 'Scheduler', { size: 13, d: .2 })}
        ${[['every night, 2 am', 'send the report', C.sky], ['every 5 minutes', 'check prices', C.mint], ['Friday, 10:00, once', 'remind Asha', C.lilac]].map(([a, b, c], i) => `${flow(`M136 110 C 150 110, 148 ${52 + i * 62}, 162 ${52 + i * 62}`, { color: c, dur: 1, dots: 1, delay: .4 + i * .25 })}${card(166, 28 + i * 62, 180, 48, { title: a, lines: [b], d: .5 + i * .25, size: 12 })}`).join('')}
      `, { label: 'A clock starts three jobs at different times' }),
    },
    {
      tag: 'Try it',
      title: 'Queue, loudspeaker or sorting office?',
      body: `<p>You now know all three. Which one fits each job best?</p>`,
      mount: (el) => sortGame(el, {
        prompt: 'Best fit?',
        bins: [{ id: 'sqs', name: 'SQS', sub: 'work waits' }, { id: 'sns', name: 'SNS', sub: 'tell everyone now' }, { id: 'eb', name: 'EventBridge', sub: 'sort by content' }],
        items: [
          ['Send one alert by email and text message to the whole team', 'sns', 'One message, many people, right now.'],
          ['Hold 10,000 video jobs until workers are free', 'sqs', 'Work that has to wait belongs in a queue.'],
          ['When any EC2 server stops, run a small check', 'eb', 'AWS services send events to EventBridge, and you pick the ones you want.'],
          ['Orders over ₹5,000 go to one team, refunds to another', 'eb', 'It reads the content and routes it.'],
          ['A slow worker must not lose orders during a sale', 'sqs', 'The queue keeps them until the worker catches up.'],
        ],
      }),
    },
    {
      tag: 'Recap',
      title: 'Three ways to pass a message',
      body: `<ul><li><b>SQS</b>: work waits in line.</li><li><b>SNS</b>: one message to many, right now.</li><li><b>EventBridge</b>: read, sort, route, and run on a schedule.</li></ul>
             <p><b>Worth knowing:</b> in September 2026 AWS launched a new <b>Custom Event Bus</b> that can also keep events and play them back. The older one, with “rules” and “targets”, is now called <b>Classic</b>. Most guides online still show Classic.</p>`,
      scene: () => svg(`${ground()}${at(22, 118, tube(92, 2, { d: .2 }), { s: 1 })}${txt(68, 190, 'SQS', { size: 14, d: .2 })}${at(140, 104, mega(), { s: 2.6, d: .3 })}${txt(176, 190, 'SNS', { size: 14, d: .4 })}${at(254, 108, bus(), { s: 2.4, d: .5 })}${txt(286, 190, 'EventBridge', { size: 14, d: .6 })}${at(138, 20, nimbus({ mood: 'wink' }), { s: 1.05, anim: 'float', d: .9 })}`, { label: 'Recap: SQS, SNS and EventBridge' }),
    },
  ],
  quiz: [
    { q: 'Three teams must each get every order and work at their own speed. What do you build?', options: ['One queue shared by all', 'An SNS topic with one SQS queue per team', 'Three databases', 'One very big server'], answer: 1, why: 'That’s [[fan-out]]: a copy for each team, kept safely in its queue.' },
    { q: 'A server was switched off when an SNS message was sent straight to it. What happens?', options: ['SNS keeps it for 14 days', 'After some retries the message is lost', 'It arrives by post', 'AWS calls you'], answer: 1, why: 'SNS doesn’t store messages for later. Put a queue behind it.' },
    { q: 'Run a report every day at 6 am with no server. What do you use?', options: ['A laptop that never sleeps', 'EventBridge Scheduler', 'A security group', 'S3'], answer: 1, why: '[[EventBridge|eventbridge]] Scheduler starts jobs by the clock.' },
    { q: 'What does EventBridge do that a simple loudspeaker doesn’t?', options: ['It looks inside events and routes by content', 'It makes coffee', 'It stores photos', 'It encrypts disks'], answer: 0, why: 'It delivers only the events that match what each receiver asked for.' },
  ],
  recap: '<b>SNS</b> tells everyone at once, <b>EventBridge</b> reads and routes events, and <b>SQS</b> keeps work waiting safely.',
  sources: [
    { label: 'AWS Docs: What is Amazon SNS?', url: 'https://docs.aws.amazon.com/sns/latest/dg/welcome.html' },
    { label: 'AWS Docs: SNS fan-out to SQS queues', url: 'https://docs.aws.amazon.com/sns/latest/dg/sns-sqs-as-subscriber.html' },
    { label: 'AWS Docs: SNS delivery retries', url: 'https://docs.aws.amazon.com/sns/latest/dg/sns-message-delivery-retries.html' },
    { label: 'AWS Docs: What is Amazon EventBridge? (Custom and Classic buses)', url: 'https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-what-is.html' },
    { label: 'AWS Docs: EventBridge Scheduler', url: 'https://docs.aws.amazon.com/scheduler/latest/UserGuide/what-is-scheduler.html' },
    { label: 'AWS decision guide: SQS, SNS or EventBridge?', url: 'https://docs.aws.amazon.com/decision-guides/latest/sns-or-sqs-or-eventbridge/sns-or-sqs-or-eventbridge.html' },
    { label: 'AWS: EventBridge pricing (September 2026 launch)', url: 'https://aws.amazon.com/eventbridge/pricing/' },
  ],
};
