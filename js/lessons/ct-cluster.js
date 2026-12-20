import { svg, at, C, server, office, db, gear, check, cross, flow, pill, txt, bubble, tile } from '../art.js';
import { container, pod, ship, helm, robot, terminal } from '../art2.js';
import { tone } from '../light.js';
import { tx, area, widget, good, note } from '../kit.js';

/** Sea from y down, with a quay on the left that ends at x = q. */
const harbour = (y, q) => `<g aria-hidden="true"><path d="M0 ${y} Q45 ${y - 6} 90 ${y} T180 ${y} T270 ${y} T360 ${y} V260 H0z" fill="#BCD0FF" data-flat=""/>
  <path d="M0 ${y + 18} Q45 ${y + 12} 90 ${y + 18} T180 ${y + 18} T270 ${y + 18} T360 ${y + 18} V260 H0z" fill="#A9C0FB" opacity=".75" data-flat=""/>
  <path d="M0 ${y - 22} H${q - 10} Q${q} ${y - 22} ${q} ${y - 12} V260 H0z" fill="#DCE4FA" data-flat=""/><path d="M0 ${y - 22} H${q - 10} Q${q} ${y - 22} ${q} ${y - 12}" stroke="#fff" stroke-width="2" fill="none"/>
  <path d="M${q} ${y - 12} V260" stroke="#B5C3EC" stroke-width="3"/></g>`;

/** A node card with a capacity bar (0..1). ~96 x 74. */
const nodeCard = (name, used, hi = false) => `<rect width="96" height="74" rx="16" fill="#FFFFFF" stroke="${hi ? C.mint : '#D5DCF7'}" stroke-width="${hi ? 2.6 : 1.6}"/>
  ${tx(48, 22, name, { size: 11.5, color: C.ink })}
  <rect x="12" y="34" width="72" height="12" rx="6" fill="${C.sky2}"/><rect x="12" y="34" width="${Math.round(72 * used)}" height="12" rx="6" fill="${used > .8 ? C.coral : C.mint}" data-flat=""/>
  ${tx(48, 63, used > .8 ? 'almost full' : 'has room', { size: 9.5, color: C.muted })}`;

