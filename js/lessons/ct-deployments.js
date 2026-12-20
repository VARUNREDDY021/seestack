import { svg, at, C, person, check, cross, flow, pill, txt, bubble } from '../art.js';
import { container, pod, ship, helm, terminal, doc } from '../art2.js';
import { tone } from '../light.js';
import { tx, code, widget, good, bad, note } from '../kit.js';

/** Straight arrow with a head. */
const arrow = (x1, y1, x2, y2, c = C.ink2, d = 0, w = 2.6) => {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
  const bx = x2 - ux * 10, by = y2 - uy * 10;
  return `<g class="fadein" style="--d:${d}s"><path d="M${x1} ${y1} L${bx.toFixed(1)} ${by.toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>
    <path d="M${x2} ${y2} L${(bx - uy * 5.5).toFixed(1)} ${(by + ux * 5.5).toFixed(1)} L${(bx + uy * 5.5).toFixed(1)} ${(by - ux * 5.5).toFixed(1)}z" fill="${c}" data-flat=""/></g>`;
};

/** Small pod chip with a name, ~92 x 28. */
const chip = (name, col = C.mint, faded = false) => `<rect width="92" height="28" rx="14" fill="${faded ? '#FFFFFF' : col}" ${faded ? `stroke="${C.coral}" stroke-width="1.8" stroke-dasharray="4 3"` : ''}/>
  <rect x="7" y="7" width="18" height="14" rx="3" fill="${faded ? '#E2E5F6' : '#FFFFFF'}" opacity="${faded ? 1 : .85}"/>${tx(56, 18.5, name, { size: 10.5, color: faded ? C.muted : '#fff' })}`;

/** One frame of the "control loop" film strip. */
const frame = (x, title, pods, col, d) => `<g transform="translate(${x} 50)"><g class="rise" style="--d:${d}s">
  <rect width="104" height="150" rx="18" fill="#FFFFFF" stroke="#D5DCF7" stroke-width="1.6"/>
  <path d="M0 18 a18 18 0 0 1 18 -18 h68 a18 18 0 0 1 18 18 v8 h-104z" fill="${col}"/>${tx(52, 19, title, { size: 11, color: '#fff' })}
  ${pods.map((p, i) => `<g transform="translate(6 ${38 + i * 34})">${chip(p[0], p[1], p[2])}</g>`).join('')}</g></g>`;

const SUFFIX = 'bcdfghjklmnpqrstvwxz2456789'; // the letters Kubernetes uses for generated names
const rnd = () => [...Array(5)].map(() => SUFFIX[Math.floor(Math.random() * SUFFIX.length)]).join('');

