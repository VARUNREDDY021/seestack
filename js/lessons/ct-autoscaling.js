import { svg, at, C, person, crowd, nimbus, check, cross, flow, pill, txt, bubble, ground } from '../art.js';
import { pod, ship, gauge, robot, terminal, container, stat } from '../art2.js';
import { tx, widget, good, bad, note, pills, press, list } from '../kit.js';

/** pod() with its name label kept at least 9.6px on screen when the pod is drawn at scale s. */
const podS = (s, o, min = 9.6) => pod(o).replace('font-size="9.5"', `font-size="${Math.max(9.5, min / s).toFixed(1)}"`);
/** Sea band with soft waves, from y down. */
const sea = (y = 196) => `<g aria-hidden="true"><path d="M0 ${y} Q30 ${y - 6} 60 ${y} T120 ${y} T180 ${y} T240 ${y} T300 ${y} T360 ${y} V260 H0z" fill="#BCD0FF"/>
  <path d="M0 ${y + 18} Q30 ${y + 12} 60 ${y + 18} T120 ${y + 18} T180 ${y + 18} T240 ${y + 18} T300 ${y + 18} T360 ${y + 18} V260 H0z" fill="#A6BEFA" opacity=".8"/>
  <path d="M0 ${y} Q30 ${y - 6} 60 ${y} T120 ${y} T180 ${y} T240 ${y} T300 ${y} T360 ${y}" stroke="#fff" stroke-opacity=".8" stroke-width="1.6" fill="none"/></g>`;

/** A shop till with a cashier behind it, ~60 x 76. open=false shows an empty till. */
const till = (c = C.sky, open = true, shirt = C.mint) => `${open ? `<g transform="translate(15 0) scale(.95)">${person({ color: shirt })}</g>` : ''}
  <rect y="40" width="60" height="36" rx="8" fill="${c}"/><path d="M6 42 H54" stroke="#fff" stroke-opacity=".5" stroke-width="1.3" stroke-linecap="round"/>
  <rect x="6" y="28" width="22" height="14" rx="3" fill="${C.ink2}"/><rect x="9" y="31" width="16" height="8" rx="2" fill="${open ? '#9FE8D2' : '#7D84B5'}"/>`;

/** Straight arrow with a head. */
const arrow = (x1, y1, x2, y2, c = C.ink2, d = 0, w = 2.4) => {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
  const bx = x2 - ux * 9, by = y2 - uy * 9;
  return `<g class="fadein" style="--d:${d}s"><path d="M${x1} ${y1} L${bx.toFixed(1)} ${by.toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>
    <path d="M${x2} ${y2} L${(bx - uy * 5).toFixed(1)} ${(by + ux * 5).toFixed(1)} L${(bx + uy * 5).toFixed(1)} ${(by - ux * 5).toFixed(1)}z" fill="${c}" data-flat=""/></g>`;
};

// Try it: HPA maths with 4 pods now, a 60% CPU target, min 2 and max 10.
const NOW = 4, TARGET = 60, MIN = 2, MAX = 10;
const LOADS = [30, 45, 58, 90, 150, 240];

