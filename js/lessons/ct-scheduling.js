import { svg, at, C, person, nimbus, check, cross, flow, pill, txt, bubble, ground, warn, panel } from '../art.js';
import { ship, doc, helm, terminal, shield } from '../art2.js';
import { tone } from '../light.js';
import { tx, widget, good, bad, note, code, area } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
const mono = (x, y, s, { size = 10, color = C.ink2, weight = 700, anchor = 'start' } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${color}" ${MONO}>${s}</text>`;

/** A round banquet table seen from above, with chairs. ~70 x 52. */
const table = (c = C.sky, chairs = 6, taken = 0) => {
  let o = `<ellipse cx="35" cy="42" rx="34" ry="9" fill="#9AA8DE" opacity=".25"/>`;
  for (let i = 0; i < chairs; i++) {
    const a = (i / chairs) * Math.PI * 2 - Math.PI / 2, x = 35 + Math.cos(a) * 33, y = 24 + Math.sin(a) * 20;
    o += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="${i < taken ? c : '#fff'}" stroke="${tone(c, -10)}" stroke-width="1.4"/>`;
  }
  return `${o}<ellipse cx="35" cy="24" rx="26" ry="15" fill="#fff" stroke="${c}" stroke-width="2.4"/><ellipse cx="35" cy="22" rx="18" ry="8" fill="${c}" opacity=".14"/>`;
};

/** A node card: dark title strip and a soft body. */
const nodeCard = (w, h, label, c = C.steel2) => `<rect width="${w}" height="${h}" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>
  <path d="M0 14 a14 14 0 0 1 14 -14 h${w - 28} a14 14 0 0 1 14 14 v6 h-${w}z" fill="${c}"/>${tx(w / 2, 14.5, label, { size: 10.5, color: '#fff', weight: 800 })}`;

/** A small pod capsule with a name. ~w x 26. */
const podChip = (name, c = C.sky, w = 50) => `<rect width="${w}" height="26" rx="13" fill="${c}"/><rect x="3" y="3" width="${w - 6}" height="9" rx="4.5" fill="#fff" opacity=".22"/>${mono(w / 2, 17.5, name, { size: 10.5, color: '#fff', weight: 800, anchor: 'middle' })}`;

/** A tag pill drawn without animation. */
const tag = (x, y, s, bg, fg = '#fff', size = 10.5) => {
  const w = Math.round(s.length * size * 0.6 + 12);
  return `<rect x="${x}" y="${y}" width="${w}" height="17" rx="8.5" fill="${bg}"/><text x="${x + w / 2}" y="${y + 12.4}" text-anchor="middle" font-size="${size}" font-weight="800" fill="${fg}" ${MONO}>${s}</text>`;
};

/** A "reserved" barrier with stripes. ~60 x 30. */
const barrier = () => `<rect x="4" y="12" width="4" height="22" fill="${C.ink2}"/><rect x="52" y="12" width="4" height="22" fill="${C.ink2}"/>
  <rect width="60" height="14" rx="4" fill="${C.coral}"/>${[0, 1, 2, 3].map((i) => `<path d="M${8 + i * 14} 14 L${16 + i * 14} 0 H${22 + i * 14} L${14 + i * 14} 14z" fill="#fff" opacity=".85"/>`).join('')}`;

const PODS = {
  db: { c: C.lilac, rule: 'needs node label disk=ssd' },
  train: { c: C.sun, rule: 'needs gpu=true and tolerates the gpu taint' },
  'web-1': { c: C.sky, rule: 'web pods must sit in different zones' },
  'web-2': { c: C.sky, rule: 'web pods must sit in different zones' },
};
const NODES = [
  { id: 'node-1', zone: 'a', ssd: true },
  { id: 'node-2', zone: 'b', gpu: true, taint: true },
  { id: 'node-3', zone: 'b' },
];

export default {
  id: 'ct-scheduling',
  title: 'The scheduler: affinity and taints',
  steps: [
    {
      tag: 'Story',
      title: 'The wedding seating planner',
      body: `<p>At a big wedding, a <b>seating planner</b> puts each guest at a table. Some tables are full. One is <b>reserved</b> for the band. Two cousins must sit <b>together</b>; two rivals must sit <b>apart</b>.</p>
             <p>Kubernetes has a planner too: the <b>[[scheduler|k8s-scheduler]]</b>. Guests are <b>[[pods|pod]]</b>, tables are <b>[[nodes|k8s-node]]</b>, and the seating rules are what this lesson is about.</p>`,
      key: 'The scheduler seats each new pod on a node.',
      scene: () => svg(`${ground(230)}
        ${at(20, 120, person({ color: C.lilac, hair: '#3B2A1E' }), { s: 1.45, d: 0 })}
        ${at(54, 150, doc({ accent: C.lilac }), { s: .62, d: .2 })}
        ${bubble(12, 40, ['who sits where?'], { w: 112, tail: 'bl', d: .4 })}
        ${at(148, 30, table(C.sky, 6, 6), { s: 1, d: .3 })}${txt(183, 98, 'full', { size: 10.5, color: C.muted, d: .4 })}
        ${at(262, 30, table(C.coral, 6, 0), { s: 1, d: .45 })}${at(267, 58, barrier(), { s: .7, d: .7 })}${txt(297, 98, 'reserved', { size: 10.5, color: C.coral, d: .8 })}
        ${at(206, 128, table(C.mint, 6, 3), { s: 1.1, d: .6 })}${txt(245, 200, 'free seats', { size: 10.5, color: '#0B7A60', d: .7 })}
        ${flow('M110 170 C 140 170, 170 170, 206 160', { color: C.mint, dur: 1.4, dots: 2, delay: 1 })}
        ${pill(120, 248, 'guests = pods', { bg: C.ink, size: 10, d: 1.2 })}${pill(250, 248, 'tables = nodes', { bg: C.ink, size: 10, d: 1.3 })}
      `, { label: 'A seating planner decides where guests sit: one table is full, one is reserved, one has free seats' }),
    },
    {
      tag: 'Big idea',
      title: 'Two steps: filter, then score',
      body: `<p>For every new pod, the scheduler first <b>filters</b>: it drops nodes that cannot run the pod, for example because they lack the CPU or memory it requests. The rest are <b>feasible</b>.</p>
             <p>Then it <b>scores</b> the feasible nodes and picks the highest. Ties are broken at random. It tells the API server its choice; this is called <b>binding</b>.</p>`,
      key: 'Filter out what can’t work, score what can, pick the best.',
      scene: () => svg(`
        ${at(14, 104, podChip('new pod', C.sky, 70), { d: 0 })}
        ${flow('M86 117 H 104', { color: C.sky, dur: .8, dots: 1, delay: .2 })}
        ${txt(162, 22, '1. filter', { size: 11.5, color: C.ink, d: .1 })}${txt(292, 22, '2. score', { size: 11.5, color: C.ink, d: .6 })}
        ${['node-1', 'node-2', 'node-3', 'node-4', 'node-5'].map((n, i) => {
          const ok = [true, false, true, true, false][i], y = 34 + i * 42;
          return `${at(108, y, `<rect width="108" height="32" rx="10" fill="${ok ? '#fff' : '#F6F7FC'}" stroke="${ok ? '#D5DCF7' : '#E3E6F3'}" stroke-width="1.6"/>${mono(14, 20.5, n, { size: 10.5, color: ok ? C.ink2 : '#A5ABCB' })}`, { d: .2 + i * .08 })}
            ${at(190, y + 5, ok ? check() : cross(), { s: .95, d: .5 + i * .08 })}
            ${ok ? '' : txt(240, y + 20, ['', 'not enough memory', '', '', 'not enough CPU'][i], { size: 10, color: C.coral, anchor: 'start', d: .6 + i * .08 })}`;
        }).join('')}
        ${[[0, 50, C.sky], [2, 70, C.mint], [3, 32, C.lilac]].map(([i, w, c], k) => {
          const y = 34 + i * 42;
          return `<path d="M218 ${y + 16} H 238" stroke="#D5DCF7" stroke-width="2" class="fadein" style="--d:${.8 + k * .1}s"/>
            ${at(242, y + 6, `<rect width="76" height="20" rx="10" fill="#EEF1FB"/><rect width="${w}" height="20" rx="10" fill="${c}"/>`, { d: .9 + k * .12, anim: 'rise' })}`;
        }).join('')}
        ${at(324, 119, check(), { s: .95, d: 1.4 })}
        ${pill(180, 248, 'highest score wins → binding', { bg: C.ink, size: 10, d: 1.6 })}
      `, { label: 'Five nodes: two are filtered out for lack of memory or CPU, the other three get scores, and the highest one wins' }),
    },
    {
      tag: 'Big idea',
      title: 'Ask for a kind of node',
      body: `<p>Nodes carry <b>[[labels|k8s-label]]</b>, like <code>disktype=ssd</code>. The simplest rule is <b>nodeSelector</b>: “only nodes with these labels”.</p>
             <p><b>[[Node affinity|node-affinity]]</b> says the same with more power. <b>Required</b> rules must be met. <b>Preferred</b> rules add points (weight 1 to 100), but the pod still runs elsewhere if none match. Both are checked only when the pod is placed.</p>`,
      key: 'Required = must. Preferred = nice to have.',
      scene: () => svg(`
        ${code(12, 12, 160, ['spec:', '  nodeSelector:', ['    disktype: ssd', '#FFD36B']], { size: 10.5, d: 0 })}
        ${at(196, 16, terminal(['$ kubectl label nodes \\', '  worker0 disktype=ssd'], { w: 152, h: 62, size: 9.5, cursor: false }), { d: .2 })}
        ${[0, 1, 2].map((i) => `${at(14 + i * 118, 152, ship({ cargo: i === 1 ? [C.lilac, C.sky] : [C.sky, C.mint, C.coral].slice(0, 3 - i) }), { s: .85, d: .3 + i * .12 })}
          ${pill(65 + i * 118, 214, ['worker1', 'worker0', 'worker2'][i], { bg: i === 1 ? C.ink : C.steel3, size: 10, d: .4 + i * .1 })}`).join('')}
        ${pill(183, 238, 'disktype=ssd', { bg: C.sun, fg: C.ink, size: 10, d: .8 })}
        ${at(158, 98, podChip('db pod', C.lilac, 56), { d: .9 })}
        ${flow('M92 84 C 120 92, 140 100, 158 110', { color: C.sun, dur: 1.2, dots: 1, delay: 1 })}
        ${flow('M186 126 V 150', { color: C.lilac, dur: .9, dots: 1, delay: 1.2 })}
        ${at(54, 112, cross(), { s: .85, d: 1.3 })}${at(290, 112, cross(), { s: .85, d: 1.35 })}
      `, { label: 'A nodeSelector asks for disktype ssd; only the worker0 node has that label, so the database pod lands there' }),
    },
    {
      tag: 'Big idea',
      title: 'Together or apart: pod affinity',
      body: `<p><b>[[Pod anti-affinity|pod-anti-affinity]]</b> keeps pods <b>away</b> from certain other pods, like the rivals at the wedding. Pod affinity does the opposite: it puts them <b>near</b> each other.</p>
             <p>“Near” is set by a <b>topologyKey</b>, a node label. <code>kubernetes.io/hostname</code> means “the same node”; <code>topology.kubernetes.io/zone</code> means “the same zone”. Spreading copies of an app this way means one failure can’t take them all.</p>`,
      key: 'Anti-affinity spreads copies so one failure can’t take them all.',
      scene: () => svg(`
        ${area(10, 14, 164, 196, 'zone a', { color: C.sky, d: 0 })}${area(186, 14, 164, 196, 'zone b', { color: C.lilac, d: .1 })}
        ${at(24, 140, ship({ cargo: [C.sky] }), { s: 1.12, d: .2 })}${at(200, 140, ship({ cargo: [C.sky] }), { s: 1.12, d: .3 })}
        ${at(40, 62, podChip('web-1', C.sky, 56), { d: .5 })}${at(216, 62, podChip('web-2', C.sky, 56), { d: .7 })}
        ${flow('M68 90 V 134', { color: C.sky, dur: 1, dots: 1, delay: .6 })}${flow('M244 90 V 134', { color: C.sky, dur: 1, dots: 1, delay: .8 })}
        ${at(104, 62, podChip('web-2', C.coral, 56), { d: 1 })}${at(146, 52, cross(), { s: .85, d: 1.2 })}
        ${txt(130, 108, 'not with web-1', { size: 10, color: C.coral, d: 1.2 })}
        ${pill(180, 236, 'topologyKey: zone', { bg: C.ink, size: 10.5, d: 1.4 })}
      `, { label: 'Two zones: web-1 runs in zone a, so anti-affinity sends web-2 to zone b instead of next to web-1' }),
    },
    {
      tag: 'Big idea',
      title: 'Taints keep pods away',
      body: `<p>A <b>[[taint|taint]]</b> on a node is a “reserved” sign. Pods without a matching <b>[[toleration|toleration]]</b> stay off. Effects: <b>NoSchedule</b> (no new pods), <b>PreferNoSchedule</b> (avoid if possible) and <b>NoExecute</b> (also evicts running pods).</p>
             <p>Teams taint nodes with special hardware, such as GPUs, so only pods that need it go there.</p>`,
      key: 'Taint = reserved sign. Toleration = permission to ignore it.',
      scene: () => svg(`${ground(232)}
        ${at(14, 14, terminal(['$ kubectl taint nodes node1 \\', '  key1=value1:NoSchedule'], { w: 216, h: 62, size: 10, cursor: false }), { d: 0 })}
        ${at(212, 150, ship({ color: C.steel, cargo: [C.sun, C.sun] }), { s: 1.1, d: .2 })}
        ${pill(278, 224, 'GPU node', { bg: C.ink, size: 10, d: .3 })}
        ${at(236, 102, barrier(), { s: 1.2, d: .5 })}${pill(272, 92, 'tainted', { bg: C.coral, size: 10, d: .6 })}
        ${at(30, 120, podChip('web', C.sky, 50), { d: .7 })}
        ${flow('M82 133 C 140 120, 180 118, 226 122', { color: C.coral, dur: 1.4, dots: 1, delay: .9 })}
        ${at(170, 96, cross(), { s: .9, d: 1.2 })}
        ${at(30, 176, podChip('train', C.sun, 56), { d: .9 })}${at(94, 172, shield(C.mint), { s: .7, d: 1.1 })}
        ${txt(110, 222, 'has a toleration', { size: 10, color: '#0B7A60', d: 1.2 })}
        ${flow('M124 188 C 170 190, 200 180, 228 168', { color: C.mint, dur: 1.4, dots: 2, delay: 1.3 })}
        ${at(334, 120, check(), { s: .9, d: 1.6 })}
      `, { label: 'A GPU node is tainted: a web pod without a toleration is turned away, a training pod with a toleration gets in' }),
    },
    {
      tag: 'Fact',
      title: 'Spread evenly: topology spread',
      body: `<p><b>[[Topology spread constraints|topology-spread]]</b> ask for pods to be spread across zones or nodes. <b>maxSkew</b> is how uneven it may get: the most pods in one zone minus the fewest.</p>
             <p>With zones holding 2, 2 and 1 pods and <code>maxSkew: 1</code>, the next pod must go to the zone with 1. <code>DoNotSchedule</code> makes this a must; <code>ScheduleAnyway</code> makes it a preference.</p>`,
      key: 'maxSkew limits how lopsided the spread may be.',
      scene: () => svg(`
        ${['zone a', 'zone b', 'zone c'].map((z, i) => {
          const x = 18 + i * 112, n = [2, 2, 1][i];
          return `${at(x, 30, `<rect width="100" height="168" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/><rect width="100" height="26" rx="13" fill="${[C.sky, C.lilac, C.mint][i]}"/>`, { d: i * .1, anim: 'rise' })}
            ${txt(x + 50, 47, z, { size: 11, color: '#fff', d: .1 + i * .1 })}
            ${[...Array(n)].map((_, k) => at(x + 22, 154 - k * 36, podChip('web', C.sky, 56), { d: .3 + i * .1 + k * .1 })).join('')}
            ${txt(x + 50, 220, `${n} pod${n > 1 ? 's' : ''}`, { size: 11, color: C.ink2, d: .5 + i * .1 })}`;
        }).join('')}
        ${at(254, 118, `<rect width="56" height="26" rx="13" fill="none" stroke="${C.mint}" stroke-width="2.2" stroke-dasharray="5 4"/>${mono(28, 17.5, 'next', { size: 10, color: '#0B7A60', weight: 800, anchor: 'middle' })}`, { d: 1 })}
        ${at(316, 92, check(), { s: .9, d: 1.3 })}
        ${pill(180, 246, 'maxSkew: 1  →  zone c', { bg: C.ink, size: 10.5, d: 1.4 })}
      `, { label: 'Three zones with 2, 2 and 1 pods; with maxSkew 1 the next pod goes to zone c' }),
    },
    {
      tag: 'Try it',
      title: 'Seat the pods',
      body: `<p>Place four pods on three nodes. Each node fits <b>two</b> pods. Pick a pod, then pick a node. The scheduler will say no if a rule is broken.</p>`,
      key: 'Every rule removes some nodes; together they leave one answer.',
      mount(el) {
        const place = {}; let sel = 'db', msg = '';
        const count = (nid, except) => Object.entries(place).filter(([p, n]) => n === nid && p !== except).length;
        const why = (p, n) => {
          if (count(n.id, p) >= 2) return `${n.id} is full`;
          if (n.taint && p !== 'train') return `${n.id} is tainted and ${p} has no toleration`;
          if (p === 'db' && !n.ssd) return `${n.id} has no disk=ssd label`;
          if (p === 'train' && !n.gpu) return `${n.id} has no gpu=true label`;
          if (p.startsWith('web')) {
            const o = p === 'web-1' ? 'web-2' : 'web-1';
            if (place[o] && NODES.find((x) => x.id === place[o]).zone === n.zone) return `${o} is already in zone ${n.zone}`;
          }
          return '';
        };
        const paint = widget(el, {
          view: '0 0 360 214', label: 'Three nodes and four pods to place; the scheduler rejects placements that break a rule',
          controls: `<div class="w-row"><span style="align-self:center;font-size:13px;font-weight:800">Pod:</span>${Object.keys(PODS).map((p) => `<button class="w-pill" data-p="${p}">${p}</button>`).join('')}</div><div class="w-row"><span style="align-self:center;font-size:13px;font-weight:800">Node:</span>${NODES.map((n) => `<button class="w-pill" data-n="${n.id}">${n.id}</button>`).join('')}<button class="w-pill" data-r>Reset</button></div>`,
        }, (sv, ro) => {
          let o = '';
          NODES.forEach((n, i) => {
            const x = 6 + i * 118;
            o += `<g transform="translate(${x} 6)">${nodeCard(112, 136, n.id, n.taint ? C.steel : C.steel2)}
              ${tag(8, 28, `zone ${n.zone}`, n.zone === 'a' ? C.sky : C.lilac)}
              ${n.ssd ? tag(8, 48, 'disk=ssd', C.lilac2, '#5638C9') : ''}${n.gpu ? tag(8, 48, 'gpu=true', C.sun2, '#8A5A00') : ''}
              ${n.taint ? tag(8, 68, 'tainted: gpu', C.coral2, '#B5321E') : ''}
              ${[0, 1].map((k) => `<rect x="${6 + k * 51}" y="92" width="49" height="34" rx="11" fill="#F4F6FF" stroke="#D5DCF7" stroke-dasharray="4 3"/>`).join('')}</g>`;
            Object.entries(place).filter(([, nid]) => nid === n.id).forEach(([p], k) => { o += `<g transform="translate(${x + 8 + k * 51} 102)">${podChip(p, PODS[p].c, 46)}</g>`; });
          });
          o += `<rect x="6" y="150" width="348" height="58" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>`;
          o += `<g transform="translate(16 160)">${podChip(sel, PODS[sel].c, 56)}</g>${tx(80, 177, PODS[sel].rule, { size: 10.5, anchor: 'start', color: C.ink2 })}`;
          const wait = Object.keys(PODS).filter((p) => !place[p]);
          o += tx(16, 201, wait.length ? `still waiting: ${wait.join(', ')}` : 'everyone is seated', { size: 10.5, anchor: 'start', color: wait.length ? C.muted : '#0B7A60' });
          sv.innerHTML = o;
          if (!wait.length) ro.innerHTML = good('All four placed, and every rule holds');
          else ro.innerHTML = msg || note(`Pick a node for ${sel}`);
          el.querySelectorAll('[data-p]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.p === sel)));
        });
        el.onclick = (e) => {
          const p = e.target.closest('[data-p]'), n = e.target.closest('[data-n]'), r = e.target.closest('[data-r]');
          if (r) { for (const k in place) delete place[k]; sel = 'db'; msg = ''; }
          if (p) { sel = p.dataset.p; msg = ''; }
          if (n) {
            const node = NODES.find((x) => x.id === n.dataset.n), w = why(sel, node);
            if (w) msg = bad(`Filtered out: ${w}`);
            else { place[sel] = node.id; msg = good(`${sel} placed on ${node.id}`); const next = Object.keys(PODS).find((k) => !place[k]); if (next) sel = next; }
          }
          paint();
        };
      },
    },
    {
      tag: 'Careful',
      title: 'Too many rules, nowhere to sit',
      body: `<ul><li>If no node passes the filter, the pod stays <b>Pending</b> until one does. Strict rules can leave it waiting for ever.</li><li>A toleration only <b>allows</b> a pod onto a tainted node; it does not <b>pull</b> it there. Add a node label and node affinity too.</li><li>Inter-pod affinity takes a lot of work to compute. The docs advise against it in clusters larger than several hundred nodes.</li></ul>`,
      key: 'Every hard rule shrinks the list of nodes. Keep it short.',
      scene: () => svg(`${ground(230)}
        ${[0, 1, 2].map((i) => `${at(14 + i * 116, 166, ship({ cargo: [C.steel3, C.steel3, C.steel3] }), { s: .9, d: i * .12 })}${at(72 + i * 116, 134, cross(), { s: .9, d: .6 + i * .15 })}`).join('')}
        ${at(132, 54, podChip('Pending', C.coral, 96), { d: .4 })}
        ${at(232, 30, warn(), { s: 1, d: .8 })}
        ${bubble(22, 24, ['no seat anywhere'], { w: 112, tail: 'br', d: 1 })}
        ${['needs ssd', 'needs zone c', 'no taints'].map((r, i) => pill(70 + i * 110, 114, r, { bg: C.ink2, size: 10, d: 1.1 + i * .1 })).join('')}
        ${at(286, 52, nimbus({ mood: 'worried' }), { s: .8, anim: 'float', d: 1.3 })}
        ${pill(180, 244, 'waits as Pending until a node passes', { bg: C.coral, size: 10.5, d: 1.5 })}
      `, { label: 'A pod stuck as Pending because every node fails one of its strict rules' }),
    },
    {
      tag: 'Recap',
      title: 'Every pod gets a seat',
      body: `<ul><li>The <b>scheduler</b> filters out nodes that can’t run a pod, then scores the rest.</li><li><b>nodeSelector</b> and <b>node affinity</b> pull pods towards labelled nodes.</li><li><b>Pod (anti-)affinity</b> keeps pods together or apart.</li><li><b>Taints</b> push pods away unless they have a <b>toleration</b>.</li><li><b>Topology spread</b> keeps copies even across zones.</li></ul>`,
      scene: () => svg(`${ground(228)}
        ${at(150, 22, helm(C.sky), { s: 1.4, d: 0 })}
        ${[0, 1, 2].map((i) => `${at(14 + i * 116, 160, ship({ cargo: [[C.sky, C.lilac], [C.sun, C.sky], [C.mint, C.sky]][i] }), { s: .85, d: .2 + i * .12 })}
          ${flow(`M180 88 C ${180 + (i - 1) * 40} 120, ${66 + i * 116} 120, ${66 + i * 116} 150`, { color: [C.sky, C.sun, C.mint][i], dur: 1.4, dots: 1, delay: .6 + i * .2 })}`).join('')}
        ${pill(64, 30, 'filter', { bg: C.coral, size: 10.5, d: .9 })}${pill(296, 30, 'score', { bg: C.mint, size: 10.5, d: 1 })}
        ${pill(64, 62, 'affinity', { bg: C.sky, size: 10.5, d: 1.1 })}${pill(296, 62, 'taints', { bg: C.lilac, size: 10.5, d: 1.2 })}
        ${pill(180, 246, 'every pod seated', { bg: C.ink, size: 10.5, d: 1.4 })}
      `, { label: 'Recap: the scheduler sends pods to three nodes after filtering and scoring, using affinity and taints' }),
    },
  ],
  quiz: [
    { q: 'A pod asks for more memory than any node has free. What happens?', options: ['It runs on the biggest node and uses swap', 'It stays Pending until a node can fit it', 'Kubernetes deletes it and logs an error', 'It is placed on a control-plane node instead'], answer: 1, why: 'Every node fails the filter step, so the pod waits unscheduled (Pending) until one is feasible.' },
    { q: 'You add a toleration for the gpu taint to a web pod. Where will it run?', options: ['Always on a GPU node: the toleration pulls it there', 'Never on a GPU node', 'On any node it fits, GPU nodes included', 'Only on nodes that carry the same taint'], answer: 2, why: 'A [[toleration|toleration]] allows a tainted node but does not attract the pod. Use node affinity to pull it there.' },
    { q: 'Which rule keeps three copies of your app in three different zones?', options: ['nodeSelector: disktype=ssd', 'A NoExecute taint on every node', 'Preferred node affinity with weight 100', 'Pod anti-affinity on the zone label'], answer: 3, why: '[[Pod anti-affinity|pod-anti-affinity]] with <code>topology.kubernetes.io/zone</code> keeps matching pods out of the same zone.' },
    { q: 'What is the difference between required and preferred node affinity?', options: ['Required must match; preferred only adds to the score', 'Preferred is checked first, required later', 'Required rules apply only to GPU nodes', 'None: both are hard rules the pod must meet'], answer: 0, why: '[[Node affinity|node-affinity]]: required is a hard filter; preferred only changes the score.' },
  ],
  recap: 'The <b>scheduler</b> filters and scores nodes for each pod. <b>nodeSelector</b>, <b>node affinity</b> and <b>pod anti-affinity</b> steer where pods go, <b>taints</b> and <b>tolerations</b> reserve nodes, and <b>topology spread</b> keeps copies even.',
  sources: [
    { label: 'Kubernetes docs: Kubernetes Scheduler', url: 'https://kubernetes.io/docs/concepts/scheduling-eviction/kube-scheduler/' },
    { label: 'Kubernetes docs: Assigning Pods to Nodes', url: 'https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/' },
    { label: 'Kubernetes docs: Assign Pods to Nodes (task)', url: 'https://kubernetes.io/docs/tasks/configure-pod-container/assign-pods-nodes/' },
    { label: 'Kubernetes docs: Taints and Tolerations', url: 'https://kubernetes.io/docs/concepts/scheduling-eviction/taint-and-toleration/' },
    { label: 'Kubernetes docs: Pod Topology Spread Constraints', url: 'https://kubernetes.io/docs/concepts/scheduling-eviction/topology-spread-constraints/' },
    { label: 'Kubernetes docs: Pod Lifecycle', url: 'https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/' },
  ],
};
