import { svg, at, C, server, phone, bucket, db, clock, coin, check, warn, bolt, flow, pill, txt, nimbus, ground, person } from '../art.js';
import { card, list, area, tx, widget, good, bad, note, code, bar } from '../kit.js';
import { fn, photo, doc, desk } from '../icons.js';

const num = (n) => (n >= 1e6 ? `${n / 1e6}M` : n.toLocaleString('en-IN'));

export default {
  id: 'lambda',
  title: 'Lambda: code without servers',
  steps: [
    {
      tag: 'Story',
      title: 'The light that turns itself on',
      body: `<p>Most servers are like a hallway light left on all night. You pay even when nobody walks by.</p>
             <p><b>[[AWS Lambda|lambda]]</b> is a light with a motion sensor. Someone walks in, it turns on, does its job, and turns off. You pay only for the moments it was on.</p>`,
      key: 'Lambda runs your code only when something happens.',
      scene: () => svg(`
        ${[0, 1].map((i) => `<g transform="translate(${14 + i * 170} 24)"><g class="rise" style="--d:${i * .3}s"><rect width="162" height="190" rx="18" fill="${i ? '#232848' : C.sun2}"/><path d="M81 0 v22" stroke="${i ? '#5A6196' : C.ink2}" stroke-width="3"/><path d="M62 38 a19 19 0 0 1 38 0z" fill="${i ? '#5A6196' : C.ink2}"/>${i ? `<g class="blink"><path d="M62 40 L34 168 h94 L100 40z" fill="${C.sun}" opacity=".35"/><circle cx="81" cy="42" r="6" fill="${C.sun}"/></g>` : `<path d="M62 40 L24 168 h114 L100 40z" fill="${C.sun}" opacity=".5"/><circle cx="81" cy="42" r="6" fill="${C.sun}"/>`}${tx(81, 183, i ? 'on only when needed' : 'on all night', { size: 11, color: i ? '#fff' : C.ink })}</g></g>`).join('')}
        ${at(250, 130, person({ color: C.mint }), { d: .8 })}${pill(95, 232, 'a server', { bg: C.coral, d: .5 })}${pill(258, 232, 'Lambda', { bg: C.mint, d: .9 })}
      `, { label: 'A light left on all night compared with a motion-sensor light that turns on when a person walks in' }),
    },
    {
      tag: 'Big idea',
      title: 'Something happens, your code runs',
      body: `<p>You write one small job, called a <b>[[function|lambda-function]]</b>. Then you choose its <b>[[trigger]]</b>: what should wake it up.</p>
             <ul><li>A photo lands in [[S3|s3]]: make a small copy.</li><li>Someone taps “Buy”: save the order.</li><li>It’s 2 am: send the daily report.</li></ul>
             <p>AWS looks after the machines, the updates and the scaling.</p>`,
      key: 'Trigger → function → result.',
      scene: () => svg(`
        ${[[28, photo(), 'photo added', C.mint], [104, desk(), 'app request', C.lilac], [180, clock(C.coral), '2 am', C.coral]].map(([y, ic, t, c], i) => `${at(22, y, `<rect width="52" height="52" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><g transform="translate(13 13)">${ic}</g>`, { d: i * .15 })}${txt(84, y + 30, t, { size: 11, anchor: 'start', d: .2 + i * .15 })}${flow(`M157 ${y + 26} C 170 ${y + 26}, 168 130, 188 130`, { color: c, dur: 1.4, dots: 1, delay: .4 + i * .3 })}`).join('')}
        ${at(190, 96, fn(), { s: 2.6, d: .4 })}${txt(224, 184, 'your function', { size: 11, d: .6 })}
        ${flow('M260 130 L 290 130', { color: C.sun, dur: .8, dots: 1, delay: .9 })}${at(292, 112, check(), { s: 1.8, d: 1 })}${txt(312, 172, 'done', { size: 11, color: C.muted, d: 1.1 })}
      `, { label: 'A new photo, an app request or the clock wakes a Lambda function, which does its job' }),
    },
    {
      tag: 'Big idea',
      title: 'A crowd? Make more copies',
      body: `<p>Each copy of your function normally handles <b>one request at a time</b>. If 50 people arrive together, Lambda runs 50 copies. When they leave, the copies go away.</p>
             <p>The number running at the same moment is called <b>[[concurrency]]</b>. An account can normally have <b>1,000</b> at once in each [[Region|region]]. New accounts start lower, and you can ask AWS for more.</p>`,
      key: 'More requests, more copies. No servers to add.',
      scene: () => svg(`
        ${[0, 1, 2, 3, 4].map((i) => `${at(22, 14 + i * 46, person({ color: [C.coral, C.sky, C.mint, C.lilac, C.sun][i] }), { s: .72, d: i * .12 })}${flow(`M54 ${34 + i * 46} L 150 ${34 + i * 46}`, { color: [C.coral, C.sky, C.mint, C.lilac, C.sun][i], dur: 1.1, dots: 1, delay: .3 + i * .15 })}${at(154, 16 + i * 46, fn(), { s: 1.35, d: .4 + i * .12 })}`).join('')}
        ${card(216, 66, 132, 62, { title: '5 visitors', lines: ['5 copies running'], d: 1 })}${card(216, 138, 132, 62, { title: '0 visitors', lines: ['0 copies, no', 'running cost'], d: 1.3 })}
      `, { label: 'Five visitors each get their own copy of the function' }),
    },
    {
      tag: 'Try it',
      title: 'How many copies?',
      body: `<p>Copies needed = <b>requests each second × seconds each one takes</b>.</p>
             <p>Move both sliders. Notice that making your code <b>faster</b> helps as much as having fewer visitors.</p>`,
      key: 'Faster code needs fewer copies.',
      mount(el) {
        let r = 500, t = 4;
        const paint = widget(el, {
          view: '0 0 360 190', label: 'Copies of the function running at once',
          controls: `<label class="w-ctrl">Requests/sec <input type="range" data-r min="100" max="5000" step="100" value="${r}"></label><label class="w-ctrl">Time each <input type="range" data-t min="1" max="20" value="${t}"></label>`,
        }, (sv, ro) => {
          const c = Math.round((r * t) / 10), over = c > 1000, on = Math.min(100, Math.ceil(c / 10));
          sv.innerHTML = `${tx(180, 20, `${r.toLocaleString('en-IN')} a second × ${(t / 10).toFixed(1)} s = ${c.toLocaleString('en-IN')} copies`, { size: 14, weight: 800 })}
            ${Array.from({ length: 100 }, (_, i) => `<rect x="${32 + (i % 20) * 15}" y="${40 + Math.floor(i / 20) * 24}" width="12" height="20" rx="4" fill="${i < on ? (over ? C.coral : C.sun) : '#E6EAFB'}"/>`).join('')}
            ${tx(180, 182, 'each block = 10 copies', { size: 10.5, color: C.muted })}`;
          ro.innerHTML = over ? bad(`Over the usual limit of 1,000: extra requests are refused`) : good(`Fits under the usual limit of 1,000`);
        });
        el.oninput = (e) => { if (e.target.matches('[data-r]')) r = +e.target.value; else if (e.target.matches('[data-t]')) t = +e.target.value; paint(); };
        return () => { el.oninput = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'The cold start',
      body: `<p>The first time a copy is needed, Lambda has to fetch your code and set things up. That short delay is a <b>[[cold start|cold-start]]</b>.</p>
             <p>The copy then stays around for a while. The next visitor gets a quick <b>warm start</b>.</p>
             <p>AWS says cold starts are usually <b>under 1%</b> of runs, and take from under 100 ms to over a second. If you can’t accept any, you can pay to keep copies ready (<b>provisioned concurrency</b>).</p>`,
      key: 'First run: a little slow. Next runs: quick.',
      scene: () => svg(`
        ${txt(20, 40, 'First visitor', { size: 12.5, anchor: 'start' })}
        ${[['get code', 78, C.lilac], ['set up', 78, C.sky], ['run', 60, C.mint]].map(([t, w, c], i, a) => { const x = 20 + a.slice(0, i).reduce((s, b) => s + b[1] + 4, 0); return `<g transform="translate(${x} 52)"><g class="rise" style="--d:${.2 + i * .35}s"><rect width="${w}" height="38" rx="10" fill="${c}"/>${tx(w / 2, 24, t, { size: 11.5, color: '#fff' })}</g></g>`; }).join('')}
        ${pill(99, 108, 'cold start', { bg: C.ink, size: 10.5, d: 1.2 })}
        ${txt(20, 152, 'Next visitor', { size: 12.5, anchor: 'start', d: 1.4 })}<g transform="translate(20 164)"><g class="rise" style="--d:1.6s"><rect width="60" height="38" rx="10" fill="${C.mint}"/>${tx(30, 24, 'run', { size: 11.5, color: '#fff' })}</g></g>
        ${pill(126, 183, 'warm start', { bg: C.sun, fg: C.ink, size: 10.5, d: 1.8 })}
        ${at(270, 48, clock(C.coral), { s: 1.8, d: .6 })}${at(270, 148, bolt(), { s: 1.7, d: 1.8 })}
      `, { label: 'A first run fetches code, sets up, then runs; the next run starts at once' }),
    },
    {
      tag: 'Try it',
      title: 'Lambda or servers: who’s cheaper?',
      body: `<p>Here each request uses 512 MB for 0.1 second. We compare it with two small servers and a [[load balancer|load-balancer]] that run day and night.</p>
             <p><small>Mumbai prices, December 2026: $0.20 per million requests, plus $0.0000166667 per GB-second. Free each month: 1 million requests and 400,000 GB-seconds. Other parts of the app are not counted.</small></p>`,
      key: 'Quiet or spiky: Lambda. Busy all day: compare with servers.',
      mount(el) {
        const V = [0.1, 1, 5, 10, 20, 30, 50, 100, 200];
        let i = 2;
        const paint = widget(el, {
          view: '0 0 360 180', label: 'Monthly cost of Lambda compared with two servers and a load balancer',
          controls: `<label class="w-ctrl">Requests a month <input type="range" data-i min="0" max="${V.length - 1}" value="${i}"></label>`,
        }, (sv, ro) => {
          const m = V[i], req = Math.max(0, m - 1) * 0.2, comp = Math.max(0, m * 1e6 * 0.05 - 4e5) * 0.0000166667, L = req + comp, S = 2 * 0.0112 * 730 + 0.0239 * 730, top = Math.max(L, S, 60);
          sv.innerHTML = `${tx(180, 24, `${num(m * 1e6)} requests a month`, { size: 15, weight: 800 })}${bar(56, 'Lambda', L < 0.01 ? 'free' : `$${L.toFixed(L < 10 ? 2 : 0)}`, L / top, C.sun, { hi: L < S })}${bar(98, 'Servers', `$${S.toFixed(0)}`, S / top, C.sky, { hi: S < L })}${tx(180, 156, 'compute only, per month', { size: 10.5, color: C.muted })}`;
          ro.innerHTML = L < 0.01 ? good('Inside the free monthly allowance') : L < S ? good('Lambda is cheaper here') : bad('Servers now cost less, if they can cope') + note('But you look after them');
        });
        el.oninput = (e) => { i = +e.target.value; paint(); };
        return () => { el.oninput = null; };
      },
    },
    {
      tag: 'Careful',
      title: 'Know its limits',
      body: `<ul><li><b>Time:</b> one run can last up to <b>30 minutes</b>. Many older guides still say 15.</li>
             <li><b>Memory:</b> 128 MB to 10,240 MB. More memory also brings more CPU.</li>
             <li><b>It forgets:</b> a copy can vanish at any time, so save anything important in S3 or a database.</li></ul>
             <p>AWS now calls this original kind an <b>Event Function</b>. Lambda also offers Web Functions and MicroVMs for other jobs.</p>`,
      key: 'Short jobs, and save your data elsewhere.',
      scene: () => svg(`
        ${list([{ title: '30 minutes at most', lines: ['for one run'], icon: clock(C.coral), color: C.coral }, { title: 'Up to 10,240 MB of memory', lines: ['more memory, more CPU'], icon: bolt(), color: C.sun }, { title: 'It forgets', lines: ['keep data in S3 or a database'], icon: `<g transform="scale(.62) translate(3 0)">${db()}</g>`, color: C.lilac }], { x: 24, y: 36, h: 54, gap: 10, w: 290, step: .3 })}
      `, { label: 'Lambda limits: 30 minutes, 10,240 MB of memory, and no lasting memory of its own' }),
    },
    {
      tag: 'Recap',
      title: 'Lambda in short',
      body: `<ul><li>A <b>trigger</b> wakes your <b>function</b>.</li><li>A crowd means more <b>copies</b>, made for you.</li><li>The first run can be a little slow: a <b>cold start</b>.</li><li>No visitors, no running cost.</li></ul>`,
      scene: () => svg(`${ground()}${at(46, 110, bucket(), { s: 1.5 })}${flow('M112 146 L 146 146', { color: C.mint, dur: .9, dots: 1, delay: .4 })}${at(150, 112, fn(), { s: 2.7, d: .3 })}${flow('M224 146 L 258 146', { color: C.sun, dur: .9, dots: 1, delay: .8 })}${at(262, 112, db(C.sky), { s: 1.4, d: .7 })}${at(140, 22, nimbus({ mood: 'wow' }), { s: 1, anim: 'float', d: 1 })}`, { label: 'Recap: a file in S3 triggers a function, which saves to a database' }),
    },
  ],
  quiz: [
    { q: 'What makes a Lambda function run?', options: ['You log in and press start each time', 'A trigger, such as a new file or a web request', 'It always runs', 'Only a timer'], answer: 1, why: 'A [[trigger]] wakes it. It does its job and stops.' },
    { q: '200 requests arrive each second and each takes half a second. About how many copies run at once?', options: ['400', '200', '100', '2'], answer: 2, why: '200 × 0.5 = 100. That’s the [[concurrency]].' },
    { q: 'A user says the very first click in the morning was slow, then everything was quick. Why?', options: ['A cold start', 'The disk is full', 'The internet gateway closed', 'The password expired'], answer: 0, why: 'After a quiet time Lambda had to set up a new copy: a [[cold start|cold-start]].' },
    { q: 'Where should a function keep a customer’s order?', options: ['In its own memory', 'In a database such as DynamoDB', 'Nowhere', 'In the trigger'], answer: 1, why: 'Copies come and go, so anything important must be saved outside.' },
    { q: 'A video job needs 3 hours without stopping. Is a normal Lambda function a good fit?', options: ['Yes, no limit', 'No, one run is limited to 30 minutes', 'Yes, if it’s at night', 'Only with more memory'], answer: 1, why: 'Use a container or server for long jobs, or split the work into steps.' },
  ],
  recap: '<b>Lambda</b> runs your code when a <b>trigger</b> fires, makes as many copies as needed, and costs nothing to run while idle.',
  sources: [
    { label: 'AWS Docs: What is AWS Lambda?', url: 'https://docs.aws.amazon.com/lambda/latest/dg/welcome.html' },
    { label: 'AWS Docs: Lambda quotas (time, memory, concurrency)', url: 'https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html' },
    { label: 'AWS Docs: Execution environment and cold starts', url: 'https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html' },
    { label: 'AWS Docs: Understanding concurrency', url: 'https://docs.aws.amazon.com/lambda/latest/dg/lambda-concurrency.html' },
    { label: 'AWS: Lambda pricing', url: 'https://aws.amazon.com/lambda/pricing/' },
  ],
};
