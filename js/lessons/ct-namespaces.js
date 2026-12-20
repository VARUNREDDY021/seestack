import { svg, at, C, esc, person, crowd, nimbus, globe, gear, check, cross, flow, pill, txt, bubble, panel } from '../art.js';
import { pod, terminal, ship } from '../art2.js';
import { tx, widget, good, bad, note, area, pills, press } from '../kit.js';
import { tone } from '../light.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
const mono = (x, y, s, { size = 10.5, color = C.ink, anchor = 'middle', weight = 800 } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${color}" ${MONO}>${esc(s)}</text>`;

/** A pod (60 x 58) with a name tag below (to y 81). */
const kpod = ({ label = '', color = C.sky } = {}) => `${pod({ n: 1, colors: [color], label: '' })}
  ${label ? `<rect x="1" y="64" width="58" height="17" rx="8.5" fill="${color}"/>${mono(30, 76.5, label, { size: 9.5, color: '#fff' })}` : ''}`;

/** A sticker-style label: a small tag shape with a hole, text inside. Width from the text. */
const sticker = (s, color) => {
  const w = s.length * 5.9 + 22;
  return `<path d="M0 9 L8 0 H${w} a3 3 0 0 1 3 3 V15 a3 3 0 0 1 -3 3 H8z" fill="${color}"/><circle cx="8" cy="9" r="2.2" fill="#fff"/>${mono(14, 13, s, { size: 9.5, color: '#fff', anchor: 'start' })}`;
};

// Pods for the selector game.
const PODS = [
  { app: 'shop', tier: 'frontend', env: 'production' },
  { app: 'shop', tier: 'backend', env: 'production' },
  { app: 'shop', tier: 'frontend', env: 'dev' },
  { app: 'blog', tier: 'frontend', env: 'production' },
  { app: 'blog', tier: 'backend', env: 'dev' },
  { app: 'shop', tier: 'backend', env: 'qa' },
];
const SELECTORS = [
  ['app=shop', (p) => p.app === 'shop'],
  ['tier=frontend', (p) => p.tier === 'frontend'],
  ['app=shop,tier=frontend', (p) => p.app === 'shop' && p.tier === 'frontend'],
  ['env!=production', (p) => p.env !== 'production'],
  ['env in (production,qa)', (p) => p.env === 'production' || p.env === 'qa'],
];
const LCOL = { app: C.sky, tier: C.lilac, env: '#E0A21E' };

export default {
  id: 'ct-namespaces',
  title: 'Namespaces and labels',
  steps: [
    {
      tag: 'Story',
      title: 'One school, many classrooms',
      body: `<p>A big school splits into <b>classrooms</b>. Two pupils can both be called Sam, as long as they sit in different rooms.</p>
             <p>Each pupil also wears <b>badges</b>: choir, chess club, year 9. Badges cut across rooms, so you can call “everyone in the choir”. In Kubernetes, rooms are <b>[[namespaces|k8s-namespace]]</b> and badges are <b>[[labels|k8s-label]]</b>.</p>`,
      key: 'Namespaces are rooms; labels are badges.',
      scene: () => svg(`
        ${panel(8, 8, 344, 244, { fill: '#fff', stroke: '#D5DCF7', r: 22, d: 0 })}
        <path d="M8 46 H352" stroke="#E2E7FA" stroke-width="1.6"/>
        ${txt(180, 33, 'one school (one cluster)', { size: 12, color: C.ink2, d: .1, head: true })}
        ${area(22, 60, 152, 180, 'room A', { color: C.sky, d: .2, size: 11 })}
        ${area(186, 60, 152, 180, 'room B', { color: C.lilac, d: .3, size: 11 })}
        ${at(46, 112, person({ color: C.sky }), { s: 1.15, d: .4 })}${at(110, 112, person({ color: C.pink, hair: '#4A2E22' }), { s: 1.15, d: .5 })}
        ${at(210, 112, person({ color: C.mint, hair: '#1D1B2E' }), { s: 1.15, d: .6 })}${at(274, 112, person({ color: C.coral }), { s: 1.15, d: .7 })}
        ${pill(64, 188, 'Sam', { bg: C.ink, size: 10.5, d: .8 })}${pill(228, 188, 'Sam', { bg: C.ink, size: 10.5, d: .9 })}
        ${at(108, 206, sticker('choir', C.coral), { d: 1.1 })}${at(270, 206, sticker('choir', C.coral), { d: 1.2 })}
        ${at(36, 206, sticker('chess', '#E0A21E'), { d: 1.3 })}${at(200, 206, sticker('chess', '#E0A21E'), { d: 1.35 })}
        
      `, { label: 'A school with two rooms; each room has a pupil named Sam, and pupils in both rooms wear the same choir badge' }),
    },
    {
      tag: 'Big idea',
      title: 'Rooms inside one cluster',
      body: `<p>A namespace is a named section of a cluster. Names must be <b>unique inside a namespace</b>, but the same name can appear in another. The shop team and the blog team can each have a Deployment called <code>web</code>.</p>
             <p>Some things belong to the whole cluster and sit in no namespace, such as <b>nodes</b>.</p>`,
      key: 'Same name, different namespace: fine.',
      scene: () => svg(`
        ${panel(8, 8, 344, 244, { fill: '#F7F9FF', stroke: '#CBD3F0', r: 22, d: 0 })}
        ${txt(22, 30, 'cluster', { size: 11.5, color: C.muted, anchor: 'start', d: .1 })}
        ${area(20, 40, 156, 136, 'namespace: shop', { color: C.sky, fill: '#fff', fo: .9, d: .2 })}
        ${area(184, 40, 156, 136, 'namespace: blog', { color: C.lilac, fill: '#fff', fo: .9, d: .3 })}
        ${at(38, 76, kpod({ label: 'web' }), { d: .4 })}${at(108, 76, kpod({ label: 'api', color: C.mint }), { d: .5 })}
        ${at(202, 76, kpod({ label: 'web', color: C.lilac }), { d: .6 })}${at(272, 76, kpod({ label: 'db', color: C.coral }), { d: .7 })}
        ${at(146, 46, check(), { s: .75, d: 1 })}${at(310, 46, check(), { s: .75, d: 1.1 })}
        ${at(32, 190, ship({ cargo: [C.sky, C.lilac, C.mint] }), { s: .78, d: .8 })}${at(200, 190, ship({ cargo: [C.coral, C.sky, C.sun] }), { s: .78, d: .9 })}
        ${pill(180, 236, 'nodes: whole cluster, no namespace', { bg: C.ink2, size: 10, d: 1.2 })}
      `, { label: 'A cluster with two namespaces, shop and blog, each holding a pod called web; below them, nodes that belong to the whole cluster' }),
    },
    {
      tag: 'Fact',
      title: 'Four rooms from the start',
      body: `<p>A new cluster already has four namespaces:</p>
             <ul><li><code>default</code>: lets you start without creating one.</li><li><code>kube-system</code>: objects Kubernetes creates for itself.</li><li><code>kube-public</code>: readable by every client, even without logging in.</li><li><code>kube-node-lease</code>: node heartbeats, so the control plane notices a failed node.</li></ul>`,
      key: 'default, kube-system, kube-public, kube-node-lease.',
      scene: () => {
        const rooms = [['default', C.sky, 'yours to start', `<g transform="translate(18 0) scale(.9)">${person({ color: C.sky })}</g>`],
          ['kube-system', C.lilac, 'Kubernetes’ own', `<g transform="translate(16 4) scale(1.3)">${gear(C.lilac)}</g>`],
          ['kube-public', C.mint, 'anyone can read', `<g transform="translate(36 26)">${globe(22)}</g>`],
          ['kube-node-lease', C.coral, 'node heartbeats', `<path d="M2 28 H18 L24 12 L32 44 L40 20 L46 28 H70" stroke="${C.coral}" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round" class="draw" style="--len:120;--d:1.4s"/>`]];
        return svg(rooms.map(([n, c, cap, icon], i) => {
          const x = 14 + (i % 2) * 170, y = 14 + Math.floor(i / 2) * 120;
          return `<g class="rise" style="--d:${(.1 + i * .2).toFixed(2)}s"><rect x="${x}" y="${y}" width="162" height="110" rx="18" fill="#fff" stroke="${c}" stroke-width="2"/>
              <path d="M${x} ${y + 18} a18 18 0 0 1 18 -18 h126 a18 18 0 0 1 18 18 v12 h-162z" fill="${c}"/></g>
            ${mono(x + 81, y + 21, n, { size: 11.5, color: '#fff' })}
            ${at(x + 46, y + 38, icon, { d: .3 + i * .2 })}
            ${txt(x + 81, y + 100, cap, { size: 10.5, color: tone(c, -28), d: .4 + i * .2 })}`;
        }).join(''), { label: 'Four starting namespaces as rooms: default for your things, kube-system for Kubernetes itself, kube-public readable by anyone, and kube-node-lease for node heartbeats' });
      },
    },
    {
      tag: 'Big idea',
      title: 'Pick a room with kubectl',
      body: `<p>Add <code>--namespace</code> (or <code>-n</code>) to work in one namespace for a single command. To stop typing it every time, save it as your default:</p>
             <p><code>kubectl config set-context --current --namespace=shop</code></p>`,
      key: '-n for one command; set-context to make it stick.',
      scene: () => svg(`
        ${at(10, 10, terminal(['$ kubectl create namespace shop', '$ kubectl get pods --namespace=shop', '$ kubectl get pods -n blog', '$ kubectl config set-context --current \\', '    --namespace=shop'], { w: 340, h: 120, size: 10.5 }), { anim: 'rise' })}
        ${area(14, 148, 160, 98, 'namespace: shop', { color: C.sky, d: 1.6 })}
        ${area(186, 148, 160, 98, 'namespace: blog', { color: C.lilac, d: 1.7 })}
        ${[0, 1].map((i) => at(30 + i * 70, 170, pod({ n: 1, colors: [C.sky], label: '' }), { s: .9, d: 1.8 + i * .1 })).join('')}
        ${[0, 1].map((i) => at(202 + i * 70, 170, pod({ n: 1, colors: [C.lilac], label: '' }), { s: .9, d: 1.9 + i * .1 })).join('')}
      `, { label: 'Terminal: create the namespace shop, list pods with --namespace=shop and -n blog, then save shop as the default namespace; below, the shop and blog namespaces with their pods' }),
    },
    {
      tag: 'Big idea',
      title: 'Labels are stickers',
      body: `<p>A label is a <b>key and value</b> you stick on an object: <code>app: shop</code>, <code>tier: frontend</code>, <code>env: production</code>. One object can wear many labels, and many objects can share one.</p>
             <p>Kubernetes doesn’t give them meaning. <b>You</b> choose labels that make sense to your team.</p>`,
      key: 'Labels describe things; they don’t have to be unique.',
      scene: () => svg(`
        ${[0, 1, 2].map((i) => {
          const x = 6 + i * 114, p = [PODS[0], PODS[2], PODS[4]][i];
          return `${at(x + 22, 26, pod({ n: 1, colors: [[C.sky, C.mint, C.coral][i]], label: '' }), { s: 1.1, d: .1 + i * .15 })}
            ${['app', 'tier', 'env'].map((k, j) => at(x + 2, 110 + j * 30, sticker(`${k}: ${p[k]}`, LCOL[k]), { d: .5 + i * .15 + j * .12 })).join('')}`;
        }).join('')}
        ${pill(80, 222, 'many per object', { bg: C.ink, size: 10.5, d: 1.5 })}${pill(260, 222, 'shared by many', { bg: C.ink, size: 10.5, d: 1.6 })}
        <path d="M30 116 C 90 94, 120 94, 150 116" stroke="${C.sky}" stroke-width="1.8" stroke-dasharray="4 4" fill="none" class="fadein" style="--d:1.7s"/>
      `, { label: 'Three pods, each wearing three label stickers for app, tier and env; two pods share app: shop and tier: frontend' }),
    },
    {
      tag: 'Try it',
      title: 'Pick pods by label',
      body: `<p>A <b>[[label selector|label-selector]]</b> picks objects by their labels. Choose a selector and see which pods match. A comma means <b>and</b>: every part must match.</p>`,
      key: 'Selectors pick by label; a comma means “and”.',
      mount(el) {
        let sel = 0;
        const paint = widget(el, {
          view: '0 0 360 250', label: 'Six pods with labels; the chosen label selector highlights the pods that match',
          controls: pills(SELECTORS.map(([s], i) => [String(i), s]), '0', 'data-s'),
        }, (sv, ro) => {
          const [s, fn] = SELECTORS[sel];
          let o = `<rect x="6" y="4" width="348" height="28" rx="10" fill="${C.ink}"/>${mono(16, 22, '$', { size: 10.5, color: '#5BE3B5', anchor: 'start' })}${mono(30, 22, `kubectl get pods -l '${s}'`, { size: 10.5, color: '#F4F6FF', anchor: 'start', weight: 700 })}`;
          let n = 0;
          PODS.forEach((p, i) => {
            const x = 6 + (i % 3) * 118, y = 40 + Math.floor(i / 3) * 104, ok = fn(p);
            if (ok) n++;
            o += `<g ${ok ? '' : 'opacity=".38"'}><rect x="${x}" y="${y}" width="112" height="98" rx="14" fill="#fff" stroke="${ok ? C.mint : '#D5DCF7'}" stroke-width="${ok ? 2.6 : 1.6}"/>
              <g transform="translate(${x + 8} ${y + 6}) scale(.55)">${pod({ n: 1, colors: [C.sky], label: '' })}</g>${mono(x + 48, y + 26, `pod-${i + 1}`, { size: 10.5, color: C.ink2, anchor: 'start' })}
              ${['app', 'tier', 'env'].map((k, j) => `<rect x="${x + 8}" y="${y + 42 + j * 18}" width="100" height="16" rx="8" fill="${LCOL[k]}" fill-opacity=".16"/>${mono(x + 11, y + 53.5 + j * 18, `${k}=${p[k]}`, { size: 10.5, color: tone(LCOL[k], -30), anchor: 'start', weight: 700 })}`).join('')}</g>
              ${ok ? `<g transform="translate(${x + 88} ${y - 4}) scale(.8)">${check()}</g>` : ''}`;
          });
          sv.innerHTML = o;
          ro.innerHTML = good(`${n} of 6 pods match`) + (s.includes(',') && !s.includes('(') ? note(' Both parts must match') : s.includes('!=') ? note(' != means “not equal”') : s.includes(' in ') ? note(' “in” means any value in the list') : '');
          press(el, String(sel), 'data-s');
        });
        el.onclick = (e) => { const b = e.target.closest('[data-s]'); if (b) { sel = +b.dataset.s; paint(); } };
      },
    },
    {
      tag: 'Careful',
      title: 'Don’t make a room for every version',
      body: `<p>Running a stable and a test version of the same app? You don’t need two namespaces. Keep them in one and tell them apart with labels, like <code>release: stable</code> and <code>release: canary</code>.</p>
             <p>Namespaces are meant for many teams or projects. A small cluster may not need extra ones at all.</p>`,
      key: 'Namespaces for teams; labels for versions.',
      scene: () => svg(`
        <g class="rise" style="--d:0s"><rect x="10" y="12" width="166" height="236" rx="18" fill="${C.coral2}" stroke="${C.coral}" stroke-width="1.8"/></g>
        <g class="rise" style="--d:.3s"><rect x="184" y="12" width="166" height="236" rx="18" fill="${C.mint2}" stroke="${C.mint}" stroke-width="1.8"/></g>
        ${area(22, 40, 142, 82, 'ns: shop-v1', { color: C.coral, fill: '#fff', fo: .8, d: .3 })}
        ${area(22, 136, 142, 82, 'ns: shop-v2', { color: C.coral, fill: '#fff', fo: .8, d: .45 })}
        ${at(64, 62, pod({ n: 1, colors: [C.sky], label: '' }), { s: .9, d: .5 })}${at(64, 158, pod({ n: 1, colors: [C.sun], label: '' }), { s: .9, d: .6 })}
        ${at(130, 20, cross(), { s: .9, d: 1 })}
        ${txt(93, 238, 'extra walls', { size: 10.5, color: '#B5321E', d: 1.1 })}
        ${area(196, 40, 142, 178, 'ns: shop', { color: '#12997B', fill: '#fff', fo: .8, d: .6 })}
        ${at(236, 64, pod({ n: 1, colors: [C.sky], label: '' }), { s: .9, d: .7 })}${at(204, 124, sticker('release: stable', C.sky), { d: .9 })}
        ${at(236, 150, pod({ n: 1, colors: [C.sun], label: '' }), { s: .9, d: .8 })}${at(204, 196, sticker('release: canary', '#E0A21E'), { d: 1 })}
        ${at(316, 20, check(), { s: .9, d: 1.2 })}
        ${txt(267, 238, 'one room, two labels', { size: 10.5, color: '#0B7A60', d: 1.3 })}
      `, { label: 'Left, crossed out: two namespaces, one per version. Right, ticked: one namespace where two versions are told apart by release labels' }),
    },
    {
      tag: 'Recap',
      title: 'Rooms and badges',
      body: `<ul><li>A <b>namespace</b> is a room in the cluster; names are unique inside it.</li><li>New clusters start with <code>default</code>, <code>kube-system</code>, <code>kube-public</code> and <code>kube-node-lease</code>.</li><li>Use <code>-n</code> or <code>set-context</code> to pick one.</li><li><b>Labels</b> are key/value badges; <b>selectors</b> pick by them. Add <code>-A</code> to search every namespace.</li></ul>`,
      scene: () => svg(`
        ${area(14, 16, 160, 150, 'namespace: shop', { color: C.sky, d: 0 })}
        ${area(186, 16, 160, 150, 'namespace: blog', { color: C.lilac, d: .15 })}
        ${[0, 1].map((i) => at(30 + i * 70, 50, kpod({ label: i ? 'api' : 'web' }), { d: .3 + i * .1 })).join('')}
        ${[0, 1].map((i) => at(202 + i * 70, 50, kpod({ label: i ? 'db' : 'web', color: C.lilac }), { d: .4 + i * .1 })).join('')}
        ${at(32, 140, sticker('tier: frontend', C.lilac), { d: .8 })}${at(212, 140, sticker('tier: frontend', C.lilac), { d: .9 })}
        ${flow('M140 214 C 100 214, 70 190, 60 160', { color: C.lilac, dur: 1.2, dots: 1, delay: 1.1 })}${flow('M220 214 C 260 214, 250 190, 240 160', { color: C.lilac, dur: 1.2, dots: 1, delay: 1.2 })}
        ${pill(180, 214, '-A -l tier=frontend', { bg: C.ink, size: 11, d: 1 })}
      `, { label: 'Recap: two namespaces with pods; kubectl with -A and the selector tier=frontend picks pods from both' }),
    },
  ],
  quiz: [
    { q: 'Two teams both want a Deployment called <code>web</code> in the same cluster. What works?', options: ['Only the team that creates it first can', 'Give the two Deployments different labels', 'Put each in its own namespace', 'Run a separate cluster for each team'], answer: 2, why: 'Names must be unique only <b>inside</b> a [[namespace|k8s-namespace]]. Two namespaces can each have a <code>web</code>.' },
    { q: 'Which pods does <code>kubectl get pods -l app=shop,tier=frontend</code> list?', options: ['Pods with app=shop or tier=frontend', 'Pods with both app=shop and tier=frontend', 'Only pods named shop or frontend', 'Every pod in every namespace'], answer: 1, why: 'In a [[label selector|label-selector]], the comma means <b>and</b>: every part must match.' },
    { q: 'Which of these is <b>not</b> inside any namespace?', options: ['A Deployment', 'A Service', 'A pod', 'A node'], answer: 3, why: 'Nodes belong to the whole cluster. Pods, Services and Deployments live in a namespace.' },
    { q: 'You run a stable and a canary version of one app. How should you tell them apart?', options: ['A separate namespace for the stable and the canary version', 'Labels like release: stable and release: canary', 'A separate cluster for each version', 'Different image registries for each version'], answer: 1, why: 'The Kubernetes docs suggest [[labels|k8s-label]] for slightly different versions of the same software, in one namespace.' },
  ],
  recap: '<b>Namespaces</b> split one cluster into rooms where names must be unique. <b>Labels</b> are key/value badges on objects, and <b>label selectors</b> pick objects by them, across the rooms you choose.',
  sources: [
    { label: 'Kubernetes docs: Namespaces', url: 'https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/' },
    { label: 'Kubernetes docs: Labels and Selectors', url: 'https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/' },
    { label: 'Kubernetes docs: kubectl Quick Reference', url: 'https://kubernetes.io/docs/reference/kubectl/quick-reference/' },
    { label: 'Kubernetes docs: Share a Cluster with Namespaces', url: 'https://kubernetes.io/docs/tasks/administer-cluster/namespaces/' },
  ],
};
