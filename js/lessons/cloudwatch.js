import { svg, at, C, server, person, phone, clock, check, cross, warn, db, lock, gear, coin, flow, pill, txt, bubble, nimbus, ground, laptop } from '../art.js';
import { card, list, grid, area, tx, widget, good, bad, note, code, versus } from '../kit.js';

const bell = (c = C.sun) => `<path d="M4 22 q4 -4 4 -11 a6 6 0 0 1 12 0 q0 7 4 11z" fill="${c}" stroke="#E0A21B" stroke-width="1.2"/><circle cx="14" cy="25" r="3" fill="${C.ink2}"/>`;
const chart = (c = C.sky) => `<path d="M2 22 l7 -9 l6 5 l9 -14" stroke="${c}" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const lines = (c = C.lilac) => `<path d="M3 5 h20 M3 13 h14 M3 21 h18" stroke="${c}" stroke-width="3.4" stroke-linecap="round"/>`;
const CPU = [22, 26, 24, 30, 84, 28, 33, 38, 46, 55, 63, 72, 81, 88, 91, 86, 74, 58, 42, 31];

export default {
  id: 'cloudwatch',
  title: 'CloudWatch: eyes on your system',
  steps: [
    {
      tag: 'Story',
      title: 'Driving without a dashboard',
      body: `<p>Imagine a car with no speedometer, no fuel gauge and no warning lights. You’d learn about a problem only when the car stopped.</p>
             <p><b>[[CloudWatch|cloudwatch]]</b> is the dashboard for AWS. It shows how your systems are doing and can warn you <b>before</b> customers notice.</p>`,
      key: 'If you can’t see it, you can’t fix it.',
      scene: () => svg(`
        <g class="rise"><rect x="20" y="44" width="320" height="160" rx="34" fill="${C.ink}"/>
        ${[[92, 'CPU', 62, C.mint], [180, 'visitors', 84, C.sun], [268, 'errors', 12, C.coral]].map(([x, t, v, c]) => { const a = Math.PI * (1 - v / 100); return `<path d="M${x - 32} 136 a32 32 0 0 1 64 0" stroke="#4A528C" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M${x - 32} 136 A32 32 0 0 1 ${(x + 32 * Math.cos(a)).toFixed(1)} ${(136 - 32 * Math.sin(a)).toFixed(1)}" stroke="${c}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M${x} 136 L${(x + 22 * Math.cos(a)).toFixed(1)} ${(136 - 22 * Math.sin(a)).toFixed(1)}" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="${x}" cy="136" r="4" fill="#fff"/>${tx(x, 168, t, { size: 12, color: '#DCE2FF' })}`; }).join('')}</g>
        ${at(258, 4, nimbus(), { s: .85, anim: 'float', d: .6 })}
      `, { label: 'A dashboard with dials for CPU, visitors and errors' }),
    },
    {
      tag: 'Big idea',
      title: 'Numbers, diaries and bells',
      body: `<ul><li><b>[[Metrics|metric]]</b>: numbers over time. “CPU is 62%.”</li><li><b>[[Logs|log]]</b>: diaries written by your apps. “10:42 payment failed: card expired.”</li><li><b>[[Alarms|alarm]]</b>: bells that ring when a number crosses your line.</li></ul>
             <p>A metric tells you <b>that</b> something is wrong. Logs tell you <b>why</b>.</p>`,
      key: 'Metric: something’s wrong. Log: here’s why.',
      scene: () => svg(list([{ title: 'Metrics', lines: ['numbers over time'], icon: chart(), color: C.sky, is: 1 }, { title: 'Logs', lines: ['what happened, line by line'], icon: lines(), color: C.lilac, is: 1 }, { title: 'Alarms', lines: ['ring when a line is crossed'], icon: bell(), color: C.sun, is: 1 }], { x: 40, w: 280, y: 34, h: 56, gap: 10, step: .3 }), { label: 'Metrics, logs and alarms' }),
    },
    {
      tag: 'Fact',
      title: 'What you get, and what you don’t',
      body: `<p>EC2 servers report some metrics by themselves: CPU, network traffic and more. By default that’s <b>every 5 minutes</b>. <b>Detailed monitoring</b> gives you every <b>1 minute</b>, for a fee.</p>
             <p>A common surprise: <b>memory use</b> and <b>how full the disk is</b> are <b>not</b> included. AWS can’t see inside your operating system. Install the <b>CloudWatch agent</b> on the server to send them.</p>`,
      key: 'For memory and disk space, install the agent.',
      scene: () => svg(`
        ${at(18, 72, server(), { s: 1.7 })}
        ${[['CPU', true], ['Network traffic', true], ['Memory used', false], ['Disk space used', false]].map(([t, ok], i) => card(130, 24 + i * 50, 210, 42, { title: t, lines: [ok ? 'included' : 'needs the agent'], icon: ok ? check() : `<g transform="scale(.85)">${gear(C.coral)}</g>`, color: ok ? C.mint : C.coral, d: .2 + i * .25 })).join('')}
      `, { label: 'CPU and network metrics are included; memory and disk space need the CloudWatch agent' }),
    },
    {
      tag: 'Big idea',
      title: 'An alarm has three moods',
      body: `<ul><li><b>OK</b>: the number is on the right side of your line.</li><li><b>ALARM</b>: it crossed the line.</li><li><b>INSUFFICIENT_DATA</b>: not enough information yet, common just after you create it.</li></ul>
             <p>In ALARM it can <b>act</b>: send an email through <b>[[SNS|sns]]</b>, add servers with [[Auto Scaling|auto-scaling]], or restart a server.</p>`,
      key: 'An alarm should lead to an action, not only a red light.',
      scene: () => svg(`
        ${[['OK', C.mint, check()], ['ALARM', C.coral, warn()], ['NO DATA YET', C.ink2, clock()]].map(([t, c, ic], i) => `<g transform="translate(${14 + i * 114} 26)"><g class="pop" style="--d:${.1 + i * .2}s"><rect width="104" height="82" rx="18" fill="#fff" stroke="${c}" stroke-width="2.4"/><g transform="translate(40 14)">${ic}</g>${tx(52, 64, t, { size: 11.5, color: c === C.mint ? '#0B7A60' : c === C.coral ? '#B5321E' : c })}</g></g>`).join('')}
        ${[[68, 'email you'], [180, 'add servers'], [292, 'restart it']].map(([x, t], i) => `${flow(`M180 110 C 180 140, ${x} 130, ${x} 158`, { color: C.coral, dur: 1.1, dots: 1, delay: .8 + i * .2 })}${pill(x, 172, t, { bg: C.ink, size: 11, d: 1 + i * .2 })}`).join('')}
      `, { label: 'Alarm states OK, ALARM and insufficient data; ALARM can email, add servers or restart' }),
    },
    {
      tag: 'Try it',
      title: 'Tune your alarm',
      body: `<p>This is one evening of CPU use. There’s a <b>harmless blip</b> early on, then a <b>real problem</b> later. Set the line, and choose how many readings in a row must cross it.</p>
             <p>Goal: catch the real problem and <b>ignore the blip</b>.</p>`,
      key: 'Several readings in a row stop false alarms.',
      mount(el) {
        let th = 80, need = 1;
        const X = (i) => 34 + i * 16, Y = (v) => 166 - v * 1.4;
        const paint = widget(el, {
          view: '0 0 360 190', label: 'CPU chart with an adjustable alarm line',
          controls: '<div class="w-ctrl"><label for="th">Alarm line</label><input id="th" type="range" min="20" max="100" step="5" value="80"/><b id="tv">80%</b></div><div class="w-row"><button class="w-pill" data-n="1">1 reading</button><button class="w-pill" data-n="3">3 in a row</button></div>',
        }, (sv, ro) => {
          let run = 0; const fires = [];
          CPU.forEach((v, i) => { run = v > th ? run + 1 : 0; if (run === need) fires.push(i); });
          const blip = fires.some((i) => i <= 6), real = fires.find((i) => i > 6);
          sv.innerHTML = `<path d="M34 20 V166 H344" stroke="${C.ink2}" stroke-width="2" fill="none"/>${[0, 50, 100].map((v) => tx(28, Y(v) + 4, v, { size: 9.5, anchor: 'end', color: C.muted })).join('')}
            <rect x="${X(11) - 8}" y="22" width="112" height="144" fill="${C.coral}" fill-opacity=".1"/>${tx(X(14) + 4, 18, 'real problem', { size: 10, color: '#B5321E' })}${tx(X(4), 18, 'blip', { size: 10, color: C.muted })}
            <path d="M34 ${Y(th)} H344" stroke="${C.coral}" stroke-width="2.4" stroke-dasharray="6 4"/>
            <polyline points="${CPU.map((v, i) => `${X(i)},${Y(v)}`).join(' ')}" fill="none" stroke="${C.sky}" stroke-width="3" stroke-linejoin="round"/>
            ${fires.map((i) => `<g transform="translate(${X(i) - 12} ${Math.max(22, Y(CPU[i]) - 32)}) scale(.85)">${bell()}</g><circle cx="${X(i)}" cy="${Y(CPU[i])}" r="5" fill="${C.coral}" stroke="#fff" stroke-width="2"/>`).join('')}
            ${tx(190, 184, 'time →', { size: 10, color: C.muted })}`;
          ro.innerHTML = real === undefined ? bad('Missed the real problem') + (blip ? bad('and rang for the blip') : '')
            : blip ? bad('Rang for the blip: a false alarm') : th < 45 ? good('Caught it, blip ignored') + note('A bit jumpy: rings at normal evening use') : good('🎯 Caught the problem, ignored the blip');
          el.querySelectorAll('[data-n]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.n === need)));
        });
        el.querySelector('#th').oninput = (e) => { th = +e.target.value; el.querySelector('#tv').textContent = `${th}%`; paint(); };
        el.onclick = (e) => { const b = e.target.closest('[data-n]'); if (b) { need = +b.dataset.n; paint(); } };
      },
    },
    {
      tag: 'Careful',
      title: 'Logs are kept forever, by default',
      body: `<p>CloudWatch Logs groups lines into <b>log groups</b>, usually one for each app. You can search them when something breaks.</p>
             <p>But by default, logs <b>never expire</b>. They pile up month after month and you pay to store them all. Set a <b>retention time</b>, such as 30 days, on each group.</p>
             <p>And never write passwords or card numbers into logs.</p>`,
      key: 'Set a retention time on every log group.',
      scene: () => svg(`
        ${code(16, 28, 214, ['10:41 order 812 placed', ['10:42 payment failed', '#FF9A8A'], ['      card expired', '#FF9A8A'], '10:43 order 813 placed'], { size: 10.8 })}
        ${[0, 1, 2, 3, 4, 5].map((i) => `<g class="rise" style="--d:${.4 + i * .18}s"><rect x="256" y="${192 - i * 26}" width="80" height="22" rx="7" fill="${C.lilac}" fill-opacity="${.95 - i * .1}"/></g>`).join('')}
        ${pill(296, 42, 'piling up', { bg: C.coral, size: 10, d: 1.6 })}
        ${card(16, 150, 214, 56, { title: 'Keep for 30 days', lines: ['then delete by itself'], icon: clock(C.mint), color: C.mint, d: 1.2 })}
      `, { label: 'Log lines show a failed payment; old logs pile up unless a 30-day limit is set' }),
    },
    {
      tag: 'Big idea',
      title: 'CloudWatch or CloudTrail?',
      body: `<p>Their names are similar, but they answer different questions:</p>
             <ul><li><b>CloudWatch</b>: <b>how</b> is my system doing?</li><li><b>[[CloudTrail|cloudtrail]]</b>: <b>who</b> did <b>what</b>, and when? Like a security camera for your account.</li></ul>
             <p>CloudTrail’s event history shows the last <b>90 days</b> of management actions, such as “Ravi deleted a server at 4:10”.</p>`,
      key: 'Watch = health. Trail = who did what.',
      scene: () => svg(versus({ title: 'CloudWatch', color: C.sky, icon: `<g transform="translate(2 2) scale(1.45)">${chart()}</g>`, lines: ['CPU at 88%', '12 errors a minute', 'disk nearly full'] }, { title: 'CloudTrail', color: C.lilac, icon: `<g transform="translate(6 -2) scale(1.02)">${person({ color: C.lilac })}</g>`, lines: ['Ravi, 4:10 pm', 'deleted a server', 'from this address'] }, { y: 24, h: 188 }), { label: 'CloudWatch shows health numbers; CloudTrail shows who did what' }),
    },
    {
      tag: 'Recap',
      title: 'Eyes open',
      body: `<ul><li><b>Metrics, logs, alarms</b>: what, why, and wake me up.</li><li>Memory and disk space need the <b>agent</b>.</li><li>Alarm on <b>several readings</b>, and make it do something.</li><li><b>CloudTrail</b> tells you who did it.</li></ul>`,
      scene: () => svg(`${ground()}${[[40, chart(), C.sky], [126, lines(), C.lilac], [212, bell(), C.sun]].map(([x, ic, c], i) => `<g transform="translate(${x} 110)"><g class="pop" style="--d:${i * .2}s"><rect width="72" height="72" rx="22" fill="${c}" fill-opacity=".2"/><g transform="translate(13 12) scale(1.75)">${ic}</g></g></g>`).join('')}${at(132, 24, nimbus(), { s: 1.1, anim: 'float', d: .7 })}`, { label: 'Recap: metrics, logs and alarms' }),
    },
  ],
  quiz: [
    { q: 'You want to see memory use on an EC2 server in CloudWatch. What do you need?', options: ['Nothing, it’s there by default', 'The CloudWatch agent on the server', 'A bigger server', 'CloudTrail'], answer: 1, why: 'AWS can’t see inside your operating system. The agent sends memory and disk space.' },
    { q: 'An alarm rings every time CPU jumps for a moment. What’s a good fix?', options: ['Delete the alarm', 'Require several readings in a row', 'Ignore your email', 'Turn the server off'], answer: 1, why: 'Short blips stop ringing, and real problems still do.' },
    { q: 'Somebody deleted a server yesterday. Where do you find out who?', options: ['CloudWatch metrics', 'CloudTrail', 'Route 53', 'The bill'], answer: 1, why: '[[CloudTrail|cloudtrail]] records who did what in the account.' },
    { q: 'How long does CloudWatch Logs keep logs if you change nothing?', options: ['One day', '30 days', 'Forever', 'It keeps none'], answer: 2, why: 'They never expire by default, so set a retention time to control the cost.' },
  ],
  recap: '<b>CloudWatch</b> gives you metrics, logs and alarms. <b>CloudTrail</b> tells you who did what.',
  sources: [
    { label: 'AWS Docs: What is Amazon CloudWatch?', url: 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html' },
    { label: 'AWS Docs: Basic and detailed monitoring for EC2', url: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/manage-detailed-monitoring.html' },
    { label: 'AWS Docs: Metrics collected by the CloudWatch agent', url: 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/metrics-collected-by-CloudWatch-agent.html' },
    { label: 'AWS Docs: CloudWatch alarms', url: 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Alarms.html' },
    { label: 'AWS Docs: Log groups and retention', url: 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Working-with-log-groups-and-streams.html' },
    { label: 'AWS Docs: CloudTrail event history (90 days)', url: 'https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html' },
  ],
};
