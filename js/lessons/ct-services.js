import { svg, at, C, esc, person, laptop, phone, globe, nimbus, check, cross, flow, pill, txt, bubble, ground, panel } from '../art.js';
import { pod } from '../art2.js';
import { tx, widget, good, bad, note, code, area } from '../kit.js';
import { tone } from '../light.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
const mono = (x, y, s, { size = 10.5, color = C.ink, anchor = 'middle', weight = 800 } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${color}" ${MONO}>${esc(s)}</text>`;

/** A pod (60 x 58) with its IP on a tag above (from y -16) and a label tag hanging below (to y 81). */
const kpod = ({ ip = '', label = '', color = C.sky, dim = false } = {}) => `<g ${dim ? 'opacity=".45"' : ''}>${pod({ n: 1, colors: [color], label: '' })}
  ${ip ? `<rect x="-1" y="-17" width="62" height="16" rx="8" fill="#fff" stroke="#D5DCF7" stroke-width="1.2"/>${mono(30, -5, ip, { size: 10.5, color: C.lilac })}` : ''}
  ${label ? `<rect x="1" y="64" width="58" height="17" rx="8.5" fill="${color}"/>${mono(30, 76.8, label, { size: 10.5, color: '#fff' })}` : ''}</g>`;

/** A Service: a dark badge with a fan-out mark, its name and its steady address. w x 48. */
const svcBadge = (name, ip = '', { w = 128, color = C.lilac } = {}) => `<rect width="${w}" height="48" rx="16" fill="${C.ink}"/>
  <path d="M10 1.2 H${w - 10}" stroke="#fff" stroke-opacity=".25" stroke-width="1.2" stroke-linecap="round"/>
  <circle cx="24" cy="24" r="13" fill="${color}"/><circle cx="19" cy="24" r="3.4" fill="#fff"/>
  <path d="M22 24 L31 16 M22 24 H32 M22 24 L31 32" stroke="#fff" stroke-width="2" stroke-linecap="round"/><circle cx="31" cy="16" r="2.2" fill="#fff"/><circle cx="32" cy="24" r="2.2" fill="#fff"/><circle cx="31" cy="32" r="2.2" fill="#fff"/>
  ${mono(46, ip ? 21 : 29, name, { size: 12.5, color: '#fff', anchor: 'start' })}
  ${ip ? mono(46, 36.5, ip, { size: 10.5, color: '#A9B2E6', anchor: 'start', weight: 700 }) : ''}`;

export default {
  id: 'ct-services',
  title: 'Services: a steady address',
  steps: [
    {
      tag: 'Story',
      title: 'One number for the whole shop',
      body: `<p>You ring a pizza shop. You don’t know who is working today, and you don’t need to. You call the <b>shop’s number</b>, and whoever is on shift picks up.</p>
             <p>Staff change all the time; the number stays the same. In Kubernetes, the staff are pods and the shop number is a <b>[[Service|k8s-service]]</b>.</p>`,
      key: 'A Service is one steady address for a changing group of pods.',
      scene: () => svg(`${ground(232)}
        ${at(18, 172, person({ color: C.coral, hair: '#4A2E22' }), { s: 1.15, d: .1 })}${at(50, 186, phone(), { s: .55, d: .25 })}
        ${bubble(14, 98, ['one number,', 'every day'], { w: 104, tail: 'bl', d: .5 })}
        ${flow('M74 196 C 100 196, 104 132, 124 132', { color: C.coral, dur: 1.4, dots: 2, delay: .7 })}
        ${at(124, 108, svcBadge('shop', 'same number'), { d: .4 })}
        ${flow('M252 124 C 270 124, 272 96, 286 96', { color: C.lilac, dur: 1.2, dots: 1, delay: 1 })}
        ${flow('M252 140 C 270 140, 276 176, 290 178', { color: C.lilac, dur: 1.2, dots: 1, delay: 1.2 })}
        <g opacity=".42">${at(300, 60, person({ color: C.sky }), { s: .95, d: .2 })}</g>${at(316, 50, cross(), { s: .75, d: .9 })}
        ${at(292, 154, person({ color: C.mint, hair: '#1D1B2E' }), { s: 1.15, d: .8 })}
        ${pill(306, 128, 'new shift', { bg: '#12997B', size: 9.5, d: 1.1 })}
        ${txt(188, 186, 'staff come and go', { size: 11, color: C.muted, d: 1.2 })}
        ${pill(188, 246, 'the number never changes', { bg: C.ink, size: 10.5, d: 1.4 })}
        ${txt(160, 40, 'call the shop,', { size: 13, color: C.ink, d: 1.5, head: true })}${txt(160, 60, 'not a person', { size: 13, color: C.ink, d: 1.6, head: true })}
      `, { label: 'A customer phones one shop number; the call goes through a steady Service badge to whichever staff member is on shift, while an old worker leaves' }),
    },
    {
      tag: 'Big idea',
      title: 'Pods come and go',
      body: `<p>Every pod gets its own IP address. But pods are <b>short-lived</b>: when one crashes or is replaced, the new pod usually gets a <b>different IP</b>.</p>
             <p>If a frontend remembered pod IPs, it would keep calling addresses that no longer exist.</p>`,
      key: 'Pod IPs change, so never hard-code them.',
      scene: () => svg(`
        ${at(16, 92, kpod({ label: 'frontend', color: C.coral }), { d: 0 })}
        ${area(118, 16, 228, 228, 'pods for app=shop', { color: C.sky, d: .1 })}
        ${at(136, 62, kpod({ ip: '10.1.0.7', label: 'app=shop', dim: true }), { d: .2 })}${at(155, 78, cross(), { d: .8 })}
        ${txt(166, 160, 'crashed', { size: 10.5, color: '#B5321E', d: .9 })}
        <path d="M206 92 H 236" stroke="${C.ink2}" stroke-width="2.4" stroke-linecap="round" class="fadein" style="--d:1s"/><path d="M240 92 l-8 -5 v10z" fill="${C.ink2}" class="fadein" style="--d:1s" data-flat=""/>
        ${at(254, 62, kpod({ ip: '10.1.0.12', label: 'app=shop' }), { d: 1.1 })}
        ${txt(284, 160, 'replacement', { size: 10.5, color: '#2448B8', d: 1.2 })}
        ${flow('M78 118 C 100 118, 110 92, 136 92', { color: C.coral, dur: 1.2, dots: 1, delay: .4 })}
        ${bubble(150, 182, ['calls 10.1.0.7…', 'no one answers'], { w: 128, tail: 'l', d: 1.3 })}
        ${at(286, 186, nimbus({ mood: 'worried' }), { s: .75, d: 1.4, anim: 'float' })}
      `, { label: 'A frontend pod calls a shop pod at 10.1.0.7, but that pod crashed; its replacement has a new IP, 10.1.0.12, so the call finds no one' }),
    },
    {
      tag: 'Big idea',
      title: 'Labels choose the pods',
      body: `<p>A Service doesn’t list pods by name. It has a <b>[[selector|label-selector]]</b>, such as <code>app: shop</code>. Every pod carrying that <b>[[label|k8s-label]]</b> becomes one of its <b>endpoints</b>.</p>
             <p>Kubernetes keeps watching. New matching pods are added, gone ones are removed, all by themselves.</p>`,
      key: 'The selector picks pods by label, and the list stays up to date.',
      scene: () => svg(`
        ${at(116, 14, svcBadge('shop', '10.96.0.20'), { d: 0 })}
        ${pill(180, 80, 'selector: app=shop', { bg: C.lilac, size: 10.5, d: .3 })}
        ${[0, 1, 2].map((i) => flow(`M180 92 C 180 120, ${44 + i * 86} 108, ${44 + i * 86} 122`, { color: C.lilac, dur: 1.3, dots: 1, delay: .6 + i * .15 })).join('')}
        ${[0, 1, 2].map((i) => at(14 + i * 86, 142, kpod({ ip: `10.1.0.${[7, 9, 12][i]}`, label: 'app=shop' }), { d: .4 + i * .12 })).join('')}
        ${[0, 1, 2].map((i) => at(48 + i * 86, 158, check(), { s: .9, d: 1 + i * .1 })).join('')}
        ${at(272, 142, kpod({ ip: '10.1.0.30', label: 'app=blog', color: C.coral, dim: true }), { d: .8 })}
        ${at(306, 158, cross(), { s: .9, d: 1.3 })}
        ${txt(180, 250, 'three endpoints', { size: 11, color: C.ink2, d: 1.4 })}
      `, { label: 'A Service with selector app=shop sends traffic to three pods labelled app=shop, and skips a pod labelled app=blog' }),
    },
    {
      tag: 'Try it',
      title: 'Shuffle the pods',
      body: `<p>Replace pods, add one, or change a pod’s label. Watch the pod IPs change while the Service’s address stays put.</p>`,
      key: 'The Service address stays; only its endpoint list moves.',
      mount(el) {
        let next = 13;
        let pods = [{ ip: '10.1.0.7', app: 'shop' }, { ip: '10.1.0.9', app: 'shop' }, { ip: '10.1.0.12', app: 'shop' }];
        let last = 'Three pods match app=shop';
        const paint = widget(el, {
          view: '0 0 360 232', label: 'A Service with a fixed address and a changing set of pods below it',
          controls: `<div class="w-row"><button class="w-pill" data-a="replace">Replace a pod</button><button class="w-pill" data-a="add">Add a pod</button><button class="w-pill" data-a="relabel">Relabel last pod</button><button class="w-pill" data-a="reset">Reset</button></div>`,
        }, (sv, ro) => {
          const n = pods.length, gap = 344 / n, eps = pods.filter((p) => p.app === 'shop');
          let o = `<g transform="translate(116 6)">${svcBadge('shop', '10.96.0.20')}</g>
            <rect x="248" y="16" width="102" height="26" rx="13" fill="${C.mint2}"/>${tx(299, 33, 'never changes', { size: 10.5, color: '#0B7A60' })}
            <rect x="10" y="16" width="100" height="26" rx="13" fill="${C.lilac2}"/>${tx(60, 33, 'app=shop', { size: 10.5, color: '#5638C9' })}`;
          pods.forEach((p, i) => {
            const cx = 8 + gap * i + gap / 2, ok = p.app === 'shop';
            if (ok) o += flow(`M180 56 C 180 70, ${cx} 66, ${cx} 80`, { color: C.lilac, dur: 1.2, dots: 1, delay: i * .15 });
            o += `<g transform="translate(${cx - 30} 98)">${kpod({ ip: p.ip, label: `app=${p.app}`, color: ok ? C.sky : C.coral, dim: !ok })}</g>`;
          });
          o += `<rect x="8" y="190" width="344" height="36" rx="12" fill="${C.ink}"/>${tx(20, 212, 'endpoints', { size: 10.5, anchor: 'start', color: '#A9B2E6' })}
            ${mono(86, 212, eps.length ? eps.map((p) => p.ip).join('  ') : '(none)', { size: eps.length > 3 ? 9.5 : 10.5, color: eps.length ? '#5BE3B5' : '#FF9C8A', anchor: 'start' })}`;
          sv.innerHTML = o;
          ro.innerHTML = eps.length ? good(`${last}. Callers still use 10.96.0.20`) : bad('No pod has app=shop: the Service has nobody to send to');
          el.querySelector('[data-a="add"]').disabled = pods.length >= 5;
        });
        el.onclick = (e) => {
          const b = e.target.closest('[data-a]'); if (!b) return;
          const a = b.dataset.a;
          if (a === 'replace' && pods.length) { const old = pods.shift(); pods.push({ ip: `10.1.0.${next++}`, app: 'shop' }); last = `${old.ip} replaced by ${pods[pods.length - 1].ip}`; }
          if (a === 'add' && pods.length < 5) { pods.push({ ip: `10.1.0.${next++}`, app: 'shop' }); last = `New pod ${pods[pods.length - 1].ip} joined`; }
          if (a === 'relabel' && pods.length) { const p = pods[pods.length - 1]; p.app = p.app === 'shop' ? 'blog' : 'shop'; last = `${p.ip} is now app=${p.app}`; }
          if (a === 'reset') { next = 13; pods = [{ ip: '10.1.0.7', app: 'shop' }, { ip: '10.1.0.9', app: 'shop' }, { ip: '10.1.0.12', app: 'shop' }]; last = 'Three pods match app=shop'; }
          paint();
        };
      },
    },
    {
      tag: 'Fact',
      title: 'port and targetPort',
      body: `<p>A Service is written in YAML. <code>port</code> is the port callers use on the Service. <code>targetPort</code> is the port the app listens on inside the pod.</p>
             <p>Here callers use port 80 and the Service passes traffic on to port 8080. If you leave out <code>targetPort</code>, it is the same as <code>port</code>.</p>`,
      key: 'Callers use port; pods receive on targetPort.',
      scene: () => svg(`
        ${code(12, 18, 178, ['apiVersion: v1', 'kind: Service', 'metadata:', '  name: shop', 'spec:', '  selector:', ['    app: shop', '#C5B6FF'], '  ports:', ['  - port: 80', '#8FB0FF'], ['    targetPort: 8080', '#5BE3B5']], { size: 10.5, d: 0 })}
        ${at(212, 30, laptop(), { s: .7, d: .3 })}${txt(274, 52, 'caller', { size: 10.5, color: C.muted, anchor: 'start', d: .4 })}
        ${at(212, 100, svcBadge('shop', '', { w: 136 }), { d: .5 })}
        ${pill(320, 92, ':80', { bg: C.sky, size: 11, d: .7 })}
        ${flow('M240 70 V 98', { color: C.sky, dur: .9, dots: 1, delay: .8 })}
        ${flow('M280 150 V 176', { color: C.mint, dur: .9, dots: 1, delay: 1.1 })}
        ${at(250, 178, kpod({ label: 'app=shop' }), { d: .9 })}
        ${pill(328, 206, ':8080', { bg: '#12997B', size: 11, d: 1.2 })}
        ${pill(70, 226, 'callers use :80', { bg: C.sky, size: 10.5, d: 1.3 })}${pill(184, 226, 'pod gets :8080', { bg: '#12997B', size: 10.5, d: 1.4 })}
      `, { label: 'Service YAML with port 80 and targetPort 8080; a caller reaches the Service on port 80 and the pod receives on port 8080' }),
    },
    {
      tag: 'Big idea',
      title: 'Three ways to be reached',
      body: `<ul><li><b>[[ClusterIP|cluster-ip]]</b> (the default): an address only reachable <b>inside</b> the cluster.</li>
             <li><b>[[NodePort|node-port]]</b>: also opens the same port on <b>every node</b>, by default from 30000–32767.</li>
             <li><b>LoadBalancer</b>: also asks an <b>outside load balancer</b> to send traffic in. Kubernetes doesn’t include one; a cloud provider usually supplies it.</li></ul>`,
      key: 'Each type adds to the one before it.',
      scene: () => svg(`
        ${area(8, 8, 344, 244, 'LoadBalancer', { color: C.coral, fill: C.coral2, fo: .35, d: 0, size: 11 })}
        ${area(24, 66, 312, 176, 'NodePort', { color: '#E0A21E', fill: C.sun2, fo: .5, d: .3, size: 11 })}
        ${area(40, 118, 280, 114, 'ClusterIP', { color: C.lilac, fill: '#fff', fo: .8, d: .6, size: 11 })}
        ${at(150, 22, globe(16), { d: .2 })}${txt(234, 40, 'internet users', { size: 10.5, color: '#B5321E', d: .3 })}
        ${at(232, 74, laptop(), { s: .5, d: .5 })}${txt(186, 88, 'node IP:30007', { size: 10.5, color: '#9A6A00', d: .6 })}
        ${at(56, 150, kpod({ color: C.coral, label: 'frontend' }), { s: .9, d: .8 })}
        ${at(150, 154, svcBadge('shop', '', { w: 108 }), { s: .9, d: .9 })}
        ${flow('M112 178 H 148', { color: C.lilac, dur: 1, dots: 1, delay: 1.1 })}
        ${at(262, 140, kpod({ label: 'app=shop' }), { s: .9, d: 1 })}
        ${flow('M248 176 H 260', { color: C.lilac, dur: .8, dots: 1, delay: 1.2, r: 3.5 })}
        ${flow('M166 42 C 120 60, 120 130, 160 152', { color: C.coral, dur: 1.6, dots: 1, delay: 1.3 })}
        ${flow('M240 98 C 236 120, 220 136, 210 152', { color: '#E0A21E', dur: 1.2, dots: 1, delay: 1.4 })}
      `, { label: 'Three nested areas: ClusterIP inside, NodePort around it, LoadBalancer outermost. A frontend pod reaches the Service from inside, a laptop through a node port, and internet users through the load balancer' }),
    },
    {
      tag: 'Fact',
      title: 'Call it by name',
      body: `<p>Every Service also gets a <b>[[DNS|dns]] name</b>: <code>shop.default.svc.cluster.local</code> means the Service <code>shop</code> in the <code>default</code> [[namespace|k8s-namespace]] (many clusters use <code>cluster.local</code>).</p>
             <p>From the same namespace, plain <code>shop</code> works. From another namespace, add it: <code>shop.default</code>.</p>`,
      key: 'Use the Service name, not an IP.',
      scene: () => {
        const parts = [['shop', C.sky, 'Service'], ['default', C.lilac, 'namespace'], ['svc', '#E0A21E', 'Services'], ['cluster.local', C.mint, 'cluster']];
        let x = 14, o = '';
        parts.forEach(([s, c, l], i) => {
          const w = s.length * 8.2 + 16;
          o += `<g class="rise" style="--d:${(.1 + i * .2).toFixed(2)}s"><rect x="${x}" y="22" width="${w}" height="36" rx="11" fill="${c}"/>${mono(x + w / 2, 45, s, { size: 13, color: '#fff' })}</g>
            ${txt(x + w / 2, 76, l, { size: 10.5, color: tone(c, -25), d: .3 + i * .2 })}`;
          x += w;
          if (i < 3) { o += mono(x + 5, 46, '.', { size: 16, color: C.ink2 }); x += 10; }
        });
        return svg(`${o}
          ${area(14, 100, 160, 148, 'namespace: default', { color: C.lilac, d: .9 })}
          ${area(186, 100, 160, 148, 'namespace: test', { color: C.sky, d: 1 })}
          ${at(26, 150, kpod({ color: C.coral, label: 'frontend' }), { s: .9, d: 1.1 })}
          ${at(102, 150, kpod({ label: 'app=shop' }), { s: .9, d: 1.1 })}
          ${pill(94, 136, '“shop”', { bg: C.ink, size: 10.5, d: 1.2 })}
          ${flow('M78 180 H 100', { color: C.lilac, dur: .8, dots: 1, delay: 1.3, r: 3.5 })}
          ${at(236, 150, kpod({ color: C.mint, label: 'tester' }), { s: .9, d: 1.2 })}
          ${pill(266, 136, '“shop.default”', { bg: C.ink, size: 10.5, d: 1.3 })}
          ${flow('M236 178 C 210 178, 186 196, 152 190', { color: C.sky, dur: 1.4, dots: 1, delay: 1.4, r: 3.5 })}
        `, { label: 'The name shop.default.svc.cluster.local split into Service, namespace, svc and cluster parts; a pod in the same namespace calls “shop”, a pod in the test namespace calls “shop.default”' });
      },
    },
    {
      tag: 'Careful',
      title: 'One typo, zero pods',
      body: `<p>A Service finds pods <b>only</b> through its selector. If the selector says <code>app: shopp</code> but the pods say <code>app: shop</code>, nothing matches. The Service exists, but it has <b>no endpoints</b>, so callers get nowhere.</p>
             <p>Compare both sides: <code>kubectl get pods --show-labels</code> lists every pod’s labels.</p>`,
      key: 'Selector and labels must match exactly.',
      scene: () => svg(`
        ${at(116, 22, svcBadge('shop', '10.96.0.20'), { d: 0 })}
        ${pill(180, 90, 'selector: app=shopp', { bg: C.coral, size: 11, d: .3 })}
        ${[0, 1, 2].map((i) => `<path d="M180 104 C 180 132, ${52 + i * 128} 118, ${52 + i * 128} 142" stroke="${C.coral}" stroke-width="2.2" stroke-dasharray="5 6" fill="none" opacity=".55" class="fadein" style="--d:${(.5 + i * .1).toFixed(2)}s"/>`).join('')}
        ${[0, 1, 2].map((i) => at(22 + i * 128, 162, kpod({ ip: `10.1.0.${[7, 9, 12][i]}`, label: 'app=shop' }), { d: .4 + i * .1 })).join('')}
        ${[0, 1, 2].map((i) => at(41 + i * 128, 110, cross(), { s: .9, d: .9 + i * .1 })).join('')}
        ${bubble(236, 50, ['no endpoints'], { w: 110, tail: 'bl', d: 1.2 })}
        ${at(282, 10, nimbus({ mood: 'worried' }), { s: .55, d: 1.3 })}
      `, { label: 'A Service whose selector says app=shopp matches none of three pods labelled app=shop, so it has no endpoints' }),
    },
    {
      tag: 'Recap',
      title: 'A steady address',
      body: `<ul><li>Pods are replaced and get <b>new IPs</b>.</li><li>A <b>Service</b> gives them one steady name and address.</li><li>Its <b>selector</b> picks pods by <b>label</b>.</li><li><b>ClusterIP</b> is inside only; <b>NodePort</b> and <b>LoadBalancer</b> let outside traffic in.</li><li>Call it by name: <code>shop</code> or <code>shop.default</code>.</li></ul>`,
      scene: () => svg(`${ground(234)}
        ${at(14, 92, kpod({ color: C.coral, label: 'frontend' }), { d: 0 })}
        ${flow('M76 118 H 116', { color: C.coral, dur: 1, dots: 1, delay: .4 })}
        ${at(116, 94, svcBadge('shop', 'shop.default'), { d: .2 })}
        ${[0, 1, 2].map((i) => flow(`M244 118 C 262 118, 262 ${50 + i * 66}, 284 ${50 + i * 66}`, { color: C.lilac, dur: 1.2, dots: 1, delay: .6 + i * .15 })).join('')}
        ${[0, 1, 2].map((i) => at(286, 24 + i * 66, pod({ n: 1, colors: [C.sky], label: '' }), { s: .8, d: .5 + i * .15 })).join('')}
        ${at(34, 18, nimbus({ mood: 'happy' }), { s: .9, d: .9, anim: 'float' })}${bubble(110, 24, ['pods change,', 'the name stays'], { w: 118, tail: 'bl', d: 1.1 })}
        ${pill(56, 222, 'labels', { bg: C.lilac, size: 10.5, d: 1 })}${pill(180, 172, 'steady name', { bg: C.ink, size: 10.5, d: 1.15 })}${pill(296, 222, 'changing pods', { bg: C.sky, size: 10.5, d: 1.3 })}
      `, { label: 'Recap: a frontend calls the shop Service by name, and the Service fans traffic out to three changing pods' }),
    },
  ],
  quiz: [
    { q: 'A pod behind the <code>shop</code> Service crashes and is replaced with a new IP. What must the frontend change?', options: ['The pod IP it calls', 'Nothing: it keeps calling the Service', 'The Service’s selector', 'The Service’s type'], answer: 1, why: 'The [[Service|k8s-service]] keeps the same name and address. It updates its list of pods by itself.' },
    { q: 'You create a Service and don’t set a <code>type</code>. Who can reach it?', options: ['Anyone on the internet', 'Only the node it runs on', 'Nobody until you add a load balancer', 'Only clients inside the cluster'], answer: 3, why: '[[ClusterIP|cluster-ip]] is the default, and it is only reachable from inside the cluster.' },
    { q: 'A Service has selector <code>app: shop</code>. Pods are labelled <code>app: shop</code>, <code>app: shop</code> and <code>app: blog</code>. How many endpoints does it have?', options: ['Three', 'One', 'Two', 'None'], answer: 2, why: 'Only pods whose labels match the [[selector|label-selector]] count. The <code>app: blog</code> pod is left out.' },
    { q: 'A pod in namespace <code>test</code> needs the <code>data</code> Service in namespace <code>prod</code>. Which name works?', options: ['data.prod', 'data', 'prod.data.test', 'test.data'], answer: 0, why: 'A short name only looks in your own [[namespace|k8s-namespace]]. Add the namespace to reach another one: <code>data.prod</code>.' },
  ],
  recap: 'Pods come and go, so a <b>Service</b> gives them one steady <b>name</b> and address. Its <b>selector</b> picks pods by <b>label</b>, and its type (<b>ClusterIP</b>, <b>NodePort</b>, <b>LoadBalancer</b>) decides who can reach it.',
  sources: [
    { label: 'Kubernetes docs: Service', url: 'https://kubernetes.io/docs/concepts/services-networking/service/' },
    { label: 'Kubernetes docs: DNS for Services and Pods', url: 'https://kubernetes.io/docs/concepts/services-networking/dns-pod-service/' },
    { label: 'Kubernetes docs: Labels and Selectors', url: 'https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/' },
    { label: 'Kubernetes docs: kubectl Quick Reference', url: 'https://kubernetes.io/docs/reference/kubectl/quick-reference/' },
  ],
};
