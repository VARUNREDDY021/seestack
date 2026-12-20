import { svg, at, C, esc, person, nimbus, check, cross, flow, pill, txt, bubble, ground, panel } from '../art.js';
import { pod, helm, terminal, doc, ship } from '../art2.js';
import { tx, widget, good, bad, note, code } from '../kit.js';
import { tone } from '../light.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
const mono = (x, y, s, { size = 10.5, color = C.ink, anchor = 'middle', weight = 800 } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${color}" ${MONO} style="white-space:pre">${esc(s)}</text>`;

/** A labelled bracket on the right of a code panel: from y1 to y2 at x, with a coloured caption. */
const brace = (x, y1, y2, label, color, d, ly = (y1 + y2) / 2) => `<g class="fadein" style="--d:${d}s"><path d="M${x} ${y1} h6 V${y2} h-6" stroke="${color}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M${x + 6} ${(y1 + y2) / 2} C${x + 12} ${(y1 + y2) / 2}, ${x + 10} ${ly}, ${x + 16} ${ly}" stroke="${color}" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>
  ${pill(x + 18, ly, label, { bg: color, size: 10, d: d + .1, align: 'start' })}`;

// The YAML-to-cluster walk-through. Outputs are copied from the Kubernetes docs.
const STEPS = [
  { t: 'Write the file', cmd: [], out: [], file: 3, pods: 0, msg: 'The manifest says: 3 replicas of nginx. Nothing runs yet.' },
  { t: 'Apply it', cmd: ['$ kubectl apply -f nginx.yaml'], out: [['deployment.apps/nginx-deployment created', '#5BE3B5']], file: 3, pods: 3, starting: true, msg: 'kubectl sends the file to the API server. Pods start being created.' },
  { t: 'Check it', cmd: ['$ kubectl get deployments'], out: [['NAME               READY   UP-TO-DATE …', '#B9C1EE'], ['nginx-deployment   3/3     3          …', '#5BE3B5'], ['(shortened: more columns follow)', '#8A92C8']], file: 3, pods: 3, msg: 'READY 3/3: the live state matches the file.' },
  { t: 'Edit: replicas 5', cmd: ['$ kubectl diff -f nginx.yaml'], out: [['-  replicas: 3', '#FF8A7A'], ['+  replicas: 5', '#5BE3B5'], ['(diff shortened; nothing changed yet)', '#8A92C8']], file: 5, pods: 3, ghost: 2, msg: 'You changed the file to 5. The cluster still runs 3 until you apply.' },
  { t: 'Apply again', cmd: ['$ kubectl apply -f nginx.yaml'], out: [['deployment.apps/nginx-deployment configured', '#5BE3B5']], file: 5, pods: 5, msg: 'Same command, updated file: Kubernetes adds 2 pods to match.' },
  { t: 'Delete', cmd: ['$ kubectl delete -f nginx.yaml'], out: [['deployment.apps "nginx-deployment" deleted', '#5BE3B5']], file: 5, pods: 0, gone: true, msg: 'Everything the file describes is removed. The file itself stays.' },
];

export default {
  id: 'ct-kubectl',
  title: 'kubectl and YAML',
  steps: [
    {
      tag: 'Story',
      title: 'The order slip and the waiter',
      body: `<p>In a restaurant you write your order on a <b>slip</b>: “three pizzas”. A <b>waiter</b> carries it to the kitchen, and the kitchen keeps working until the table has what the slip says.</p>
             <p>In Kubernetes the slip is a <b>[[manifest]]</b>, a YAML file. The waiter is <b>[[kubectl]]</b>, the command-line tool. The kitchen is the cluster.</p>`,
      key: 'You write what you want; kubectl delivers it; the cluster makes it so.',
      scene: () => svg(`${ground(232)}
        ${at(14, 170, person({ color: C.sky }), { s: 1.15, d: 0 })}${pill(32, 246, 'you', { bg: C.sky, size: 10, d: .2 })}
        ${at(40, 100, doc({ lines: 4, accent: C.lilac, label: 'app.yaml' }), { s: 1.2, d: .3 })}
        ${bubble(8, 30, ['3 pizzas,', 'please'], { w: 88, tail: 'bl', d: .5 })}
        ${flow('M100 134 C 120 134, 128 150, 146 150', { color: C.lilac, dur: 1.2, dots: 1, delay: .8 })}
        ${at(146, 126, `<rect width="70" height="44" rx="14" fill="${C.ink}"/>${mono(35, 27, 'kubectl', { size: 11.5, color: '#5BE3B5' })}`, { d: .6 })}
        ${pill(181, 186, 'the waiter', { bg: C.ink2, size: 10, d: .9 })}
        ${flow('M216 148 C 236 148, 240 130, 256 130', { color: C.lilac, dur: 1.2, dots: 1, delay: 1.1 })}
        ${panel(254, 56, 98, 150, { fill: '#fff', stroke: C.lilac, r: 18, d: .7 })}
        ${at(284, 66, helm(C.lilac), { s: .85, d: .8 })}
        ${[0, 1, 2].map((i) => at(262 + (i % 2) * 44, 116 + Math.floor(i / 2) * 44, pod({ n: 1, colors: [C.sky], label: '' }), { s: .65, d: 1.2 + i * .15 })).join('')}
        ${pill(303, 222, 'the kitchen', { bg: C.lilac, size: 10, d: 1 })}
      `, { label: 'You hold a manifest file asking for three; kubectl carries it like a waiter to the cluster, which runs three pods' }),
    },
    {
      tag: 'Big idea',
      title: 'Four fields every manifest needs',
      body: `<ul><li><code>apiVersion</code>: which version of the Kubernetes API to use.</li><li><code>kind</code>: what kind of object: Pod, Service, Deployment…</li><li><code>metadata</code>: its name, and optionally its namespace and labels.</li><li><code>spec</code>: what you want it to be.</li></ul>
             <p>[[YAML|yaml]] uses indentation to show what belongs inside what, so spaces matter.</p>`,
      key: 'apiVersion, kind, metadata, spec.',
      scene: () => svg(`
        ${code(12, 14, 196, ['apiVersion: v1', 'kind: Pod', 'metadata:', '  name: nginx', 'spec:', '  containers:', '  - name: nginx', '    image: nginx:1.14.2', '    ports:', '    - containerPort: 80'], { size: 10.5, d: 0 })}
        ${brace(214, 26, 40, 'which API', C.sky, .4, 22)}
        ${brace(214, 44, 57, 'what kind', C.lilac, .6, 52)}
        ${brace(214, 61, 91, 'its name', '#E0A21E', .8, 84)}
        ${brace(214, 95, 192, 'what you want', '#12997B', 1)}
        ${at(274, 196, nimbus({ mood: 'happy' }), { s: .75, d: 1.3, anim: 'float' })}
      `, { label: 'A Pod manifest with brackets: apiVersion says which API, kind says what kind, metadata gives its name, spec says what you want' }),
    },
    {
      tag: 'Big idea',
      title: 'spec is a wish, status is reality',
      body: `<p>An object is a <b>record of intent</b>. The <code>spec</code> holds your <b>[[desired state|desired-state]]</b>; the <code>status</code> shows what is true right now, filled in by Kubernetes.</p>
             <p>Kubernetes keeps comparing the two. Ask for 3 [[replicas]]; if one fails, it starts a replacement.</p>`,
      key: 'Kubernetes keeps working to make status match spec.',
      scene: () => svg(`
        <g class="rise" style="--d:0s"><rect x="12" y="20" width="150" height="190" rx="18" fill="#fff" stroke="${C.lilac}" stroke-width="2"/><path d="M12 38 a18 18 0 0 1 18 -18 h114 a18 18 0 0 1 18 18 v12 h-150z" fill="${C.lilac}"/></g>
        ${mono(87, 43, 'spec: wanted', { size: 12, color: '#fff' })}
        ${mono(87, 84, 'replicas: 3', { size: 13, color: '#5638C9' })}
        ${[0, 1, 2].map((i) => at(24 + i * 44, 110, `<rect width="38" height="38" rx="13" fill="none" stroke="${C.lilac}" stroke-width="2" stroke-dasharray="4 4"/>`, { d: .3 + i * .1 })).join('')}
        ${txt(87, 186, 'you write this', { size: 10.5, color: C.muted, d: .5 })}
        <g class="rise" style="--d:.3s"><rect x="198" y="20" width="150" height="190" rx="18" fill="#fff" stroke="${C.sky}" stroke-width="2"/><path d="M198 38 a18 18 0 0 1 18 -18 h114 a18 18 0 0 1 18 18 v12 h-150z" fill="${C.sky}"/></g>
        ${mono(273, 43, 'status: now', { size: 12, color: '#fff' })}
        ${mono(273, 84, 'running: 2 → 3', { size: 12, color: '#2448B8' })}
        ${at(208, 110, pod({ n: 1, colors: [C.sky], label: '' }), { s: .6, d: .6 })}${at(252, 110, pod({ n: 1, colors: [C.sky], label: '' }), { s: .6, d: .7 })}
        ${at(296, 110, pod({ n: 1, colors: [C.mint], label: '' }), { s: .6, d: 1.4 })}${pill(315, 158, 'new', { bg: '#12997B', size: 9.5, d: 1.5 })}
        ${txt(273, 186, 'Kubernetes fills this in', { size: 10.5, color: C.muted, d: .8 })}
        ${flow('M164 128 H 196', { color: C.coral, dur: .9, dots: 1, delay: 1 })}
        ${pill(180, 236, 'compare, then fix', { bg: C.ink, size: 10.5, d: 1.2 })}
      `, { label: 'spec asks for 3 replicas; status shows 2 running, so Kubernetes starts a third pod to match' }),
    },
    {
      tag: 'Try it',
      title: 'From YAML to cluster',
      body: `<p>Step through the life of a Deployment manifest, the way you’d do it for real. Watch the file, the terminal and the cluster.</p>`,
      key: 'Edit the file, apply it, and the cluster follows.',
      mount(el) {
        let i = 0;
        const paint = widget(el, {
          view: '0 0 360 236', label: 'A manifest file, a terminal and a cluster, stepping through apply, get, edit, apply again and delete',
          controls: `<div class="w-row"><button class="w-pill" data-a="back">◀ Back</button><button class="w-pill" data-a="next">Next ▶</button><button class="w-pill" data-a="reset">Start over</button></div>`,
        }, (sv, ro) => {
          const s = STEPS[i];
          let o = `${STEPS.map((st, k) => `<circle cx="${180 - (STEPS.length - 1) * 9 + k * 18}" cy="8" r="4.5" fill="${k === i ? C.lilac : k < i ? C.lilac2 : '#DDE2F5'}"/>`).join('')}
            ${tx(180, 30, `${i + 1}. ${s.t}`, { size: 12.5, color: C.ink })}`;
          // the terminal, full width
          const lines = [...s.cmd, ...s.out];
          o += `<rect x="8" y="38" width="344" height="66" rx="12" fill="#161A36"/>`;
          if (!lines.length) o += mono(180, 74, '(nothing run yet)', { size: 10.5, color: '#8A92C8', weight: 700 });
          lines.forEach((l, k) => {
            const [t, c] = Array.isArray(l) ? l : [l, '#F4F6FF'];
            const p = t.startsWith('$ ');
            o += `${p ? mono(18, 56 + k * 15, '$', { size: 10.5, color: '#5BE3B5', anchor: 'start' }) : ''}${mono(p ? 28 : 18, 56 + k * 15, p ? t.slice(2) : t, { size: 10.5, color: c, anchor: 'start', weight: 700 })}`;
          });
          // the file
          o += `<rect x="8" y="110" width="112" height="120" rx="12" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>
            <rect x="8" y="110" width="112" height="22" rx="11" fill="${C.lilac2}"/>${mono(64, 125, 'nginx.yaml', { size: 10.5, color: '#5638C9', weight: 700 })}
            ${mono(16, 152, 'kind:', { size: 10.5, color: C.ink2, anchor: 'start', weight: 700 })}${mono(24, 167, 'Deployment', { size: 10.5, color: C.ink2, anchor: 'start', weight: 700 })}
            ${mono(16, 186, 'spec:', { size: 10.5, color: C.ink2, anchor: 'start', weight: 700 })}
            <rect x="18" y="193" width="94" height="18" rx="6" fill="${i === 3 ? C.sun2 : 'transparent'}"/>
            ${mono(24, 206, `replicas: ${s.file}`, { size: 10.5, color: i === 3 ? '#9A6A00' : C.ink2, anchor: 'start' })}`;
          // the cluster
          o += `<rect x="128" y="110" width="224" height="120" rx="16" fill="#fff" fill-opacity=".85" stroke="${C.sky}" stroke-width="1.8" stroke-dasharray="6 5"/>
            ${tx(140, 128, 'cluster', { size: 10.5, color: '#2448B8', anchor: 'start' })}`;
          if (s.cmd.length && s.cmd[0].includes('apply')) o += flow('M120 170 H 140', { color: C.lilac, dur: .8, dots: 1 });
          const total = s.pods + (s.ghost || 0);
          if (!total) o += tx(240, 178, s.gone ? 'deleted: nothing running' : 'empty', { size: 11, color: C.muted });
          for (let k = 0; k < total; k++) {
            const x = 240 - total * 21 + k * 42, ghost = k >= s.pods;
            o += ghost ? `<rect x="${x + 2}" y="150" width="36" height="36" rx="13" fill="none" stroke="#E0A21E" stroke-width="2" stroke-dasharray="4 4"/>${tx(x + 20, 204, 'wanted', { size: 10.5, color: '#9A6A00' })}`
              : `<g transform="translate(${x} 146) scale(.68)" ${s.starting ? 'opacity=".55"' : ''}>${pod({ n: 1, colors: [k >= 3 ? C.mint : C.sky], label: '' })}</g>`;
          }
          sv.innerHTML = o;
          ro.innerHTML = i === STEPS.length - 1 ? note(s.msg) : i === 3 ? bad(s.msg) : good(s.msg);
          el.querySelector('[data-a="back"]').disabled = i === 0;
          el.querySelector('[data-a="next"]').disabled = i === STEPS.length - 1;
        });
        el.onclick = (e) => {
          const b = e.target.closest('[data-a]'); if (!b) return;
          if (b.dataset.a === 'next') i = Math.min(STEPS.length - 1, i + 1);
          if (b.dataset.a === 'back') i = Math.max(0, i - 1);
          if (b.dataset.a === 'reset') i = 0;
          paint();
        };
      },
    },
    {
      tag: 'Fact',
      title: 'Four commands you’ll type daily',
      body: `<ul><li><code>kubectl get pods</code>: list things, one line each.</li><li><code>kubectl describe pod my-pod</code>: every detail about one thing.</li><li><code>kubectl logs my-pod</code>: what the app printed.</li><li><code>kubectl delete -f pod.yaml</code>: remove what a file describes.</li></ul>`,
      key: 'get, describe, logs, delete.',
      scene: () => svg(`
        ${at(10, 10, terminal(['$ kubectl get pods', ['  # list them', '#8A92C8'], '$ kubectl describe pod my-pod', ['  # all the details of one', '#8A92C8'], '$ kubectl logs my-pod', ['  # what the app printed', '#8A92C8'], '$ kubectl delete -f pod.yaml', ['  # remove what the file describes', '#8A92C8']], { w: 340, h: 172, size: 11 }), { anim: 'rise' })}
        ${[['get', C.sky], ['describe', C.lilac], ['logs', '#E0A21E'], ['delete', C.coral]].map(([w, c], i) => pill(50 + i * 87, 214, w, { bg: c, size: 11.5, d: 3 + i * .15 })).join('')}
      `, { label: 'Terminal with four commands: kubectl get pods lists them, describe shows all the details of one, logs shows what the app printed, delete removes what a file describes' }),
    },
    {
      tag: 'Big idea',
      title: 'Ordering vs. describing',
      body: `<p><b>[[Imperative|imperative]]</b>: you give an order, such as <code>kubectl create deployment nginx --image nginx</code>. Quick for trying things, but it leaves no record of how you got here.</p>
             <p><b>[[Declarative|declarative]]</b>: you keep files describing the end result and run <code>kubectl apply -f</code> on them. Files can live in Git, be reviewed and be reused.</p>`,
      key: 'Commands for quick tries; files with apply for real work.',
      scene: () => {
        const side = (x, title, col, cmd, lines, icon, d) => `<g class="rise" style="--d:${d}s"><rect x="${x}" y="14" width="164" height="232" rx="18" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/>
            <path d="M${x} 32 a18 18 0 0 1 18 -18 h128 a18 18 0 0 1 18 18 v14 h-164z" fill="${col}"/></g>
          ${txt(x + 82, 38, title, { size: 12.5, color: '#fff', d })}
          <g class="fadein" style="--d:${d + .3}s"><rect x="${x + 4}" y="58" width="156" height="40" rx="10" fill="${C.ink}"/>
          ${cmd.map((c, k) => mono(x + 10, 74 + k * 14, c, { size: 9.5, color: '#DCE2FF', anchor: 'start', weight: 700 })).join('')}</g>
          ${icon}
          ${lines.map((l, k) => txt(x + 82, 210 + k * 16, l, { size: 10.5, color: C.ink2, d: d + .6 })).join('')}`;
        return svg(`
          ${side(12, 'Imperative', C.coral, ['kubectl create deployment', '  nginx --image nginx'], ['one action, right now', 'no record of how'], `${at(84, 114, person({ color: C.coral, hair: '#4A2E22' }), { s: 1.3, d: .6 })}${bubble(18, 108, ['do this!'], { w: 56, size: 9.5, tail: 'r', d: .8 })}`, .1)}
          ${side(184, 'Declarative', '#12997B', ['kubectl apply -f configs/'], ['describe the result', 'files in Git, reviewed'], `${[0, 1, 2].map((k) => at(214 + k * 36, 118 - k * 4, doc({ lines: 4, accent: C.mint }), { s: .95, d: .7 + k * .1 })).join('')}${at(322, 108, check(), { s: .8, d: 1.1 })}`, .3)}
        `, { label: 'Imperative: a person orders kubectl create deployment nginx, one action with no record. Declarative: kubectl apply on a folder of files kept in Git' });
      },
    },
    {
      tag: 'Careful',
      title: 'Pick one way per object',
      body: `<p>Say your team applies <code>web.yaml</code> from Git with 3 replicas, and someone also runs <code>kubectl scale --replicas=5</code> by hand. Now the file and the cluster disagree.</p>
             <p>The Kubernetes docs warn: manage each object with <b>only one technique</b>. Mixing them gives undefined behaviour.</p>`,
      key: 'Files or commands, not both, for the same object.',
      scene: () => svg(`
        ${at(18, 30, doc({ lines: 4, accent: C.mint, label: 'web.yaml' }), { s: 1.4, d: 0 })}
        ${pill(46, 118, 'replicas: 3', { bg: '#12997B', size: 10.5, d: .2 })}
        ${at(234, 14, terminal(['$ kubectl scale \\', '  --replicas=5 \\', '  deployment/web'], { w: 116, h: 84, size: 9.5, cursor: false, title: '' }), { d: .3, anim: 'rise' })}
        ${flow('M80 132 C 100 170, 130 180, 150 186', { color: C.mint, dur: 1.2, dots: 1, delay: .8 })}
        ${flow('M290 104 C 280 150, 240 176, 214 186', { color: C.coral, dur: 1.2, dots: 1, delay: 1 })}
        ${panel(118, 168, 126, 78, { fill: '#fff', stroke: C.sky, r: 18, d: .5 })}
        ${[0, 1, 2, 3, 4].map((k) => at(126 + k * 23, 196, pod({ n: 1, colors: [k > 2 ? C.coral : C.sky], label: '' }), { s: .36, d: .7 + k * .1 })).join('')}
        ${txt(181, 186, 'live: 5', { size: 10.5, color: '#2448B8', d: .6 })}
        ${bubble(102, 86, ['3 or 5?'], { w: 70, tail: 'bl', d: 1.3 })}
        ${at(190, 66, nimbus({ mood: 'worried' }), { s: .6, d: 1.4 })}
      `, { label: 'A file in Git says 3 replicas while a manual kubectl scale command sets 5; the live cluster runs 5 and the two disagree' }),
    },
    {
      tag: 'Recap',
      title: 'Write it down, apply it',
      body: `<ul><li><b>kubectl</b> is the tool that talks to the cluster.</li><li>A <b>manifest</b> needs <code>apiVersion</code>, <code>kind</code>, <code>metadata</code> and <code>spec</code>.</li><li><code>spec</code> is what you want; Kubernetes makes the live state match.</li><li><code>get</code>, <code>describe</code>, <code>logs</code>, <code>delete</code> for everyday work.</li><li>Prefer <b>declarative</b> files with <code>kubectl apply</code>, and stick to one way per object.</li></ul>`,
      scene: () => svg(`${ground(232)}
        ${at(18, 120, doc({ lines: 4, accent: C.lilac, label: 'app.yaml' }), { s: 1.4, d: 0 })}
        ${flow('M84 160 H 130', { color: C.lilac, dur: 1, dots: 1, delay: .5 })}
        ${at(130, 132, `<rect width="100" height="52" rx="16" fill="${C.ink}"/>${mono(50, 24, 'kubectl', { size: 12, color: '#5BE3B5' })}${mono(50, 40, 'apply -f', { size: 10, color: '#A9B2E6', weight: 700 })}`, { d: .3 })}
        ${flow('M230 160 H 252', { color: C.lilac, dur: .8, dots: 1, delay: .8 })}
        ${at(236, 168, ship({ cargo: [C.sky, C.mint, C.lilac] }), { s: .95, d: .6 })}
        ${at(276, 104, helm(C.lilac), { s: .9, d: .7 })}
        ${pill(70, 40, 'apiVersion', { bg: C.sky, size: 10.5, d: 1 })}${pill(164, 40, 'kind', { bg: C.lilac, size: 10.5, d: 1.1 })}${pill(232, 40, 'metadata', { bg: '#E0A21E', size: 10.5, d: 1.2 })}${pill(306, 40, 'spec', { bg: '#12997B', size: 10.5, d: 1.3 })}
        ${pill(180, 80, 'desired state → live state', { bg: C.ink, size: 10.5, d: 1.4 })}
      `, { label: 'Recap: a YAML manifest goes through kubectl apply to the cluster, which makes the live state match apiVersion, kind, metadata and spec' }),
    },
  ],
  quiz: [
    { q: 'Which field in a manifest says whether you are making a Pod, a Service or a Deployment?', options: ['metadata', 'kind', 'apiVersion', 'spec'], answer: 1, why: '<code>kind</code> names the type of object. <code>metadata</code> holds its name, and <code>spec</code> what you want.' },
    { q: 'You change <code>replicas: 3</code> to <code>5</code> in your file and run <code>kubectl apply -f</code> again. What happens?', options: ['A second Deployment is created next to it', 'Nothing: apply only creates new objects', 'All old pods are deleted first, then 5 start', 'The existing Deployment is updated to 5'], answer: 3, why: '<code>kubectl apply</code> creates objects that don’t exist and updates ones that do, to match the file.' },
    { q: 'A Deployment’s spec asks for 3 replicas. One pod’s node fails. What does Kubernetes do?', options: ['It changes the spec to 2 replicas', 'It waits for you to run apply again', 'It starts a replacement pod', 'It deletes the whole Deployment'], answer: 2, why: 'Kubernetes keeps comparing status with the [[desired state|desired-state]] in the spec, and fixes the difference.' },
    { q: 'Your team applies files from Git, but a teammate keeps changing the same Deployment with one-off commands. What’s the risk?', options: ['The file and the cluster drift, with undefined results', 'None: both ways change the same object', 'kubectl refuses commands for objects from Git', 'Git notices and fixes the cluster by itself'], answer: 0, why: 'The docs say to manage each object with one technique only. Mixing [[imperative]] and [[declarative]] gives undefined behaviour.' },
  ],
  recap: '<b>kubectl</b> sends <b>YAML manifests</b> (with <b>apiVersion</b>, <b>kind</b>, <b>metadata</b> and <b>spec</b>) to the cluster. The cluster keeps the live state matching the <b>desired state</b>. Use <code>get</code>, <code>describe</code>, <code>logs</code> and <code>delete</code> daily, and prefer <b>declarative</b> <code>kubectl apply</code>.',
  sources: [
    { label: 'Kubernetes docs: Objects In Kubernetes', url: 'https://kubernetes.io/docs/concepts/overview/working-with-objects/' },
    { label: 'Kubernetes docs: Kubernetes Object Management', url: 'https://kubernetes.io/docs/concepts/overview/working-with-objects/object-management/' },
    { label: 'Kubernetes docs: Declarative Management of Kubernetes Objects Using Configuration Files', url: 'https://kubernetes.io/docs/tasks/manage-kubernetes-objects/declarative-config/' },
    { label: 'Kubernetes docs: kubectl Quick Reference', url: 'https://kubernetes.io/docs/reference/kubectl/quick-reference/' },
    { label: 'Kubernetes docs: Deployments', url: 'https://kubernetes.io/docs/concepts/workloads/controllers/deployment/' },
  ],
};
