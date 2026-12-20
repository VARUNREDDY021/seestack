import { svg, at, C, person, nimbus, check, flow, pill, txt, bubble, ground, db, clock, panel } from '../art.js';
import { pod, terminal, container, helm } from '../art2.js';
import { tone } from '../light.js';
import { tx, widget, good, bad, note, sortGame, code } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';

/** A worker node: a soft card with a dark title strip. ~w x h. */
const node = (w, h, label, c = C.steel2) => `<rect width="${w}" height="${h}" rx="16" fill="#F7F9FF" stroke="#CFD8F6" stroke-width="1.6"/>
  <path d="M0 16 a16 16 0 0 1 16 -16 h${w - 32} a16 16 0 0 1 16 16 v6 h-${w}z" fill="${c}"/>
  ${tx(w / 2, 15, label, { size: 10, color: '#fff', weight: 800 })}`;

/** Little name badge pill without animation (for use inside grouped pieces). */
const badge = (x, y, s, bg = C.ink, size = 10) => {
  const w = Math.round(s.length * size * 0.6 + 14);
  return `<rect x="${x - w / 2}" y="${y - 9}" width="${w}" height="18" rx="9" fill="${bg}"/><text x="${x}" y="${y + 3.6}" text-anchor="middle" font-size="${size}" font-weight="800" fill="#fff" ${MONO}>${s}</text>`;
};

/** Small disk (a volume) drawn flat. ~30 x 34. */
const disk = (c = C.lilac) => `<path d="M0 6 v20 a15 6 0 0 0 30 0 v-20z" fill="${c}"/><ellipse cx="15" cy="6" rx="15" ry="6" fill="${tone(c, 14)}"/><path d="M0 16 a15 6 0 0 0 30 0" stroke="#fff" stroke-opacity=".45" stroke-width="1.4" fill="none"/>`;