export default {
  id: 'ct-cluster',
  title: 'Inside a cluster',
  steps: [
    {
      tag: 'Story',
      title: 'A harbour office and its ships',
      body: `<p>Picture a busy harbour. The <b>harbour office</b> on the quay keeps the plans and decides which ship carries what. The <b>ships</b> do the actual carrying.</p>
             <p>A Kubernetes <b>[[cluster|cluster]]</b> is split the same way: a <b>[[control plane|k8s-control-plane]]</b> that decides, and <b>[[nodes|k8s-node]]</b> that run your containers.</p>`,
      key: 'The control plane decides. The nodes do the work.',
      scene: () => svg(`${harbour(176, 150)}
        ${at(40, 66, office({ accent: C.lilac }), { s: 1, d: .1 })}
        <circle cx="76" cy="38" r="20" fill="#FFFFFF" opacity=".8" class="fadein" style="--d:.2s"/>${at(58, 20, helm(C.lilac), { s: .82, d: .3 })}
        ${pill(76, 172, 'control plane', { bg: C.lilac, size: 10.5, d: .5 })}
        ${at(184, 140, ship({ cargo: [C.sky, C.coral, C.mint] }), { s: .82, d: .4 })}
        ${at(254, 186, ship({ cargo: [C.sun, C.lilac, C.sky] }), { s: .78, d: .6 })}
        ${flow('M118 96 C 160 80, 200 100, 228 136', { color: C.lilac, dur: 1.6, dots: 2, delay: .8 })}
        ${flow('M118 116 C 200 120, 270 150, 300 182', { color: C.lilac, dur: 1.8, dots: 2, delay: 1 })}
        ${pill(232, 112, 'node', { bg: C.sky, size: 10.5, d: 1.1 })}${pill(334, 166, 'node', { bg: C.sky, size: 10.5, d: 1.2 })}
        ${bubble(150, 22, ['ship 1: three boxes', 'ship 2: three more'], { w: 150, tail: 'bl', size: 10.5, d: .7 })}
      `, { label: 'A harbour office on the quay, marked control plane, sends instructions to two container ships marked node' }),
    },
    {
      tag: 'Big idea',
      title: 'Two halves of one cluster',
      body: `<p>A cluster is a <b>control plane</b> plus one or more <b>worker nodes</b>.</p>
             <p>A node is one machine, physical or virtual. Real clusters usually have several. A learning cluster on a laptop may have only one.</p>`,
      key: 'Cluster = control plane + nodes.',
      scene: () => svg(`
        ${area(12, 12, 336, 236, 'cluster', { color: C.ink2, d: 0, size: 10.5 })}
        <g class="rise" style="--d:.15s"><rect x="28" y="38" width="304" height="76" rx="18" fill="${C.lilac2}" stroke="${C.lilac}" stroke-width="1.8"/></g>
        ${txt(180, 60, 'control plane', { size: 12.5, color: tone(C.lilac, -18), d: .2 })}
        ${[['API server', 70], ['etcd', 142], ['scheduler', 206], ['controllers', 286]].map(([s, x], i) => pill(x, 90, s, { bg: C.lilac, size: 10, d: .35 + i * .12 })).join('')}
        ${[70, 180, 290].map((x, i) => flow(`M${x} 116 V 150`, { color: C.lilac, dur: 1.1, dots: 1, delay: .9 + i * .15 })).join('')}
        ${[0, 1, 2].map((i) => `${at(48 + i * 110, 152, server(), { s: 1, d: .6 + i * .12 })}
          ${txt(70 + i * 110, 236, `worker node ${i + 1}`, { size: 10.5, color: C.ink2, d: .7 + i * .12 })}`).join('')}
      `, { label: 'A dashed cluster boundary holding a control plane box (API server, etcd, scheduler, controllers) above three worker nodes' }),
    },
    {
      tag: 'Big idea',
      title: 'The API server: the front door',
      body: `<p>The <b>[[API server|api-server]]</b> is the front door of the cluster. When you type a <code>kubectl</code> command, it goes to the API server.</p>
             <p>The other parts talk to it too: the scheduler, the controllers and every node. Nothing reaches around it.</p>`,
      key: 'Every request goes through the API server.',
      scene: () => svg(`
        ${at(12, 18, terminal(['$ kubectl get pods'], { w: 156, h: 56, title: 'you', typing: true }), { d: .1 })}
        <g class="pop" style="--d:.3s"><rect x="128" y="100" width="104" height="62" rx="18" fill="${C.sky}"/></g>
        ${txt(180, 128, 'API server', { size: 13, color: '#fff', d: .35, head: true })}${txt(180, 146, 'front door', { size: 10, color: '#E4ECFF', d: .4 })}
        ${flow('M92 78 C 100 100, 112 116, 126 122', { color: C.sky, dur: 1.2, dots: 1, delay: .6 })}
        ${tile(286, 18, gear(C.lilac), { bg: C.lilac2, d: .5 })}${txt(308, 80, 'scheduler', { size: 10.5, color: C.ink2, d: .55 })}
        ${tile(286, 112, gear(C.mint), { bg: C.mint2, d: .6 })}${txt(308, 174, 'controllers', { size: 10.5, color: C.ink2, d: .65 })}
        ${flow('M284 50 C 260 60, 250 100, 234 112', { color: C.lilac, dur: 1.3, dots: 1, delay: .9 })}
        ${flow('M284 134 H 234', { color: C.mint, dur: 1, dots: 1, delay: 1 })}
        ${at(160, 190, db(C.sun), { s: .95, d: .7 })}${txt(222, 222, 'etcd', { size: 10.5, color: C.ink2, d: .75 })}
        ${flow('M180 164 V 190', { color: C.sun, dur: .9, dots: 1, delay: 1.1 })}
        ${at(34, 150, server(), { s: .9, d: .8 })}${txt(54, 226, 'nodes', { size: 10.5, color: C.ink2, d: .85 })}
        ${flow('M80 170 C 100 166, 110 152, 126 146', { color: C.coral, dur: 1.2, dots: 1, delay: 1.2 })}
      `, { label: 'The API server in the centre with arrows from your kubectl terminal, the scheduler, the controllers, etcd and the nodes all pointing to it' }),
    },
    {
      tag: 'Fact',
      title: 'etcd: the cluster’s memory',
      body: `<p><b>[[etcd|etcd]]</b> is a key-value store: every entry is a name (the key) and some data (the value). The API server keeps <b>all</b> of its data there: what you asked for, which pods exist, where they run.</p>
             <p>It is built to stay <b>consistent</b> and <b>available</b>, so every part of the cluster sees the same truth.</p>`,
      key: 'etcd holds the cluster’s data. Lose it and the cluster forgets.',
      scene: () => svg(`
        <circle cx="76" cy="132" r="62" fill="${C.sun2}" class="fadein" style="--d:0s"/>
        ${at(40, 82, db(C.sun), { s: 2, d: .1 })}${pill(76, 222, 'etcd', { bg: C.ink, size: 11, d: .3 })}
        <g class="rise" style="--d:.4s"><rect x="154" y="44" width="192" height="176" rx="18" fill="#FFFFFF" stroke="#D5DCF7" stroke-width="1.6"/>
          <path d="M154 62 a18 18 0 0 1 18 -18 h156 a18 18 0 0 1 18 18 v14 h-192z" fill="${C.sun}"/>
          ${tx(172, 66, 'key', { size: 11, color: C.ink, anchor: 'start', weight: 800 })}${tx(256, 66, 'value', { size: 11, color: C.ink, anchor: 'start', weight: 800 })}</g>
        ${[['web app', 'want 3 copies'], ['pod web-1', 'on node 2'], ['pod web-2', 'on node 1'], ['settings', 'colour: blue']].map(([k, v], i) => `<g class="fadein" style="--d:${.6 + i * .2}s">
          ${i ? `<path d="M166 ${86 + i * 34} H334" stroke="#E2E5F6" stroke-width="1.2"/>` : ''}
          ${tx(172, 108 + i * 34, k, { size: 11, color: C.ink2, anchor: 'start' })}${tx(256, 108 + i * 34, v, { size: 11, color: C.muted, anchor: 'start', weight: 600 })}</g>`).join('')}
        ${flow('M124 132 H 150', { color: C.sun, dur: 1, dots: 1, delay: 1.2 })}
      `, { label: 'An etcd database next to a key-value table: web app, want 3 copies; pod web-1, on node 2; pod web-2, on node 1; settings, colour blue' }),
    },
    {
      tag: 'Big idea',
      title: 'The scheduler picks a node',
      body: `<p>A new [[pod|pod]] (a wrapper for your containers; next lesson) starts with <b>no node</b>. The <b>[[scheduler|k8s-scheduler]]</b> looks for such pods and picks a suitable node for each one.</p>
             <p>It weighs things like how much CPU and memory the pod asks for and how much room each node has left.</p>`,
      key: 'The scheduler chooses where. It doesn’t start anything itself.',
      scene: () => svg(`
        ${at(150, 16, pod({ n: 1, colors: [C.coral], label: 'new pod' }), { s: 1, d: .1 })}
        ${bubble(222, 14, ['which node?'], { w: 96, tail: 'l', d: .4 })}
        ${[['node 1', .9], ['node 2', .4], ['node 3', .95]].map(([n, u], i) => at(16 + i * 118, 160, nodeCard(n, u, i === 1), { d: .3 + i * .15 })).join('')}
        ${flow('M180 82 C 180 110, 180 130, 180 156', { color: C.mint, dur: 1.2, dots: 2, delay: 1 })}
        ${at(169, 112, gear(C.lilac), { s: .75, d: .7 })}
        ${pill(108, 124, 'scheduler', { bg: C.lilac, size: 10.5, d: .8 })}
        ${at(208, 146, check(), { d: 1.4 })}${at(98, 148, cross(), { s: .8, d: 1.2 })}${at(332, 148, cross(), { s: .8, d: 1.3 })}
      `, { label: 'A new pod asks which node; the scheduler compares three nodes and picks node 2, which has the most room' }),
    },
    {
      tag: 'Big idea',
      title: 'Controllers: loops that never stop',
      body: `<p>The <b>controller manager</b> runs many <b>[[controllers|k8s-controller]]</b>. Each one is a loop, like a thermostat: <b>watch</b> the cluster, <b>compare</b> it with what you asked for, <b>act</b> on the difference.</p>
             <p>Controllers don’t start containers themselves. They ask the API server to create or remove things.</p>`,
      key: 'Watch, compare, act, forever.',
      scene: () => svg(`
        <circle cx="180" cy="134" r="84" fill="none" stroke="#D5DCF7" stroke-width="12" class="fadein" style="--d:0s"/>
        ${flow('M180 50 A84 84 0 1 1 179.9 50', { color: C.mint, dur: 4, dots: 3, delay: .6 })}
        <circle cx="180" cy="134" r="44" fill="${C.mint2}" class="pop" style="--d:.1s"/>${at(164, 110, gear(C.mint), { s: 1, d: .2 })}${txt(180, 162, 'controller', { size: 10.5, color: tone(C.mint, -20), d: .3 })}
        ${pill(180, 40, '1  watch', { bg: C.sky, size: 12, d: .5 })}
        ${pill(290, 196, '2  compare', { bg: C.lilac, size: 12, d: .8 })}
        ${pill(70, 196, '3  act', { bg: C.coral, size: 12, d: 1.1 })}
        ${txt(312, 230, 'want 3, have 2', { size: 10.5, color: C.muted, d: .9 })}${txt(54, 230, 'ask for 1 more', { size: 10.5, color: C.muted, d: 1.2 })}
      `, { label: 'A circular loop around a controller: 1 watch, 2 compare (want 3, have 2), 3 act (ask for 1 more)' }),
    },
    {
      tag: 'Big idea',
      title: 'On every node',
      body: `<p>Each node runs three helpers:</p>
             <ul><li><b>[[kubelet|kubelet]]</b>: makes sure the pods given to this node are running.</li><li><b>[[container runtime|container-runtime]]</b>: actually starts the containers (for example containerd or CRI-O).</li><li><b>[[kube-proxy|kube-proxy]]</b> (optional): sets up network rules so traffic reaches the right pods.</li></ul>`,
      key: 'kubelet watches, the runtime runs, kube-proxy routes.',
      scene: () => svg(`
        ${area(12, 14, 336, 232, 'one node', { color: C.sky, d: 0, size: 10.5 })}
        ${at(26, 58, robot({ color: C.sky }), { s: 1.05, d: .2 })}${pill(52, 138, 'kubelet', { bg: C.sky, size: 10.5, d: .3 })}
        ${bubble(14, 156, ['pods OK?'], { w: 76, tail: 'bl', d: 1.3 })}
        ${at(110, 46, pod({ n: 2, colors: [C.coral, C.mint], label: 'pod' }), { d: .4 })}${at(236, 46, pod({ n: 1, colors: [C.lilac], label: 'pod' }), { d: .5 })}
        ${flow('M80 86 H 106', { color: C.sky, dur: .9, dots: 1, delay: .9 })}
        <g class="rise" style="--d:.6s"><rect x="104" y="126" width="230" height="40" rx="14" fill="${C.steel2}"/></g>
        ${at(116, 133, gear('#fff'), { s: .8, d: .7 })}${txt(226, 151, 'container runtime', { size: 12, color: '#fff', d: .7 })}
        ${[162, 268].map((x, i) => flow(`M${x} 124 V 108`, { color: C.steel3, dur: .8, dots: 1, delay: 1 + i * .2 })).join('')}
        <g class="rise" style="--d:.8s"><rect x="104" y="178" width="230" height="50" rx="14" fill="#FFFFFF" stroke="#D5DCF7" stroke-width="1.6"/></g>
        ${txt(120, 200, 'kube-proxy', { size: 12, color: C.ink, anchor: 'start', d: .9 })}${txt(120, 217, 'network rules for traffic', { size: 10, color: C.muted, anchor: 'start', d: .95 })}
        ${flow('M272 203 H 322', { color: C.coral, dur: 1, dots: 2, delay: 1.1 })}
      `, { label: 'Inside one node: a kubelet robot checks two pods; a container runtime bar runs their containers; kube-proxy sets network rules' }),
    },
    {
      tag: 'Try it',
      title: 'Follow one request',
      body: `<p>You ask for a new pod. Press <b>Next</b> to follow it from your keyboard to a running container.</p>`,
      key: 'kubectl → API server → etcd → scheduler → kubelet → runtime.',
      mount(el) {
        let n = 0;
        const STEPS = [
          ['You run kubectl apply -f pod.yaml', 'The request goes to the API server.'],
          ['The API server saves it in etcd', 'The pod now exists, but has no node yet.'],
          ['The scheduler picks node 2', 'It writes its choice back through the API server.'],
          ['The kubelet on node 2 sees its new pod', 'It asks the container runtime to start the containers.'],
          ['The pod is running', 'Five parts, one request, and no one logged in to node 2.'],
        ];
        // [x, y] of each part
        const P = { you: [44, 46], api: [180, 46], etcd: [180, 128], sch: [316, 46], node: [316, 140] };
        const LINKS = [['you', 'api', 0], ['api', 'etcd', 1], ['sch', 'api', 2], ['api', 'node', 3]];
        const paint = widget(el, {
          view: '0 0 360 200', label: 'Diagram of a request travelling from kubectl to the API server, etcd, the scheduler and a node',
          controls: `<div class="w-row"><button class="w-pill" data-s="-1">← Back</button><button class="w-pill" data-s="1">Next →</button><button class="w-pill" data-s="0">Start again</button></div>`,
        }, (sv, ro) => {
          let o = '';
          LINKS.forEach(([a, b, k]) => {
            const [x1, y1] = P[a], [x2, y2] = P[b], on = k === n, done = k < n;
            o += `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${on ? C.coral : done ? C.mint : '#D5DCF7'}" stroke-width="${on ? 4 : 2.6}" stroke-linecap="round" ${on ? 'class="dash"' : ''}/>`;
          });
          const box = (key, label, sub, col, active) => {
            const [x, y] = P[key];
            return `<rect x="${x - 40}" y="${y - 22}" width="80" height="44" rx="14" fill="${active ? col : '#FFFFFF'}" stroke="${active ? col : '#D5DCF7'}" stroke-width="1.8"/>
              ${tx(x, y - 2, label, { size: 11, color: active ? '#fff' : C.ink })}${tx(x, y + 13, sub, { size: 10.5, color: active ? '#fff' : C.muted, weight: 600 })}`;
          };
          o += box('you', 'you', 'kubectl', C.ink2, n === 0);
          o += box('api', 'API server', 'front door', C.sky, n <= 3);
          o += box('etcd', 'etcd', n >= 1 ? 'pod saved' : 'store', C.sun, n >= 1);
          o += box('sch', 'scheduler', n >= 2 ? '→ node 2' : 'waiting', C.lilac, n === 2);
          // node 2 with pod
          const [nx, ny] = P.node;
          o += `<rect x="${nx - 44}" y="${ny - 32}" width="88" height="80" rx="16" fill="#FFFFFF" stroke="${n >= 3 ? C.mint : '#D5DCF7'}" stroke-width="${n >= 3 ? 2.6 : 1.6}"/>${tx(nx, ny - 14, 'node 2', { size: 11, color: C.ink })}`;
          o += `<rect x="${nx - 32}" y="${ny - 4}" width="64" height="40" rx="14" fill="${n >= 4 ? C.lilac2 : '#F4F6FF'}" stroke="${C.lilac}" stroke-width="1.6" stroke-dasharray="${n >= 4 ? '0' : '4 3'}"/>`;
          o += n >= 4 ? `<g transform="translate(${nx - 20} ${ny + 4}) scale(.62)">${container({ color: C.coral, w: 64 })}</g>` : tx(nx, ny + 21, n >= 2 ? 'pod (empty)' : '', { size: 10.5, color: C.muted });
          if (n >= 4) o += `<g transform="translate(${nx + 30} ${ny - 44})">${check()}</g>`;
          o += `<rect x="14" y="166" width="236" height="28" rx="14" fill="${C.ink}"/>${tx(132, 184, `Step ${n + 1} of 5`, { size: 11, color: '#fff' })}`;
          sv.innerHTML = o;
          ro.innerHTML = (n === 4 ? good(STEPS[n][0]) : note(`${STEPS[n][0]}.`)) + note(STEPS[n][1]);
        });
        el.onclick = (e) => {
          const b = e.target.closest('[data-s]');
          if (!b) return;
          const s = +b.dataset.s;
          n = s === 0 ? 0 : Math.max(0, Math.min(4, n + s));
          paint();
        };
      },
    },
    {
      tag: 'Recap',
      title: 'Who does what',
      body: `<ul><li><b>Control plane</b>: API server (front door), etcd (memory), scheduler (picks nodes), controllers (keep fixing).</li><li><b>Nodes</b>: kubelet (keeps pods running), container runtime (runs containers), kube-proxy (network rules).</li></ul>`,
      scene: () => svg(`${harbour(186, 150)}
        ${at(42, 78, office({ accent: C.lilac }), { s: 1, d: .1 })}
        ${['API server', 'etcd', 'scheduler', 'controllers'].map((s, i) => pill([52, 128, 52, 128][i], [24, 24, 52, 52][i], s, { bg: C.lilac, size: 10, d: .3 + i * .12 })).join('')}
        ${at(192, 150, ship({ cargo: [C.sky, C.coral, C.mint] }), { s: .88, d: .4 })}
        ${['kubelet', 'runtime', 'kube-proxy'].map((s, i) => pill([214, 286, 248][i], [108, 108, 82][i], s, { bg: C.sky, size: 10, d: .9 + i * .12 })).join('')}
        ${flow('M120 120 C 160 110, 190 120, 220 146', { color: C.lilac, dur: 1.6, dots: 2, delay: 1 })}
        ${pill(80, 214, 'decides', { bg: C.ink, size: 10.5, d: 1.3 })}${pill(246, 232, 'does the work', { bg: C.ink, size: 10.5, d: 1.4 })}
      `, { label: 'Recap: the harbour office (control plane: API server, etcd, scheduler, controllers) directs a ship (node: kubelet, runtime, kube-proxy)' }),
    },
  ],
  quiz: [
    { q: 'You type a <code>kubectl</code> command. Which part receives it first?', options: ['The kubelet on your node', 'etcd, the cluster’s store', 'The API server', 'The scheduler'], answer: 2, why: 'The [[API server|api-server]] is the front door. Everything goes through it.' },
    { q: 'A new pod has been saved but has no node yet. Which part acts next?', options: ['The scheduler picks a node', 'kube-proxy starts it on the nearest node', 'etcd runs it on the node with most space', 'The container runtime chooses a node'], answer: 0, why: 'The [[scheduler|k8s-scheduler]] looks for pods with no node and assigns each one.' },
    { q: 'Which part actually starts the containers on a node?', options: ['The controller manager', 'The container runtime', 'The API server', 'The scheduler'], answer: 1, why: 'The [[kubelet|kubelet]] makes sure its pods run; the [[container runtime|container-runtime]] does the starting.' },
    { q: 'Where does the cluster keep its record of what should be running?', options: ['On each container’s own disk', 'In the kubelet’s memory only', 'In kube-proxy’s network rules', 'In etcd'], answer: 3, why: '[[etcd|etcd]] is the key-value store that holds all of the API server’s data.' },
  ],
  recap: 'A <b>cluster</b> is a <b>control plane</b> (API server, etcd, scheduler, controller manager) plus <b>nodes</b> (kubelet, container runtime, kube-proxy). The control plane decides; the nodes run the containers.',
  sources: [
    { label: 'Kubernetes docs: Kubernetes Components', url: 'https://kubernetes.io/docs/concepts/overview/components/' },
    { label: 'Kubernetes docs: Nodes', url: 'https://kubernetes.io/docs/concepts/architecture/nodes/' },
    { label: 'Kubernetes docs: Controllers', url: 'https://kubernetes.io/docs/concepts/architecture/controller/' },
    { label: 'Kubernetes docs: Container Runtimes', url: 'https://kubernetes.io/docs/setup/production-environment/container-runtimes/' },
    { label: 'Kubernetes docs: Overview (automatic bin packing)', url: 'https://kubernetes.io/docs/concepts/overview/' },
  ],
};
