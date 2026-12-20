import { svg, at, C, coin, check, cross, nimbus, flow, pill, txt, bubble, ground, person } from '../art.js';
import { container, ship, gauge, stat, stopwatch, bell } from '../art2.js';
import { tx, code, widget, good, bad, note, pills, press } from '../kit.js';

/** A node drawn as a tall bay. Pods are reserved blocks; the darker part is what they really use. */
const bay = (x, y, pods, { w = 74, h = 150, d = 0, label = '' } = {}) => {
  let o = `<rect width="${w}" height="${h}" rx="12" fill="#fff" stroke="#CDD5F2" stroke-width="1.8"/>`;
  let top = h - 6;
  pods.forEach(([req, use, c]) => {
    const rh = req * h / 4.2, uh = Math.min(use, req) * h / 4.2;
    top -= rh;
    o += `<rect x="7" y="${top.toFixed(1)}" width="${w - 14}" height="${(rh - 3).toFixed(1)}" rx="5" fill="${c}" fill-opacity=".18" stroke="${c}" stroke-width="1.4" stroke-dasharray="4 3"/>
      <rect x="7" y="${(top + rh - 3 - uh).toFixed(1)}" width="${w - 14}" height="${uh.toFixed(1)}" rx="4" fill="${c}"/>`;
  });
  return at(x, y, o + (label ? tx(w / 2, h + 16, label, { size: 10.5, color: C.ink2 }) : ''), { d, anim: 'rise' });
};

