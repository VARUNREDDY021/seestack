import { svg, at, C, laptop, nimbus, check, flow, pill, txt, bubble, ground, boxPkg, warn, panel } from '../art.js';
import { pod, terminal, helm, doc, folder, key, shield } from '../art2.js';
import { tone } from '../light.js';
import { tx, widget, good, bad, note, code, pills, press } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
const mono = (x, y, s, { size = 11, color = C.ink, anchor = 'start', weight = 700 } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${color}" ${MONO}>${s.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`;

/** A chart: a parcel with a ship's-wheel stamp. ~70 x 64. */
const chartBox = (label = 'chart', c = C.sky) => `<rect y="12" width="70" height="52" rx="8" fill="${c}"/><path d="M-3 14 l7 -14 h62 l7 14z" fill="${tone(c, 14)}"/>
  <rect x="29" y="0" width="12" height="40" fill="#fff" opacity=".35"/><rect x="10" y="44" width="50" height="14" rx="7" fill="#fff"/>
  <text x="35" y="54.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="${tone(c, -25)}" font-family="DM Sans, sans-serif">${label}</text>`;

/** A served dish on a plate, ~80 x 40. */
const dish = (c = C.coral) => `<ellipse cx="40" cy="30" rx="40" ry="10" fill="#E7ECFB"/><ellipse cx="40" cy="27" rx="32" ry="7" fill="#fff"/>
  <path d="M16 26 q24 -30 48 0z" fill="${c}"/><circle cx="30" cy="16" r="4" fill="${C.mint}"/><circle cx="44" cy="12" r="3.4" fill="${C.sun}"/><circle cx="52" cy="19" r="3" fill="${C.mint}"/>`;

/** A revision card for the history widget. */
const revCard = (x, rev, tag, what, live, c) => `<g transform="translate(${x} 40)">
  <rect width="62" height="96" rx="14" fill="${live ? '#fff' : '#F6F8FE'}" stroke="${live ? c : '#D5DCF3'}" stroke-width="${live ? 2.4 : 1.4}"/>
  <rect width="62" height="26" rx="13" fill="${live ? c : '#DDE3F5'}"/>${tx(31, 17, `rev ${rev}`, { size: 11, color: live ? '#fff' : C.muted, weight: 800 })}
  ${mono(31, 52, tag, { size: 11.5, anchor: 'middle', color: tone(c, -20) })}
  ${tx(31, 72, what, { size: 10.5, color: C.muted })}
  ${live ? tx(31, 90, 'live', { size: 10.5, color: '#0B7A60', weight: 800 }) : ''}</g>`;

export default {
  id: 'ct-helm',
  title: 'Helm: packages for Kubernetes',
  steps: [
    {
      tag: 'Story',
      title: 'A meal kit for your cluster',
      body: `<p>A <b>meal kit</b> arrives with every ingredient and a recipe. You only choose a few things, like how spicy. Cook it, and you have a dinner. Cook it again next week, and you have a second dinner from the same kit.</p>
             <p><b>[[Helm|helm]]</b> works like that for Kubernetes apps.</p>`,
      key: 'Kit + your choices = a cooked dinner.',
      scene: () => svg(`${ground(232)}
        ${at(18, 118, chartBox('meal kit', C.coral), { s: 1.3, d: .1 })}
        ${at(126, 38, `<rect width="110" height="62" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>${tx(55, 20, 'your choices', { size: 10.5, color: C.muted })}
          <rect x="14" y="34" width="82" height="8" rx="4" fill="#E2E7F7"/><rect x="14" y="34" width="56" height="8" rx="4" fill="${C.coral}"/><circle cx="70" cy="38" r="8" fill="#fff" stroke="${C.coral}" stroke-width="2.4"/>${tx(55, 58, 'spice: hot', { size: 10, color: C.coral })}`, { d: .4 })}
        ${flow('M108 150 C 140 150, 150 70, 126 70', { color: C.sun, dur: 1.4, dots: 1, delay: .7 })}
        ${flow('M112 176 H 236', { color: C.coral, dur: 1.2, dots: 2, delay: .9 })}
        ${at(244, 158, dish(C.coral), { s: 1.25, d: 1.1 })}
        ${pill(294, 146, 'Friday dinner', { bg: C.ink, size: 10.5, d: 1.3 })}
        ${pill(294, 216, 'what you cooked', { bg: C.coral, size: 10.5, d: 1.4 })}
      `, { label: 'A meal kit box, a slider for your choices set to hot, and a finished dish labelled Friday dinner' }),
    },
    {
      tag: 'Big idea',
      title: 'Chart, values, release',
      body: `<p>A real app needs many YAML files: Deployments, Services, ConfigMaps… Helm packs them into one <b>[[chart|helm-chart]]</b> (the kit).</p>
             <p>You give it <b>[[values|helm-values]]</b> (your choices). Installing it creates a <b>[[release|helm-release]]</b> (the dinner): one named copy running in the cluster.</p>`,
      key: 'Chart = kit. Values = choices. Release = what runs.',
      scene: () => svg(`
        ${[0, 1, 2, 3, 4].map((i) => at(10 + (i % 2) * 40 + (i > 3 ? 20 : 0), 40 + Math.floor(i / 2) * 50, doc({ accent: [C.sky, C.mint, C.coral, C.lilac, C.sky][i], label: 'yaml' }).replace('font-size="8"', 'font-size="10.6"'), { s: .9, d: i * .12 })).join('')}
        ${flow('M92 120 H 128', { color: C.sky, dur: 1, dots: 1, delay: .7 })}
        ${at(132, 88, chartBox('chart'), { s: 1.05, d: .6 })}
        ${at(140, 18, `<rect width="58" height="36" rx="10" fill="${C.sun2}" stroke="${C.sun}" stroke-width="1.6"/>${mono(29, 23, 'values', { size: 10.5, anchor: 'middle', color: '#8A5A00' })}`, { d: .8 })}
        ${flow('M168 56 V 84', { color: C.sun, dur: .8, dots: 1, delay: 1 })}
        ${flow('M212 120 H 244', { color: C.lilac, dur: 1, dots: 1, delay: 1.1 })}
        ${at(248, 50, `<rect width="100" height="150" rx="18" fill="#fff" stroke="${C.lilac}" stroke-width="2" stroke-dasharray="6 5"/>`, { d: 1, anim: 'fadein' })}
        ${[0, 1, 2].map((i) => at(268, 64 + i * 44, pod({ n: 1, colors: [[C.sky, C.mint, C.coral][i]], label: '' }), { s: .65, d: 1.2 + i * .12 })).join('')}
        ${pill(298, 214, 'release “my-shop”', { bg: C.lilac, size: 10.5, d: 1.5 })}
        ${pill(62, 214, 'many YAML files', { bg: C.ink2, size: 10.5, d: .5 })}${pill(169, 214, 'one chart', { bg: C.sky, size: 10.5, d: .8 })}
      `, { label: 'Many YAML files are packed into one chart; values flow into the chart; installing it makes a release called my-shop with three pods' }),
    },
    {
      tag: 'Fact',
      title: 'What’s inside a chart',
      body: `<p>A chart is a folder. <code>helm create mychart</code> makes a starter one.</p>
             <ul><li><code>Chart.yaml</code>: its name and version.</li><li><code>values.yaml</code>: the default choices.</li><li><code>templates/</code>: YAML files with blanks to fill in.</li><li><code>charts/</code>: other charts it depends on.</li></ul>`,
      key: 'Templates have blanks. Values fill them.',
      scene: () => svg(`
        ${at(16, 18, folder({ color: C.sun, label: 'mychart' }), { s: 1.3, d: 0 })}
        ${[['Chart.yaml', 'name, version', C.sky], ['values.yaml', 'default choices', '#C98A0C'], ['templates/', 'YAML with blanks', C.lilac], ['charts/', 'charts it needs', C.mint]].map(([f, w, c], i) => `
          <path d="M44 ${72 + i * 34} V ${82 + i * 34} H 66" stroke="#C3CAEA" stroke-width="2" fill="none" class="fadein" style="--d:${(.2 + i * .15).toFixed(2)}s"/>
          <g transform="translate(70 ${70 + i * 34})"><g class="rise" style="--d:${(.2 + i * .15).toFixed(2)}s"><rect width="214" height="26" rx="9" fill="#fff" stroke="#D5DCF7" stroke-width="1.4"/><rect width="6" height="26" rx="3" fill="${c}"/>
          ${mono(14, 17.5, f, { size: 11.5, color: tone(c, -22) })}${tx(204, 17.5, w, { size: 10.5, color: C.muted, anchor: 'end' })}</g></g>`).join('')}
        <path d="M44 72 V 184" stroke="#C3CAEA" stroke-width="2" class="fadein" style="--d:.2s"/>
        ${code(70, 210, 276, [['replicas: {{ .Values.replicaCount }}', '#FFD98A']], { size: 11, d: .9 })}
        ${txt(40, 228, 'a blank', { size: 10.5, color: C.ink2, d: 1 })}
      `, { label: 'A folder called mychart containing Chart.yaml, values.yaml, templates and charts, and a template line with a blank for replicaCount' }),
    },
    {
      tag: 'Try it',
      title: 'Fill the blanks',
      body: `<p>Values come from several places. A later one <b>wins</b>: the chart’s <code>values.yaml</code>, then your own file with <code>-f</code>, then <code>--set</code> on the command line.</p>
             <p>Turn them on and watch the template fill in.</p>`,
      key: 'values.yaml < -f file < --set',
      mount(el) {
        let f = false, set = false;
        const paint = widget(el, {
          view: '0 0 360 220', label: 'Three sources of values; the strongest one fills the replicas blank and sets how many pods run',
          controls: `<div class="w-row"><button class="w-pill" data-k="f" aria-pressed="false">-f prod.yaml</button><button class="w-pill" data-k="set" aria-pressed="false">--set replicaCount=5</button></div>`,
        }, (sv, ro) => {
          const n = set ? 5 : f ? 3 : 1, src = set ? 2 : f ? 1 : 0;
          const rows = [['values.yaml', 'replicaCount: 1', true, '#C98A0C'], ['-f prod.yaml', 'replicaCount: 3', f, C.sky], ['--set', 'replicaCount=5', set, C.coral]];
          sv.innerHTML = `${rows.map(([l, v, on, c], i) => `<g transform="translate(10 ${10 + i * 40})" opacity="${on ? 1 : .38}">
              <rect width="160" height="32" rx="10" fill="#fff" stroke="${i === src ? c : '#D5DCF7'}" stroke-width="${i === src ? 2.4 : 1.4}"/>
              ${tx(10, 13, l, { size: 10.5, color: tone(c, -15), anchor: 'start', weight: 800 })}${mono(10, 26, v, { size: 10.5, color: C.ink2 })}
              ${i === src ? `<rect x="122" y="8" width="32" height="16" rx="8" fill="${c}"/>${tx(138, 20, 'wins', { size: 10.5, color: '#fff', weight: 800 })}` : ''}</g>`).join('')}
            <rect x="182" y="10" width="168" height="112" rx="14" fill="${C.ink}"/>
            ${tx(194, 30, 'templates/deployment.yaml', { size: 10.5, color: '#A9B2E6', anchor: 'start' })}
            ${mono(194, 56, 'replicas: {{ .Values', { size: 10.5, color: '#DCE2FF' })}${mono(194, 72, '  .replicaCount }}', { size: 10.5, color: '#DCE2FF' })}
            <path d="M266 82 v12" stroke="#5BE3B5" stroke-width="2"/><path d="M261 90 l5 6 l5 -6" stroke="#5BE3B5" stroke-width="2" fill="none"/>
            ${mono(194, 112, `replicas: ${n}`, { size: 13, color: '#5BE3B5', weight: 800 })}
            ${[...Array(5)].map((_, i) => `<g transform="translate(${18 + i * 68} 140)" opacity="${i < n ? 1 : .18}">${pod({ n: 1, colors: [i < n ? C.lilac : '#AEB6D6'], label: '' })}</g>`).join('')}`;
          ro.innerHTML = set ? bad('--set beats every file: 5 pods') : f ? good('Your file beats the chart default: 3 pods') : note('Only the chart’s default: 1 pod');
          el.querySelectorAll('[data-k]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.k === 'f' ? f : set)));
        });
        el.onclick = (e) => {
          const b = e.target.closest('[data-k]'); if (!b) return;
          if (b.dataset.k === 'f') f = !f; else set = !set;
          paint();
        };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'Install: a release is born',
      body: `<p><code>helm install my-shop ./mychart</code> fills the templates and sends the result to the cluster. It creates a release named <b>my-shop</b> at <b>revision 1</b>.</p>
             <p>Install the same chart again with another name and you get a <b>second, separate release</b>, like a second dinner from the same kit.</p>`,
      key: 'One chart, many releases, each with its own name.',
      scene: () => svg(`
        ${at(12, 12, terminal(['$ helm install my-shop ./mychart', ['NAME: my-shop', '#B9C1EE'], ['STATUS: deployed', '#5BE3B5'], ['REVISION: 1', '#FFD98A']], { w: 336, h: 108, size: 10.5, title: 'output shortened' }), { anim: 'rise' })}
        ${at(143, 142, chartBox('mychart'), { s: 1, d: .6 })}
        ${flow('M140 180 C 110 180, 100 190, 84 190', { color: C.lilac, dur: 1.1, dots: 1, delay: .9 })}
        ${flow('M216 180 C 246 180, 256 190, 272 190', { color: C.mint, dur: 1.1, dots: 1, delay: 1.1 })}
        ${at(14, 160, `<rect width="70" height="62" rx="16" fill="#fff" stroke="${C.lilac}" stroke-width="2"/>`, { d: .9 })}${at(26, 168, pod({ n: 1, colors: [C.lilac], label: '' }), { s: .75, d: 1 })}
        ${at(276, 160, `<rect width="70" height="62" rx="16" fill="#fff" stroke="${C.mint}" stroke-width="2"/>`, { d: 1.1 })}${at(288, 168, pod({ n: 1, colors: [C.mint], label: '' }), { s: .75, d: 1.2 })}
        ${pill(49, 238, 'my-shop', { bg: C.lilac, size: 10.5, d: 1.2 })}${pill(311, 238, 'test-shop', { bg: C.mint, size: 10.5, d: 1.4 })}
      `, { label: 'A terminal runs helm install my-shop and shows status deployed, revision 1; one chart becomes two separate releases, my-shop and test-shop' }),
    },
    {
      tag: 'Try it',
      title: 'Upgrade, then undo',
      body: `<p><code>helm upgrade</code> changes a release, for example to a new image version. Helm changes only what is different.</p>
             <p>If it goes wrong, <code>helm rollback my-shop 1</code> goes back. Every install, upgrade or rollback adds <b>one new revision</b>; <code>helm history my-shop</code> lists them.</p>`,
      key: 'Rollback is a new revision that copies an old one.',
      mount(el) {
        let hist = [{ tag: 'v1', what: 'install' }, { tag: 'v2', what: 'upgrade' }], ver = 2;
        const paint = widget(el, {
          view: '0 0 360 190', label: 'The revision history of the my-shop release, with the live revision highlighted',
          controls: `<div class="w-row"><button class="w-pill" data-a="up">helm upgrade</button><button class="w-pill" data-a="back">helm rollback my-shop 1</button><button class="w-pill" data-a="reset">↺</button></div>`,
        }, (sv, ro) => {
          const show = hist.slice(-5), first = hist.length - show.length;
          sv.innerHTML = `${tx(180, 22, 'helm history my-shop', { size: 12, weight: 800, color: C.ink2 })}
            ${show.map((h, i) => `${i ? `<path d="M${10 + i * 70 - 6} 88 h4" stroke="#C3CAEA" stroke-width="2"/>` : ''}${revCard(10 + i * 70, first + i + 1, h.tag, h.what, first + i === hist.length - 1, h.what === 'rollback' ? C.coral : h.what === 'install' ? C.sky : C.lilac)}`).join('')}
            ${tx(180, 168, `running now: image ${hist[hist.length - 1].tag}`, { size: 12, weight: 800, color: '#0B7A60' })}`;
          const last = hist[hist.length - 1];
          ro.innerHTML = last.what === 'rollback' ? good(`Revision ${hist.length} is a copy of revision 1`) : last.what === 'upgrade' ? note(`Upgraded to ${last.tag}: revision ${hist.length}. Try a rollback.`) : note('Revision 1: the first install');
        });
        el.onclick = (e) => {
          const b = e.target.closest('[data-a]'); if (!b) return;
          const a = b.dataset.a;
          if (a === 'up') { ver++; hist.push({ tag: `v${ver}`, what: 'upgrade' }); }
          if (a === 'back') hist.push({ tag: 'v1', what: 'rollback' });
          if (a === 'reset') { hist = [{ tag: 'v1', what: 'install' }, { tag: 'v2', what: 'upgrade' }]; ver = 2; }
          paint();
        };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Fact',
      title: 'Where Helm keeps its notes',
      body: `<p>Helm is a command-line tool on <b>your computer</b>. It talks to the cluster’s API server, like <code>kubectl</code> does.</p>
             <p>It needs no database of its own: it saves each release’s record in <b>Secrets</b> inside the cluster. That is how <code>helm history</code> and <code>helm rollback</code> remember the past.</p>`,
      key: 'Release records live in the cluster, as Secrets.',
      scene: () => svg(`${ground(232)}
        ${at(14, 128, laptop(), { s: 1.05, d: 0 })}${pill(54, 116, 'helm', { bg: C.ink, size: 11, d: .2 })}
        ${flow('M100 160 H 168', { color: C.sky, dur: 1.1, dots: 2, delay: .5 })}
        ${at(170, 30, `<rect width="176" height="190" rx="20" fill="#fff" fill-opacity=".85" stroke="${C.sky}" stroke-width="2" stroke-dasharray="6 5"/>`, { d: .3, anim: 'fadein' })}
        ${txt(258, 52, 'cluster', { size: 11, color: C.sky, d: .4 })}
        ${at(234, 64, helm(C.sky), { s: 1.1, d: .5 })}
        ${[0, 1, 2].map((i) => at(186 + i * 52, 134, `<rect width="44" height="56" rx="10" fill="${C.ink}"/><g transform="translate(5 10) scale(.85)">${key(C.sun)}</g>${tx(22, 46, `rev ${i + 1}`, { size: 10, color: '#DCE2FF', weight: 800 })}`, { d: .8 + i * .15 })).join('')}
        ${txt(258, 210, 'Secrets with release records', { size: 10, color: C.muted, d: 1.3 })}
      `, { label: 'Helm on a laptop talks to the cluster, which stores one Secret per release revision' }),
    },
    {
      tag: 'Careful',
      title: 'Look inside before you install',
      body: `<p>A chart from the internet can create <b>anything</b>: Deployments, but also Roles that give wide permissions. Read it first.</p>
             <p><code>helm template my-shop ./mychart</code> shows the finished YAML without touching the cluster. A clean preview still doesn’t prove the real install will work.</p>`,
      key: 'Preview the YAML. Trust, but check.',
      scene: () => svg(`
        ${at(12, 40, chartBox('chart'), { s: 1, d: 0 })}
        ${flow('M84 80 H 100', { color: C.sun, dur: .9, dots: 1, delay: .5 })}
        ${at(104, 18, terminal(['$ helm template my-shop ./mychart', ['kind: Deployment', '#B9C1EE'], ['kind: Service', '#B9C1EE'], ['kind: ClusterRole', '#FF9C8A'], ['  verbs: ["*"]', '#FF9C8A']], { w: 244, h: 122, size: 10, title: 'example, shortened' }), { anim: 'rise', d: .3 })}
        ${at(300, 88, warn(), { s: 1.3, d: 1.5 })}
        ${bubble(150, 166, ['wide permissions?', 'check before installing'], { w: 160, tail: 'l', size: 11, d: 1.6 })}
        ${at(40, 166, nimbus({ mood: 'worried' }), { s: 1.05, anim: 'float', d: 1.2 })}
      `, { label: 'A chart is previewed with helm template; the output shows a ClusterRole with every verb allowed, flagged with a warning sign' }),
    },
    {
      tag: 'Recap',
      title: 'Your meal kit for Kubernetes',
      body: `<ul><li>A <b>chart</b> bundles an app’s YAML templates.</li><li><b>Values</b> fill the blanks: <code>values.yaml</code>, then <code>-f</code>, then <code>--set</code>.</li><li><code>helm install</code> makes a <b>release</b>; <code>upgrade</code> and <code>rollback</code> add revisions.</li><li>Preview with <code>helm template</code> before you trust a chart.</li></ul>`,
      scene: () => svg(`${ground(232)}
        ${at(28, 116, chartBox('chart'), { s: 1.2, d: 0 })}
        ${at(140, 40, `<rect width="80" height="34" rx="10" fill="${C.sun2}" stroke="${C.sun}" stroke-width="1.6"/>${mono(40, 22, 'values', { size: 11, anchor: 'middle', color: '#8A5A00' })}`, { d: .3 })}
        ${flow('M180 76 V 132', { color: C.sun, dur: .9, dots: 1, delay: .6 })}
        ${flow('M116 156 H 240', { color: C.sky, dur: 1.2, dots: 2, delay: .7 })}
        ${at(150, 132, helm(C.sky), { s: 1.1, d: .5 })}
        ${at(244, 100, `<rect width="104" height="112" rx="18" fill="#fff" fill-opacity=".8" stroke="${C.lilac}" stroke-width="2" stroke-dasharray="6 5"/>`, { anim: 'fadein', d: .9 })}
        ${[0, 1, 2].map((i) => at(i === 2 ? 275 : 252 + i * 48, i === 2 ? 158 : 110, pod({ n: 1, colors: [[C.lilac, C.mint, C.coral][i]], label: '' }), { s: .7, d: 1 + i * .12 })).join('')}
        ${pill(296, 226, 'release', { bg: C.lilac, size: 10.5, d: 1.3 })}
        ${at(284, 24, nimbus({ mood: 'happy' }), { s: .8, anim: 'float', d: 1.4 })}
      `, { label: 'Recap: a chart and values go through Helm to become a release with three pods' }),
    },
  ],
  quiz: [
    { q: 'values.yaml says replicaCount: 2, your file passed with -f says 4, and you add --set replicaCount=6. How many replicas?', options: ['2', '4', '6', '12'], answer: 2, why: '<code>--set</code> wins over a <code>-f</code> file, which wins over the chart’s <code>values.yaml</code>.' },
    { q: 'my-shop is at revision 3. You run helm rollback my-shop 1. What is the newest revision now?', options: ['Revision 4, a copy of revision 1', 'Revision 1, back where it began', 'Revision 3, still unchanged', 'Revision 2, one step back'], answer: 0, why: 'Every install, upgrade or rollback adds one new revision. The rollback copies revision 1.' },
    { q: 'You install the same MySQL chart twice, as db-a and db-b. What do you get?', options: ['An error: one install per chart', 'One release with two names', 'db-b replaces db-a', 'Two separate releases'], answer: 3, why: 'Each install of a [[chart|helm-chart]] makes its own release with its own name.' },
    { q: 'Where does Helm keep the record of each release?', options: ['In a database on your laptop', 'In Secrets inside the cluster', 'On the chart’s own website', 'Nowhere: it keeps no record'], answer: 1, why: 'Helm stores release information in Kubernetes Secrets, so it needs no database of its own.' },
  ],
  recap: '<b>Helm</b> packs an app into a <b>chart</b>. <b>Values</b> fill its templates, and each install makes a named <b>release</b> whose <b>revisions</b> you can upgrade and roll back.',
  sources: [
    { label: 'Helm docs: Introduction to Helm', url: 'https://helm.sh/docs/intro/introduction/' },
    { label: 'Helm docs: Using Helm', url: 'https://helm.sh/docs/intro/using_helm/' },
    { label: 'Helm docs: Charts', url: 'https://helm.sh/docs/topics/charts/' },
    { label: 'Helm docs: Values Files', url: 'https://helm.sh/docs/chart_template_guide/values_files/' },
    { label: 'Helm docs: helm template', url: 'https://helm.sh/docs/helm/helm_template/' },
    { label: 'Helm docs: helm rollback', url: 'https://helm.sh/docs/helm/helm_rollback/' },
  ],
};
