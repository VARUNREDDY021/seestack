import { svg, at, C, person, crowd, check, cross, nimbus, flow, pill, txt, bubble, ground, fire, pin, worldMap, cloud } from '../art.js';
import { ship, helm, shield, stat, terminal, doc } from '../art2.js';
import { tx, area, list, card, widget, good, bad, note, pills, press } from '../kit.js';

const TEAM = [C.sky, C.lilac, C.mint];

export default {
  id: 'ct-multicluster',
  title: 'Many clusters',
  steps: [
    {
      tag: 'Story',
      title: 'One giant ship, or a fleet?',
      body: `<p>A shipping company could put all its cargo on one enormous ship. It’s simple: one crew, one route. But if that ship springs a leak, <b>every</b> delivery is late.</p>
             <p>A <b>fleet</b> of smaller ships costs more to run, yet one leak only hits one ship. Big Kubernetes users face the same choice: one huge [[cluster|kubernetes]], or many.</p>`,
      key: 'One cluster is simpler; many clusters fail more gently.',
      scene: () => svg(`${ground(226)}
        ${at(10, 126, ship({ cargo: [C.sky, C.lilac, C.mint] }), { s: 1.3, d: 0 })}
        ${at(54, 182, `<path d="M0 0 q4 10 0 18 M10 4 q4 10 0 18" stroke="${C.sky}" stroke-width="3" fill="none" stroke-linecap="round"/>`, { d: .8 })}
        ${at(118, 154, fire(), { s: .8, d: .9 })}
        ${txt(88, 236, 'one giant cluster', { size: 11, color: C.ink2, d: .3 })}
        ${at(210, 104, ship({ cargo: [C.sky] }), { s: .62, d: .4 })}
        ${at(268, 140, ship({ cargo: [C.lilac] }), { s: .62, d: .55 })}
        ${at(206, 176, ship({ cargo: [C.mint] }), { s: .62, d: .7 })}
        ${at(300, 170, check(), { s: .9, d: 1.1 })}${at(264, 98, check(), { s: .9, d: 1.2 })}
        ${txt(272, 236, 'a fleet of clusters', { size: 11, color: C.ink2, d: .5 })}
        ${bubble(60, 18, ['One leak, and', 'everything waits'], { w: 128, tail: 'bl', d: 1.3 })}
      `, { label: 'One giant ship with a leak and a fire, next to a fleet of three smaller ships that keep sailing' }),
    },
    {
      tag: 'Big idea',
      title: 'One cluster can already stretch',
      body: `<p>A single cluster can spread across several <b>zones</b> (separate data centres) inside one <b>region</b>, a group of nearby zones. Losing one zone doesn’t stop it.</p>
             <p>One cluster also has limits. As of December 2026, Kubernetes v1.38 is designed for up to <b>5,000 nodes</b>, <b>150,000 pods</b> and <b>110 pods per node</b>.</p>`,
      key: 'Zones protect one cluster; regions and size limits push you to more.',
      scene: () => svg(`
        ${area(12, 22, 336, 140, 'one region', { color: C.sky, d: 0 })}
        ${[0, 1, 2].map((i) => `${area(26 + i * 108, 50, 98, 100, `zone ${i + 1}`, { color: C.lilac, fill: C.lilac2, fo: .5, d: .2 + i * .15, size: 9.5 })}
          ${at(38 + i * 108, 88, ship({ cargo: [TEAM[i], TEAM[(i + 1) % 3]] }), { s: .62, d: .4 + i * .15 })}`).join('')}
        ${at(162, 8, helm(C.sky), { s: .7, d: .8 })}
        <path d="M60 28 H 158 M206 28 H 300" stroke="${C.sky}" stroke-width="2" stroke-dasharray="4 4" class="fadein" style="--d:.9s"/>
        ${stat(14, 182, '5,000', 'nodes', { color: C.sky, d: 1.1, w: 104 })}
        ${stat(128, 182, '150,000', 'pods', { color: C.lilac, d: 1.25, w: 104 })}
        ${stat(242, 182, '110', 'pods per node', { color: C.mint, d: 1.4, w: 104 })}
      `, { label: 'One cluster spread over three zones in a region, with design limits of 5,000 nodes, 150,000 pods and 110 pods per node' }),
    },
    {
      tag: 'Big idea',
      title: 'Why teams run many clusters',
      body: `<ul><li><b>Regions</b>: run near users, and survive a whole region going down.</li>
             <li><b>Isolation</b>: a customer or team gets its own cluster, sometimes its own hardware.</li>
             <li><b>[[Blast radius|blast-radius]]</b>: a bad setting or broken add-on only hurts one cluster.</li></ul>`,
      key: 'Regions, isolation and smaller blast radius.',
      scene: () => svg(`
        ${list([
          { title: 'Closer to users', lines: ['a cluster per region'], icon: `<g transform="translate(13 13)">${pin(C.sky)}</g>`, color: C.sky },
          { title: 'Stronger isolation', lines: ['a cluster per team or customer'], icon: shield(C.mint), color: C.mint, is: .62 },
          { title: 'Smaller blast radius', lines: ['one mistake, one cluster'], icon: fire(), color: C.coral, is: .8 },
        ], { x: 20, y: 24, w: 320, h: 64, gap: 12, step: .25 })}
      `, { label: 'Three reasons: closer to users, stronger isolation and smaller blast radius' }),
    },
    {
      tag: 'Try it',
      title: 'Break something',
      body: `<p>Three teams (shop, search, pay) serve users in three regions. Pick a layout, then cause trouble. Watch who is hit, and how many clusters you must look after.</p>`,
      key: 'More clusters shrink the blast radius, but give you more to run.',
      mount(el) {
        let lay = 'one', inc = 'none';
        const paint = widget(el, {
          view: '0 0 360 200', label: 'Three regions with users; clusters in different layouts react to a bad change or a region outage',
          controls: `${pills([['one', 'One big cluster'], ['regional', 'One per region'], ['team', 'One per team']], lay, 'data-l')}${pills([['none', 'All calm'], ['config', 'Bad change'], ['region', 'Region A down']], inc, 'data-i')}`,
        }, (sv, ro) => {
          // clusters: [region index, teams it runs]
          const clusters = lay === 'one' ? [[0, [0, 1, 2]]] : lay === 'regional' ? [[0, [0, 1, 2]], [1, [0, 1, 2]], [2, [0, 1, 2]]] : [[0, [0]], [0, [1]], [0, [2]]];
          const broken = clusters.map((c, k) => (inc === 'region' && c[0] === 0) || (inc === 'config' && k === 0));
          // what each region's users can reach, per team
          const ok = [0, 1, 2].map((r) => [0, 1, 2].map((t) => clusters.some((c, k) => !broken[k] && c[1].includes(t) && (lay !== 'regional' || c[0] === r))));
          let o = '';
          [0, 1, 2].forEach((r) => {
            const x = 8 + r * 118, down = inc === 'region' && r === 0;
            o += `<rect x="${x}" y="8" width="108" height="130" rx="14" fill="${down ? C.coral2 : '#fff'}" stroke="${down ? C.coral : '#D5DCF7'}" stroke-width="1.6" ${down ? 'stroke-dasharray="6 4"' : ''}/>${tx(x + 54, 26, `region ${'ABC'[r]}`, { size: 11, color: down ? '#B5321E' : C.ink2 })}`;
            const here = clusters.map((c, k) => [c, k]).filter(([c]) => c[0] === r);
            here.forEach(([c, k], j) => {
              const cx = here.length === 1 ? x + 54 : x + 20 + j * 34, cy = here.length === 1 ? 66 : 58;
              const s = here.length === 1 ? 1 : .62;
              o += `<g transform="translate(${cx - 22 * s} ${cy - 22 * s}) scale(${s})">${helm(broken[k] ? C.coral : C.sky)}</g>`;
              c[1].forEach((t, q) => { o += `<circle cx="${cx - (c[1].length - 1) * 6 + q * 12}" cy="${cy + 32 * s + 6}" r="4.5" fill="${TEAM[t]}"/>`; });
              if (broken[k]) o += `<g transform="translate(${cx + 8 * s} ${cy - 30 * s}) scale(${.7 * s + .2})">${cross()}</g>`;
            });
            const hurt = ok[r].filter((v) => !v).length;
            o += `<g transform="translate(${x + 24} 148)">${crowd(5, hurt === 3 ? ['#B9C0DA'] : hurt ? [C.sun, '#B9C0DA'] : [C.coral, C.sky, C.mint, C.lilac, C.sun])}</g>`;
            o += tx(x + 54, 194, hurt === 0 ? 'all working' : hurt === 3 ? 'nothing works' : `${hurt} of 3 apps down`, { size: 10.5, color: hurt ? '#B5321E' : '#0B6B54' });
          });
          sv.innerHTML = o;
          const lost = ok.flat().filter((v) => !v).length, n = clusters.length;
          const pct = Math.round((lost / 9) * 100);
          ro.innerHTML = (lost === 0 ? good('Everyone is served') : bad(`${pct}% of user × app pairs are down`)) + note(`${n} cluster${n > 1 ? 's' : ''} to run`) + (lay === 'one' && inc === 'none' ? note('B and C users travel further') : '');
          press(el, lay, 'data-l'); press(el, inc, 'data-i');
        });
        el.onclick = (e) => {
          const l = e.target.closest('[data-l]'), i = e.target.closest('[data-i]');
          if (l) { lay = l.dataset.l; paint(); }
          if (i) { inc = i.dataset.i; paint(); }
        };
      },
    },
    {
      tag: 'Careful',
      title: 'Every cluster is another ship to crew',
      body: `<p>Each cluster has its own <b>control plane</b> (its API server and brain) to upgrade, its own access rules, add-ons and dashboards. Ten clusters means ten of everything.</p>
             <p>The Kubernetes docs put it plainly: weigh stronger isolation against the <b>cost and complexity</b> of managing multiple clusters.</p>`,
      key: 'More clusters, more work: automate or don’t multiply.',
      scene: () => svg(`${ground(232)}
        ${at(160, 140, person({ color: C.coral, hair: '#3B2A1E' }), { s: 1.4, d: 0 })}
        ${[[40, 40], [130, 20], [220, 20], [300, 52]].map(([x, y], i) => at(x, y, helm([C.sky, C.lilac, C.mint, C.sun][i]), { s: .9, d: .2 + i * .15 })).join('')}
        ${['upgrades × 4', 'access rules × 4', 'dashboards × 4'].map((l, i) => pill(i === 1 ? 180 : i === 0 ? 70 : 290, i === 1 ? 104 : 126, l, { bg: C.ink, size: 10.5, d: .9 + i * .2 })).join('')}
        ${bubble(212, 160, ['so many', 'wheels!'], { w: 86, tail: 'bl', d: 1.5 })}
      `, { label: 'One engineer surrounded by four cluster wheels, with upgrades, access rules and dashboards to repeat for each' }),
    },
    {
      tag: 'Fact',
      title: 'Switching clusters with kubectl',
      body: `<p>kubectl keeps cluster addresses and logins in a <b>[[kubeconfig|kubeconfig]]</b> file. Each cluster–user pair can be saved as a <b>context</b>.</p>
             <p><code>kubectl config get-contexts</code> lists them. <code>kubectl config use-context prod-eu</code> switches. Check which one you’re on before you delete anything!</p>`,
      key: 'Contexts let one kubectl talk to many clusters.',
      scene: () => svg(`
        ${at(14, 22, terminal(['$ kubectl config get-contexts', '$ kubectl config use-context prod-eu', '$ kubectl get nodes'], { w: 236, h: 112, title: 'terminal', size: 10 }), { d: 0 })}
        ${['dev', 'prod-eu', 'prod-us'].map((n, i) => `
          ${at(272, 18 + i * 74, helm(i === 1 ? C.mint : C.steel3), { s: .95, d: .4 + i * .15 })}
          ${pill(293, 80 + i * 74, n, { bg: i === 1 ? C.mint : C.steel3, size: 10, d: .5 + i * .15 })}`).join('')}
        ${flow('M250 120 C 262 120, 262 102, 270 98', { color: C.mint, dur: 1, dots: 1, delay: 1 })}
        ${at(22, 160, `<rect width="228" height="58" rx="14" fill="${C.sun2}"/>`, { d: 1.1, anim: 'fadein' })}
        ${txt(136, 184, 'Which cluster am I on?', { size: 12, color: '#7A5200', d: 1.2 })}
        ${txt(136, 204, 'look before you type', { size: 10.5, color: C.muted, d: 1.2 })}
        ${pill(136, 240, '$ kubectl config current-context', { bg: C.ink, size: 10.5, d: 1.3 })}
      `, { label: 'A terminal lists contexts and switches to prod-eu; three cluster wheels for dev, prod-eu and prod-us, with prod-eu lit' }),
    },
    {
      tag: 'Fact',
      title: 'Let a cloud run the control plane',
      body: `<p>Running many clusters is easier with <b>[[managed Kubernetes|managed-kubernetes]]</b>: <b>EKS</b> (AWS), <b>GKE</b> (Google Cloud) and <b>AKS</b> (Azure) run the control plane for you, so you mostly look after your apps and nodes.</p>
             <p>The cloud provider takes on part of the work of creating and running each cluster, which makes a fleet of clusters easier to live with.</p>`,
      key: 'Managed services make many clusters manageable.',
      scene: () => svg(`
        ${['EKS', 'GKE', 'AKS'].map((n, i) => `
          ${at(20 + i * 112, 26, cloud(), { s: 1.3, d: i * .2 })}
          ${at(44 + i * 112, 36, helm([C.coral, C.sky, C.lilac][i]), { s: .7, d: .2 + i * .2 })}
          ${pill(64 + i * 112, 98, n, { bg: [C.coral, C.sky, C.lilac][i], size: 11.5, d: .3 + i * .2 })}`).join('')}
        ${card(16, 134, 160, 104, { title: 'The cloud runs', lines: ['control plane', 'its machines'], icon: `<g transform="translate(1 4)">${helm(C.sky)}</g>`, color: C.sky, is: .6, d: 1 })}
        ${card(184, 134, 160, 104, { title: 'You run', lines: ['your apps', 'node settings', 'access and costs'], icon: person({ color: C.mint }), color: C.mint, is: .62, d: 1.2 })}
      `, { label: 'Three managed services, EKS, GKE and AKS; the cloud runs the control plane while you run your apps and nodes' }),
    },
    {
      tag: 'Recap',
      title: 'A fleet, not a giant',
      body: `<ul><li>One cluster can span <b>zones</b> in a region, up to design limits.</li><li>Many clusters give <b>regions</b>, <b>isolation</b> and a smaller <b>blast radius</b>.</li><li>The price: more <b>cost and work</b> per cluster.</li><li><b>Managed services</b> lighten the load.</li></ul>`,
      scene: () => svg(`${ground(230)}
        ${at(20, 40, worldMap(320), { d: 0, anim: 'fadein' })}
        ${[[92, 62], [176, 76], [262, 92]].map(([x, y], i) => `<g transform="translate(${x} ${y})">${pin(TEAM[i])}</g>`).join('')}
        ${[0, 1, 2].map((i) => at(30 + i * 110, 176, ship({ cargo: [TEAM[i], TEAM[(i + 1) % 3]] }), { s: .65, d: .4 + i * .2 })).join('')}
        ${at(142, 120, nimbus({ mood: 'happy' }), { s: .7, anim: 'float', d: 1.1 })}
      `, { label: 'Recap: a world map with three regional pins and a fleet of three cluster ships' }),
    },
  ],
  quiz: [
    { q: 'All your apps run in one cluster. A broken add-on crashes it. What is hit?', options: ['Every app in that cluster', 'Only the namespace it runs in', 'Nothing: Kubernetes ignores add-ons', 'Only the add-on’s own pod'], answer: 0, why: 'With one cluster, its [[blast radius|blast-radius]] is everything. Splitting into more clusters limits the damage.' },
    { q: 'You need users in two continents to stay online if one cloud region goes down. What helps most?', options: ['Twice as many pods per node', 'Bigger nodes in the same zone', 'A cluster in each region', 'A second namespace for backup'], answer: 2, why: 'A single cluster usually lives inside one region (across its zones). A cluster per region survives a region outage.' },
    { q: 'Why don’t teams give every app its own cluster?', options: ['Kubernetes allows one cluster per company', 'Each is another control plane to run', 'Apps can’t run in small clusters', 'kubectl can reach only one cluster'], answer: 1, why: 'Isolation has a price: the cost and complexity of managing many clusters.' },
    { q: 'What does <code>kubectl config use-context prod-eu</code> do?', options: ['Creates a new cluster named prod-eu', 'Copies the pods to the EU region', 'Upgrades the prod-eu control plane', 'Points kubectl at prod-eu'], answer: 3, why: 'A context in your [[kubeconfig]] file names a cluster and user. Switching context changes where kubectl sends commands.' },
  ],
  recap: 'One cluster can span <b>zones</b>, but teams add clusters for <b>regions</b>, <b>isolation</b> and a smaller <b>blast radius</b>. Each extra cluster adds <b>cost and work</b>, which <b>managed services</b> (EKS, GKE, AKS) and <b>kubeconfig contexts</b> help with.',
  sources: [
    { label: 'Kubernetes docs: Considerations for large clusters', url: 'https://kubernetes.io/docs/setup/best-practices/cluster-large/' },
    { label: 'Kubernetes docs: Running in multiple zones', url: 'https://kubernetes.io/docs/setup/best-practices/multiple-zones/' },
    { label: 'Kubernetes docs: Multi-tenancy (dedicated clusters)', url: 'https://kubernetes.io/docs/concepts/security/multi-tenancy/' },
    { label: 'Kubernetes docs: Configure access to multiple clusters', url: 'https://kubernetes.io/docs/tasks/access-application-cluster/configure-access-multiple-clusters/' },
    { label: 'AWS docs: What is Amazon EKS?', url: 'https://docs.aws.amazon.com/eks/latest/userguide/what-is-eks.html' },
    { label: 'Microsoft Learn: What is Azure Kubernetes Service (AKS)?', url: 'https://learn.microsoft.com/en-us/azure/aks/what-is-aks' },
    { label: 'Google Cloud: GKE overview', url: 'https://cloud.google.com/kubernetes-engine/docs/concepts/kubernetes-engine-overview' },
  ],
};
