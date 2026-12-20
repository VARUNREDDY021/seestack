import { svg, at, C, person, nimbus, check, cross, flow, pill, txt, bubble, ground, office, lock, warn, panel } from '../art.js';
import { robot, helm, ship, gauge } from '../art2.js';
import { tone } from '../light.js';
import { tx, widget, good, bad, note, code } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
const mono = (x, y, s, { size = 10, color = C.ink2, weight = 700, anchor = 'start' } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${color}" ${MONO}>${s}</text>`;

/** A blueprint sheet with a house drawn in white lines. ~96 x 76. */
const blueprint = () => `<rect width="96" height="76" rx="8" fill="#2F5BD8"/><rect x="5" y="5" width="86" height="66" rx="5" fill="none" stroke="#fff" stroke-opacity=".35" stroke-dasharray="3 3"/>
  <path d="M24 58 V36 L48 18 L72 36 V58z M40 58 V44 H56 V58" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/>
  ${[0, 1, 2, 3].map((i) => `<path d="M${10 + i * 22} 66 h14" stroke="#fff" stroke-opacity=".5" stroke-width="1.4"/>`).join('')}`;

/** A Git repository: a rounded box with a branch mark. ~64 x 54. */
const repo = (c = C.coral) => `<rect width="64" height="54" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>
  <path d="M22 14 V40 M22 26 C 22 32, 42 30, 42 22" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/>
  <circle cx="22" cy="14" r="4.6" fill="${c}"/><circle cx="22" cy="40" r="4.6" fill="${c}"/><circle cx="42" cy="20" r="4.6" fill="${c}"/>`;

/** Pod chip. */
const podChip = (name, c = C.sky, w = 50) => `<rect width="${w}" height="24" rx="12" fill="${c}"/><rect x="3" y="3" width="${w - 6}" height="8" rx="4" fill="#fff" opacity=".22"/>${mono(w / 2, 16.5, name, { size: 10.5, color: '#fff', weight: 800, anchor: 'middle' })}`;

/** Circular arrows (a reconcile loop), ~36 x 36. */
const loop = (c = C.mint) => `<path d="M30 12 A14 14 0 1 0 32 24" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/><path d="M24 4 L33 12 L23 17z" fill="${c}"/>`;

export default {
  id: 'ct-gitops',
  title: 'GitOps',
  steps: [
    {
      tag: 'Story',
      title: 'Build only from the blueprint',
      body: `<p>On a building site, the <b>blueprint</b> in the office is the truth. If a worker moves a wall without changing the plan, the site manager spots the difference and puts it back.</p>
             <p>To change the building, you change the <b>blueprint first</b>. <b>[[GitOps|gitops]]</b> runs a cluster the same way: the plan lives in <b>Git</b>, and an agent keeps the cluster matching it.</p>`,
      key: 'The plan is the truth; the site follows the plan.',
      scene: () => svg(`${ground(230)}
        ${at(14, 40, blueprint(), { s: 1.05, d: 0 })}${pill(64, 136, 'plan = Git', { bg: C.sky, size: 10.5, d: .3 })}
        ${flow('M118 84 C 140 90, 150 130, 160 150', { color: C.sky, dur: 1.4, dots: 2, delay: .5 })}
        ${at(150, 150, person({ color: C.sun, hair: '#3B2A1E' }), { s: 1.3, d: .3 })}
        ${at(154, 142, `<path d="M0 12 a19 12 0 0 1 38 0z" fill="${C.sun}"/><rect x="-3" y="10" width="44" height="4" rx="2" fill="${tone(C.sun, -14)}"/>`, { s: 1, d: .4 })}
        ${bubble(152, 70, ['matches the plan?'], { w: 120, tail: 'bl', d: .8 })}
        ${flow('M206 188 C 226 186, 240 180, 252 172', { color: C.mint, dur: 1.2, dots: 2, delay: .9 })}
        ${at(256, 120, office({ accent: C.mint }), { s: 1.12, d: .5 })}
        ${at(320, 104, check(), { d: 1.2 })}
        ${pill(296, 246, 'building = cluster', { bg: C.ink, size: 10, d: 1.1 })}
      `, { label: 'A blueprint labelled Git, a site manager checking it, and a building that matches the plan' }),
    },
    {
      tag: 'Big idea',
      title: 'The agent is one more controller',
      body: `<p>Kubernetes already runs <b>[[controllers|k8s-controller]]</b>: loops that compare the <b>desired state</b> with the <b>current state</b> and act to close the gap.</p>
             <p>A GitOps agent is one more controller, with one twist: its desired state comes from <b>Git</b>. Argo CD, for example, runs in the cluster and keeps comparing the <b>live</b> objects with the <b>target state</b> in Git.</p>`,
      key: 'Fetch from Git, compare with live, apply the difference, repeat.',
      scene: () => svg(`
        <circle cx="180" cy="132" r="78" fill="none" stroke="#D5DCF7" stroke-width="14" class="fadein" style="--d:0s"/>
        ${flow('M128 74 A78 78 0 0 1 254 104', { color: C.coral, dur: 1.4, dots: 2, delay: .5 })}
        ${flow('M250 172 A78 78 0 0 1 150 206', { color: C.lilac, dur: 1.4, dots: 2, delay: .8 })}
        ${flow('M112 178 A78 78 0 0 1 112 92', { color: C.mint, dur: 1.4, dots: 2, delay: 1.1 })}
        ${at(64, 22, repo(C.coral), { s: 1, d: .1 })}${pill(96, 92, '1. fetch Git', { bg: C.coral, size: 10.5, d: .3 })}
        ${at(258, 70, robot({ color: C.lilac, mood: 'think' }), { s: .9, d: .3 })}${pill(296, 146, '2. compare', { bg: C.lilac, size: 10.5, d: .5 })}
        ${at(150, 196, helm(C.mint), { s: .8, d: .5 })}${pill(268, 232, '3. apply to cluster', { bg: C.mint, size: 10.5, d: .7 })}
        ${at(162, 114, loop(C.ink2), { s: 1, d: .9 })}
      `, { label: 'A loop: the agent fetches the desired state from Git, compares it with the live cluster, applies the difference, and starts again' }),
    },
    {
      tag: 'Big idea',
      title: 'Two lights: sync and health',
      body: `<p>Matching Git is not the same as working. Argo CD shows each app two ways:</p>
             <ul><li><b>Sync</b>: <b>Synced</b> or <b>OutOfSync</b> with Git.</li><li><b>Health</b>: <b>Healthy</b>, <b>Progressing</b> (not there yet), <b>Degraded</b>, <b>Suspended</b> and a few more.</li></ul>
             <p>A Deployment counts as healthy once its updated replicas match the number you asked for.</p>`,
      key: 'Synced means “matches Git”. Healthy means “works”.',
      scene: () => svg(`
        ${at(14, 22, `<rect width="332" height="176" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/><path d="M0 16 a16 16 0 0 1 16 -16 h300 a16 16 0 0 1 16 16 v14 h-332z" fill="${C.ink}"/>
          ${tx(60, 20, 'app', { size: 10.5, color: '#C9D1F5' })}${tx(170, 20, 'sync', { size: 10.5, color: '#C9D1F5' })}${tx(272, 20, 'health', { size: 10.5, color: '#C9D1F5' })}`, { d: 0, anim: 'rise' })}
        ${[['shop', 'Synced', C.mint, 'Healthy', C.mint], ['cart', 'Synced', C.mint, 'Progressing', C.sun], ['pay', 'OutOfSync', C.coral, 'Degraded', C.coral]].map(([a, sy, sc, he, hc], i) => {
          const y = 70 + i * 44;
          return `${i ? `<path d="M26 ${y - 14} H 334" stroke="#EEF1FB" stroke-width="1.4"/>` : ''}
            <g transform="translate(46 ${y - 6})">${podChip(a, C.sky, 56)}</g>
            ${pill(184, y + 6, sy, { bg: sc, size: 10.5, d: .3 + i * .2 })}
            ${pill(286, y + 6, he, { bg: hc, fg: hc === C.sun ? C.ink : '#fff', size: 10.5, d: .4 + i * .2 })}`;
        }).join('')}
        ${pill(180, 228, 'synced is not always healthy', { bg: C.ink, size: 10.5, d: 1.2 })}
      `, { label: 'A status table: shop is synced and healthy, cart is synced but still progressing, pay is out of sync and degraded' }),
    },
    {
      tag: 'Fact',
      title: 'The Application object',
      body: `<p>In Argo CD, each app is itself a Kubernetes object, of kind <b>Application</b>. Its <code>source</code> says <b>which repo, which revision and which folder</b>. Its <code>destination</code> says <b>which cluster and namespace</b>.</p>
             <p>So the GitOps setup is declarative YAML too, and it can live in Git with everything else.</p>`,
      key: 'An Application links a folder in Git to a namespace in a cluster.',
      scene: () => svg(`
        ${code(12, 12, 336, ['kind: Application', 'spec:', '  source:', ['    repoURL: …/argocd-example-apps.git', '#FFD36B'], ['    targetRevision: HEAD', '#FFD36B'], ['    path: guestbook', '#FFD36B'], '  destination:', ['    server: https://kubernetes.default.svc', '#7FF0CB'], ['    namespace: guestbook', '#7FF0CB']], { size: 10.5, d: 0 })}
        ${pill(96, 210, 'source: repo + folder', { bg: '#E0A21E', fg: C.ink, size: 10.5, d: .8 })}${pill(260, 210, 'destination: cluster', { bg: C.mint, size: 10.5, d: 1 })}
        ${txt(180, 242, 'shortened from the Argo CD docs example', { size: 10, color: C.muted, d: 1.2 })}
      `, { label: 'A shortened Argo CD Application: the source points at a repo, revision and path; the destination points at a cluster and namespace' }),
    },
    {
      tag: 'Try it',
      title: 'Catch the drift',
      body: `<p>Git says <b>3 copies</b> of image <b>v2</b>. The agent here acts like Argo CD with automated sync. Make a change by hand, or commit a change to Git, then let the agent check. Try it with <b>self-heal</b> off and on.</p>`,
      key: 'Manual changes are drift; self-heal puts them back.',
      mount(el) {
        const s = { git: { n: 3, img: 'v2' }, seen: { n: 3, img: 'v2' }, live: { n: 3, img: 'v2' }, heal: false, last: '' };
        const same = (a, b) => a.n === b.n && a.img === b.img;
        const paint = widget(el, {
          view: '0 0 360 200', label: 'Git desired state, the live cluster, and an agent that shows Synced or OutOfSync',
          controls: `<div class="w-row"><button class="w-pill" data-a="scale">kubectl scale to 5</button><button class="w-pill" data-a="commit">Commit image v3</button></div><div class="w-row"><button class="w-pill" data-a="heal">Self-heal</button><button class="w-pill" data-a="check">Agent checks</button><button class="w-pill" data-a="reset">Reset</button></div>`,
        }, (sv, ro) => {
          const ok = same(s.git, s.live);
          const col = (x, title, st, c, diff) => `<g transform="translate(${x} 8)"><rect width="128" height="150" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>
            <path d="M0 14 a14 14 0 0 1 14 -14 h100 a14 14 0 0 1 14 14 v10 h-128z" fill="${c}"/>${tx(64, 17, title, { size: 11, color: '#fff', weight: 800 })}
            ${mono(12, 46, `replicas: ${st.n}`, { size: 10.5, color: diff.n ? '#B5321E' : C.ink2 })}${mono(12, 64, `image: ${st.img}`, { size: 10.5, color: diff.img ? '#B5321E' : C.ink2 })}
            ${[...Array(st.n)].map((_, i) => `<g transform="translate(${10 + (i % 2) * 56} ${76 + Math.floor(i / 2) * 26})">${podChip(st.img, st.img === 'v3' ? C.lilac : C.sky, 50)}</g>`).join('')}</g>`;
          const diff = { n: s.git.n !== s.live.n, img: s.git.img !== s.live.img };
          let o = col(6, 'Git (desired)', s.git, C.steel2, {}) + col(226, 'cluster (live)', s.live, ok ? C.mint : C.coral, diff);
          o += `<g transform="translate(156 30) scale(.95)">${robot({ color: ok ? C.mint : C.coral, mood: ok ? 'happy' : 'oops' })}</g>`;
          o += `<rect x="140" y="98" width="80" height="24" rx="12" fill="${ok ? C.mint : C.coral}"/>${tx(180, 114, ok ? 'Synced' : 'OutOfSync', { size: 10.5, color: '#fff', weight: 800 })}`;
          o += `<rect x="140" y="130" width="80" height="24" rx="12" fill="${s.heal ? C.ink : '#E4E8F6'}"/>${tx(180, 146, `self-heal ${s.heal ? 'on' : 'off'}`, { size: 10.5, color: s.heal ? '#fff' : C.muted, weight: 800 })}`;
          o += `<rect x="6" y="166" width="348" height="28" rx="14" fill="#F4F6FF"/>${tx(180, 184, ok ? 'cluster matches Git' : `differs: ${[diff.n ? 'replicas' : '', diff.img ? 'image' : ''].filter(Boolean).join(' and ')}`, { size: 10.5, color: ok ? '#0B7A60' : '#B5321E' })}`;
          sv.innerHTML = o;
          ro.innerHTML = {
            '': note('Everything matches. Try changing something.'),
            scale: bad('Hand-made change: the cluster has drifted from Git'),
            commit: note('Git changed. The cluster is now behind'),
            heal: note(`Self-heal is ${s.heal ? 'on' : 'off'}`),
            synced: good('New commit found: agent applied Git to the cluster'),
            healed: good('Self-heal put the cluster back to match Git'),
            kept: bad('No new commit, self-heal off: drift stays, shown as OutOfSync'),
            fine: good('Nothing to do: already in sync'),
          }[s.last];
          el.querySelector('[data-a="heal"]').setAttribute('aria-pressed', String(s.heal));
        });
        el.onclick = (e) => {
          const b = e.target.closest('[data-a]'); if (!b) return;
          const a = b.dataset.a;
          if (a === 'reset') Object.assign(s, { git: { n: 3, img: 'v2' }, seen: { n: 3, img: 'v2' }, live: { n: 3, img: 'v2' }, heal: false, last: '' });
          if (a === 'scale') { s.live = { ...s.live, n: 5 }; s.last = 'scale'; }
          if (a === 'commit') { s.git = { ...s.git, img: 'v3' }; s.last = 'commit'; }
          if (a === 'heal') { s.heal = !s.heal; s.last = 'heal'; }
          if (a === 'check') {
            if (!same(s.git, s.seen)) { s.live = { ...s.git }; s.seen = { ...s.git }; s.last = 'synced'; }
            else if (!same(s.git, s.live)) { if (s.heal) { s.live = { ...s.git }; s.last = 'healed'; } else s.last = 'kept'; }
            else s.last = 'fine';
          }
          paint();
        };
      },
    },
    {
      tag: 'Fact',
      title: 'Argo CD: compare and sync',
      body: `<p><b>[[Argo CD|argo-cd]]</b> shows exactly which fields differ between Git and the live objects. A sync can be started by hand or be <b>automated</b>. With automated sync, two more switches matter, and both are off by default: <b>self-heal</b> (also undo hand-made changes) and <b>prune</b> (delete objects removed from Git).</p>
             <p>It reads plain YAML, Helm charts, Kustomize and Jsonnet. By default it checks Git about every 2 to 3 minutes.</p>`,
      key: 'Argo CD shows the diff, then syncs.',
      scene: () => svg(`
        ${[['Git (target)', C.steel2, ['replicas: 3', 'image: web:v2']], ['live', C.coral, ['replicas: 5', 'image: web:v2']]].map(([t, c, ls], i) => at(14 + i * 202, 22, `<rect width="130" height="112" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/><path d="M0 14 a14 14 0 0 1 14 -14 h102 a14 14 0 0 1 14 14 v10 h-130z" fill="${c}"/>${tx(65, 17, t, { size: 10.5, color: '#fff', weight: 800 })}
          <rect x="6" y="36" width="118" height="22" rx="6" fill="${i ? C.coral2 : C.mint2}"/>${ls.map((l, k) => mono(12, 51 + k * 26, l, { size: 10.5, color: k === 0 ? (i ? '#B5321E' : '#0B6B54') : C.ink2 })).join('')}
          <rect x="12" y="86" width="70" height="6" rx="3" fill="#DCE2F5"/><rect x="12" y="98" width="50" height="6" rx="3" fill="#DCE2F5"/>`, { d: .1 + i * .2, anim: 'rise' })).join('')}
        ${at(156, 40, robot({ color: C.lilac, mood: 'think' }), { s: 1, d: .4 })}
        ${pill(180, 120, 'OutOfSync', { bg: C.coral, size: 11, d: .8 })}
        ${flow('M146 70 H 160', { color: C.lilac, dur: .8, dots: 1, delay: .6 })}${flow('M204 70 H 214', { color: C.lilac, dur: .8, dots: 1, delay: .7 })}
        ${at(16, 158, `<rect width="328" height="84" rx="16" fill="${C.ink}"/>`, { d: 1, anim: 'rise' })}
        ${txt(30, 182, 'sync', { size: 11, color: '#A9B2E6', anchor: 'start', d: 1.1 })}
        ${['automated', 'self-heal', 'prune'].map((l, i) => pill(84 + i * 96, 210, l, { bg: [C.sky, C.mint, C.lilac][i], size: 10.5, d: 1.2 + i * .12 })).join('')}
      `, { label: 'Argo CD compares Git, which says 3 replicas, with the live cluster, which has 5, and marks the app OutOfSync' }),
    },
    {
      tag: 'Fact',
      title: 'Flux: a toolkit of controllers',
      body: `<p><b>[[Flux|flux-cd]]</b> is built from several controllers. A <b>source</b> (a Git repository, an OCI repository, a Helm repository or a bucket) says where the desired state lives. Other controllers then <b>[[reconcile|reconcile]]</b> it: a <b>Kustomization</b> applies a set of manifests, a <b>HelmRelease</b> installs a Helm chart.</p>
             <p>Each runs on an interval you choose. Changes made by hand with <code>kubectl</code> are reverted.</p>`,
      key: 'Source → reconcile → cluster, on a timer.',
      scene: () => svg(`
        ${at(14, 96, repo(C.coral), { s: 1.1, d: 0 })}${txt(49, 170, 'Git', { size: 10.5, color: C.ink2, d: .1 })}
        ${flow('M88 126 H 118', { color: C.coral, dur: .9, dots: 1, delay: .3 })}
        ${at(120, 96, `<rect width="90" height="60" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/><rect width="90" height="20" rx="10" fill="${C.sun}"/>${tx(45, 14.5, 'source', { size: 10.5, color: C.ink, weight: 800 })}${mono(45, 44, 'GitRepository', { size: 9.5, anchor: 'middle' })}`, { d: .3, anim: 'rise' })}
        ${flow('M212 112 C 228 112, 230 70, 246 66', { color: C.sky, dur: 1, dots: 1, delay: .6 })}
        ${flow('M212 140 C 228 140, 230 182, 246 186', { color: C.lilac, dur: 1, dots: 1, delay: .7 })}
        ${at(248, 36, `<rect width="100" height="56" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/><rect width="100" height="20" rx="10" fill="${C.sky}"/>${tx(50, 14.5, 'Kustomization', { size: 10, color: '#fff', weight: 800 })}${tx(50, 42, 'apply YAML', { size: 10, color: C.ink2 })}`, { d: .6, anim: 'rise' })}
        ${at(248, 158, `<rect width="100" height="56" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/><rect width="100" height="20" rx="10" fill="${C.lilac}"/>${tx(50, 14.5, 'HelmRelease', { size: 10, color: '#fff', weight: 800 })}${tx(50, 42, 'install chart', { size: 10, color: C.ink2 })}`, { d: .75, anim: 'rise' })}
        ${at(276, 102, loop(C.mint), { s: 1.2, d: 1 })}
        ${pill(180, 34, 'every interval', { bg: C.mint, size: 10.5, d: 1.1 })}
        ${pill(150, 232, 'hand edits reverted', { bg: C.ink, size: 10, d: 1.3 })}
      `, { label: 'Flux: a Git source feeds a Kustomization that applies YAML and a HelmRelease that installs a chart, on a repeating interval' }),
    },
    {
      tag: 'Careful',
      title: 'Leave room for the autoscaler',
      body: `<p>Say Git sets <code>replicas: 3</code> and a <b>[[HorizontalPodAutoscaler|hpa]]</b> scales the same Deployment to 8 at a busy time. Now Git and the autoscaler pull in opposite directions.</p>
             <p>Argo CD’s best-practice guide says: if an autoscaler owns the replica count, <b>don’t track <code>replicas</code> in Git</b>. Let Git hold what people decide, and leave the rest to automation.</p>`,
      key: 'One owner per field: Git or the autoscaler, not both.',
      scene: () => svg(`${ground(226)}
        ${at(14, 40, repo(C.coral), { s: 1.2, d: 0 })}${pill(52, 124, 'Git: replicas 3', { bg: C.coral, size: 10.5, d: .2 })}
        ${at(266, 34, gauge(.86, { label: 'CPU' }), { s: 1.1, d: .2 })}${pill(302, 124, 'HPA: 8 pods', { bg: C.sky, size: 10.5, d: .4 })}
        ${at(118, 150, ship({ cargo: [C.sky, C.sky, C.sky] }), { s: 1, d: .3 })}
        ${flow('M80 140 C 110 150, 120 160, 130 168', { color: C.coral, dur: 1, dots: 1, delay: .7 })}
        ${flow('M290 140 C 260 150, 250 160, 236 168', { color: C.sky, dur: 1, dots: 1, delay: .8 })}
        ${at(156, 90, warn(), { s: 1, d: 1 })}${txt(180, 82, 'tug of war', { size: 10.5, color: C.coral, d: 1.1 })}
        ${pill(180, 244, 'leave replicas out of Git', { bg: C.ink, size: 10.5, d: 1.3 })}
      `, { label: 'Git says 3 replicas while an autoscaler wants 8; they fight over the same field, so replicas should be left out of Git' }),
    },
    {
      tag: 'Recap',
      title: 'The plan runs the site',
      body: `<ul><li><b>GitOps</b>: the desired state lives in <b>Git</b>.</li><li>An agent in the cluster <b>pulls</b> it and <b>reconciles</b> again and again.</li><li>Differences are <b>drift</b>; agents show them and can fix them.</li><li><b>Synced</b> is not the same as <b>Healthy</b>.</li><li>Leave fields an autoscaler owns out of Git.</li></ul>`,
      scene: () => svg(`${ground(226)}
        ${at(16, 60, repo(C.coral), { s: 1.3, d: 0 })}${pill(58, 148, 'Git', { bg: C.coral, size: 10.5, d: .2 })}
        ${flow('M104 96 C 126 96, 136 140, 150 150', { color: C.coral, dur: 1.4, dots: 2, delay: .4 })}
        ${at(150, 118, robot({ color: C.mint }), { s: 1.3, d: .3 })}
        ${at(166, 78, loop(C.mint), { s: .8, d: .7 })}
        ${flow('M216 164 C 236 164, 240 174, 252 176', { color: C.mint, dur: 1.2, dots: 2, delay: .8 })}
        ${at(246, 150, ship({ cargo: [C.sky, C.sky, C.sky] }), { s: .9, d: .5 })}
        ${at(320, 128, check(), { d: 1.1 })}
        ${pill(110, 30, 'pull', { bg: C.sky, size: 10.5, d: 1 })}${pill(210, 30, 'reconcile', { bg: C.mint, size: 10.5, d: 1.1 })}${pill(306, 30, 'no drift', { bg: C.lilac, size: 10.5, d: 1.2 })}
        ${at(6, 186, nimbus({ mood: 'happy' }), { s: .65, anim: 'float', d: 1.3 })}
      `, { label: 'Recap: Git feeds an agent that loops and keeps the cluster matching' }),
    },
  ],
  quiz: [
    { q: 'Argo CD shows an app as Synced but Degraded. What does that tell you?', options: ['Live matches Git, but the app is unhealthy', 'Git and the live cluster differ in a field', 'Argo CD is still fetching the repo from Git', 'The app’s folder was deleted from Git'], answer: 0, why: 'Sync status compares the cluster with Git; health status says whether the resources actually work.' },
    { q: 'An HPA scales web to 8 pods, but Git says replicas: 3 and self-heal is on. What is the usual fix?', options: ['Turn the HPA off for good', 'Commit replicas: 8 to Git', 'Leave replicas out of Git', 'Scale by hand after every sync'], answer: 2, why: 'Argo CD’s best practices: when an autoscaler owns the replica count, don’t track <code>replicas</code> in Git.' },
    { q: 'What does a GitOps agent compare to spot drift?', options: ['Two branches of the same Git repository', 'Image tags stored in the registry', 'Logs written by the last deploy', 'Git’s desired state and live objects'], answer: 3, why: 'Like any [[controller|k8s-controller]], it compares the desired state (from Git) with the current, live state.' },
    { q: 'In Flux, what does a GitRepository object do?', options: ['Applies the manifests to the cluster', 'Says where the desired state lives', 'Installs a Helm chart from a repo', 'Builds new container images from code'], answer: 1, why: 'It is a <b>source</b>. A Kustomization or HelmRelease then [[reconciles|reconcile]] what the source fetched.' },
  ],
  recap: '<b>GitOps</b> keeps the desired state in <b>Git</b>. An agent in the cluster, such as <b>Argo CD</b> or <b>Flux</b>, is a <b>controller</b> that keeps <b>reconciling</b> the live objects with Git, so <b>drift</b> is spotted and fixed. <b>Synced</b> is not the same as <b>Healthy</b>, and fields an autoscaler owns stay out of Git.',
  sources: [
    { label: 'Kubernetes docs: Controllers', url: 'https://kubernetes.io/docs/concepts/architecture/controller/' },
    { label: 'Argo CD docs: Overview', url: 'https://argo-cd.readthedocs.io/en/stable/' },
    { label: 'Argo CD docs: Automated Sync Policy', url: 'https://argo-cd.readthedocs.io/en/stable/user-guide/auto_sync/' },
    { label: 'Argo CD docs: Resource Health', url: 'https://argo-cd.readthedocs.io/en/stable/operator-manual/health/' },
    { label: 'Argo CD docs: Declarative Setup (Application)', url: 'https://argo-cd.readthedocs.io/en/stable/operator-manual/declarative-setup/' },
    { label: 'Argo CD docs: Best Practices', url: 'https://argo-cd.readthedocs.io/en/stable/user-guide/best_practices/' },
    { label: 'Flux docs: Core Concepts', url: 'https://fluxcd.io/flux/concepts/' },
  ],
};