export default {
  id: 'ct-autoscaling',
  title: 'Autoscaling',
  steps: [
    {
      tag: 'Story',
      title: 'Open another till',
      body: `<p>A supermarket gets busy. The manager can <b>open more tills</b>, give a slow till a <b>faster machine</b>, or, if every till is in use, find <b>more floor space</b>.</p>
             <p>Kubernetes has an autoscaler for each: more pods, bigger pods, more nodes. This lesson covers all three.</p>`,
      key: 'More pods, bigger pods, more nodes.',
      scene: () => svg(`${ground(230)}
        ${at(12, 192, crowd(5), { s: 1.05, d: 0 })}
        ${[[104, true, C.mint], [182, true, C.lilac], [260, false, C.sun]].map(([x, o, sh], i) => at(x, 126, till(o ? C.sky : C.steel3, o, sh), { s: 1.25, d: .2 + i * .2 })).join('')}
        ${at(284, 134, `<g class="throb">${check(C.mint)}</g>`, { d: 1.2 })}
        ${pill(298, 244, 'opening now', { bg: C.mint, size: 10, d: 1.2 })}
        ${bubble(18, 54, ['long queue:', 'open another till!'], { w: 136, tail: 'bl', d: .8 })}
        ${at(232, 30, nimbus({ mood: 'wow' }), { s: .8, anim: 'float', d: .6 })}
      `, { label: 'A queue of shoppers waits at two busy tills while a third till is being opened' }),
    },
    {
      tag: 'Big idea',
      title: 'HPA: more pods when busy',
      body: `<p>A <b>[[HorizontalPodAutoscaler|hpa]]</b> (HPA) watches a number, such as the pods’ <b>average CPU use</b>, and compares it with your <b>target</b>.</p>
             <p>Above target, it raises the Deployment’s replica count. Below, it lowers it, never past your min and max. By default it checks every <b>15 seconds</b>.</p>`,
      key: 'HPA changes how many pods run.',
      scene: () => svg(`
        ${at(16, 64, gauge(.9, { label: 'avg CPU 90%' }), { s: 1.45, d: .1 })}
        ${pill(66, 166, 'target: 60%', { bg: C.ink, size: 10.5, d: .3 })}
        ${flow('M124 110 H 150', { color: C.coral, dur: .9, dots: 1, delay: .4 })}
        ${at(150, 78, robot({ color: C.lilac }), { s: .95, d: .4 })}
        ${txt(173, 154, 'HPA', { size: 12, color: C.lilac, d: .5 })}
        ${flow('M204 110 H 222', { color: C.mint, dur: .9, dots: 1, delay: .8 })}
        ${[[226, 30, 0], [290, 30, 0], [226, 120, 1], [290, 120, 1]].map(([x, y, n], i) => at(x, y, podS(.95, { n: 1, colors: [n ? C.mint : C.sky], label: n ? 'new' : 'pod' }), { s: .95, d: n ? 1 + i * .15 : .2 + i * .1 })).join('')}
        ${pill(290, 214, '2 pods → 4 pods', { bg: C.mint, size: 10.5, d: 1.4 })}
        ${pill(84, 214, 'checks every 15 s', { bg: '#fff', fg: C.ink2, size: 10.5, d: .6 })}
      `, { label: 'A CPU gauge at 90% against a 60% target feeds the HPA robot, which grows the Deployment from 2 pods to 4' }),
    },
    {
      tag: 'Fact',
      title: 'The maths behind it',
      body: `<p>The HPA uses one rule:</p>
             <p><code>desired = ceil(current × now ÷ target)</code></p>
             <p><code>ceil</code> means “round up”. With 4 pods at 90% CPU and a 60% target: 4 × 90 ÷ 60 = 6, so it asks for 6 pods. If the ratio is within <b>10%</b> of 1 (the default tolerance), it does nothing.</p>`,
      key: 'Pods × (now ÷ target), rounded up.',
      scene: () => svg(`
        ${stat(6, 30, '4', 'pods now', { color: C.sky, w: 68, d: .1 })}
        ${txt(87, 68, '×', { size: 18, color: C.muted, d: .2 })}
        ${stat(100, 30, '90%', 'CPU now', { color: C.coral, w: 68, d: .3 })}
        ${txt(181, 68, '÷', { size: 18, color: C.muted, d: .4 })}
        ${stat(194, 30, '60%', 'target', { color: C.ink2, w: 64, d: .5 })}
        ${txt(273, 68, '=', { size: 18, color: C.muted, d: .6 })}
        ${stat(288, 30, '6', 'pods', { color: C.mint, w: 64, d: .8 })}
        ${[...Array(6)].map((_, i) => at(22 + i * 54, 134, podS(.75, { n: 1, colors: [i < 4 ? C.sky : C.mint], label: i < 4 ? 'pod' : 'new' }), { s: .75, d: i < 4 ? .9 : 1.2 + (i - 4) * .2 })).join('')}
        ${pill(180, 226, 'ceil(4 × 90 ÷ 60) = 6', { bg: C.ink, size: 11, d: 1.4 })}
      `, { label: 'Four pods times 90% CPU divided by a 60% target equals six pods; two new pods appear' }),
    },
    {
      tag: 'Try it',
      title: 'Be the HPA',
      body: `<p>There are <b>4 pods</b> now. The target is <b>60%</b> CPU, with min <b>2</b> and max <b>10</b>. Pick the average CPU use and see what the HPA asks for.</p>
             <p>Try 58%: close to the target, so nothing changes.</p>`,
      key: 'Close to target: no change. Far off: scale, within min and max.',
      mount(el) {
        let k = 3;
        const paint = widget(el, {
          view: '0 0 360 206', label: 'HPA calculator: pods after scaling for the chosen average CPU use',
          controls: pills(LOADS.map((l, i) => [String(i), `${l}%`]), '3', 'data-l'),
        }, (sv, ro) => {
          const load = LOADS[k], ratio = load / TARGET;
          const within = Math.abs(ratio - 1) <= 0.1;
          const raw = Math.ceil(NOW * ratio - 1e-9);
          const want = within ? NOW : Math.min(MAX, Math.max(MIN, raw));
          let o = `<rect x="8" y="6" width="344" height="36" rx="12" fill="${C.ink}"/>
            <text x="22" y="29" font-size="12.5" font-weight="700" fill="#DCE2FF" font-family="ui-monospace, Menlo, Consolas, monospace">ceil(4 × ${load} ÷ 60) = <tspan fill="#FFD98A">${Math.ceil(NOW * ratio - 1e-9)}</tspan></text>
            ${tx(340, 29, within ? 'within 10%' : raw > MAX ? 'capped at max' : raw < MIN ? 'raised to min' : '', { size: 11, anchor: 'end', color: '#5BE3B5' })}`;
          for (let i = 0; i < 10; i++) {
            const x = 22 + (i % 5) * 66, y = 54 + Math.floor(i / 5) * 70;
            if (i < want) o += `<g transform="translate(${x} ${y}) scale(.85)">${podS(.85, { n: 1, colors: [i < NOW ? C.sky : C.mint], label: i < NOW ? 'pod' : 'new' }, 10.6)}</g>`;
            else if (i < NOW) o += `<rect x="${x}" y="${y}" width="51" height="49" rx="18" fill="none" stroke="${C.coral}" stroke-width="2" stroke-dasharray="5 4"/>${tx(x + 25.5, y + 29, 'removed', { size: 10, color: C.coral })}`;
            else o += `<rect x="${x}" y="${y}" width="51" height="49" rx="18" fill="none" stroke="#D3D9F0" stroke-width="1.6" stroke-dasharray="4 5"/>`;
          }
          o += `${tx(22, 196, `min ${MIN}`, { size: 10.5, anchor: 'start', color: C.muted })}${tx(338, 196, `max ${MAX}`, { size: 10.5, anchor: 'end', color: C.muted })}`;
          sv.innerHTML = o;
          if (within) ro.innerHTML = note(`${load} ÷ 60 is within 10% of 1, so the HPA keeps ${NOW} pods`);
          else if (want > NOW) ro.innerHTML = good(`Scale up: ${NOW} → ${want} pods`) + (raw > MAX ? note(` (wanted ${raw}, max is ${MAX})`) : '');
          else ro.innerHTML = bad(`Scale down: ${NOW} → ${want} pods`) + note(`${raw < MIN ? ` (min is ${MIN})` : ''}. By default it waits 5 minutes of lower readings first.`);
          press(el, String(k), 'data-l');
        });
        el.onclick = (e) => { const b = e.target.closest('[data-l]'); if (b) { k = +b.dataset.l; paint(); } };
      },
    },
    {
      tag: 'Careful',
      title: 'No request, no percentage',
      body: `<p>CPU “utilization” is a <b>percentage of the pod’s request</b>. If a container has no CPU request, the HPA cannot work it out and does nothing for that number.</p>
             <p>The HPA also needs live numbers, usually from the <b>[[Metrics Server|metrics-server]]</b> add-on. Then one command makes an HPA:</p>`,
      key: 'Set requests and install Metrics Server first.',
      scene: () => svg(`
        ${at(12, 16, terminal(['$ kubectl autoscale deployment php-apache \\', '    --cpu=50% --min=1 --max=10', '$ kubectl get hpa'], { w: 336, h: 92, title: 'from the Kubernetes walkthrough', size: 10.5 }), { d: .1, anim: 'rise' })}
        ${[[22, C.sky, 'request: 200m', 'use 100m = 50%', true], [190, C.coral, 'no request', 'use 100m = ?', false]].map(([x, c, a, b, ok], i) => `
          ${at(x, 128, `<rect width="148" height="112" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/>`, { d: .5 + i * .3, anim: 'rise' })}
          ${at(x + 12, 142, pod({ n: 1, colors: [c], label: '' }), { s: .8, d: .6 + i * .3 })}
          ${at(x + 112, 140, ok ? check() : cross(), { d: .9 + i * .3 })}
          ${txt(x + 74, 210, a, { size: 11, color: C.ink, d: .7 + i * .3 })}${txt(x + 74, 228, b, { size: 10.5, color: ok ? '#0B7A60' : '#C94431', d: .8 + i * .3 })}`).join('')}
      `, { label: 'A terminal runs kubectl autoscale with cpu 50%, min 1, max 10; a pod with a 200m request shows 50% use, a pod without a request cannot be measured' }),
    },
    {
      tag: 'Big idea',
      title: 'VPA: bigger pods',
      body: `<p>A <b>[[VerticalPodAutoscaler|vpa]]</b> (VPA) changes the <b>requests</b> instead of the pod count. It watches real use over time and suggests better numbers.</p>
             <p>It is an add-on you install. In <code>Recreate</code> mode it applies new numbers by <b>evicting pods</b> so they come back with new requests; newer modes can resize some pods in place. In <code>Off</code> mode it only recommends. Don’t let a VPA and an HPA both act on the same CPU or memory number.</p>`,
      key: 'VPA resizes requests; HPA changes the count.',
      scene: () => svg(`${ground(232)}
        ${at(30, 154, podS(.9, { n: 1, colors: [C.sky], label: 'pod' }), { s: .9, d: .1 })}
        ${txt(57, 226, 'cpu: 100m', { size: 11, color: C.ink2, d: .2 })}
        ${arrow(110, 180, 180, 180, C.lilac, .6, 3)}
        ${at(196, 112, pod({ n: 1, colors: [C.sky], label: 'pod' }), { s: 1.75, d: .9 })}
        ${txt(249, 226, 'cpu: 400m', { size: 11.5, color: '#0B7A60', d: 1.1 })}
        ${at(118, 36, robot({ color: C.mint, mood: 'think' }), { s: .9, d: .3 })}
        ${bubble(174, 24, ['it really uses', 'about 400m'], { w: 118, tail: 'l', d: .5 })}
        ${pill(140, 128, 'VPA', { bg: C.mint, size: 11, d: .4 })}
      `, { label: 'A VPA robot sees a pod really uses about 400m CPU and replaces the small pod with a bigger one requesting 400m' }),
    },
    {
      tag: 'Big idea',
      title: 'More nodes when pods can’t fit',
      body: `<p>When pods are <b>Pending</b> because no node has room for their requests, a <b>node autoscaler</b> adds nodes. When nodes sit mostly empty, it removes them to save money.</p>
             <p>SIG Autoscaling sponsors two: <b>[[Cluster Autoscaler|cluster-autoscaler]]</b>, which grows groups of nodes you set up, and <b>[[Karpenter|karpenter]]</b>, which creates individual machines to fit.</p>`,
      key: 'Pending pods bring new nodes.',
      scene: () => svg(`${sea(196)}
        ${at(8, 150, ship({ cargo: [C.sky, C.coral, C.mint] }), { s: .92, d: .1 })}
        ${at(126, 150, ship({ cargo: [C.lilac, C.sun, C.sky] }), { s: .92, d: .2 })}
        ${at(244, 150, ship({ cargo: [C.pink] }), { s: .92, d: 1.1, anim: 'rise' })}
        ${pill(64, 136, 'full', { bg: C.coral, size: 10, d: .3 })}${pill(182, 136, 'full', { bg: C.coral, size: 10, d: .4 })}
        ${at(262, 40, container({ color: C.pink, label: 'Pending', w: 76 }), { d: .5 })}
        <path d="M300 80 V 138" stroke="${C.pink}" stroke-width="2.4" stroke-dasharray="5 5" class="fadein" style="--d:.9s"/>
        ${pill(300, 236, 'new node added', { bg: C.mint, size: 10.5, d: 1.3 })}
        ${pill(74, 32, 'Cluster Autoscaler', { bg: C.sky, size: 10.5, d: .6 })}${pill(74, 62, 'Karpenter', { bg: C.lilac, size: 10.5, d: .8 })}
      `, { label: 'Two full ships cannot take a Pending pod, so a node autoscaler brings a third ship, a new node, which takes it' }),
    },
    {
      tag: 'Recap',
      title: 'Three ways to grow',
      body: `<ul><li><b>HPA</b>: more or fewer pods, from a metric and a target.</li><li><b>VPA</b>: bigger or smaller requests per pod.</li><li><b>Node autoscaler</b> (Cluster Autoscaler, Karpenter): more nodes for Pending pods, fewer when idle.</li><li>All of them lean on good <b>requests</b>.</li></ul>`,
      scene: () => svg(`
        ${list([
          { title: 'HPA: more pods', lines: ['changes the replica count'], color: C.sky, icon: `<g transform="translate(0 1) scale(.43)">${pod({ n: 1, colors: [C.sky], label: '' })}</g>` },
          { title: 'VPA: bigger pods', lines: ['changes the requests'], color: C.mint, icon: `<g transform="translate(-3 -3) scale(.55)">${pod({ n: 1, colors: [C.mint], label: '' })}</g>` },
          { title: 'Node autoscaler: more nodes', lines: ['adds nodes for Pending pods'], color: C.lilac, icon: `<g transform="translate(-1 6) scale(.23)">${ship({ cargo: [C.sky, C.coral, C.mint] })}</g>` },
        ], { x: 16, y: 22, w: 328, h: 62, gap: 12, d: .1 })}
        ${at(286, 206, nimbus({ mood: 'happy' }), { s: .6, anim: 'float', d: 1 })}
      `, { label: 'Recap cards: HPA adds pods, VPA makes pods bigger, a node autoscaler adds nodes' }),
    },
  ],
  quiz: [
    { q: '3 pods run at 80% average CPU. The HPA target is 40%. How many pods will it ask for (max 10)?', options: ['4', '6', '3', '12'], answer: 1, why: 'ceil(3 × 80 ÷ 40) = 6. The [[HPA|hpa]] doubles the pods because use is double the target.' },
    { q: 'A Deployment’s containers set no CPU requests. You add an HPA with a 50% CPU target. What happens?', options: ['It cannot work out a %, so it does not scale', 'It scales straight to the max', 'It guesses a request for them', 'It deletes the pods and retries'], answer: 0, why: 'CPU utilization is a percentage of the request. With no request it is undefined.' },
    { q: 'Pods are Pending because every node’s CPU is booked. Which tool fixes that by itself?', options: ['A VPA in Off mode', 'A higher HPA target', 'A new Service', 'A node autoscaler'], answer: 3, why: 'A node autoscaler, such as Cluster Autoscaler or Karpenter, adds nodes when pods can’t be scheduled.' },
    { q: 'What does a VPA change?', options: ['The number of pod replicas', 'The number of nodes in the cluster', 'The pods’ CPU and memory requests', 'The container image of each pod'], answer: 2, why: 'A [[VPA|vpa]] resizes requests. An HPA changes the count.' },
  ],
  recap: 'An <b>HPA</b> changes how many pods run, a <b>VPA</b> changes how big their requests are, and a <b>node autoscaler</b> (Cluster Autoscaler or Karpenter) adds nodes when pods are <b>Pending</b>. All of them depend on sensible <b>requests</b>.',
  sources: [
    { label: 'Kubernetes docs: Horizontal Pod Autoscaling', url: 'https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/' },
    { label: 'Kubernetes docs: HorizontalPodAutoscaler walkthrough', url: 'https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale-walkthrough/' },
    { label: 'Kubernetes docs: Autoscaling Workloads', url: 'https://kubernetes.io/docs/concepts/workloads/autoscaling/' },
    { label: 'Kubernetes docs: Node Autoscaling', url: 'https://kubernetes.io/docs/concepts/cluster-administration/node-autoscaling/' },
    { label: 'Kubernetes autoscaler project: Vertical Pod Autoscaler', url: 'https://github.com/kubernetes/autoscaler/tree/master/vertical-pod-autoscaler' },
    { label: 'VPA known limitations', url: 'https://github.com/kubernetes/autoscaler/blob/master/vertical-pod-autoscaler/docs/known-limitations.md' },
  ],
};
