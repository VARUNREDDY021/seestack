import { svg, at, C, person, nimbus, check, cross, flow, pill, txt, bubble, ground, db, warn } from '../art.js';
import { container, envelope, firewall, shield, packet, terminal } from '../art2.js';
import { tone } from '../light.js';
import { tx, widget, good, bad, note, code, versus } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
const mono = (x, y, s, { size = 10.5, color = C.ink, anchor = 'middle', weight = 800 } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${color}" ${MONO}>${s}</text>`;

/** A little house with its own address plate. ~64 x 70. */
const house = (c, addr) => `<path d="M2 30 L32 4 L62 30z" fill="${tone(c, -12)}"/><rect x="8" y="28" width="48" height="40" rx="4" fill="${c}"/>
  <rect x="26" y="44" width="12" height="24" rx="3" fill="${tone(c, -28)}"/><rect x="13" y="36" width="10" height="9" rx="2" fill="#FFF3C4"/><rect x="41" y="36" width="10" height="9" rx="2" fill="#FFF3C4"/>
  <rect x="-4" y="72" width="72" height="16" rx="8" fill="#fff" stroke="#D5DCF7" stroke-width="1.2"/>${mono(32, 83.5, addr, { size: 9.5, color: C.ink2 })}`;

/** A pod drawn as a lilac capsule with an IP tag underneath. w x 56. */
const podBox = (w, ip, c = C.lilac, label = '') => `<rect width="${w}" height="52" rx="20" fill="#F6F4FF" stroke="${c}" stroke-width="2" stroke-dasharray="5 4"/>
  ${label ? `${tx(w / 2, 31, label, { size: 11.5, color: tone(c, -25), weight: 800 })}` : ''}
  ${ip ? `<rect x="${w / 2 - 42}" y="44" width="84" height="18" rx="9" fill="${C.ink}"/>${mono(w / 2, 57, ip, { size: 9.5, color: '#fff' })}` : ''}`;

/** Worker node frame. */
const nodeFrame = (w, h, label) => `<rect width="${w}" height="${h}" rx="18" fill="#fff" fill-opacity=".85" stroke="#C6D1F5" stroke-width="1.6"/>
  <path d="M0 18 a18 18 0 0 1 18 -18 h${w - 36} a18 18 0 0 1 18 18 v6 h-${w}z" fill="${C.steel2}"/>${tx(w / 2, 17, label, { size: 10.5, color: '#fff', weight: 800 })}`;

/** Plug-in piece (a jigsaw tab), ~44 x 36. */
const plug = (c = C.mint) => `<path d="M0 8 h14 a6 6 0 1 1 12 0 h14 v12 a6 6 0 1 0 0 12 v4 h-40z" fill="${c}"/>`;

export default {
  id: 'ct-networking',
  title: 'Pod networking and network policies',
  steps: [
    {
      tag: 'Story',
      title: 'A town where every home has an address',
      body: `<p>Picture a town where <b>every home has its own address</b>. A letter goes straight from one door to another, with no office in between rewriting the address.</p>
             <p>That is how pods talk in Kubernetes. Later we’ll add guards who decide which visitors may knock.</p>`,
      key: 'Every pod is a home with its own address.',
      scene: () => svg(`${ground(214)}
        ${[[14, C.sky, '10.244.1.5'], [104, C.coral, '10.244.1.6'], [194, C.mint, '10.244.2.7'], [284, C.lilac, '10.244.2.8']].map(([x, c, a], i) => at(x, 120, house(c, a), { s: 1, d: i * .15 })).join('')}
        ${flow('M46 118 C 90 40, 200 40, 226 118', { color: C.sun, dur: 2, dots: 2, delay: .8 })}
        ${flow('M316 118 C 280 70, 170 70, 136 118', { color: C.pink, dur: 2.2, dots: 1, delay: 1.2 })}
        ${at(118, 30, envelope({ seal: C.coral }), { s: 1, anim: 'float', d: .9 })}
        ${bubble(232, 14, ['straight to the door'], { w: 120, tail: 'bl', size: 10.5, d: 1.4 })}
        ${txt(180, 244, 'no office in the middle', { size: 10.5, color: C.ink2, d: 1.5 })}
      `, { label: 'Four homes, each with its own address plate; letters fly directly from one door to another' }),
    },
    {
      tag: 'Big idea',
      title: 'Every pod gets its own IP',
      body: `<p>Each pod gets its own <b>[[IP address|ip-address]]</b>, unique across the whole cluster: its <b>[[pod IP|pod-ip]]</b>.</p>
             <p>The containers inside one pod share that address. They can reach each other on <code>localhost</code>, the [[loopback|loopback]] address, like people in the same flat.</p>`,
      key: 'One pod, one IP. Inside it, localhost.',
      scene: () => svg(`
        ${at(40, 34, `<rect width="280" height="160" rx="46" fill="#F6F4FF" stroke="${C.lilac}" stroke-width="2.4" stroke-dasharray="7 5"/>`, { anim: 'rise' })}
        ${txt(180, 58, 'pod', { size: 12, color: C.lilac, d: .2 })}
        ${at(68, 86, container({ color: C.sky, label: 'web', w: 84 }), { s: 1.05, d: .3 })}${at(204, 86, container({ color: C.mint, label: 'helper', w: 84 }), { s: 1.05, d: .45 })}
        ${flow('M160 104 H 202', { color: C.mint, dur: 1, dots: 1, delay: .9 })}
        ${pill(180, 150, 'localhost', { bg: C.mint, size: 10.5, d: 1 })}
        ${at(110, 180, `<rect width="140" height="30" rx="15" fill="${C.ink}"/>${mono(70, 20, '10.244.1.5', { size: 13, color: '#fff' })}`, { d: .7 })}
        ${flow('M30 238 C 80 238, 100 196, 108 196', { color: C.sky, dur: 1.4, dots: 1, delay: 1.2 })}
        ${txt(16, 232, 'other pods', { size: 10.5, color: C.muted, anchor: 'start', d: 1.2 })}
      `, { label: 'A pod with two containers that share one IP address, 10.244.1.5, and talk to each other over localhost' }),
    },
    {
      tag: 'Big idea',
      title: 'One flat network, no middlemen',
      body: `<p>Any pod can reach any other pod <b>directly by its IP</b>, on the same node or another node. No address rewriting ([[NAT|nat]]) is needed in between.</p>
             <p>Pods come and go, so the set of pods behind an app keeps changing. That’s why apps find each other through Services, not pod IPs.</p>`,
      key: 'Pod to pod, node to node: direct.',
      scene: () => svg(`
        ${at(12, 26, nodeFrame(158, 190, 'node-1'), { anim: 'rise' })}${at(190, 26, nodeFrame(158, 190, 'node-2'), { anim: 'rise', d: .15 })}
        ${at(36, 72, podBox(110, '10.244.1.5', C.sky, 'shop'), { d: .3 })}${at(36, 146, podBox(110, '10.244.1.6', C.coral, 'cart'), { d: .4 })}
        ${at(214, 72, podBox(110, '10.244.2.7', C.mint, 'stock'), { d: .5 })}${at(214, 146, podBox(110, '10.244.2.8', C.lilac, 'pay'), { d: .6 })}
        ${flow('M146 98 H 214', { color: C.sky, dur: 1.2, dots: 2, delay: 1 })}
        ${pill(180, 238, 'to 10.244.2.7, directly', { bg: C.ink, size: 10.5, d: 1.4 })}
      `, { label: 'Two nodes with two pods each; a pod on node-1 sends straight to a pod IP on node-2, and two pods on node-1 talk directly too' }),
    },
    {
      tag: 'Fact',
      title: 'Who builds the network: CNI plugins',
      body: `<p>Kubernetes sets the rules but doesn’t build the network itself. A <b>[[CNI|cni]] plugin</b> (Container Network Interface) does.</p>
             <p>When a pod starts, the container runtime calls the plugin with <b>ADD</b> to give it an address and connect it. When the pod is removed, it calls <b>DEL</b>. Many plugins exist, for example Calico and Cilium.</p>`,
      key: 'Pod starts: ADD. Pod goes: DEL.',
      scene: () => svg(`
        ${at(12, 20, nodeFrame(336, 222, 'node'), { anim: 'rise' })}
        ${at(32, 70, `<rect width="96" height="72" rx="14" fill="${C.ink}"/>${tx(48, 32, 'container', { size: 10.5, color: '#DCE2FF' })}${tx(48, 48, 'runtime', { size: 10.5, color: '#DCE2FF' })}`, { d: .2 })}
        ${flow('M130 106 H 158', { color: C.sun, dur: .9, dots: 1, delay: .6 })}
        ${at(162, 84, plug(C.mint), { s: 1.3, d: .5 })}${txt(188, 146, 'CNI plugin', { size: 10.5, color: '#0B7A60', d: .6 })}
        ${flow('M222 106 H 246', { color: C.mint, dur: .9, dots: 1, delay: 1 })}
        ${at(248, 78, podBox(84, '10.244.1.9', C.lilac, 'new pod'), { d: .9 })}
        ${pill(80, 182, 'ADD: pod starts', { bg: C.mint, size: 10.5, d: 1.2 })}${pill(230, 182, 'DEL: pod removed', { bg: C.coral, size: 10.5, d: 1.4 })}
        ${txt(180, 222, 'it wires the pod in and hands out its IP', { size: 10.5, color: C.muted, d: 1.5 })}
      `, { label: 'Inside a node, the container runtime calls a CNI plugin, which wires a new pod in and gives it an IP. ADD when a pod starts, DEL when it is removed' }),
    },
    {
      tag: 'Careful',
      title: 'Open by default',
      body: `<p>By default, <b>every pod accepts traffic from every other pod</b>. If an attacker takes over one small pod, it can knock on your database’s door too.</p>
             <p>To close doors you need a <b>[[NetworkPolicy|network-policy]]</b>.</p>`,
      key: 'No policy = every door open.',
      scene: () => svg(`
        ${at(140, 100, db(C.lilac), { s: 1.7, d: 0 })}${pill(171, 204, 'database', { bg: C.lilac, size: 10.5, d: .2 })}
        ${[[24, 24, C.sky, 'shop'], [270, 24, C.mint, 'api'], [24, 168, C.sun, 'test']].map(([x, y, c, l], i) => at(x, y, podBox(66, '', c, l), { d: .3 + i * .15 })).join('')}
        ${at(270, 168, podBox(66, '', C.coral, 'hacked'), { d: .8 })}${at(326, 152, warn(), { s: 1, d: 1 })}
        ${flow('M90 50 C 130 60, 140 90, 150 108', { color: C.sky, dur: 1.4, dots: 1, delay: .9 })}
        ${flow('M270 50 C 230 60, 220 90, 210 108', { color: C.mint, dur: 1.4, dots: 1, delay: 1 })}
        ${flow('M90 194 C 120 194, 130 170, 140 158', { color: C.sun, dur: 1.4, dots: 1, delay: 1.1 })}
        ${flow('M270 194 C 240 194, 230 170, 214 158', { color: C.coral, dur: 1, dots: 2, delay: 1.2 })}
        ${bubble(228, 108, ['door’s open!'], { w: 92, tail: 'bl', size: 10.5, d: 1.5 })}
      `, { label: 'Four pods, including one hacked pod, all reach the database because no policy closes any door' }),
    },
    {
      tag: 'Big idea',
      title: 'A NetworkPolicy is a guest list',
      body: `<p>A NetworkPolicy picks pods with a <b>[[label selector|label-selector]]</b>, then lists who may connect: other pods, [[namespaces|k8s-namespace]] or IP ranges, and which ports.</p>
             <p>This one says: <b>pods labelled <code>app: db</code> accept only pods labelled <code>app: api</code>, on port 5432.</b> Policies only allow; anything not listed is blocked.</p>`,
      key: 'Who it guards, who may come in, which port.',
      scene: () => svg(`
        ${code(12, 14, 336, [
          ['kind: NetworkPolicy        # shortened', '#A9B2E6'],
          'spec:',
          ['  podSelector: {matchLabels: {app: db}}', '#FFD98A'],
          '  policyTypes: [Ingress]',
          '  ingress:',
          '  - from:',
          ['    - podSelector: {matchLabels: {app: api}}', '#5BE3B5'],
          ['    ports: [{port: 5432}]', '#FF9C8A'],
        ], { size: 10.5, d: 0 })}
        ${pill(64, 200, 'guards: db', { bg: '#C98A0C', size: 10.5, d: .6 })}${pill(180, 200, 'lets in: api', { bg: C.mint, size: 10.5, d: .8 })}${pill(296, 200, 'port: 5432', { bg: C.coral, size: 10.5, d: 1 })}
        ${txt(180, 240, 'everything else is turned away', { size: 10.5, color: C.ink2, d: 1.2 })}
      `, { label: 'A NetworkPolicy in YAML: it selects pods labelled app db and allows ingress only from pods labelled app api on port 5432' }),
    },
    {
      tag: 'Try it',
      title: 'Close the doors one by one',
      body: `<p>A pod stays fully open <b>until some policy selects it</b>. Once selected, only what a policy allows gets in. Policies add up; they never conflict.</p>
             <p>Turn policies on and watch which connections still work.</p>`,
      key: 'Selected by a policy? Then only listed guests.',
      mount(el) {
        const on = { deny: false, api: false, db: false };
        const P = { web: [56, 84], api: [180, 84], db: [304, 84], test: [180, 170] };
        const links = [['web', 'api'], ['api', 'db'], ['web', 'db'], ['test', 'db'], ['test', 'api']];
        const isolated = (p) => on.deny || (p === 'api' && on.api) || (p === 'db' && on.db);
        const allowed = (s, d) => !isolated(d) || (d === 'api' && on.api && s === 'web') || (d === 'db' && on.db && s === 'api');
        const paint = widget(el, {
          view: '0 0 360 210', label: 'Four pods and five connections that turn green or red as NetworkPolicies are switched on',
          controls: `<div class="w-row"><button class="w-pill" data-k="deny">deny all ingress</button><button class="w-pill" data-k="api">allow web → api</button><button class="w-pill" data-k="db">allow api → db</button></div>`,
        }, (sv, ro) => {
          const path = ([a, b]) => {
            const [x1, y1] = P[a], [x2, y2] = P[b];
            if (a === 'web' && b === 'db') return [`M${x1} ${y1 - 22} Q 180 -18 ${x2} ${y2 - 22}`, 180, 22];
            return [`M${x1} ${y1} L${x2} ${y2}`, (x1 + x2) / 2, (y1 + y2) / 2];
          };
          sv.innerHTML = `${links.map((l) => {
            const ok = allowed(l[0], l[1]); const [d, mx, my] = path(l);
            return `<path d="${d}" stroke="${ok ? C.mint : C.coral}" stroke-width="3" fill="none" ${ok ? '' : 'stroke-dasharray="6 5"'} opacity=".85"/>
              <g transform="translate(${mx - 11} ${my - 11})">${ok ? check() : cross()}</g>`;
          }).join('')}
          ${Object.entries(P).map(([n, [x, y]]) => {
            const iso = isolated(n), c = { web: C.sky, api: C.mint, db: C.lilac, test: C.sun }[n];
            return `<g transform="translate(${x - 38} ${y - 22})"><rect width="76" height="44" rx="18" fill="#fff" stroke="${c}" stroke-width="2.4"/>
              ${tx(38, 21, n, { size: 13, color: tone(c, -25), weight: 800 })}${tx(38, 36, iso ? 'guarded' : 'open', { size: 10.5, color: iso ? '#B5321E' : C.muted })}</g>`;
          }).join('')}
          ${tx(300, 176, 'each line is', { size: 10.5, color: C.muted })}${tx(300, 191, 'a connection', { size: 10.5, color: C.muted })}`;
          const n = links.filter((l) => allowed(l[0], l[1])).length;
          ro.innerHTML = !on.deny && !on.api && !on.db ? note('No policies: all 5 connections work.')
            : n === 2 && on.deny ? good('Only web → api and api → db get through. Locked down.')
              : n === 0 ? bad('Everything blocked, even the app’s own traffic. Add allow rules.')
                : on.deny ? note(`${n} of 5 work. Every pod is guarded; only allowed paths get in.`) : note(`${n} of 5 connections work. Pods no policy selects stay open.`);
          el.querySelectorAll('[data-k]').forEach((b) => b.setAttribute('aria-pressed', String(on[b.dataset.k])));
        });
        el.onclick = (e) => { const b = e.target.closest('[data-k]'); if (!b) return; on[b.dataset.k] = !on[b.dataset.k]; paint(); };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Careful',
      title: 'A policy can silently do nothing',
      body: `<p>NetworkPolicies are carried out by the <b>network plugin</b>. If your plugin doesn’t support them, creating one has <b>no effect</b>.</p>
             <p>Also: a connection needs <b>both</b> sides to allow it, egress from the sender and ingress at the receiver. Traffic from a pod’s own node is always allowed in.</p>`,
      key: 'Check your plugin supports NetworkPolicy, then test it.',
      scene: () => svg(`
        ${versus({ title: 'plugin supports it', color: C.mint, icon: `<g transform="translate(3 0)">${shield(C.mint)}</g>`, lines: ['policy is enforced', 'blocked = blocked'] },
          { title: 'plugin doesn’t', color: C.coral, icon: `<g transform="translate(7 6)">${warn()}</g>`, lines: ['policy is stored…', '…but ignored', 'every door still open'] }, { y: 20, h: 214 })}
      `, { label: 'Two columns: with a plugin that supports NetworkPolicy, the policy is enforced; without one, it is stored but ignored' }),
    },
    {
      tag: 'Recap',
      title: 'Addresses and guest lists',
      body: `<ul><li>Every pod gets its <b>own IP</b>; containers in it share it via <code>localhost</code>.</li><li>Pods reach each other <b>directly</b>, across nodes, without NAT.</li><li>A <b>CNI plugin</b> builds that network.</li><li>Pods are <b>open by default</b> until a <b>NetworkPolicy</b> selects them, and your plugin must support policies.</li></ul>`,
      scene: () => svg(`${ground(214)}
        ${[[24, C.sky, '10.244.1.5'], [148, C.mint, '10.244.1.6'], [272, C.lilac, '10.244.2.7']].map(([x, c, a], i) => at(x, 118, house(c, a), { s: 1, d: i * .15 })).join('')}
        ${at(236, 170, firewall({ color: C.coral }), { s: .5, d: .8 })}
        ${flow('M56 116 C 100 60, 160 60, 180 116', { color: C.sun, dur: 1.6, dots: 1, delay: .6 })}
        ${flow('M180 116 C 220 60, 280 60, 304 116', { color: C.mint, dur: 1.6, dots: 1, delay: 1 })}
        ${pill(304, 244, 'guest list', { bg: C.coral, size: 10.5, d: 1.2 })}${pill(56, 244, 'own address', { bg: C.sky, size: 10.5, d: 1.1 })}
        ${at(144, 10, nimbus({ mood: 'happy' }), { s: .9, anim: 'float', d: 1.3 })}
      `, { label: 'Recap: three homes with their own addresses; letters go door to door, and one home has a guard wall with a guest list' }),
    },
  ],
  quiz: [
    { q: 'A new pod starts. Which part gives it an IP address and connects it to the network?', options: ['kube-proxy', 'The Service in front of it', 'The CNI plugin', 'A NetworkPolicy'], answer: 2, why: 'The container runtime calls the [[CNI|cni]] plugin with ADD; the plugin wires the pod in and hands out its IP.' },
    { q: 'A pod on node-1 sends to a pod IP on node-2. What does the Kubernetes network model promise?', options: ['It arrives directly, without NAT', 'It must pass through an Ingress first', 'It is blocked unless both share a node', 'It needs a VPN between the nodes'], answer: 0, why: 'All pods can reach all other pods directly by [[pod IP|pod-ip]], on any node, unless a policy blocks it.' },
    { q: 'Your cluster has one NetworkPolicy: it selects app=db and allows only app=api. Can a pod labelled app=test reach a pod labelled app=web?', options: ['No: one policy now blocks all traffic', 'Only on port 5432', 'Yes: no policy selects the web pod', 'Only if both pods share a node'], answer: 2, why: 'A pod is open until some [[NetworkPolicy|network-policy]] selects it. This policy only selects db pods.' },
    { q: 'You create a NetworkPolicy, but nothing is blocked. What is a likely reason?', options: ['Policies take an hour to start working', 'The network plugin ignores policies', 'Every node must be rebooted first', 'Policies only apply to Services'], answer: 1, why: 'The [[CNI|cni]] plugin enforces policies. Without support, the policy has no effect.' },
  ],
  recap: 'Every pod gets its own <b>IP</b> on one flat network built by a <b>CNI plugin</b>. Pods are open by default; a <b>NetworkPolicy</b> turns a pod’s door into a guest list.',
  sources: [
    { label: 'Kubernetes docs: Services, Load Balancing, and Networking (the network model)', url: 'https://kubernetes.io/docs/concepts/services-networking/' },
    { label: 'Kubernetes docs: Cluster Networking', url: 'https://kubernetes.io/docs/concepts/cluster-administration/networking/' },
    { label: 'Kubernetes docs: Network Plugins', url: 'https://kubernetes.io/docs/concepts/extend-kubernetes/compute-storage-net/network-plugins/' },
    { label: 'Kubernetes docs: Network Policies', url: 'https://kubernetes.io/docs/concepts/services-networking/network-policies/' },
    { label: 'Kubernetes docs: Service (pods are ephemeral)', url: 'https://kubernetes.io/docs/concepts/services-networking/service/' },
    { label: 'CNI: the Container Network Interface (spec and README)', url: 'https://github.com/containernetworking/cni' },
  ],
};
