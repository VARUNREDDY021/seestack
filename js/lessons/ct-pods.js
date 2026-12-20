import { svg, at, C, nimbus, check, cross, flow, pill, txt, bubble } from '../art.js';
import { container, pod, ship, terminal, doc } from '../art2.js';
import { tone } from '../light.js';
import { tx, code, area, versus, sortGame } from '../kit.js';

/** An open pea pod, ~280 x 100, holding whatever `inner` is (drawn on top). */
const peaPod = (inner) => `<path d="M8 52 C 50 -4, 232 -4, 274 52 C 232 104, 50 104, 8 52z" fill="#3FAE6A"/>
  <path d="M26 52 C 64 14, 218 14, 256 52 C 218 88, 64 88, 26 52z" fill="#E9FBEF" data-flat=""/>
  <path d="M30 48 C 70 18, 200 14, 246 40" stroke="#fff" stroke-opacity=".55" stroke-width="2" fill="none" stroke-linecap="round"/>
  <path d="M8 52 C -6 50, -12 38, -4 30 C 2 24, 10 30, 6 36" stroke="#2E8A51" stroke-width="3.4" fill="none" stroke-linecap="round"/>${inner}`;

/** Straight arrow with a head. */
const arrow = (x1, y1, x2, y2, c = C.ink2, d = 0, w = 2.6) => {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
  const bx = x2 - ux * 10, by = y2 - uy * 10;
  return `<g class="fadein" style="--d:${d}s"><path d="M${x1} ${y1} L${bx.toFixed(1)} ${by.toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>
    <path d="M${x2} ${y2} L${(bx - uy * 5.5).toFixed(1)} ${(by + ux * 5.5).toFixed(1)} L${(bx + uy * 5.5).toFixed(1)} ${(by - ux * 5.5).toFixed(1)}z" fill="${c}" data-flat=""/></g>`;
};

/** A big pod frame, w x h, with a title tab. */
const podFrame = (w, h, label, col = C.lilac) => `<rect width="${w}" height="${h}" rx="24" fill="#F4F2FF" stroke="${col}" stroke-width="2.2" stroke-dasharray="6 4"/>
  <rect x="${w / 2 - 30}" y="-10" width="60" height="20" rx="10" fill="${col}"/>${tx(w / 2, 4, label, { size: 10.5, color: '#fff' })}`;

