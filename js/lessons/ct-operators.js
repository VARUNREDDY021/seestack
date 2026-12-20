import { svg, at, C, nimbus, check, cross, flow, pill, txt, bubble, ground, db, wrench, warn, clock, bolt, gear, panel } from '../art.js';
import { robot, doc, helm, terminal, pod } from '../art2.js';
import { tone } from '../light.js';
import { tx, widget, good, note, bad, code } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
const mono = (x, y, s, { size = 10, color = C.ink2, weight = 700, anchor = 'start' } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${color}" ${MONO}>${s}</text>`;

/** An order slip (a custom resource written by you). w x h, header colour c. */
const slip = (lines, { w = 116, h = 100, c = C.lilac, title = 'your order' } = {}) => `<rect width="${w}" height="${h}" rx="12" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>
  <path d="M0 12 a12 12 0 0 1 12 -12 h${w - 24} a12 12 0 0 1 12 12 v10 h-${w}z" fill="${c}"/>
  ${tx(w / 2, 15.5, title, { size: 10, color: '#fff', weight: 800 })}
  ${lines.map((l, i) => mono(10, 40 + i * 17, l, { color: i === 0 ? tone(c, -30) : C.ink2 })).join('')}
  ${[0, 1, 2, 3, 4].map((i) => `<circle cx="${14 + i * ((w - 28) / 4)}" cy="${h}" r="3.4" fill="#EEF1FF"/>`).join('')}`;

/** A kind chip in the API catalogue. */
const kind = (label, { c = '#fff', fg = C.ink2, w = 92, glow = false } = {}) => `${glow ? `<rect x="-5" y="-5" width="${w + 10}" height="40" rx="15" fill="${c}" opacity=".18" class="throb"/>` : ''}<rect width="${w}" height="30" rx="10" fill="${c}" stroke="${glow ? c : '#D5DCF7'}" stroke-width="1.6"/>${mono(w / 2, 19.5, label, { size: 10.5, color: fg, weight: 800, anchor: 'middle' })}`;

/** Magnifying glass, ~26 x 26. */
const lens = (c = C.sky) => `<circle cx="11" cy="11" r="8.5" fill="#fff" stroke="${c}" stroke-width="3.2"/><path d="M5.5 9 a6 6 0 0 1 4 -4" stroke="${c}" stroke-opacity=".5" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M17.5 17.5 L25 25" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`;
/** Balance: two pans, ~28 x 24. */
const scales = (c = C.lilac) => `<path d="M14 2 V22 M6 22 H22 M2 6 H26" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/><path d="M2 6 L-2 14 H6z M26 6 L22 14 H30z" fill="${c}"/>`;
/** Up arrow on a bar (an upgrade), ~24 x 26. */
const upArrow = (c = C.mint) => `<path d="M12 0 L23 12 H16 V24 H8 V12 H1z" fill="${c}" stroke="${tone(c, -14)}" stroke-width="1.2" stroke-linejoin="round"/>`;
/** Crown (a leader), ~28 x 22. */
const crown = (c = C.sun) => `<path d="M0 6 L7 13 L14 0 L21 13 L28 6 L25 22 H3z" fill="${c}" stroke="${tone(c, -20)}" stroke-width="1.2" stroke-linejoin="round"/><circle cx="14" cy="15" r="2.6" fill="#fff" opacity=".8"/>`;
/** Small disk, a storage volume. ~26 x 30. */
const disk = (c = C.sky) => `<path d="M0 6 v18 a13 5 0 0 0 26 0 v-18z" fill="${c}"/><ellipse cx="13" cy="6" rx="13" ry="5" fill="${tone(c, 16)}"/><path d="M0 15 a13 5 0 0 0 26 0" stroke="#fff" stroke-opacity=".45" stroke-width="1.3" fill="none"/>`;

export default {
  id: 'ct-operators',
  title: 'Operators and custom resources',
  steps: [
    {
      tag: 'Story',
      title: 'A specialist chef for one dish',
      body: `<p>A restaurant kitchen knows the everyday orders: soup, rice, tea. One day you want a dish only a <b>specialist</b> can make well.</p>
             <p>So you add a <b>new kind of order slip</b>, and you hire a <b>specialist chef</b> who reads only those slips and knows every step, including the tricky ones. In Kubernetes, the slip is a <b>[[custom resource|custom-resource]]</b> and the chef is an <b>[[operator|k8s-operator]]</b>.</p>`,
      key: 'New kind of order, plus an expert who handles it.',
      scene: () => svg(`${ground(228)}
        ${at(16, 52, slip(['kind: Database', 'replicas: 3', 'backup: nightly']), { d: .1, anim: 'rise' })}
        ${pill(74, 172, 'custom resource', { bg: C.lilac, size: 10, d: .4 })}
        ${flow('M134 110 C 150 112, 156 140, 166 150', { color: C.lilac, dur: 1.3, dots: 2, delay: .5 })}
        ${at(164, 118, robot({ color: C.sky, mood: 'happy' }), { s: 1.55, d: .3 })}
        ${at(232, 150, wrench(C.ink2), { s: 1, d: .7, anim: 'pop' })}
        ${bubble(170, 58, ['I know databases'], { w: 118, tail: 'bl', d: .9 })}
        ${pill(202, 242, 'operator', { bg: C.sky, size: 10.5, d: .6 })}
        ${[0, 1, 2].map((i) => at(262 + i * 30, 168, db(C.mint), { s: .72, d: 1 + i * .15 })).join('')}
        ${pill(305, 242, 'your database', { bg: C.mint, size: 10, d: 1.3 })}
      `, { label: 'An order slip saying kind Database goes to a robot chef who knows databases; it builds three database copies' }),
    },
    {
      tag: 'Big idea',
      title: 'A CRD teaches the API a new word',
      body: `<p>Out of the box, the <b>[[API server|api-server]]</b> knows built-in kinds: Pod, Service, Deployment and more. A <b>[[CustomResourceDefinition|crd]]</b> (CRD) adds a <b>new kind</b> to that list.</p>
             <p>After that, you can create and read objects of the new kind with <code>kubectl</code>, just like Pods. You can add or remove CRDs in a running cluster.</p>`,
      key: 'A CRD adds a new kind of object to the Kubernetes API.',
      scene: () => svg(`
        ${panel(18, 16, 324, 180, { fill: '#fff', d: 0 })}
        <path d="M18 34 a18 18 0 0 1 18 -18 h288 a18 18 0 0 1 18 18 v8 h-324z" fill="${C.steel2}" class="fadein"/>
        ${txt(180, 36, 'the Kubernetes API knows…', { size: 11, color: '#fff', d: .1 })}
        ${['Pod', 'Service', 'Deployment', 'ConfigMap', 'Job', 'Secret'].map((k, i) => at(36 + (i % 3) * 100, 60 + Math.floor(i / 3) * 42, kind(k), { d: .2 + i * .08 })).join('')}
        ${at(136, 148, kind('Database', { c: C.lilac, fg: '#fff', glow: true }), { d: 1.2 })}
        ${pill(276, 163, '+ new kind', { bg: C.sun, fg: C.ink, size: 10, d: 1.4 })}
        ${at(26, 196, doc({ accent: C.lilac }), { s: .9, d: .5 })}${pill(104, 244, 'CRD', { bg: C.lilac, size: 9.5, d: .6 })}
        ${flow('M66 222 C 110 226, 170 214, 182 182', { color: C.lilac, dur: 1.4, dots: 2, delay: .8 })}
        ${at(184, 210, `<rect width="164" height="34" rx="12" fill="${C.ink}"/>${mono(12, 21.5, '$', { size: 10.5, color: '#5BE3B5', weight: 800 })}${mono(24, 21.5, 'kubectl get databases', { size: 10, color: '#F4F6FF' })}`, { d: 1.5, anim: 'rise' })}
      `, { label: 'The API lists built-in kinds like Pod and Service; a CRD document adds a new glowing kind called Database, which kubectl can now list' }),
    },
    {
      tag: 'Fact',
      title: 'What a CRD looks like',
      body: `<p>A CRD is itself a Kubernetes object, written in YAML. This one, from the Kubernetes docs, adds a kind called <b>CronTab</b> (shortened here).</p>
             <p>Apply it, and the API server starts serving a new address for crontabs. The objects you create are stored in the cluster’s <b>[[etcd|etcd]]</b> store, and <code>kubectl get crontab</code> works.</p>`,
      key: 'A CRD names the group, the kind and its plural.',
      scene: () => svg(`
        ${code(10, 10, 248, [
          ['apiVersion: apiextensions.k8s.io/v1', '#A9B2E6'],
          ['kind: CustomResourceDefinition', '#A9B2E6'],
          'metadata:',
          '  name: crontabs.stable.example.com',
          'spec:',
          '  group: stable.example.com',
          '  scope: Namespaced',
          '  names:',
          ['    kind: CronTab', '#FFD36B'],
          ['    plural: crontabs', '#FFD36B'],
        ], { size: 9.6, d: .1 })}
        ${flow('M260 150 C 280 150, 284 120, 296 112', { color: C.sun, dur: 1.2, dots: 1, delay: .7 })}
        ${at(274, 34, doc({ accent: C.sun }), { s: 1.3, d: .6 })}
        ${pill(301, 112, 'CronTab', { bg: C.sun, fg: C.ink, size: 10.5, d: .9 })}
        ${pill(301, 136, 'new kind', { bg: C.ink2, size: 9.5, d: 1 })}
        ${at(320, 152, check(), { d: 1.2 })}
        ${at(10, 210, `<rect width="340" height="38" rx="12" fill="${C.ink}"/>${mono(14, 23.5, '$', { size: 11, color: '#5BE3B5', weight: 800 })}${mono(28, 23.5, 'kubectl get crontab', { size: 11, color: '#F4F6FF' })}${mono(326, 23.5, 'works now', { size: 10, color: '#8E97C9', anchor: 'end' })}`, { d: 1.3, anim: 'rise' })}
      `, { label: 'A shortened CustomResourceDefinition in YAML that adds the kind CronTab, so kubectl get crontab now works' }),
    },
    {
      tag: 'Big idea',
      title: 'A slip needs a chef: the control loop',
      body: `<p>A custom resource on its own only <b>stores data</b>. Nothing happens until a <b>[[controller|k8s-controller]]</b> acts on it.</p>
             <p>A controller runs a <b>[[control loop|control-loop]]</b>: it <b>watches</b> objects through the API server, <b>compares</b> what you asked for with what exists, and <b>acts</b> to close the gap. Then it starts again.</p>`,
      key: 'Watch, compare, act, repeat.',
      scene: () => svg(`
        <circle cx="180" cy="128" r="86" fill="none" stroke="#DCE3FA" stroke-width="14" class="fadein"/>
        ${flow('M180 42 A86 86 0 0 1 254 171', { color: C.sky, dur: 1.6, dots: 1, delay: .4 })}
        ${flow('M254 171 A86 86 0 0 1 106 171', { color: C.lilac, dur: 1.6, dots: 1, delay: .8 })}
        ${flow('M106 171 A86 86 0 0 1 180 42', { color: C.mint, dur: 1.6, dots: 1, delay: 1.2 })}
        ${at(156, 102, robot({ color: C.sky, mood: 'think' }), { s: 1, d: .1 })}
        ${at(158, 20, `<circle cx="22" cy="22" r="24" fill="#fff" stroke="${C.sky}" stroke-width="2"/><g transform="translate(9 9)">${lens(C.sky)}</g>`, { d: .3 })}
        ${at(234, 150, `<circle cx="22" cy="22" r="24" fill="#fff" stroke="${C.lilac}" stroke-width="2"/><g transform="translate(8 10)">${scales(C.lilac)}</g>`, { d: .6 })}
        ${at(84, 150, `<circle cx="22" cy="22" r="24" fill="#fff" stroke="${C.mint}" stroke-width="2"/><g transform="translate(10 10)">${wrench(C.mint)}</g>`, { d: .9 })}
        ${pill(292, 36, 'watch', { bg: C.sky, size: 11, d: .4 })}
        ${pill(306, 216, 'compare', { bg: C.lilac, size: 11, d: .7 })}
        ${pill(56, 216, 'act', { bg: C.mint, size: 11, d: 1 })}
        ${txt(292, 58, 'what changed?', { size: 10, color: C.muted, d: .5 })}
        ${txt(306, 238, 'wanted vs real', { size: 10, color: C.muted, d: .8 })}
        ${txt(56, 238, 'close the gap', { size: 10, color: C.muted, d: 1.1 })}
      `, { label: 'A robot controller in the middle of a loop: watch, compare wanted with real, act to close the gap, repeat' }),
    },
    {
      tag: 'Try it',
      title: 'Run a database operator',
      body: `<p>This is the <b>SampleDB</b> example from the Kubernetes docs. You write one small custom resource. Press the buttons and watch what the operator does for you.</p>`,
      key: 'You state what you want; the operator does the expert steps.',
      mount(el) {
        const s = { made: false, nights: 0, ver: 1, upg: 0, gone: false, last: '' };
        const paint = widget(el, {
          view: '0 0 360 210', label: 'A SampleDB custom resource and the things a database operator creates, backs up, upgrades and removes',
          controls: `<div class="w-row"><button class="w-pill" data-a="make">Create it</button><button class="w-pill" data-a="night">A night passes</button></div><div class="w-row"><button class="w-pill" data-a="upg">Ask for v2</button><button class="w-pill" data-a="del">Delete it</button><button class="w-pill" data-a="reset">Reset</button></div>`,
        }, (sv, ro) => {
          const live = s.made && !s.gone;
          let o = '';
          // left: your custom resource
          o += `<g opacity="${s.made ? (s.gone ? .35 : 1) : .45}"><rect x="6" y="10" width="128" height="104" rx="12" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>
            <path d="M6 22 a12 12 0 0 1 12 -12 h104 a12 12 0 0 1 12 12 v10 h-128z" fill="${C.lilac}"/>${tx(70, 27, 'you wrote', { size: 11, color: '#fff', weight: 800 })}
            ${mono(15, 56, 'kind: SampleDB', { size: 10.5, color: '#5638C9' })}${mono(15, 76, 'name: shop-db', { size: 10.5 })}${mono(15, 96, `version: ${s.ver}`, { size: 10.5, color: s.upg ? '#0B7A60' : C.ink2 })}</g>`;
          if (s.gone) o += `<g transform="translate(118 2)">${cross()}</g>`;
          // robot
          o += `<g transform="translate(142 30) scale(.85)">${robot({ color: C.sky, mood: live ? 'happy' : 'think' })}</g>${tx(163, 100, 'operator', { size: 10.5, color: C.sky, weight: 800 })}`;
          o += `<path d="M186 62 H 198" stroke="${live ? C.sky : '#C9D1F0'}" stroke-width="2.6" stroke-linecap="round"/><path d="M194 56 L201 62 L194 68" stroke="${live ? C.sky : '#C9D1F0'}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
          // right: what it made, as rows
          const rows = [['StatefulSet', `<g transform="translate(5 3) scale(.5)">${db(s.upg ? C.mint : C.lilac)}</g>`], ['Volume', `<g transform="translate(5 6) scale(.7)">${disk(C.sky)}</g>`], [s.upg ? 'Upgrade Job' : 'Setup Job', s.upg ? `<g transform="translate(7 5) scale(.75)">${upArrow(C.mint)}</g>` : `<g transform="translate(5 3) scale(.75)">${gear(C.ink2)}</g>`]];
          rows.forEach(([l, ic], i) => {
            const y = 10 + i * 36;
            o += `<g transform="translate(206 ${y})"><rect width="148" height="30" rx="10" fill="${live ? '#fff' : 'none'}" stroke="${live ? '#D5DCF7' : '#C9D1F0'}" stroke-width="1.6" ${live ? '' : 'stroke-dasharray="4 4"'}/>${live ? ic : ''}${tx(live ? 36 : 74, 19.5, l, { size: 10.5, anchor: live ? 'start' : 'middle', color: live ? C.ink2 : C.muted })}${live ? `<g transform="translate(128 6) scale(.8)">${check()}</g>` : ''}</g>`;
          });
          if (live) o += tx(280, 126, s.upg ? 'database on v2' : 'database on v1', { size: 10.5, color: s.upg ? '#0B7A60' : C.muted });
          else o += tx(280, 126, s.gone ? 'removed' : 'nothing yet', { size: 10.5, color: C.muted });
          // backups row
          o += `<rect x="6" y="138" width="348" height="64" rx="14" fill="#F4F6FF" stroke="#DCE3F7"/>${tx(18, 166, 'backups', { size: 11, anchor: 'start', color: C.ink2, weight: 800 })}${tx(18, 183, 'by the operator', { size: 10.5, anchor: 'start', color: C.muted })}`;
          const snaps = [...Array(s.nights)].map((_, i) => ({ c: C.mint, l: `#${i + 1}` }));
          if (s.gone) snaps.push({ c: C.coral, l: 'final' });
          snaps.slice(-4).forEach((b, i) => { o += `<g transform="translate(${126 + i * 56} 146)"><rect width="48" height="48" rx="10" fill="${b.c}"/><path d="M10 13 h28 M10 20 h28 M10 27 h18" stroke="#fff" stroke-opacity=".75" stroke-width="2.4" stroke-linecap="round"/>${tx(24, 42, b.l, { size: 10.5, color: '#fff' })}</g>`; });
          if (!snaps.length) o += tx(236, 175, 'none yet', { size: 10.5, color: C.muted });
          sv.innerHTML = o;
          ro.innerHTML = {
            '': note('Press “Create it” to hand the operator your custom resource.'),
            make: good('Operator made a StatefulSet, a volume and a setup Job.'),
            night: good(`Backup ${s.nights} taken by a backup pod. You did nothing.`),
            upg: good('Old version spotted: an upgrade Job moved it to v2.'),
            del: note('Final snapshot first, then the StatefulSet and volumes were removed.'),
            need: bad('Nothing to work on: create the database first.'),
          }[s.last];
        });
        el.onclick = (e) => {
          const b = e.target.closest('[data-a]'); if (!b) return;
          const a = b.dataset.a, live = s.made && !s.gone;
          if (a === 'reset') Object.assign(s, { made: false, nights: 0, ver: 1, upg: 0, gone: false, last: '' });
          else if (a === 'make') Object.assign(s, { made: true, gone: false, nights: 0, ver: 1, upg: 0, last: 'make' });
          else if (!live) s.last = 'need';
          else if (a === 'night') { s.nights++; s.last = 'night'; }
          else if (a === 'upg') { s.ver = 2; s.upg = 1; s.last = 'upg'; }
          else if (a === 'del') { s.gone = true; s.last = 'del'; }
          paint();
        };
      },
    },
    {
      tag: 'Fact',
      title: 'What operators take care of',
      body: `<p>The Kubernetes docs list jobs an operator can automate:</p>
             <ul><li>deploying an app on demand</li><li>taking and restoring <b>backups</b></li><li><b>upgrades</b>, with schema or config changes</li><li>choosing a <b>leader</b> in a group of copies</li><li>causing failures on purpose to test resilience</li></ul>`,
      key: 'An operator is a human expert’s know-how, written as code.',
      scene: () => svg(`
        ${[[52, 50], [308, 50], [52, 188], [308, 188]].map(([x, y], i) => `<path d="M180 128 L${x} ${y}" stroke="#D3DBF6" stroke-width="2.4" stroke-dasharray="5 5" class="fadein" style="--d:${.2 + i * .1}s"/>`).join('')}
        <circle cx="180" cy="128" r="56" fill="${C.sky}" opacity=".08" class="throb"/>
        ${at(150, 92, robot({ color: C.sky, mood: 'happy' }), { s: 1.25, d: 0 })}
        ${at(28, 26, `<rect width="48" height="48" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/><g transform="translate(4 4) scale(.9)">${helm(C.sky)}</g>`, { d: .3 })}
        ${at(284, 26, `<rect width="48" height="48" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/><g transform="translate(9 3) scale(.85)">${db(C.lilac)}</g><g transform="translate(28 27) scale(.7)">${clock(C.ink)}</g>`, { d: .45 })}
        ${at(28, 164, `<rect width="48" height="48" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/><g transform="translate(12 11)">${upArrow(C.mint)}</g>`, { d: .6 })}
        ${at(284, 164, `<rect width="48" height="48" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/><g transform="translate(10 13)">${crown(C.sun)}</g>`, { d: .75 })}
        ${pill(52, 88, 'deploy', { bg: C.sky, size: 10.5, d: .4 })}
        ${pill(308, 88, 'back up', { bg: C.lilac, size: 10.5, d: .55 })}
        ${pill(52, 226, 'upgrade', { bg: C.mint, size: 10.5, d: .7 })}
        ${pill(308, 226, 'pick a leader', { bg: C.sun, fg: C.ink, size: 10.5, d: .85 })}
        ${at(170, 196, bolt(C.coral), { s: .9, d: 1 })}
        ${pill(180, 240, 'test failures', { bg: C.coral, size: 10, d: 1.1 })}
      `, { label: 'An operator robot surrounded by its jobs: deploy, back up, upgrade, pick a leader and test failures' }),
    },
    {
      tag: 'Fact',
      title: 'How an operator is installed',
      body: `<p>Usually you add two things: the <b>CRD</b>, and the <b>controller</b> that understands it. The controller normally runs <b>outside the control plane</b>, like any containerised app, often as a Deployment.</p>
             <p>Teams write operators with tools such as kubebuilder, the Operator Framework or Kopf (for Python), or install ready-made ones listed on OperatorHub.io.</p>`,
      key: 'CRD + controller running as an ordinary app.',
      scene: () => svg(`
        ${panel(10, 12, 340, 236, { fill: '#F7F9FF', stroke: '#C8D2F4', dash: true, d: 0 })}
        ${txt(24, 30, 'cluster', { size: 10.5, color: C.muted, anchor: 'start', d: 0 })}
        ${at(22, 42, `<rect width="118" height="118" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/><path d="M0 16 a16 16 0 0 1 16 -16 h86 a16 16 0 0 1 16 16 v6 h-118z" fill="${C.steel2}"/>${tx(59, 15, 'control plane', { size: 10, color: '#fff', weight: 800 })}`, { d: .1, anim: 'rise' })}
        ${at(59, 72, helm(C.sky), { s: 1, d: .3 })}
        ${txt(81, 138, 'API server', { size: 10.5, color: C.ink2, d: .4 })}
        ${at(152, 42, `<rect width="186" height="194" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/><path d="M0 16 a16 16 0 0 1 16 -16 h154 a16 16 0 0 1 16 16 v6 h-186z" fill="${C.steel3}"/>${tx(93, 15, 'worker node', { size: 10, color: '#fff', weight: 800 })}`, { d: .2, anim: 'rise' })}
        ${at(170, 74, `<rect width="70" height="80" rx="22" fill="#F2F5FF" stroke="${C.sky}" stroke-width="2" stroke-dasharray="5 4"/>`, { d: .4 })}
        ${at(181, 84, robot({ color: C.sky }), { s: 1, d: .5 })}
        ${txt(205, 170, 'operator pod', { size: 10, color: C.sky, d: .6 })}
        ${at(256, 76, pod({ n: 1, colors: [C.lilac], label: '' }), { s: .95, d: .8 })}${txt(285, 89, 'db-0', { size: 9.5, color: C.lilac, d: .85 })}
        ${at(256, 152, pod({ n: 1, colors: [C.lilac], label: '' }), { s: .95, d: .95 })}${txt(285, 165, 'db-1', { size: 9.5, color: C.lilac, d: 1 })}
        ${flow('M140 100 C 156 100, 160 106, 172 108', { color: C.sky, dur: 1, dots: 1, delay: .7 })}
        ${flow('M240 112 C 248 112, 250 106, 258 104', { color: C.lilac, dur: 1, dots: 1, delay: .9 })}
        ${at(36, 172, doc({ accent: C.lilac }), { s: .9, d: 1 })}${pill(54, 226, 'CRD', { bg: C.lilac, size: 9.5, d: 1.05 })}
        ${flow('M76 196 C 96 196, 104 176, 100 160', { color: C.lilac, dur: 1.2, dots: 1, delay: 1.1 })}
        ${pill(206, 212, 'runs as a Deployment', { bg: C.ink, size: 9.5, d: 1.2 })}
      `, { label: 'In a cluster, a CRD is added to the API server in the control plane, and the operator runs as a pod on a worker node, managing database pods' }),
    },
    {
      tag: 'Careful',
      title: 'Delete the CRD, lose every object',
      body: `<p>If you delete a CRD, the API server removes that kind <b>and every object of it</b>, in every namespace. Every database’s custom resource vanishes at once.</p>
             <p>Treat CRDs like a database schema: change them with care. Operators are also extra software with real power in your cluster, so check who maintains one before you trust it.</p>`,
      key: 'Removing a CRD removes all its custom objects too.',
      scene: () => svg(`
        ${at(14, 18, terminal(['$ kubectl delete -f \\', '  resourcedefinition.yaml'], { w: 214, h: 70, size: 10, cursor: false }), { d: 0 })}
        ${at(258, 24, doc({ accent: C.coral }), { s: 1.2, d: .3 })}${pill(282, 100, 'CRD', { bg: C.coral, size: 9.5, d: .4 })}
        ${at(296, 18, cross(), { s: 1, d: .6 })}
        ${flow('M262 100 C 240 120, 230 130, 200 142', { color: C.coral, dur: 1.4, dots: 2, delay: .8 })}
        ${['shop-db', 'blog-db', 'test-db'].map((n, i) => `${at(30 + i * 108, 146, `<rect width="94" height="58" rx="12" fill="#fff" stroke="#F3C2B8" stroke-width="1.6"/><rect width="94" height="18" rx="9" fill="${C.coral2}"/>${tx(47, 13, 'SampleDB', { size: 9.5, color: '#B5321E', weight: 800 })}${mono(47, 40, n, { size: 10.5, anchor: 'middle' })}`, { d: 1 + i * .15, anim: 'rise' })}${at(108 + i * 108, 136, cross(), { s: .85, d: 1.3 + i * .15 })}`).join('')}
        ${at(166, 216, warn(), { s: .9, d: 1.6 })}
        ${txt(194, 234, 'all gone', { size: 11, color: C.coral, anchor: 'start', d: 1.7 })}
      `, { label: 'Deleting the CRD with kubectl removes every SampleDB object: shop-db, blog-db and test-db are all crossed out' }),
    },
    {
      tag: 'Recap',
      title: 'New words, plus an expert',
      body: `<ul><li>A <b>CRD</b> adds a new kind to the Kubernetes API.</li><li>A <b>custom resource</b> is one object of that kind: your order slip.</li><li>A <b>controller</b> watches, compares and acts in a loop.</li><li>An <b>operator</b> is a controller with expert know-how, such as running backups and upgrades for a database.</li></ul>`,
      scene: () => svg(`${ground(226)}
        ${at(18, 70, slip(['kind: SampleDB', 'version: 2'], { w: 112, h: 80 }), { d: .1, anim: 'rise' })}
        ${flow('M132 112 C 146 112, 150 132, 160 138', { color: C.lilac, dur: 1.2, dots: 2, delay: .4 })}
        ${at(158, 112, robot({ color: C.sky }), { s: 1.4, d: .2 })}
        ${flow('M232 150 C 246 150, 250 160, 262 164', { color: C.mint, dur: 1.2, dots: 2, delay: .8 })}
        ${at(264, 140, db(C.mint), { s: 1.2, d: .6 })}
        ${at(300, 172, check(), { s: 1, d: 1 })}
        ${pill(74, 34, 'CRD: new kind', { bg: C.lilac, size: 10.5, d: .9 })}
        ${pill(190, 34, 'controller loop', { bg: C.sky, size: 10.5, d: 1.05 })}
        ${pill(298, 34, 'expert steps', { bg: C.mint, size: 10.5, d: 1.2 })}
        ${at(4, 186, nimbus({ mood: 'happy' }), { s: .7, anim: 'float', d: 1.3 })}
      `, { label: 'Recap: a custom resource slip goes to an operator robot, which runs a healthy database' }),
    },
  ],
  quiz: [
    { q: 'You install a CRD for a new kind, but no controller. What happens when you create an object of that kind?', options: ['Kubernetes runs it as a pod on a node', 'It is stored, but nothing acts on it', 'kubectl refuses to accept the object', 'The scheduler waits for a free node'], answer: 1, why: 'On its own a [[custom resource|custom-resource]] only stores data. A [[controller|k8s-controller]] is what turns it into action.' },
    { q: 'What makes an operator different from a plain controller?', options: ['It must run on the control-plane nodes', 'It replaces the API server for its kind', 'It is written in YAML instead of code', 'Expert know-how for one app, like backups'], answer: 3, why: 'An [[operator|k8s-operator]] uses custom resources and a control loop to do what a skilled human operator would do for that app.' },
    { q: 'A teammate deletes the SampleDB CRD “to clean up”. What else disappears?', options: ['Every SampleDB object in the cluster', 'Only the newest SampleDB object', 'Nothing: the objects are kept for later', 'Every pod in every namespace'], answer: 0, why: 'Deleting a [[CRD|crd]] removes that API endpoint and every custom object stored in it.' },
    { q: 'Where does an operator’s controller usually run?', options: ['Inside etcd, next to its objects', 'Only on an admin’s laptop', 'As an ordinary app, often a Deployment', 'Inside every image it manages'], answer: 2, why: 'The docs say the controller normally runs outside the control plane, like any containerised app.' },
  ],
  recap: 'A <b>CRD</b> adds a new kind to the Kubernetes API, a <b>custom resource</b> is one object of it, and an <b>operator</b> is a controller with expert know-how that keeps that app healthy: setup, <b>backups</b>, <b>upgrades</b> and more.',
  sources: [
    { label: 'Kubernetes docs: Operator pattern', url: 'https://kubernetes.io/docs/concepts/extend-kubernetes/operator/' },
    { label: 'Kubernetes docs: Custom Resources', url: 'https://kubernetes.io/docs/concepts/extend-kubernetes/api-extension/custom-resources/' },
    { label: 'Kubernetes docs: Extend the Kubernetes API with CustomResourceDefinitions', url: 'https://kubernetes.io/docs/tasks/extend-kubernetes/custom-resources/custom-resource-definitions/' },
    { label: 'Kubernetes docs: Controllers', url: 'https://kubernetes.io/docs/concepts/architecture/controller/' },
  ],
};