export default {
  id: 'ct-deployments',
  title: 'Deployments and ReplicaSets',
  steps: [
    {
      tag: 'Story',
      title: 'Always three ferries',
      body: `<p>A ferry company promises: <b>three ferries</b> on the route, all day. When one breaks down, the harbour doesn’t send a repair crew to sea. It sends <b>a fresh ferry</b> from the dock.</p>
             <p>Kubernetes keeps your app running the same way: a fixed number of identical pods, and a replacement for any that disappears.</p>`,
      key: 'Promise a number of copies; replace any that go missing.',
      scene: () => svg(`
        <path d="M0 150 Q45 144 90 150 T180 150 T270 150 T360 150 V260 H0z" fill="#BCD0FF" data-flat=""/>
        <path d="M0 168 Q45 162 90 168 T180 168 T270 168 T360 168 V260 H0z" fill="#A9C0FB" opacity=".75" data-flat=""/>
        <path d="M20 200 C 110 170, 250 170, 340 200" stroke="#fff" stroke-width="2" stroke-dasharray="6 7" fill="none" opacity=".9"/>
        ${at(18, 114, ship({ cargo: [C.sky, C.sky, C.sky] }), { s: .62, d: .1 })}
        ${at(132, 112, ship({ cargo: [C.sky, C.sky, C.sky] }), { s: .62, d: .25 })}
        <g opacity=".45">${at(250, 118, ship({ cargo: [C.muted, C.muted, C.muted], color: C.muted }), { s: .62, d: .4 })}</g>
        ${at(286, 96, cross(), { s: .85, d: .8 })}
        ${at(206, 182, ship({ cargo: [C.mint, C.mint, C.mint] }), { s: .62, d: 1.1, anim: 'rise' })}
        ${pill(150, 228, 'fresh ferry', { bg: C.mint, size: 10.5, d: 1.3 })}
        ${pill(180, 26, 'promise: 3 on the route', { bg: C.ink, size: 11, d: .5 })}
        ${at(36, 34, helm(C.sky), { s: .7, d: .6 })}
      `, { label: 'Three ferries on a route; one has broken down and a fresh ferry sails out to take its place' }),
    },
    {
      tag: 'Big idea',
      title: 'ReplicaSet: keep N copies',
      body: `<p>A <b>[[ReplicaSet|replicaset]]</b> keeps a stable number of identical pods running. It has three parts:</p>
             <ul><li>a <b>[[replica|replicas]] count</b>: how many copies,</li><li>a <b>pod template</b>: the recipe for each copy,</li><li>a <b>selector</b>: a label (like <code>app: nginx</code>) that tells it which pods are its own.</li></ul>`,
      key: 'Count + template + selector.',
      scene: () => svg(`
        <g class="rise" style="--d:.1s"><rect x="16" y="56" width="112" height="146" rx="18" fill="${C.lilac2}" stroke="${C.lilac}" stroke-width="1.8"/></g>
        ${at(48, 74, doc({ accent: C.lilac, lines: 4 }), { s: 1.1, d: .2 })}
        ${txt(72, 152, 'pod template', { size: 11, color: tone(C.lilac, -18), d: .3 })}
        ${pill(72, 178, 'replicas: 3', { bg: C.lilac, size: 11, d: .4 })}
        ${[0, 1, 2].map((i) => `${flow(`M130 128 C 160 128, 166 ${58 + i * 70}, 196 ${58 + i * 70}`, { color: C.lilac, dur: 1.2, dots: 1, delay: .6 + i * .2 })}
          ${at(200, 30 + i * 70, pod({ n: 1, colors: [C.sky], label: 'pod' }), { d: .8 + i * .2 })}
          ${pill(296, 59 + i * 70, 'app: nginx', { bg: C.sun, fg: C.ink, size: 10, d: 1 + i * .2 })}`).join('')}
        ${txt(262, 250, 'selector finds this label', { size: 10, color: C.muted, d: 1.5 })}
        ${txt(72, 36, 'ReplicaSet', { size: 14, color: C.ink, d: 0, head: true })}
      `, { label: 'A ReplicaSet card with a pod template and replicas 3 stamps out three identical pods, each labelled app: nginx' }),
    },
    {
      tag: 'Big idea',
      title: 'Deployment: the boss of ReplicaSets',
      body: `<p>You rarely create a ReplicaSet yourself. You create a <b>[[Deployment|k8s-deployment]]</b>, and it creates the ReplicaSet for you.</p>
             <p>The Deployment adds safe <b>updates</b>: when you change the app version, it makes a new ReplicaSet and moves pods over gradually. The names show the family tree.</p>`,
      key: 'Deployment → ReplicaSet → Pods.',
      scene: () => svg(`
        <g class="rise" style="--d:.1s"><rect x="80" y="16" width="200" height="44" rx="16" fill="${C.sky}"/></g>
        ${txt(180, 35, 'Deployment', { size: 12, color: '#fff', d: .15, head: true })}${txt(180, 51, 'nginx-deployment', { size: 10, color: '#E4ECFF', d: .2 })}
        ${arrow(180, 62, 180, 88, C.ink2, .4)}
        <g class="rise" style="--d:.5s"><rect x="56" y="90" width="248" height="44" rx="16" fill="${C.lilac}"/></g>
        ${txt(180, 109, 'ReplicaSet', { size: 12, color: '#fff', d: .55, head: true })}${txt(180, 125, 'nginx-deployment-75675f5897', { size: 10, color: '#ECE6FF', d: .6 })}
        ${[0, 1, 2].map((i) => arrow(180, 136, 66 + i * 114, 168, C.ink2, .8 + i * .1, 2)).join('')}
        ${['7ci7o', 'kzszj', 'qqcnn'].map((s, i) => `${at(18 + i * 114, 172, pod({ n: 1, colors: [C.mint], label: '' }), { d: 1 + i * .15 })}
          ${txt(48 + i * 114, 246, `…-${s}`, { size: 10.5, color: C.ink2, d: 1.1 + i * .15 })}`).join('')}
      `, { label: 'A family tree: Deployment nginx-deployment creates ReplicaSet nginx-deployment-75675f5897, which creates three pods whose names end in 7ci7o, kzszj and qqcnn' }),
    },
    {
      tag: 'Fact',
      title: 'A Deployment, written down',
      body: `<p>This is the example from the Kubernetes docs, a little shortened. It asks for <b>3 replicas</b> of an <code>nginx</code> pod.</p>
             <p>The <b>selector</b> must match the <b>labels</b> in the template, so the ReplicaSet can find its pods. Send it with <code>kubectl apply -f nginx-deployment.yaml</code>.</p>`,
      key: 'replicas, selector, template: the three parts again.',
      scene: () => svg(`
        ${code(12, 14, 206, [['apiVersion: apps/v1', '#9FB2FF'], ['kind: Deployment', '#9FB2FF'], ['metadata:', '#DCE2FF'], ['  name: nginx-deployment', '#DCE2FF'], ['spec:', '#DCE2FF'], ['  replicas: 3', '#FFD36B'], ['  selector:', '#FF9C8A'], ['    matchLabels:', '#FF9C8A'], ['      app: nginx', '#FF9C8A'], ['  template:', '#5BE3B5'], ['    metadata:', '#5BE3B5'], ['      labels:', '#5BE3B5'], ['        app: nginx', '#5BE3B5']], { size: 9.5, d: .1 })}
        ${pill(290, 101, 'how many', { bg: C.sun, fg: C.ink, size: 10.5, d: .5 })}${arrow(254, 101, 224, 101, C.sun, .5, 2)}
        ${pill(290, 149, 'which pods', { bg: C.coral, size: 10.5, d: .7 })}${arrow(250, 149, 224, 149, C.coral, .7, 2)}
        ${pill(290, 213, 'the recipe', { bg: C.mint, size: 10.5, d: .9 })}${arrow(250, 213, 224, 213, C.mint, .9, 2)}
        ${txt(290, 238, '(continues: containers)', { size: 9.5, color: C.muted, d: 1 })}
        ${txt(290, 185, 'these must match', { size: 9.5, color: C.ink2, d: 1.1 })}
      `, { label: 'A shortened Deployment YAML with replicas 3, a selector for app nginx and a pod template labelled app nginx, with callouts: how many, which pods, the recipe' }),
    },
    {
      tag: 'Big idea',
      title: 'The loop that never sleeps',
      body: `<p>A <b>[[control loop|control-loop]]</b> watches the ReplicaSet all the time. It counts the pods that match the selector and compares that with the wanted number.</p>
             <p>Too few? It creates pods from the template. Too many? It deletes some. Nobody has to tell it.</p>`,
      key: 'Count, compare, fix. Again and again.',
      scene: () => svg(`
        ${txt(180, 30, 'wanted: 3', { size: 13, color: C.ink, d: 0, head: true })}
        ${frame(14, '3 running', [['…-7ci7o', C.mint], ['…-kzszj', C.mint], ['…-qqcnn', C.mint]], C.mint, .1)}
        ${arrow(122, 125, 132, 125, C.ink2, .5)}
        ${frame(128, '2 running', [['…-7ci7o', C.mint], ['deleted', C.coral, true], ['…-qqcnn', C.mint]], C.coral, .6)}
        ${arrow(236, 125, 246, 125, C.ink2, 1)}
        ${frame(242, '3 again', [['…-7ci7o', C.mint], ['…-x8m2p', C.sky], ['…-qqcnn', C.mint]], C.mint, 1.1)}
        ${pill(294, 222, 'new pod, new name', { bg: C.sky, size: 10, d: 1.4 })}${pill(180, 222, 'too few!', { bg: C.coral, size: 10, d: .9 })}
      `, { label: 'Three frames: 3 pods running; one is deleted so 2 are running; a new pod with a new name brings it back to 3' }),
    },
    {
      tag: 'Try it',
      title: 'Delete pods, watch them return',
      body: `<p>This Deployment wants <b>3 replicas</b>. <b>Tap any pod</b> to delete it, or delete them all. Then change the number of replicas.</p>`,
      key: 'Deleted pods come back with new names, because the count is what matters.',
      mount(el) {
        let want = 3, last = 0, timer = 0;
        let pods = [['7ci7o', 0], ['kzszj', 1], ['qqcnn', 2]].map(([name, node]) => ({ name, node, slot: 0, st: 'run', t: 0 }));
        const live = () => pods.filter((p) => p.st !== 'term');
        const free = (n) => [0, 1, 2].find((k) => !pods.some((p) => p.node === n && p.slot === k));
        const reconcile = (now) => {
          const alive = live();
          if (alive.length > want) alive.slice(want).forEach((p) => { p.st = 'term'; p.t = now; });
          for (let i = alive.length; i < want; i++) {
            const load = [0, 1, 2].map((n) => [n, pods.filter((p) => p.node === n).length]).filter(([n]) => free(n) !== undefined).sort((a, b) => a[1] - b[1]);
            if (!load.length) break;
            const n = load[0][0];
            pods.push({ name: rnd(), node: n, slot: free(n), st: 'new', t: now });
          }
        };
        const paint = widget(el, {
          view: '0 0 360 190', label: 'Three nodes holding the pods of a Deployment; tap a pod to delete it and watch a replacement appear',
          controls: `<div class="w-row"><button class="w-pill" data-a="all">Delete all pods</button><button class="w-pill" data-a="-" aria-label="Fewer replicas">− replica</button><button class="w-pill" data-a="+" aria-label="More replicas">+ replica</button></div>`,
        }, (sv, ro) => {
          const alive = live(), running = pods.filter((p) => p.st === 'run').length;
          let o = `<rect x="12" y="8" width="336" height="32" rx="16" fill="#FFFFFF" stroke="#D5DCF7" stroke-width="1.4"/>
            ${tx(28, 29, 'nginx-deployment', { size: 11.5, anchor: 'start', color: C.ink })}
            <rect x="160" y="13" width="84" height="22" rx="11" fill="${C.sky}"/>${tx(202, 28.5, `replicas: ${want}`, { size: 11, color: '#fff' })}
            <rect x="250" y="13" width="92" height="22" rx="11" fill="${running === want && alive.length === want ? C.mint : C.coral}"/>${tx(296, 28.5, `running: ${running}`, { size: 11, color: '#fff' })}`;
          [0, 1, 2].forEach((n) => {
            const x = 12 + n * 114;
            o += `<rect x="${x}" y="50" width="108" height="134" rx="16" fill="#F4F6FF" stroke="#D5DCF7" stroke-width="1.4"/>${tx(x + 54, 66, `node ${n + 1}`, { size: 10.5, color: C.muted })}`;
          });
          pods.forEach((p) => {
            const x = 12 + p.node * 114 + 8, y = 76 + p.slot * 35;
            const col = p.st === 'new' ? C.sun : C.mint;
            o += `<g data-pod="${p.name}" style="cursor:${p.st === 'term' ? 'default' : 'pointer'}" opacity="${p.st === 'term' ? .55 : 1}"><g transform="translate(${x} ${y})">${chip(p.st === 'term' ? 'deleting' : `…-${p.name}`, col, p.st === 'term')}</g></g>`;
            if (p.st === 'new') o += `<rect x="${x + 56}" y="${y - 7}" width="40" height="14" rx="7" fill="${C.ink}"/>${tx(x + 76, y + 3.5, 'new', { size: 10.5, color: '#fff' })}`;
          });
          sv.innerHTML = o;
          const deleting = pods.some((p) => p.st === 'term'), starting = pods.some((p) => p.st === 'new');
          if (!deleting && !starting && alive.length === want) ro.innerHTML = good(`ReplicaSet happy: ${want} of ${want} running`) + note('Tap a pod to delete it');
          else if (alive.length < want) ro.innerHTML = bad(`ReplicaSet counts ${alive.length}, wants ${want}`) + note('creating pods…');
          else if (starting) ro.innerHTML = note(`Starting ${pods.filter((p) => p.st === 'new').length} new pod(s)…`);
          else ro.innerHTML = note('Removing extra pods…');
        });
        const tick = () => {
          clearTimeout(timer);
          if (!el.isConnected) return;
          const now = Date.now();
          pods = pods.filter((p) => !(p.st === 'term' && now - p.t > 900));
          pods.forEach((p) => { if (p.st === 'new' && now - p.t > 1100) p.st = 'run'; });
          if (now - last > 600) reconcile(now);
          paint();
          const busy = pods.some((p) => p.st !== 'run') || live().length !== want;
          if (busy) timer = setTimeout(tick, 150);
        };
        el.onclick = (e) => {
          const g = e.target.closest('[data-pod]'), a = e.target.closest('[data-a]');
          const now = Date.now();
          if (g) {
            const p = pods.find((q) => q.name === g.dataset.pod);
            if (!p || p.st === 'term') return;
            p.st = 'term'; p.t = now; last = now;
          } else if (a) {
            if (a.dataset.a === 'all') { pods.forEach((p) => { if (p.st !== 'term') { p.st = 'term'; p.t = now; } }); last = now; }
            if (a.dataset.a === '+') want = Math.min(6, want + 1);
            if (a.dataset.a === '-') want = Math.max(1, want - 1);
          } else return;
          tick();
        };
      },
    },
    {
      tag: 'Fact',
      title: 'Scaling: change one number',
      body: `<p>Need more copies for a busy day? Change <code>replicas</code> in the file and apply it again, or run:</p>
             <p><code>kubectl scale deployment/nginx-deployment --replicas=10</code></p>
             <p>The ReplicaSet sees 3 where it wants 10, and creates 7 more pods.</p>`,
      key: 'More copies = a bigger number. The loop does the rest.',
      scene: () => svg(`
        ${at(12, 14, terminal(['$ kubectl scale deployment/nginx-deployment \\', '    --replicas=10', ['deployment.apps/nginx-deployment scaled', '#5BE3B5']], { w: 336, h: 84, size: 9.5 }), { d: .1 })}
        ${[...Array(10)].map((_, i) => at(22 + (i % 5) * 66, 112 + Math.floor(i / 5) * 66, pod({ n: 1, colors: [i < 3 ? C.mint : C.sky], label: '' }), { s: .88, d: i < 3 ? .3 : .9 + (i - 3) * .1 })).join('')}
        ${pill(84, 248, '3 already running', { bg: C.mint, size: 10, d: .5 })}${pill(260, 248, '7 new pods', { bg: C.sky, size: 10, d: 1.6 })}
      `, { label: 'A terminal scales nginx-deployment to 10 replicas; 3 existing pods are joined by 7 new ones' }),
    },
    {
      tag: 'Careful',
      title: 'Change the Deployment, not its pods',
      body: `<p>Deleting a pod to “stop” an app doesn’t work: the ReplicaSet makes a new one. Editing a ReplicaSet that a Deployment owns doesn’t stick either.</p>
             <p>Always change the <b>Deployment</b>: its replica count, its image, its template. When you change the template, Kubernetes <b>replaces</b> the pods instead of editing them.</p>`,
      key: 'Steer from the top: edit the Deployment.',
      scene: () => svg(`
        <g class="rise" style="--d:.1s"><rect x="12" y="16" width="164" height="224" rx="18" fill="#FFFFFF" stroke="#D5DCF7" stroke-width="1.6"/></g>
        <g class="rise" style="--d:.3s"><rect x="184" y="16" width="164" height="224" rx="18" fill="#FFFFFF" stroke="${C.mint}" stroke-width="2.2"/></g>
        ${at(28, 66, person({ color: C.coral }), { s: 1.05, d: .3 })}
        ${bubble(64, 34, ['delete pod!'], { w: 96, tail: 'bl', d: .5 })}
        ${at(84, 104, pod({ n: 1, colors: [C.sky], label: '' }), { s: .85, d: .6 })}
        <path d="M110 160 C 80 200, 40 190, 52 164" stroke="${C.coral}" stroke-width="2.6" fill="none" stroke-dasharray="5 4" class="dash"/>
        ${txt(94, 206, 'it comes back', { size: 11, color: C.coral, d: .9 })}${at(128, 94, cross(), { d: 1 })}
        <g class="rise" style="--d:.6s"><rect x="204" y="44" width="124" height="38" rx="14" fill="${C.sky}"/></g>
        ${txt(266, 68, 'Deployment', { size: 12, color: '#fff', d: .65 })}
        ${pill(266, 104, 'replicas: 0', { bg: C.sun, fg: C.ink, size: 10.5, d: .9 })}
        ${pill(266, 134, 'new image', { bg: C.lilac, size: 10.5, d: 1 })}
        ${txt(266, 206, 'edit this instead', { size: 11, color: tone(C.mint, -20), d: 1.1 })}${at(255, 160, check(), { d: 1.3 })}
      `, { label: 'Left: someone deletes a pod and it comes straight back. Right: edit the Deployment (replicas, image) instead' }),
    },
    {
      tag: 'Recap',
      title: 'A promise kept automatically',
      body: `<ul><li>A <b>ReplicaSet</b> keeps a set number of identical pods running.</li><li>A <b>Deployment</b> manages ReplicaSets and handles updates. Use it for your apps.</li><li>A <b>control loop</b> counts pods and replaces any that disappear.</li><li>Scale by changing <b>replicas</b>.</li></ul>`,
      scene: () => svg(`
        <circle cx="180" cy="124" r="98" fill="none" stroke="#D5DCF7" stroke-width="10" class="fadein" style="--d:0s"/>
        ${flow('M180 26 A98 98 0 1 1 179.9 26', { color: C.sky, dur: 5, dots: 4, delay: .5 })}
        <g class="pop" style="--d:.1s"><rect x="120" y="98" width="120" height="52" rx="18" fill="${C.sky}"/></g>
        ${txt(180, 122, 'Deployment', { size: 13, color: '#fff', d: .2, head: true })}${txt(180, 139, 'replicas: 3', { size: 10.5, color: '#E4ECFF', d: .25 })}
        ${[[150, 6], [266, 172], [34, 172]].map(([x, y], i) => at(x, y, pod({ n: 1, colors: [C.mint], label: '' }), { d: .5 + i * .2 })).join('')}
        ${pill(310, 40, 'self-healing', { bg: C.mint, size: 10.5, d: 1.2 })}${pill(52, 40, 'scales on demand', { bg: C.lilac, size: 10.5, d: 1.3 })}
      `, { label: 'Recap: a Deployment with 3 replicas in the centre of a loop, with three pods around it' }),
    },
  ],
  quiz: [
    { q: 'A Deployment wants 4 replicas. You delete 2 of its pods. A few seconds later, how many are running?', options: ['2', '6', '4', '0'], answer: 2, why: 'The ReplicaSet counts 2, wants 4, and creates 2 new pods from the template.' },
    { q: 'What does the selector in a ReplicaSet do?', options: ['Picks which node runs each pod', 'Chooses the image version', 'Finds the pods that belong to it, by their labels', 'Selects which user may change it'], answer: 2, why: 'The selector matches labels like <code>app: nginx</code>, so the [[ReplicaSet|replicaset]] knows which pods to count.' },
    { q: 'You want your app to stop for a while. What is the right move?', options: ['Scale the Deployment to 0 replicas', 'Delete each pod by hand', 'Delete the ReplicaSet but keep the Deployment', 'Turn off one node'], answer: 0, why: 'Deleted pods come back. Change the [[Deployment|k8s-deployment]] instead, for example to 0 replicas.' },
    { q: 'Which object should you normally create to run an app?', options: ['A bare Pod', 'A ReplicaSet', 'An etcd entry', 'A Deployment'], answer: 3, why: 'A Deployment creates and manages the ReplicaSet for you, and adds safe updates.' },
  ],
  recap: 'A <b>Deployment</b> manages a <b>ReplicaSet</b>, which keeps a set number of identical <b>pods</b> (<b>replicas</b>) running. A <b>control loop</b> replaces deleted pods with new ones, and you scale by changing one number.',
  sources: [
    { label: 'Kubernetes docs: Deployments', url: 'https://kubernetes.io/docs/concepts/workloads/controllers/deployment/' },
    { label: 'Kubernetes docs: ReplicaSet', url: 'https://kubernetes.io/docs/concepts/workloads/controllers/replicaset/' },
    { label: 'Kubernetes docs: Controllers', url: 'https://kubernetes.io/docs/concepts/architecture/controller/' },
    { label: 'Kubernetes docs: Pods (pods and controllers)', url: 'https://kubernetes.io/docs/concepts/workloads/pods/' },
  ],
};