export default {
  id: 'ct-workloads',
  title: 'StatefulSets, DaemonSets and Jobs',
  steps: [
    {
      tag: 'Story',
      title: 'A hotel needs more than waiters',
      body: `<p>A hotel has many kinds of staff. <b>Waiters</b> are swappable: any one can bring your tea. <b>Managers</b> each have a name and their own locked drawer. Every floor has <b>one guard</b>. A <b>painter</b> comes once, finishes, and leaves. A <b>cleaner</b> comes every night at 3.</p>
             <p>Kubernetes has a different <b>[[workload|workload]]</b> type for each of these.</p>`,
      key: 'Different kinds of work need different kinds of staff.',
      scene: () => svg(`${ground(236)}
        ${at(14, 18, `<rect width="248" height="214" rx="14" fill="#E9EEFF" stroke="#C6D1F5" stroke-width="1.6"/><rect x="-6" y="-6" width="260" height="16" rx="8" fill="${C.steel2}"/>
          ${[0, 1, 2].map((i) => `<rect x="8" y="${16 + i * 66}" width="232" height="60" rx="10" fill="#fff"/><rect x="8" y="${16 + i * 66}" width="50" height="60" rx="10" fill="${C.sky2}"/>`).join('')}`, { anim: 'rise', d: 0 })}
        ${[0, 1, 2].map((i) => at(31, 44 + i * 66, person({ color: C.sky, hair: '#1D1B2E' }), { s: .82, d: .3 + i * .12 })).join('')}
        ${[0, 1].map((i) => `${at(84 + i * 84, 44, person({ color: C.lilac }), { s: .82, d: .5 + i * .12 })}${at(114 + i * 84, 60, disk(C.lilac), { s: .7, d: .6 + i * .12 })}${pill(124 + i * 84, 50, `#${i}`, { bg: C.ink, size: 9.5, d: .7 + i * .12 })}`).join('')}
        ${[0, 1, 2].map((i) => at(84 + i * 36, 110, person({ color: C.coral }), { s: .82, d: .8 + i * .08 })).join('')}
        ${pill(214, 132, 'swappable', { bg: C.coral, size: 9.5, d: 1 })}
        ${at(84, 176, person({ color: C.mint }), { s: .82, d: 1 })}
        ${at(118, 188, `<rect width="80" height="26" rx="6" fill="${C.mint2}" stroke="${C.mint}" stroke-width="1.4" stroke-dasharray="4 3"/><rect width="56" height="26" rx="6" fill="${C.mint}" opacity=".55"/>`, { d: 1.1, anim: 'fadein' })}${at(208, 190, check(), { s: 1, d: 1.3 })}
        ${txt(138, 250, 'a guard on every floor · managers · waiters · a painter', { size: 9.5, color: C.ink2, d: 1.2 })}
        ${at(296, 112, clock(), { s: 1.2, d: 1.2 })}${at(290, 158, person({ color: C.sun }), { s: 1.15, d: 1.3 })}${pill(311, 98, '3 AM', { bg: '#C98A0C', size: 10, d: 1.4 })}
      `, { label: 'A hotel cut open: a guard on each of three floors, two numbered managers with their own drawers, three identical waiters, a painter finishing one wall, and a cleaner outside who comes every night at 3' }),
    },
    {
      tag: 'Big idea',
      title: 'StatefulSet: pods with a name',
      body: `<p>A [[Deployment|deployment]]’s pods are swappable, with random-looking names. A <b>[[StatefulSet|statefulset]]</b> gives each pod a fixed number: <code>web-0</code>, <code>web-1</code>, <code>web-2</code>.</p>
             <p>Each one keeps its <b>own disk</b> and its own DNS name, even after it is replaced. Databases and other apps that store data on disk need this.</p>`,
      key: 'Same name, same disk, every time.',
      scene: () => svg(`
        ${[[12, 'Deployment', C.sky, 0], [198, 'StatefulSet', C.lilac, .2]].map(([x, t, c, d]) => at(x, 14, `<rect width="150" height="234" rx="18" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/><path d="M0 18 a18 18 0 0 1 18 -18 h114 a18 18 0 0 1 18 18 v14 h-150z" fill="${c}"/>${tx(75, 22, t, { size: 12, color: '#fff', weight: 800 })}`, { anim: 'rise', d })).join('')}
        ${['web-7c9f-qx2', 'web-7c9f-m8d', 'web-7c9f-zt5'].map((n, i) => `${at(70, 54 + i * 64, pod({ n: 1, colors: [C.sky], label: '' }), { s: .62, d: .3 + i * .12 })}${txt(88, 106 + i * 64, n, { size: 10, color: C.muted, d: .4 + i * .12 })}`).join('')}
        ${[0, 1, 2].map((i) => `${at(208, 54 + i * 64, pod({ n: 1, colors: [C.lilac], label: '' }), { s: .62, d: .6 + i * .15 })}
          
          ${at(306, 56 + i * 64, disk(C.lilac), { s: .95, d: .8 + i * .15 })}
          ${pill(274, 72 + i * 64, `web-${i}`, { bg: C.ink, size: 10, d: .7 + i * .15 })}${txt(309, 102 + i * 64, `data-web-${i}`, { size: 9.5, color: C.lilac, d: .9 + i * .15 })}`).join('')}
      `, { label: 'Left: a Deployment with three swappable pods with random names. Right: a StatefulSet with pods web-0, web-1 and web-2, each wired to its own disk' }),
    },
    {
      tag: 'Try it',
      title: 'One at a time, in order',
      body: `<p>A StatefulSet starts pods <b>in order</b>: <code>web-1</code> waits until <code>web-0</code> is running and ready. When it shrinks, it removes the <b>highest number first</b>.</p>
             <p>Scale it up and down. Then break <code>web-0</code> and watch what comes back.</p>`,
      key: 'Up: 0, 1, 2. Down: 2, 1, 0. Disks stay behind.',
      mount(el) {
        let want = 0, have = 0, busy = false, msg = '', fresh = -1;
        const kept = new Set();
        const paint = widget(el, {
          view: '0 0 360 200', label: 'A StatefulSet scaling between zero and three pods, each with its own disk',
          controls: `<div class="w-row"><button class="w-pill" data-a="up">Scale up +1</button><button class="w-pill" data-a="down">Scale down −1</button><button class="w-pill" data-a="kill">Break web-0</button></div>`,
        }, (sv, ro) => {
          sv.innerHTML = `${tx(180, 18, `replicas: ${want}`, { size: 13, weight: 800 })}
            ${[0, 1, 2].map((i) => {
              const x = 18 + i * 114, up = i < have, starting = busy && i === have && want > have;
              return `<g transform="translate(${x} 34)">
                <rect width="98" height="150" rx="16" fill="${up ? '#fff' : '#F3F5FC'}" stroke="${up ? C.lilac : '#D3DAF2'}" stroke-width="${up ? 2 : 1.4}" ${up ? '' : 'stroke-dasharray="5 4"'}/>
                ${up || starting ? `<g transform="translate(13 12)" opacity="${starting ? .45 : 1}">${pod({ n: 1, colors: [i === fresh ? C.mint : C.lilac], label: '' })}</g>` : tx(49, 46, 'empty', { size: 10.5, color: '#A3AACB' })}
                ${badge(49, 84, `web-${i}`, up ? C.ink : '#A3AACB', 10.5)}
                <g transform="translate(34 102)" opacity="${up || kept.has(i) ? 1 : .2}">${disk(up ? C.lilac : '#9AA3C8')}</g>
                ${tx(49, 146, up ? `data-web-${i}` : kept.has(i) ? 'disk kept' : 'no disk yet', { size: 10.5, color: up ? C.lilac : C.muted })}
              </g>`;
            }).join('')}`;
          ro.innerHTML = msg || note('Press “Scale up” to start web-0.');
        });
        const step = () => {
          if (have < want) {
            busy = true; paint();
            setTimeout(() => { have++; kept.add(have - 1); busy = false; fresh = -1; msg = good(`web-${have - 1} is ready${have < want ? `, now web-${have} can start` : ''}`); paint(); step(); }, 700);
          } else if (have > want) {
            setTimeout(() => { have--; msg = note(`web-${have} removed first. Its disk is kept, just in case.`); paint(); step(); }, 500);
          }
        };
        el.onclick = (e) => {
          const b = e.target.closest('[data-a]'); if (!b || busy) return;
          const a = b.dataset.a;
          if (a === 'up') { if (want >= 3) { msg = note('Three is the most in this demo.'); paint(); return; } want++; msg = note(`Starting web-${want - 1}…`); paint(); step(); }
          if (a === 'down') { if (want <= 0) { msg = note('Nothing left to remove.'); paint(); return; } want--; paint(); step(); }
          if (a === 'kill') {
            if (have < 1) { msg = bad('Start web-0 first.'); paint(); return; }
            fresh = 0; msg = good('A new pod comes back as web-0, joined to the same disk data-web-0.'); paint();
          }
        };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'DaemonSet: one on every node',
      body: `<p>A <b>[[DaemonSet|daemonset]]</b> runs one copy of a pod on <b>every node</b>, like a guard on every floor. Add a node and it gets a copy. Remove a node and its copy is cleaned up.</p>
             <p>Typical jobs: collecting logs, watching the node’s health, or a storage helper. A node selector can limit it to some nodes.</p>`,
      key: 'New node? It gets its own copy.',
      scene: () => svg(`${ground(236)}
        ${[0, 1, 2].map((i) => `${at(14 + i * 112, 56, node(100, 150, `node-${i + 1}`), { anim: 'rise', d: i * .12 })}
          ${at(24 + i * 112, 84, container({ color: [C.sky, C.coral, C.mint][i], w: 80, label: 'app' }), { s: 1, d: .3 + i * .1 })}
          ${at(26 + i * 112, 134, pod({ n: 1, colors: [C.sun], label: 'logs' }), { s: 1.03, d: .7 + i * .2 })}`).join('')}
        ${pill(180, 24, 'DaemonSet: one “logs” pod per node', { bg: '#C98A0C', size: 11, d: 1.3 })}
        ${flow('M64 196 V 216 H 288 V 196', { color: C.sun, dur: 2.2, dots: 3, delay: 1.2 })}
      `, { label: 'Three nodes, each running its own app plus one identical logs pod placed there by a DaemonSet' }),
    },
    {
      tag: 'Big idea',
      title: 'Job: run until done, then stop',
      body: `<p>A Deployment keeps its pods running forever. A <b>[[Job|k8s-job]]</b> runs a task until it <b>finishes successfully</b>, then stops, like the painter.</p>
             <p>If a pod fails, the Job tries again, up to <code>backoffLimit</code> times (6 by default). A Job’s pods must use <code>restartPolicy: Never</code> or <code>OnFailure</code>.</p>`,
      key: 'Finished is the goal, not “always on”.',
      scene: () => svg(`
        ${at(12, 14, terminal(['$ kubectl apply -f job.yaml', ['job.batch/pi created', '#5BE3B5'], '$ kubectl describe job pi'], { w: 336, h: 92, size: 10.5 }), { anim: 'rise' })}
        <path d="M40 176 H 320" stroke="#CBD3F0" stroke-width="4" stroke-linecap="round"/>
        ${[['start', C.sky, 40], ['working', C.lilac, 180], ['done', C.mint, 320]].map(([l, c, x], i) => `${at(x - 11, 165, `<circle cx="11" cy="11" r="11" fill="${c}"/>`, { d: .6 + i * .35 })}${pill(x, 210, l, { bg: c, size: 10, d: .7 + i * .35 })}`).join('')}
        ${flow('M40 176 H 320', { color: C.lilac, dur: 2.4, dots: 1, delay: .9 })}
        ${at(156, 112, pod({ n: 1, colors: [C.lilac], label: '' }), { s: .8, d: .9 })}${pill(230, 130, 'pod “pi”', { bg: C.ink, size: 10, d: 1 })}
        ${at(309, 140, check(), { s: 1, d: 1.6 })}
        ${txt(300, 246, 'the pod stops, the Job is complete', { size: 10, color: C.muted, anchor: 'end', d: 1.7 })}
      `, { label: 'A terminal creates a Job called pi; a timeline shows its pod start, work, and finish with a green tick' }),
    },
    {
      tag: 'Fact',
      title: 'CronJob: a Job on a timetable',
      body: `<p>A <b>[[CronJob|cronjob]]</b> creates a new Job on a repeating schedule, for backups or reports. The schedule uses five [[cron|cron]] fields: minute, hour, day of month, month, day of week.</p>
             <p><code>0 3 * * 1</code> means every <b>Monday at 3 AM</b>. Shortcuts like <code>@hourly</code> and <code>@daily</code> also work.</p>`,
      key: 'Five fields: minute, hour, day, month, weekday.',
      scene: () => svg(`
        ${[['0', 'minute', C.sky], ['3', 'hour', C.coral], ['*', 'day', C.mint], ['*', 'month', C.lilac], ['1', 'weekday', '#D08E10']].map(([v, l, c], i) => `<g transform="translate(${18 + i * 66} 26)"><g class="pop" style="--d:${(.1 + i * .15).toFixed(2)}s">
          <rect width="58" height="66" rx="14" fill="#fff" stroke="${c}" stroke-width="2"/><rect width="58" height="8" rx="4" fill="${c}"/>
          <text x="29" y="50" text-anchor="middle" font-size="26" font-weight="800" fill="${tone(c, -18)}" ${MONO}>${v}</text></g></g>
          ${txt(47 + i * 66, 110, l, { size: 10.5, color: C.ink2, d: .3 + i * .15 })}`).join('')}
        ${at(26, 140, clock(), { s: 2.4, d: .9 })}
        ${bubble(98, 140, ['every Monday', 'at 3 AM'], { w: 110, tail: 'l', size: 11.5, d: 1.1 })}
        ${flow('M222 170 H 250', { color: C.sky, dur: .9, dots: 1, delay: 1.3 })}
        ${[0, 1, 2].map((i) => at(256 + i * 8, 146 - i * 8, `<rect width="70" height="44" rx="10" fill="#fff" stroke="#CBD3F0" stroke-width="1.4"/>${tx(35, 27, i === 2 ? 'Job' : '', { size: 12, color: C.ink, weight: 800 })}`, { d: 1.3 + i * .15 })).join('')}
        ${txt(298, 226, 'a new Job each week', { size: 10, color: C.muted, d: 1.7 })}
      `, { label: 'The schedule 0 3 * * 1 split into minute, hour, day, month and weekday, a clock, and a stack of Jobs created each week' }),
    },
    {
      tag: 'Careful',
      title: 'It might run twice, or not at all',
      body: `<p>Kubernetes tries hard, but in rare cases a CronJob creates <b>two</b> Jobs for one time, or <b>none</b>. So write tasks that are safe to repeat (<b>[[idempotent|idempotent]]</b>).</p>
             <p>If one run is still going when the next is due, <code>concurrencyPolicy</code> decides: <b>Allow</b> (the default) runs both, <b>Forbid</b> skips the new one, <b>Replace</b> stops the old one.</p>`,
      key: 'Make every scheduled task safe to repeat.',
      scene: () => svg(`
        ${[['Allow', 'both run side by side', C.sky], ['Forbid', 'the new run is skipped', C.coral], ['Replace', 'the old run is stopped', C.mint]].map(([n, l, c], i) => {
          const y = 18 + i * 74;
          const second = i === 0 ? `<rect x="176" y="32" width="140" height="12" rx="6" fill="${C.lilac}" opacity=".7"/>`
            : i === 1 ? `<rect x="176" y="32" width="140" height="12" rx="6" fill="none" stroke="#C3CAEA" stroke-width="1.4" stroke-dasharray="4 4"/>`
              : `<rect x="194" y="32" width="122" height="12" rx="6" fill="${C.lilac}" opacity=".7"/>`;
          const first = i === 2 ? `<rect x="104" y="14" width="76" height="12" rx="6" fill="#C9D0EA"/><path d="M184 14 l9 12 M193 14 l-9 12" stroke="#E0533C" stroke-width="2.4" stroke-linecap="round"/>`
            : `<rect x="104" y="14" width="140" height="12" rx="6" fill="${C.lilac}"/>`;
          return `<g transform="translate(14 ${y})"><g class="rise" style="--d:${(i * .2).toFixed(1)}s"><rect width="332" height="66" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>
            <rect x="10" y="10" width="80" height="46" rx="12" fill="${c}"/>${tx(50, 38, n, { size: 13, color: '#fff', weight: 800 })}
            ${first}${second}${tx(104, 58, l, { size: 10.5, color: C.ink2, anchor: 'start' })}
          </g></g>`;
        }).join('')}
        ${txt(180, 250, 'concurrencyPolicy: what if the last run isn’t finished?', { size: 10.5, color: C.ink2, d: .9 })}
      `, { label: 'Three rows compare concurrencyPolicy: Allow runs two Jobs side by side, Forbid skips the new one, Replace stops the old one and starts the new one' }),
    },
    {
      tag: 'Try it',
      title: 'Which workload fits?',
      body: `<p>Pick the right kind for each task:</p>
             <ul><li><b>Deployment</b>: swappable copies that run all the time.</li><li><b>StatefulSet</b>: named pods with their own disks.</li><li><b>DaemonSet</b>: one per node.</li><li><b>Job / CronJob</b>: run to the end, once or on a schedule.</li></ul>`,
      key: 'Ask: always on? own disk? every node? finishes?',
      mount: (el) => sortGame(el, {
        prompt: 'Which workload fits?',
        bins: [{ id: 'dep', name: 'Deployment', sub: 'swappable, always on' }, { id: 'sts', name: 'StatefulSet', sub: 'own name and disk' }, { id: 'ds', name: 'DaemonSet', sub: 'one per node' }, { id: 'job', name: 'Job / CronJob', sub: 'runs to the end' }],
        items: [
          ['A web shop’s front end, 5 identical copies', 'dep', 'Any copy can answer any visitor, so they are swappable.'],
          ['A three-member database where each member keeps its own data', 'sts', 'Each member needs a fixed name and its own disk.'],
          ['A log collector that must run on every machine', 'ds', 'One copy per node, and new nodes get one too.'],
          ['Send a sales report every Monday at 9 AM', 'job', 'A CronJob creates a Job on that timetable.'],
          ['Move old data into a new table once, then stop', 'job', 'A one-off task that finishes: a Job.'],
          ['A node health monitor on each node', 'ds', 'It must watch every node, so one per node.'],
        ],
      }),
    },
    {
      tag: 'Recap',
      title: 'The right staff for each job',
      body: `<ul><li><b>Deployment</b>: swappable copies, always on.</li><li><b>StatefulSet</b>: <code>web-0</code>, <code>web-1</code>… each with its own disk, started in order.</li><li><b>DaemonSet</b>: one pod on every node.</li><li><b>Job</b>: runs until done. <b>CronJob</b>: a Job on a schedule. Keep tasks safe to repeat.</li></ul>`,
      scene: () => svg(`${ground(234)}
        ${at(150, 20, helm(C.sky), { s: 1.4, d: 0 })}
        ${[['Deployment', C.sky, 40], ['StatefulSet', C.lilac, 130], ['DaemonSet', '#C98A0C', 230], ['Job', C.mint, 320]].map(([n, c, x], i) => `${flow(`M180 70 Q ${(180 + x) / 2} 90 ${x} 128`, { color: c, dur: 1.4, dots: 1, delay: .5 + i * .15 })}
          ${at(x - 27, 128, pod({ n: 1, colors: [c], label: '' }), { s: .9, d: .4 + i * .2 })}${pill(x, 200, n, { bg: c, size: 10, d: .6 + i * .2 })}`).join('')}
        ${at(14, 18, nimbus({ mood: 'happy' }), { s: .8, anim: 'float', d: 1.3 })}
      `, { label: 'Recap: the Kubernetes helm sends work to four kinds of workload: Deployment, StatefulSet, DaemonSet and Job' }),
    },
  ],
  quiz: [
    { q: 'A StatefulSet with 3 pods is scaled down to 2. Which pod is removed?', options: ['web-0', 'A random one', 'web-2', 'web-1'], answer: 2, why: 'A [[StatefulSet|statefulset]] removes pods in reverse order, highest number first. Its disk is kept.' },
    { q: 'You add a fourth node to a cluster that runs a log-collector DaemonSet. What happens?', options: ['It gets its own log pod', 'Nothing until you edit it', 'A pod moves over from an old node', 'All the log pods restart'], answer: 0, why: 'A [[DaemonSet|daemonset]] adds a copy to every new node by itself.' },
    { q: 'Why should a CronJob’s task be safe to run twice?', options: ['CronJobs always run each task twice', 'A time may rarely get two Jobs, or none', 'Kubernetes reruns every Job at midnight', 'Running twice makes the Job faster'], answer: 1, why: 'The docs say scheduling is approximate, so tasks should be [[idempotent|idempotent]].' },
    { q: 'A Job’s pod keeps failing. What stops it from retrying forever?', options: ['restartPolicy: Always', 'The node reboots', 'Nothing, it retries forever', 'backoffLimit (6 by default)'], answer: 3, why: 'After <code>backoffLimit</code> failed tries, the [[Job|k8s-job]] is marked as failed.' },
  ],
  recap: 'Use a <b>Deployment</b> for swappable copies, a <b>StatefulSet</b> for named pods with their own disks, a <b>DaemonSet</b> for one pod per node, and a <b>Job</b> or <b>CronJob</b> for work that finishes.',
  sources: [
    { label: 'Kubernetes docs: StatefulSets', url: 'https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/' },
    { label: 'Kubernetes docs: DaemonSet', url: 'https://kubernetes.io/docs/concepts/workloads/controllers/daemonset/' },
    { label: 'Kubernetes docs: Jobs', url: 'https://kubernetes.io/docs/concepts/workloads/controllers/job/' },
    { label: 'Kubernetes docs: CronJob', url: 'https://kubernetes.io/docs/concepts/workloads/controllers/cron-jobs/' },
  ],
};