export default {
  id: 'ct-cost',
  title: 'Kubernetes cost',
  steps: [
    {
      tag: 'Story',
      title: 'Every ship burns fuel, full or not',
      body: `<p>A shipping company pays for every ship that sails, whether its deck is full or half empty. Customers <b>book space</b> ahead, and a booked slot can’t be sold to anyone else, even if it sails empty.</p>
             <p>A Kubernetes cluster works the same way. You pay for the <b>nodes</b> (the ships). Pods book space on them.</p>`,
      key: 'You pay for nodes, so empty booked space still costs money.',
      scene: () => svg(`${ground(226)}
        ${at(18, 150, ship({ cargo: [C.sky, C.coral, C.mint] }), { s: 1.05, d: 0 })}
        ${at(200, 150, ship({ cargo: [C.lilac] }), { s: 1.05, d: .3 })}
        ${txt(81, 222, 'full', { size: 11, color: '#0B7A60', d: .4 })}${txt(263, 222, 'mostly empty', { size: 11, color: C.coral, d: .5 })}
        ${[0, 1, 2].map((i) => at(60 + i * 22, 110 - i * 14, coin('$'), { s: .8, d: .7 + i * .15, anim: 'float' })).join('')}
        ${[0, 1, 2].map((i) => at(242 + i * 22, 110 - i * 14, coin('$'), { s: .8, d: .8 + i * .15, anim: 'float' })).join('')}
        ${bubble(96, 20, ['Both ships cost', 'the same to sail'], { w: 150, tail: 'br', d: 1.2 })}
      `, { label: 'A full ship and a mostly empty ship both use money to sail' }),
    },
    {
      tag: 'Big idea',
      title: 'Requests drive the bill',
      body: `<p>When a pod asks for <code>cpu: 500m</code> (half a CPU), that’s its <b>[[request|resource-request]]</b>. The scheduler only places a pod where the <b>requests</b> still fit, even if the node is almost idle.</p>
             <p>So the number of nodes you pay for depends on what pods <b>ask for</b>, not on what they <b>use</b>.</p>`,
      key: 'Big requests mean more nodes, even if pods sit idle.',
      scene: () => svg(`
        ${bay(34, 32, [[1, .25, C.sky], [1, .3, C.coral], [1, .2, C.mint], [.9, .2, C.lilac]], { w: 96, h: 170, d: .1, label: 'node: 4 CPU' })}
        ${at(162, 42, `<rect width="22" height="14" rx="4" fill="${C.sky}" fill-opacity=".18" stroke="${C.sky}" stroke-width="1.4" stroke-dasharray="4 3"/>`, { d: .6 })}
        ${txt(194, 54, 'booked (request)', { size: 11, anchor: 'start', color: C.ink2, d: .6 })}
        ${at(162, 72, `<rect width="22" height="14" rx="4" fill="${C.sky}"/>`, { d: .8 })}
        ${txt(194, 84, 'really used', { size: 11, anchor: 'start', color: C.ink2, d: .8 })}
        ${pill(252, 132, 'node looks full: 3.9 booked', { bg: C.coral, size: 10.5, d: 1.1 })}
        ${pill(252, 164, 'but only ~1 CPU in use', { bg: C.ink, size: 10.5, d: 1.3 })}
        ${txt(252, 204, 'the next pod needs a new node', { size: 10.5, color: C.muted, d: 1.5 })}${txt(252, 230, 'made-up example', { size: 10, color: C.muted, d: 1.6 })}
      `, { label: 'A node with four large booked blocks that are mostly empty inside; the node counts as full' }),
    },
    {
      tag: 'Fact',
      title: 'Idle capacity: paid for, used by nobody',
      body: `<p>Cost tools split the cluster bill in two. Each workload is charged for <b>the bigger of its request or its use</b>. Whatever is left is <b>[[idle capacity|idle-capacity]]</b>: nodes you pay for that no workload claims.</p>
             <p>Idle = cluster cost − workload cost. Some spare room is healthy for spikes; a lot is waste.</p>`,
      key: 'Idle cost is the gap between what you rent and what you book.',
      scene: () => svg(`
        ${txt(180, 34, 'one month’s cluster bill (made-up)', { size: 11.5, color: C.ink2, d: 0 })}
        ${[['shop', 90, C.sky], ['search', 64, C.lilac], ['batch', 46, C.mint], ['idle', 124, C.coral]].reduce((acc, [l, w, c], i) => {
          const x = acc.x;
          acc.s += at(x, 60, `<rect width="${w - 3}" height="56" rx="10" fill="${c}" ${l === 'idle' ? 'fill-opacity=".22" stroke="' + c + '" stroke-width="1.8" stroke-dasharray="6 4"' : ''}/>${tx((w - 3) / 2, 33, l, { size: 11.5, color: l === 'idle' ? '#B5321E' : '#fff', weight: 800 })}`, { d: .2 + i * .25, anim: 'rise' });
          acc.x += w; return acc;
        }, { x: 18, s: '' }).s}
        <path d="M18 130 H 215" stroke="${C.ink2}" stroke-width="2" class="fadein" style="--d:1.2s"/><path d="M18 125 v10 M215 125 v10" stroke="${C.ink2}" stroke-width="2" class="fadein" style="--d:1.2s"/>
        ${txt(116, 150, 'workloads: max(request, use)', { size: 10.5, color: C.ink2, d: 1.2 })}
        <path d="M218 130 H 342" stroke="${C.coral}" stroke-width="2" class="fadein" style="--d:1.4s"/><path d="M218 125 v10 M342 125 v10" stroke="${C.coral}" stroke-width="2" class="fadein" style="--d:1.4s"/>
        ${txt(280, 150, 'idle', { size: 10.5, color: C.coral, d: 1.4 })}
        ${stat(40, 178, '64%', 'workloads (made-up)', { color: C.sky, d: 1.6, w: 130 })}
        ${stat(190, 178, '36%', 'idle (made-up)', { color: C.coral, d: 1.8, w: 130 })}
      `, { label: 'A bill split into shop, search and batch workloads, plus a large idle slice' }),
    },
    {
      tag: 'Try it',
      title: 'Right-size the requests',
      body: `<p>Ten copies of a web pod each <b>use about 200m</b> CPU at busy times. Each node has <b>4 CPU</b> for pods. Change how much each pod <b>requests</b> and watch the node count.</p>
             <p>Prices are made up: <b>$1 per node per hour</b>.</p>`,
      key: 'Requests close to real use need fewer nodes, but leave some headroom.',
      mount(el) {
        const opts = [900, 450, 250, 120];
        let req = 900;
        const paint = widget(el, {
          view: '0 0 360 212', label: 'Ten pods packed onto nodes; smaller requests need fewer nodes',
          controls: `<div class="w-row"><span style="align-self:center;font-size:13px;font-weight:800">Request per pod:</span></div>${pills(opts.map((o) => [String(o), `${o}m`]), String(req), 'data-r')}`,
        }, (sv, ro) => {
          const per = Math.floor(3999 / req), n = 10, nodes = Math.ceil(n / per), use = 200, tight = req < use;
          let o = '';
          for (let i = 0; i < 3; i++) {
            const x = 18 + i * 114, on = i < nodes, cnt = on ? Math.min(per, n - i * per) : 0;
            o += `<rect x="${x}" y="14" width="96" height="140" rx="12" fill="${on ? '#fff' : '#F4F6FD'}" stroke="${on ? '#CDD5F2' : '#D9DEF2'}" stroke-width="1.8" ${on ? '' : 'stroke-dasharray="6 5"'}/>`;
            let top = 148;
            for (let k = 0; k < cnt; k++) {
              const rh = req * 132 / 4000, uh = use * 132 / 4000;
              top -= rh;
              o += `<rect x="${x + 8}" y="${top.toFixed(1)}" width="80" height="${Math.max(rh - 1.6, 1.6).toFixed(1)}" rx="3" fill="${tight ? C.coral : C.sky}" fill-opacity=".2" stroke="${tight ? C.coral : C.sky}" stroke-width="1"/>`;
              if (!tight) o += `<rect x="${x + 8}" y="${(top + rh - 1.6 - uh).toFixed(1)}" width="80" height="${uh.toFixed(1)}" rx="2" fill="${C.sky}"/>`;
            }
            if (tight && on) o += `<rect x="${x + 8}" y="${(148 - 10 * use * 132 / 4000).toFixed(1)}" width="80" height="${(10 * use * 132 / 4000).toFixed(1)}" rx="3" fill="${C.coral}" opacity=".75"/>`;
            o += tx(x + 48, 172, on ? `node ${i + 1}` : 'not needed', { size: 11, color: on ? C.ink2 : C.muted });
            if (on) o += tx(x + 48, 186, `${((cnt * req) / 1000).toFixed(1)} of 4 CPU booked`, { size: 10.5, color: C.muted, weight: 600 });
          }
          o += `<rect x="18" y="194" width="324" height="0.1" fill="none"/>`;
          sv.innerHTML = o;
          const booked = (n * req) / 1000;
          if (tight) ro.innerHTML = bad(`1 node, $1/hour, but pods book less than they use`) + note('Busy times can starve the node');
          else if (nodes === 1) ro.innerHTML = good(`1 node, $1/hour: ${booked.toFixed(1)} CPU booked, 2 CPU used`) + note('Some headroom left for spikes');
          else ro.innerHTML = bad(`${nodes} nodes, $${nodes}/hour: ${booked.toFixed(1)} CPU booked, only 2 CPU used`);
          press(el, String(req), 'data-r');
        });
        el.onclick = (e) => { const b = e.target.closest('[data-r]'); if (b) { req = +b.dataset.r; paint(); } };
      },
    },
    {
      tag: 'Big idea',
      title: 'Bin packing: fewer, fuller nodes',
      body: `<p><b>[[Bin packing|bin-packing]]</b> means fitting pods tightly onto as few nodes as possible, like packing a car boot.</p>
             <p>Node autoscalers such as <b>Cluster Autoscaler</b> and <b>Karpenter</b> add nodes when pods can’t fit and <b>consolidate</b>: they move pods off under-used nodes and remove those nodes. They judge by <b>requests</b>, not real use.</p>`,
      key: 'Pack pods tight, then let the autoscaler remove empty nodes.',
      scene: () => svg(`${ground(232)}
        ${txt(84, 30, 'before', { size: 12, color: C.muted, d: 0 })}
        ${at(14, 54, ship({ cargo: [C.sky] }), { s: .62, d: .1 })}${at(14, 112, ship({ cargo: [C.coral, C.mint] }), { s: .62, d: .2 })}${at(14, 170, ship({ cargo: [C.lilac] }), { s: .62, d: .3 })}
        ${flow('M106 130 H 172', { color: C.ink2, dur: 1, dots: 2, delay: .6 })}
        ${pill(140, 112, 'repack', { bg: C.ink, size: 10, d: .6 })}
        ${txt(262, 30, 'after', { size: 12, color: '#0B7A60', d: .8 })}
        ${at(190, 80, ship({ cargo: [C.sky, C.coral, C.mint] }), { s: .75, d: .9 })}
        ${at(190, 150, ship({ cargo: [C.lilac] }), { s: .75, d: 1 })}
        ${at(290, 74, check(), { d: 1.2 })}
        ${at(286, 160, `<g opacity=".45">${ship({ cargo: [] })}</g>`, { s: .5, d: 1.3, anim: 'fadein' })}
        ${pill(316, 210, 'node removed', { bg: C.coral, size: 10, d: 1.5 })}
      `, { label: 'Three half-empty ships are repacked into two fuller ones, and an empty ship is sent away' }),
    },
    {
      tag: 'Big idea',
      title: 'Spot nodes: cheap, but can vanish',
      body: `<p>Clouds sell spare machines cheaply as <b>[[Spot|spot]]</b> VMs. The catch: the cloud can take them back when it needs the capacity. On AWS you get a <b>two-minute</b> warning.</p>
             <p>Use them for work that can restart: batch jobs, stateless web copies. Keep databases and one-of-a-kind pods on regular nodes.</p>`,
      key: 'Spot suits work that can be interrupted.',
      scene: () => svg(`${ground(190)}
        ${at(110, 108, ship({ color: C.coral, cargo: [C.sun, C.sun, C.sun] }), { s: 1.15, d: 0 })}
        ${pill(180, 94, 'spot node', { bg: C.coral, size: 11, d: .2 })}
        ${at(46, 26, coin('$'), { s: 1.5, d: .4 })}${txt(64, 78, 'lower price', { size: 10.5, color: C.ink2, d: .5 })}
        ${at(280, 22, bell({ color: C.sun }), { s: 1.3, d: .6 })}${txt(298, 78, 'can be taken back', { size: 10.5, color: C.ink2, d: .7 })}
        ${['batch job', 'stateless web'].map((l, i) => `${at(18, 196 + i * 30, check(), { s: .8, d: 1 + i * .15 })}${txt(42, 210 + i * 30, l, { size: 10.5, anchor: 'start', color: C.ink2, d: 1 + i * .15 })}`).join('')}
        ${['only database', 'one-off pod'].map((l, i) => `${at(206, 196 + i * 30, cross(), { s: .8, d: 1.3 + i * .15 })}${txt(230, 210 + i * 30, l, { size: 10.5, anchor: 'start', color: C.ink2, d: 1.3 + i * .15 })}`).join('')}
      `, { label: 'A cheaper spot node that can be taken back: good for batch jobs and stateless web pods, bad for the only database' }),
    },
    {
      tag: 'Fact',
      title: 'Showback: each team sees its share',
      body: `<p><b>[[Showback|showback]]</b> means sending each team a report of what its apps cost, without charging them. (<b>Chargeback</b> bills them for real.) In Kubernetes, the team boundary is usually the <b>namespace</b>.</p>
             <p><b>[[OpenCost|opencost]]</b>, an open-source [[CNCF|cncf]] project, measures cost per container and adds it up by namespace, label, deployment or cluster.</p>`,
      key: 'People cut costs they can see.',
      scene: () => svg(`
        ${txt(180, 30, 'cost per namespace (made-up)', { size: 11.5, color: C.ink2, d: 0 })}
        ${[['shop', 150, C.sky], ['search', 104, C.lilac], ['data', 70, C.mint], ['idle', 120, C.coral]].map(([l, w, c], i) => `
          ${txt(82, 70 + i * 40, l, { size: 11.5, anchor: 'end', color: C.ink2, d: .2 + i * .2 })}
          ${at(92, 54 + i * 40, `<rect width="${w}" height="24" rx="8" fill="${c}" ${l === 'idle' ? 'fill-opacity=".25" stroke="' + c + '" stroke-dasharray="5 4" stroke-width="1.6"' : ''}/>`, { d: .3 + i * .2, anim: 'rise' })}
          ${at(98 + w, 54 + i * 40, coin('$'), { s: .9, d: .5 + i * .2 })}`).join('')}
        ${at(296, 196, person({ color: C.sun }), { s: .9, d: 1.2 })}
        ${bubble(210, 210, ['our share!'], { w: 80, tail: 'r', d: 1.4 })}
        ${pill(150, 232, 'report, not a bill', { bg: C.ink, size: 10.5, d: 1.6 })}
      `, { label: 'Bars show example cost for the shop, search and data namespaces plus idle cost; a team member reads their share' }),
    },
    {
      tag: 'Careful',
      title: 'Don’t cut blind',
      body: `<p>Requests set too low can leave a node short at busy times. Right-size from <b>measured use</b>, with headroom.</p>
             <p>The <b>[[Vertical Pod Autoscaler|vertical-pod-autoscaler]]</b> watches real use and suggests requests. In <code>Off</code> mode it only recommends and changes nothing, so you can review first.</p>`,
      key: 'Right-size from data, and keep some room to spare.',
      scene: () => svg(`
        ${[[.15, 'too loose', 'paying for air', C.coral], [.62, 'right-sized', 'room for spikes', C.mint], [.97, 'too tight', 'starved at peak', C.coral]].map(([v, l, sub, c], i) => `
          ${at(18 + i * 114, 40, `<rect width="98" height="150" rx="16" fill="#fff" stroke="${i === 1 ? C.mint : '#D5DCF7'}" stroke-width="${i === 1 ? 2.4 : 1.6}"/>`, { d: .1 + i * .25, anim: 'rise' })}
          ${at(32 + i * 114, 62, gauge(v), { s: 1, d: .3 + i * .25 })}
          ${txt(67 + i * 114, 134, l, { size: 12, color: i === 1 ? '#0B6B54' : '#B5321E', d: .4 + i * .25 })}
          ${txt(67 + i * 114, 154, sub, { size: 9.5, color: C.muted, d: .4 + i * .25 })}
          ${at(56 + i * 114, 162, i === 1 ? check() : cross(), { s: .8, d: .6 + i * .25 })}`).join('')}
        ${pill(180, 222, 'use VPA recommendations', { bg: C.ink, size: 10.5, d: 1.3 })}
      `, { label: 'Three gauges: requests too loose waste money, right-sized leave room for spikes, too tight starve at peak' }),
    },
    {
      tag: 'Recap',
      title: 'Pay for what you book',
      body: `<ul><li><b>Requests</b>, not use, decide how many nodes you need.</li><li><b>Idle capacity</b> is paid for but unused.</li><li><b>Right-size</b> and <b>bin-pack</b>, then let the autoscaler remove nodes.</li><li><b>Spot</b> nodes for work that can restart.</li><li><b>Showback</b> per namespace, for example with OpenCost.</li></ul>`,
      scene: () => svg(`${ground(230)}
        ${at(110, 152, ship({ cargo: [C.sky, C.coral, C.mint] }), { s: 1.15, d: 0 })}
        ${pill(70, 60, 'requests', { bg: C.sky, d: .3 })}${pill(176, 40, 'right-size', { bg: C.mint, d: .5 })}${pill(290, 60, 'bin-pack', { bg: C.lilac, d: .7 })}
        ${pill(56, 112, 'spot', { bg: C.coral, d: .9 })}${pill(304, 112, 'showback', { bg: C.ink, d: 1.1 })}
        ${at(230, 120, coin('$'), { s: 1.1, d: 1.2, anim: 'float' })}
        ${at(144, 74, nimbus({ mood: 'happy' }), { s: .8, anim: 'float', d: 1.3 })}
      `, { label: 'Recap: a well-packed ship with labels for requests, right-sizing, bin packing, spot and showback' }),
    },
  ],
  quiz: [
    { q: 'Pods on a node book 3.9 of its 4 CPU but use only 1 CPU. A new pod asks for 0.5 CPU. What does the scheduler do?', options: ['Places it there, since the node is mostly idle', 'Puts it elsewhere: the requests won’t fit', 'Shrinks the other pods’ requests to make room', 'Evicts the idle pods to free their space'], answer: 1, why: 'The scheduler adds up <b>requests</b>, not real use. 3.9 + 0.5 is more than 4, so the pod must go elsewhere.' },
    { q: 'Which workload is the best fit for spot nodes?', options: ['The only copy of your database', 'A pod that keeps important data on the node', 'A nightly batch job that can restart', 'The cluster’s control plane'], answer: 2, why: '[[Spot|spot]] machines can be taken back. Work that can restart handles that well.' },
    { q: 'Your cluster costs $1,000 a month and workloads account for $700. What is the idle cost?', options: ['$300', '$700', '$1,700', '$0'], answer: 0, why: '[[Idle capacity|idle-capacity]] = cluster cost − workload cost = $1,000 − $700 = $300.' },
    { q: 'What does showback do?', options: ['Bills each team’s budget every month', 'Turns off nodes that sit idle at night', 'Raises pod requests automatically', 'Reports each team’s costs, without billing'], answer: 3, why: '[[Showback|showback]] is a report. Chargeback is the version that moves money.' },
  ],
  recap: 'Nodes cost money and <b>requests</b> decide how many you need. Cut <b>idle capacity</b> by <b>right-sizing</b> and <b>bin packing</b>, use <b>spot</b> nodes for work that can restart, and give each namespace a <b>showback</b> report, for example with <b>OpenCost</b>.',
  sources: [
    { label: 'Kubernetes docs: Resource Management for Pods and Containers', url: 'https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/' },
    { label: 'Kubernetes docs: Node Autoscaling (consolidation, Cluster Autoscaler, Karpenter)', url: 'https://kubernetes.io/docs/concepts/cluster-administration/node-autoscaling/' },
    { label: 'Kubernetes docs: Vertical Pod Autoscaling', url: 'https://kubernetes.io/docs/concepts/workloads/autoscaling/vertical-pod-autoscale/' },
    { label: 'OpenCost specification (allocation, idle cost, aggregation)', url: 'https://www.opencost.io/docs/specification' },
    { label: 'CNCF: OpenCost project page', url: 'https://www.cncf.io/projects/opencost/' },
    { label: 'AWS docs: Spot Instances', url: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-spot-instances.html' },
    { label: 'IBM: What is chargeback? (chargeback and showback)', url: 'https://www.ibm.com/think/topics/chargeback' },
  ],
};