export default {
  id: 'ct-pods',
  title: 'Pods',
  steps: [
    {
      tag: 'Story',
      title: 'Peas in a pod',
      body: `<p>Peas that grow in the same pod stay together: same shell, same plant, picked at the same time.</p>
             <p>Kubernetes borrows the idea. A <b>[[pod|pod]]</b> is a small shell around one or more containers that must live side by side. (The name is meant as a pea pod, or a pod of whales.)</p>`,
      key: 'A pod is a shell for containers that belong together.',
      scene: () => svg(`
        <ellipse cx="180" cy="232" rx="140" ry="10" fill="#C9D7FF" opacity=".6" data-flat="" class="fadein" style="--d:0s"/>
        ${at(40, 110, peaPod(`
          <g transform="translate(66 33)">${container({ color: C.sky, w: 64, label: 'web' })}</g>
          <g transform="translate(150 33)">${container({ color: C.coral, w: 64, label: 'helper' })}</g>`), { d: .1, anim: 'rise' })}
        ${at(20, 16, nimbus({ mood: 'happy' }), { s: .85, d: .6, anim: 'float' })}
        ${bubble(94, 22, ['two containers,', 'one pod'], { w: 112, tail: 'l', d: .9 })}
        ${pill(280, 82, 'they live together', { bg: C.mint, size: 10.5, d: 1.2 })}
      `, { label: 'An open green pea pod holding two containers, web and helper, instead of peas' }),
    },
    {
      tag: 'Big idea',
      title: 'The smallest thing Kubernetes runs',
      body: `<p>Kubernetes never runs a bare container. It runs <b>pods</b>, and the containers live inside them.</p>
             <p>A pod holds one or more containers, plus the <b>network</b> and <b>storage</b> they share, and a spec saying how to run them. Its containers always land on the <b>same node</b>, together.</p>`,
      key: 'Node holds pods. Pods hold containers.',
      scene: () => svg(`
        ${area(14, 16, 332, 228, 'node (one machine)', { color: C.sky, d: 0, size: 11 })}
        ${at(36, 64, podFrame(170, 112, 'pod'), { d: .2, anim: 'rise' })}
        ${at(52, 98, container({ color: C.sky, w: 64, label: 'app' }), { d: .5 })}${at(124, 98, container({ color: C.coral, w: 64, label: 'helper' }), { d: .65 })}
        ${txt(121, 162, 'shared network + storage', { size: 10, color: C.lilac, d: .8 })}
        ${at(226, 64, podFrame(100, 112, 'pod'), { d: .35, anim: 'rise' })}
        ${at(244, 98, container({ color: C.mint, w: 64, label: 'shop' }), { d: .7 })}
        ${pill(276, 206, 'containers live in pods', { bg: C.ink, size: 10.5, d: 1.1 })}
      `, { label: 'A node holding two pods: one pod has two containers, app and helper, sharing network and storage; the other has one container' }),
    },
    {
      tag: 'Big idea',
      title: 'One address, shared',
      body: `<p>Each pod gets its own <b>[[IP address|pod-ip]]</b>. Every container in the pod shares it, along with its ports.</p>
             <p>So containers in the same pod talk over <code>localhost</code>, like programs on one computer. A container in <b>another</b> pod has a different IP and must use the network.</p>`,
      key: 'Same pod: localhost. Different pod: its IP address.',
      scene: () => svg(`
        ${at(14, 52, podFrame(178, 132, 'pod A'), { d: .1, anim: 'rise' })}
        ${at(28, 84, container({ color: C.sky, w: 64, label: 'web' }), { d: .3 })}${at(114, 84, container({ color: C.coral, w: 64, label: 'helper' }), { d: .4 })}
        <path d="M60 124 C 60 148, 146 148, 146 124" stroke="${C.mint}" stroke-width="2.6" fill="none" stroke-dasharray="5 4" class="dash"/>
        ${pill(103, 150, 'localhost', { bg: C.mint, size: 10.5, d: .7 })}
        ${pill(103, 202, 'IP 10.1.0.5', { bg: C.ink, size: 10.5, d: .6 })}
        ${at(236, 52, podFrame(110, 132, 'pod B'), { d: .2, anim: 'rise' })}
        ${at(259, 92, container({ color: C.lilac, w: 64, label: 'shop' }), { d: .5 })}
        ${pill(291, 202, 'IP 10.1.0.9', { bg: C.ink, size: 10.5, d: .7 })}
        ${flow('M194 104 H 234', { color: C.sky, dur: 1.1, dots: 2, delay: 1 })}
        ${txt(214, 92, 'by IP', { size: 10, color: C.ink2, d: 1 })}
        ${txt(180, 30, 'each pod: its own IP address', { size: 12, color: C.ink, d: .1, head: true })}
      `, { label: 'Pod A with web and helper containers talking over localhost, IP 10.1.0.5; pod B with a shop container, IP 10.1.0.9; the two pods talk by IP address' }),
    },
    {
      tag: 'Fact',
      title: 'Shared storage',
      body: `<p>A pod can also have <b>volumes</b>: storage that every container in the pod can open.</p>
             <p>One container can write files and another read them. Files in a volume also survive when a container inside the pod restarts.</p>`,
      key: 'A volume is a shared shelf for the pod’s containers.',
      scene: () => svg(`
        ${at(24, 28, podFrame(312, 206, 'pod'), { d: .1, anim: 'rise' })}
        ${at(48, 62, container({ color: C.sky, w: 84, label: 'web app' }), { d: .3 })}${at(228, 62, container({ color: C.coral, w: 84, label: 'log helper' }), { d: .4 })}
        ${pill(90, 116, 'writes logs', { bg: C.sky, size: 10, d: .7 })}${pill(270, 116, 'reads them', { bg: C.coral, size: 10, d: .9 })}
        <g class="rise" style="--d:.5s"><rect x="110" y="152" width="140" height="62" rx="16" fill="${C.sun2}" stroke="${C.sun}" stroke-width="2"/></g>
        ${at(126, 164, doc({ accent: C.sun }), { s: .72, d: .7 })}${at(150, 168, doc({ accent: C.sun }), { s: .72, d: .8 })}
        ${txt(214, 182, 'volume', { size: 12, color: tone(C.sun, -30), d: .7 })}${txt(214, 198, 'shared files', { size: 9.5, color: C.muted, d: .75 })}
        ${flow('M90 130 C 90 150, 100 170, 108 178', { color: C.sky, dur: 1.2, dots: 1, delay: 1 })}
        ${flow('M252 178 C 262 170, 270 150, 270 130', { color: C.coral, dur: 1.2, dots: 1, delay: 1.3 })}
      `, { label: 'Inside a pod, a web app writes log files into a shared volume and a log helper container reads them' }),
    },
    {
      tag: 'Fact',
      title: 'Usually just one container',
      body: `<p><b>One container per pod</b> is the most common setup. Think of the pod as a thin wrapper around it.</p>
             <p>Several containers share a pod only when they are tightly linked, like an app and a small <b>[[sidecar|sidecar]]</b> helper that feeds it files or ships its logs. That is an advanced pattern.</p>`,
      key: 'Default to one container per pod.',
      scene: () => svg(`
        ${versus(
          { title: 'most pods', color: C.mint, icon: `<g transform="translate(-22 -4)">${pod({ n: 1, colors: [C.sky], label: 'pod' })}</g>`, lines: ['one container', 'the usual case'] },
          { title: 'sometimes', color: C.lilac, icon: `<g transform="translate(-44 -4)">${pod({ n: 2, colors: [C.sky, C.coral], label: 'pod' })}</g>`, lines: ['app + sidecar', 'tightly linked'] },
          { y: 20, h: 220 })}
      `, { label: 'Comparison: most pods hold one container; sometimes a pod holds an app plus a tightly linked sidecar helper' }),
    },
    {
      tag: 'Try it',
      title: 'Same pod or separate pods?',
      body: `<p>For each pair, decide: should they share <b>one pod</b>, or run in <b>separate pods</b>?</p>`,
      key: 'Only tightly linked helpers share a pod.',
      mount: (el) => sortGame(el, {
        prompt: 'Where do they go?',
        bins: [{ id: 'one', name: 'One pod', sub: 'must live together' }, { id: 'sep', name: 'Separate pods', sub: 'can live apart' }],
        items: [
          ['A web server and a helper that keeps its files up to date', 'one', 'The helper writes the very files the server serves. They share a volume, so they belong together.'],
          ['A shop app and its database', 'sep', 'They can start, stop and grow on their own. Each gets its own pod.'],
          ['Three copies of the same web app for more traffic', 'sep', 'Copies are separate pods. You never need extra containers in a pod just to make copies.'],
          ['An app and a small helper that ships its log files', 'one', 'The helper reads logs from the app’s shared volume. A classic sidecar.'],
          ['A front-end site and a payments service', 'sep', 'Different jobs, changed by different teams. Separate pods.'],
        ],
      }),
    },
    {
      tag: 'Careful',
      title: 'Pods are disposable',
      body: `<p>Pods are built to be <b>thrown away</b>. If a node fails, its pods are gone; a pod doesn’t repair itself.</p>
             <p>Instead, a <b>controller</b> (next lesson) notices and creates a <b>new</b> pod on a healthy node, with a new name and its own IP address. So you rarely create single pods by hand.</p>`,
      key: 'Never rely on one particular pod staying alive.',
      scene: () => svg(`
        <path d="M0 176 Q45 170 90 176 T180 176 T270 176 T360 176 V260 H0z" fill="#BCD0FF" data-flat=""/>
        <g transform="rotate(10 70 160)" opacity=".5">${at(14, 138, ship({ cargo: [], color: C.muted }), { s: .9, d: .1 })}</g>
        ${at(36, 90, `<g opacity=".55">${pod({ n: 1, colors: ['#B8C2EA'], label: '' })}</g>`, { d: .2 })}${pill(66, 70, 'web-1', { bg: C.muted, size: 10, d: .3 })}
        ${at(84, 78, cross(), { d: .6 })}${pill(70, 224, 'node failed', { bg: C.coral, size: 10.5, d: .7 })}
        ${arrow(136, 116, 208, 116, C.ink2, .9)}${txt(172, 104, 'replace', { size: 10.5, color: C.ink2, d: .9 })}
        ${at(226, 138, ship({ cargo: [] }), { s: .9, d: .3 })}
        ${at(252, 80, pod({ n: 1, colors: [C.mint], label: '' }), { d: 1.1 })}${pill(282, 66, 'web-2', { bg: C.ink2, size: 10, d: 1.2 })}
        ${pill(330, 100, 'new', { bg: C.mint, size: 10.5, d: 1.3 })}
        ${pill(282, 224, 'new name, new IP', { bg: C.ink, size: 10.5, d: 1.4 })}
      `, { label: 'A tilted, failed node with a dead pod web-1; a new pod web-2 appears on a healthy node, with a new name and IP' }),
    },
    {
      tag: 'Fact',
      title: 'A pod, written down',
      body: `<p>You describe a pod in a [[YAML|yaml]] file. This one, from the Kubernetes docs, runs one <code>nginx</code> web server container on port 80.</p>
             <p>Send it to the cluster with <code>kubectl apply -f simple-pod.yaml</code>. In real apps you usually write a Deployment instead (next lesson), which makes pods for you.</p>`,
      key: 'kind: Pod, a name, and a list of containers.',
      scene: () => svg(`
        ${code(12, 12, 214, [['apiVersion: v1', '#9FB2FF'], ['kind: Pod', '#FFD36B'], ['metadata:', '#DCE2FF'], ['  name: nginx', '#DCE2FF'], ['spec:', '#DCE2FF'], ['  containers:', '#DCE2FF'], ['  - name: nginx', '#DCE2FF'], ['    image: nginx:1.14.2', '#5BE3B5'], ['    ports:', '#DCE2FF'], ['    - containerPort: 80', '#FF9C8A']], { size: 10, d: .1 })}
        ${pill(290, 49, 'what it is', { bg: C.sun, fg: C.ink, size: 10.5, d: .6 })}${arrow(250, 49, 232, 49, C.sun, .6, 2)}
        ${pill(290, 132, 'what to run', { bg: C.mint, size: 10.5, d: .8 })}${arrow(250, 132, 232, 132, C.mint, .8, 2)}
        ${pill(290, 165, 'its port', { bg: C.coral, size: 10.5, d: 1 })}${arrow(254, 165, 232, 165, C.coral, 1, 2)}
        ${at(12, 196, terminal(['$ kubectl apply -f simple-pod.yaml'], { w: 336, h: 52, title: 'terminal' }), { d: 1.1 })}
      `, { label: 'A pod YAML file: kind Pod, name nginx, image nginx 1.14.2, container port 80; below it a terminal running kubectl apply' }),
    },
    {
      tag: 'Recap',
      title: 'Pods in one picture',
      body: `<ul><li>A <b>pod</b> is the smallest thing Kubernetes runs.</li><li>It holds one or more containers that share an <b>IP address</b> and can share <b>volumes</b>.</li><li>Usually: <b>one container per pod</b>.</li><li>Pods are <b>disposable</b>: replacements get new names and IPs.</li></ul>`,
      scene: () => svg(`
        ${at(40, 60, peaPod(`
          <g transform="translate(70 36) scale(.92)">${container({ color: C.sky, w: 64 })}</g>
          <g transform="translate(150 36) scale(.92)">${container({ color: C.coral, w: 64 })}</g>`), { d: .1, anim: 'rise' })}
        ${pill(70, 36, 'one IP', { bg: C.ink, size: 10.5, d: .5 })}${pill(180, 30, 'shared volumes', { bg: C.sun, fg: C.ink, size: 10.5, d: .7 })}${pill(294, 36, 'same node', { bg: C.sky, size: 10.5, d: .9 })}
        ${pill(110, 202, 'usually 1 container', { bg: C.mint, size: 10.5, d: 1.1 })}${pill(262, 202, 'disposable', { bg: C.coral, size: 10.5, d: 1.3 })}
        ${at(170, 220, check(), { s: .9, d: 1.4 })}
      `, { label: 'Recap: a pea pod holding two containers, labelled one IP, shared volumes, same node, usually one container, disposable' }),
    },
  ],
  quiz: [
    { q: 'Two containers are in the same pod. How can the web container reach the helper on port 9000?', options: ['Through the helper’s own pod IP', 'Only by writing files to a volume', 'Through <code>localhost:9000</code>', 'Through a Service in front of the pod'], answer: 2, why: 'Containers in one pod share the pod’s [[IP address|pod-ip]] and ports, so <code>localhost</code> works.' },
    { q: 'You want 5 copies of your web app. What do you do?', options: ['Run 5 pods, one container each', 'Put 5 containers in one pod', 'Build one pod from a bigger image', 'Run one pod on 5 nodes at once'], answer: 0, why: 'Copies are separate pods. Extra containers in one pod are for tightly linked helpers, not for copies.' },
    { q: 'The node running pod <code>web-1</code> fails. What happens to <code>web-1</code>?', options: ['It moves itself to a healthy node', 'It is gone; a controller may make a new pod', 'It restarts on the same node when it is fixed', 'It keeps its name and IP on a new node'], answer: 1, why: 'Pods don’t heal themselves. A controller makes a new pod, with a new name and IP.' },
    { q: 'When should two containers share one pod?', options: ['When they are written in the same language', 'When they both talk to the same database', 'Always, because it saves memory on every node', 'When they are tightly linked, like an app and its sidecar'], answer: 3, why: 'Sharing a pod is for containers that must live side by side, like a [[sidecar|sidecar]].' },
  ],
  recap: 'A <b>pod</b> is the smallest unit Kubernetes runs: one or more containers sharing an <b>IP address</b> and <b>volumes</b>, always on the same node. Pods are <b>disposable</b>; controllers replace them.',
  sources: [
    { label: 'Kubernetes docs: Pods', url: 'https://kubernetes.io/docs/concepts/workloads/pods/' },
    { label: 'Kubernetes docs: Kubernetes Components', url: 'https://kubernetes.io/docs/concepts/overview/components/' },
  ],
};
