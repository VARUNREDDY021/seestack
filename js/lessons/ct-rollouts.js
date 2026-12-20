import { svg, at, C, person, nimbus, check, cross, flow, pill, txt, bubble, ground } from '../art.js';
import { pod, terminal, helm } from '../art2.js';
import { tx, widget, good, bad, note, pills, press, versus } from '../kit.js';

/** Straight arrow with a head. */
const arrow = (x1, y1, x2, y2, c = C.ink2, d = 0, w = 2.4) => {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
  const bx = x2 - ux * 9, by = y2 - uy * 9;
  return `<g class="fadein" style="--d:${d}s"><path d="M${x1} ${y1} L${bx.toFixed(1)} ${by.toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>
    <path d="M${x2} ${y2} L${(bx - uy * 5).toFixed(1)} ${(by + ux * 5).toFixed(1)} L${(bx + uy * 5).toFixed(1)} ${(by - ux * 5).toFixed(1)}z" fill="${c}" data-flat=""/></g>`;
};

/** A small round table with a plate, ~50 x 34. */
const table = () => `<ellipse cx="25" cy="10" rx="25" ry="9" fill="#F2E3CF"/><ellipse cx="25" cy="9" rx="10" ry="4" fill="#fff"/><rect x="21" y="14" width="8" height="20" rx="3" fill="#B88B5E"/>`;

/** A labelled version pod, ~60 x 58: blue for v1, green for v2. */
const vpod = (v, label, s = 1, min = 9.6) => pod({ n: 1, colors: [v === 2 ? C.mint : C.sky], label: label || `v${v}` })
  .replace('font-size="9.5"', `font-size="${Math.max(9.5, min / s).toFixed(1)}"`);

// Try it: rolling update of 4 replicas under different maxSurge / maxUnavailable settings.
const R = 4;
const PLANS = [
  ['25% / 25%', 1, 1, 'Default 25%: surge rounds up to 1, unavailable rounds down to 1'],
  ['surge 1 / unav 0', 1, 0, 'Never below 4 ready pods: safest, needs room for 1 extra'],
  ['surge 0 / unav 1', 0, 1, 'No extra pods: useful when the cluster is full, but 1 pod is down at a time'],
  ['surge 2 / unav 0', 2, 0, 'Two extra pods at once: faster, needs more spare room'],
];

export default {
  id: 'ct-rollouts',
  title: 'Rolling updates and rollbacks',
  steps: [
    {
      tag: 'Story',
      title: 'A shift change without closing',
      body: `<p>A restaurant changes staff at 6 pm. It doesn’t send everyone home and then wait for the new team. New waiters come in <b>a few at a time</b> while the old ones leave, so every table keeps being served.</p>
             <p>A <b>Deployment</b> updates your app the same way: a <b>[[rolling update|rolling]]</b>.</p>`,
      key: 'Swap pods a few at a time; never close the shop.',
      scene: () => svg(`${ground(228)}
        ${at(14, 128, person({ color: C.mint, hair: '#1D1B2E' }), { s: 1.1, d: .5 })}${at(56, 134, person({ color: C.mint, hair: '#4A2E22' }), { s: 1, d: .7 })}
        ${at(266, 130, person({ color: C.sky }), { s: 1.05, d: .2 })}${at(306, 128, person({ color: C.sky, hair: '#4A2E22' }), { s: 1.1, d: .3 })}
        ${[[104, 170], [180, 176]].map(([x, y], i) => at(x, y, table(), { s: 1.45, d: .1 + i * .1 })).join('')}
        ${at(112, 128, person({ color: C.pink, hair: '#4A2E22' }), { s: .8, d: .3 })}${at(196, 134, person({ color: C.sun }), { s: .8, d: .35 })}
        ${flow('M10 116 H 100', { color: C.mint, dur: 1.4, dots: 2, delay: .8 })}${flow('M260 116 H 350', { color: C.sky, dur: 1.4, dots: 2, delay: 1 })}
        ${pill(56, 100, 'new shift in', { bg: C.mint, size: 10.5, d: .9 })}${pill(304, 100, 'old shift out', { bg: C.sky, size: 10.5, d: 1.1 })}
        ${pill(180, 238, '6 pm: shift change', { bg: C.ink, size: 10, d: 1.2 })}
        ${bubble(118, 26, ['every table', 'still served'], { w: 112, tail: 'bl', d: 1.3 })}
      `, { label: 'New waiters in green walk in from the left while old waiters in blue leave on the right; tables keep being served' }),
    },
    {
      tag: 'Big idea',
      title: 'New ReplicaSet up, old one down',
      body: `<p>A rollout starts only when the Deployment’s <b>pod template</b> changes, for example a new image:</p>
             <p><code>kubectl set image deployment/nginx-deployment nginx=nginx:1.16.1</code></p>
             <p>The Deployment makes a <b>new [[ReplicaSet|replicaset]]</b> and scales it up while scaling the old one down. Changing only the replica count does <b>not</b> start a rollout.</p>`,
      key: 'Template change → new ReplicaSet grows, old shrinks.',
      scene: () => svg(`
        ${at(158, 12, helm(C.lilac), { s: 1, d: 0 })}
        ${txt(180, 72, 'Deployment', { size: 12, color: C.lilac, d: .1 })}
        <path d="M150 50 C 90 50, 70 70, 70 92 M210 50 C 270 50, 290 70, 290 92" stroke="#C8D1F0" stroke-width="2.4" fill="none" class="fadein" style="--d:.2s"/>
        <rect x="10" y="96" width="166" height="126" rx="16" fill="#fff" fill-opacity=".7" stroke="${C.sky}" stroke-width="1.8" stroke-dasharray="6 5" class="fadein" style="--d:.2s"/>
        <rect x="184" y="96" width="166" height="126" rx="16" fill="#fff" fill-opacity=".7" stroke="${C.mint}" stroke-width="1.8" stroke-dasharray="6 5" class="fadein" style="--d:.3s"/>
        ${tx(24, 116, 'old ReplicaSet: 3 → 0', { size: 10.5, anchor: 'start', color: C.sky, weight: 800 })}${tx(198, 116, 'new ReplicaSet: 0 → 3', { size: 10.5, anchor: 'start', color: '#0B7A60', weight: 800 })}
        ${at(22, 128, vpod(1, '', .8), { s: .8, d: .3 })}<g opacity=".4">${at(74, 128, vpod(1, '', .8), { s: .8, d: .4 })}${at(126, 128, vpod(1, '', .8), { s: .8, d: .5 })}</g>
        ${at(196, 128, vpod(2, '', .8), { s: .8, d: .8 })}${at(248, 128, vpod(2, '', .8), { s: .8, d: 1 })}
        <rect x="300" y="128" width="46" height="46" rx="17" fill="none" stroke="${C.mint}" stroke-width="1.6" stroke-dasharray="4 4" class="fadein" style="--d:1.1s"/>
        ${pill(93, 200, 'scaling down', { bg: C.sky, size: 10, d: .6 })}${pill(267, 200, 'scaling up', { bg: C.mint, size: 10, d: 1.2 })}
        ${flow('M150 160 H 194', { color: C.mint, dur: 1.2, dots: 1, delay: 1.3 })}
      `, { label: 'A Deployment with an old ReplicaSet shrinking from 3 v1 pods and a new ReplicaSet growing with v2 pods' }),
    },
    {
      tag: 'Big idea',
      title: 'Two dials: maxSurge and maxUnavailable',
      body: `<ul><li><b>[[maxSurge|max-surge]]</b>: how many <b>extra</b> pods may exist during the update.</li><li><b>[[maxUnavailable|max-unavailable]]</b>: how many may be <b>missing</b>.</li></ul>
             <p>Both default to <b>25%</b>. Surge rounds up; unavailable rounds down. With 4 replicas that means at least <b>3</b> available and at most <b>5</b> pods in total.</p>`,
      key: 'Default: 25% extra, 25% missing.',
      scene: () => svg(`
        ${[...Array(5)].map((_, i) => {
          const x = 18 + i * 66;
          if (i === 4) return `${at(x, 42, `<rect width="56" height="54" rx="20" fill="none" stroke="${C.mint}" stroke-width="2" stroke-dasharray="5 4"/>`, { d: .8 })}${txt(x + 28, 74, '+1', { size: 14, color: '#0B7A60', d: .9 })}`;
          return at(x, 40, vpod(i === 0 ? 2 : 1, i === 3 ? 'stopping' : '', .95), { s: .95, d: .1 + i * .12 });
        }).join('')}
        <g class="fadein" style="--d:1s"><rect x="210" y="34" width="64" height="72" rx="18" fill="${C.coral}" fill-opacity=".12" stroke="${C.coral}" stroke-width="1.6"/></g>
        ${pill(244, 120, 'max unavailable 1', { bg: C.coral, size: 10, d: 1.1 })}${pill(312, 140, 'max surge 1', { bg: C.mint, size: 10, d: 1 })}
        <path d="M24 186 H 336" stroke="#CBD3F0" stroke-width="5" stroke-linecap="round"/>
        <rect x="${24 + 3 * 52}" y="180" width="${2 * 52}" height="12" rx="6" fill="${C.mint}" class="fadein" style="--d:1.2s"/>
        ${[0, 1, 2, 3, 4, 5, 6].map((n) => `<circle cx="${24 + n * 52}" cy="186" r="5" fill="${n >= 3 && n <= 5 ? '#0B7A60' : '#AAB3DA'}"/>${txt(24 + n * 52, 212, String(n), { size: 12, color: n >= 3 && n <= 5 ? '#0B7A60' : C.muted, d: .3 })}`).join('')}
        ${txt(180, 240, 'with 4 replicas: between 3 and 5 pods', { size: 11, color: C.ink2, d: 1.3 })}
      `, { label: 'Four pods plus one surge slot; one pod may be unavailable; a number line highlights 3 to 5 pods during the update' }),
    },
    {
      tag: 'Try it',
      title: 'Step through a rollout',
      body: `<p>4 pods run <b>v1</b>. Pick the two dials, then press <b>Next step</b> to move from v1 to <b>v2</b>. A new pod is “starting” for one step before it is ready.</p>
             <p>Watch that “available” never drops below the minimum.</p>`,
      key: 'The dials trade speed for safety and spare room.',
      mount(el) {
        let plan = 0, s;
        const reset = () => { s = { old: R, ready: 0, starting: 0, step: 0 }; };
        reset();
        const tick = () => {
          const [, surge, unav] = PLANS[plan];
          s.ready += s.starting; s.starting = 0;
          const room = R + surge - (s.old + s.ready);
          s.starting = Math.max(0, Math.min(room, R - s.ready));
          const kill = Math.max(0, Math.min(s.old, s.old + s.ready - (R - unav)));
          s.old -= kill; s.step++;
        };
        const paint = widget(el, {
          view: '0 0 360 196', label: 'Rolling update of four pods from v1 to v2, step by step',
          controls: `${pills(PLANS.map(([l], i) => [String(i), l]), '0', 'data-p')}<div class="w-row"><button class="w-pill" data-n>Next step →</button><button class="w-pill" data-r>Restart</button></div>`,
        }, (sv, ro) => {
          const [, surge, unav] = PLANS[plan];
          const slots = [...Array(s.old).fill('old'), ...Array(s.ready).fill('new'), ...Array(s.starting).fill('start')];
          const total = slots.length, avail = s.old + s.ready;
          let o = `${tx(12, 22, `step ${s.step}`, { size: 12, anchor: 'start', weight: 800 })}${tx(348, 22, `min ${R - unav} available · max ${R + surge} pods`, { size: 11, anchor: 'end', color: C.muted })}`;
          for (let i = 0; i < R + surge; i++) {
            const x = 12 + i * 58, k = slots[i];
            if (k === 'old') o += `<g transform="translate(${x} 40) scale(.85)">${vpod(1, '', .85, 10.6)}</g>`;
            else if (k === 'new') o += `<g transform="translate(${x} 40) scale(.85)">${vpod(2, '', .85, 10.6)}</g>`;
            else if (k === 'start') o += `<g transform="translate(${x} 40) scale(.85)" opacity=".5">${vpod(2, 'starting', .85, 10.6)}</g>`;
            else o += `<rect x="${x}" y="40" width="51" height="49" rx="18" fill="none" stroke="#D3D9F0" stroke-width="1.6" stroke-dasharray="4 5"/>`;
          }
          const bars = [['available', avail, R + surge, R - unav, C.mint], ['total pods', total, R + surge, null, C.lilac]];
          bars.forEach(([lab, v, max, min, c], j) => {
            const y = 116 + j * 38, w = 228;
            o += `${tx(12, y + 15, lab, { size: 11, anchor: 'start', color: C.ink2 })}<rect x="92" y="${y}" width="${w}" height="22" rx="8" fill="#EEF1FB"/>
              <rect x="92" y="${y}" width="${Math.max(6, (v / max) * w).toFixed(1)}" height="22" rx="8" fill="${c}"/>${tx(334, y + 16, String(v), { size: 13, anchor: 'middle', weight: 800 })}`;
            if (min != null) o += `<path d="M${(92 + (min / max) * w).toFixed(1)} ${y - 5} V ${y + 27}" stroke="${C.coral}" stroke-width="2.4" stroke-dasharray="3 3"/>`;
          });
          sv.innerHTML = o;
          const done = s.old === 0 && s.ready === R;
          ro.innerHTML = done ? good(`Done in ${s.step} steps: all ${R} pods run v2, and available never fell below ${R - unav}`)
            : s.step === 0 ? note(PLANS[plan][3]) : note(`${s.old} old, ${s.ready} new ready, ${s.starting} starting`);
          press(el, String(plan), 'data-p');
          el.querySelector('[data-n]').disabled = done;
        });
        el.onclick = (e) => {
          const p = e.target.closest('[data-p]');
          if (p) { plan = +p.dataset.p; reset(); paint(); }
          if (e.target.closest('[data-n]')) { tick(); paint(); }
          if (e.target.closest('[data-r]')) { reset(); paint(); }
        };
      },
    },
    {
      tag: 'Fact',
      title: 'Watch it happen',
      body: `<p><code>kubectl rollout status</code> follows the rollout until it ends. It exits with code <b>0</b> when it succeeds.</p>
             <p>If the rollout makes no progress for <code>progressDeadlineSeconds</code> (600 seconds by default), it reports an error and exits with a non-zero code. Scripts and pipelines can use that.</p>`,
      key: 'rollout status: wait, then 0 for success.',
      scene: () => svg(`
        ${at(10, 22, terminal(['$ kubectl rollout status \\', '    deployment/nginx-deployment', ['Waiting for rollout to finish: 2 of 3', '#A9B2E6'], ['  updated replicas are available...', '#A9B2E6'], ['deployment "nginx-deployment"', '#5BE3B5'], ['successfully rolled out', '#5BE3B5'], '$ echo $?', ['0', '#FFD98A']], { w: 340, h: 172, title: 'from the Kubernetes docs (long line wrapped)', size: 10.5 }), { d: .1, anim: 'rise' })}
        ${at(36, 208, vpod(2, '', .55), { s: .55, d: 1.5 })}${at(76, 208, vpod(2, '', .55), { s: .55, d: 1.6 })}${at(116, 208, vpod(2, '', .55), { s: .55, d: 1.7 })}
        ${at(162, 212, check(), { d: 1.9 })}
        ${pill(268, 224, 'exit code 0 = success', { bg: C.mint, size: 10.5, d: 2 })}
      `, { label: 'A terminal shows kubectl rollout status waiting, then deployment successfully rolled out, and exit code 0' }),
    },
    {
      tag: 'Careful',
      title: 'A typo stalls the rollout',
      body: `<p>Say you type <code>nginx:1.161</code> instead of <code>nginx:1.16.1</code>. The new pod can’t pull that image and sits in <code>ImagePullBackOff</code>.</p>
             <p>The rollout gets <b>stuck</b>, but because of <b>maxUnavailable</b> the old pods keep serving. Nothing is fixed for you, though: you must roll back or push a fix.</p>`,
      key: 'Stuck rollouts leave old pods serving; you still have to act.',
      scene: () => svg(`${ground(232)}
        ${[0, 1, 2].map((i) => `${at(18 + i * 72, 120, vpod(1, '', 1.05), { s: 1.05, d: .1 + i * .15 })}${at(58 + i * 72, 108, check(), { s: .8, d: .6 + i * .1 })}`).join('')}
        ${at(254, 120, pod({ n: 1, colors: [C.coral], label: 'new' }), { s: 1.05, d: .5 })}
        ${at(296, 108, cross(), { s: .9, d: .9 })}
        ${pill(286, 206, 'ImagePullBackOff', { bg: C.coral, size: 10.5, d: 1 })}${txt(286, 234, 'image nginx:1.161', { size: 10.5, color: C.ink2, d: 1.1 })}
        ${pill(100, 206, 'still serving users', { bg: C.sky, size: 10.5, d: 1.1 })}
        ${bubble(150, 24, ['rollout stuck:', '1 of 3 updated'], { w: 124, tail: 'br', d: 1.3 })}
      `, { label: 'Three v1 pods keep running while one new pod with the typo image nginx:1.161 fails with ImagePullBackOff' }),
    },
    {
      tag: 'Big idea',
      title: 'Undo: roll back',
      body: `<p>Each rollout makes a new <b>revision</b>. List them with <code>kubectl rollout history deployment/nginx-deployment</code>.</p>
             <p>Go back one with <code>kubectl rollout undo deployment/nginx-deployment</code>, or pick one with <code>--to-revision=2</code>. Only the pod template is rolled back. By default, 10 old ReplicaSets are kept for this (<code>revisionHistoryLimit</code>).</p>`,
      key: 'rollout undo puts the last good template back.',
      scene: () => svg(`
        <path d="M40 118 H 320" stroke="#CBD3F0" stroke-width="5" stroke-linecap="round"/>
        ${[[60, '1', 'nginx:1.14.2', C.sky], [180, '2', 'nginx:1.16.1', C.mint], [300, '3', 'nginx:1.161', C.coral]].map(([x, n, img, c], i) => `
          ${at(x - 22, 96, `<circle cx="22" cy="22" r="22" fill="${c}"/><circle cx="22" cy="22" r="15" fill="#fff" opacity=".25"/>${tx(22, 28, n, { size: 16, color: '#fff', weight: 800 })}`, { d: .1 + i * .25 })}
          ${txt(x, 82, `revision ${n}`, { size: 11, color: C.ink2, d: .15 + i * .25 })}${txt(x, 164, img, { size: 10.5, color: C.muted, d: .2 + i * .25 })}`).join('')}
        ${at(318, 92, cross(), { s: .7, d: .9 })}
        ${pill(180, 34, 'kubectl rollout history', { bg: C.ink, size: 10.5, d: .05 })}
        <path d="M296 178 C 270 232, 210 232, 186 178" stroke="${C.lilac}" stroke-width="3" fill="none" stroke-linecap="round" class="draw" style="--len:200;--d:1.1s"/>
        <path d="M181 186 L186 174 L195 184z" fill="${C.lilac}" class="fadein" style="--d:1.5s" data-flat=""/>
        ${pill(240, 238, 'kubectl rollout undo', { bg: C.lilac, size: 10.5, d: 1.4 })}
      `, { label: 'Revisions 1, 2 and 3 on a line; revision 3 has a bad image, and kubectl rollout undo returns to revision 2' }),
    },
    {
      tag: 'Fact',
      title: 'The other strategy: Recreate',
      body: `<p>A Deployment’s default strategy is <code>RollingUpdate</code>. The other is <code>Recreate</code>: it stops <b>all</b> old pods before any new ones start.</p>
             <p>Old and new pods never overlap during an update, but there is a gap with nothing serving.</p>`,
      key: 'Recreate = all down, then all up.',
      scene: () => svg(`
        ${versus(
          { title: 'RollingUpdate', color: C.mint, icon: `<g transform="translate(-16 2) scale(.62)">${vpod(1, '', .62)}</g><g transform="translate(26 2) scale(.62)">${vpod(2, '', .62)}</g>`, lines: ['old and new overlap', 'always someone serving', 'the default'] },
          { title: 'Recreate', color: C.coral, icon: `<g transform="translate(-16 2) scale(.62)" opacity=".35">${vpod(1, '', .62)}</g><g transform="translate(26 2) scale(.62)" opacity=".35">${vpod(2, '', .62)}</g>`, lines: ['all old pods stop', 'a gap: nothing serves', 'then new pods start'] },
          { y: 20, h: 222 },
        )}
        ${at(132, 52, check(), { d: .8 })}${at(302, 52, cross(), { d: 1.1 })}
      `, { label: 'Comparison: RollingUpdate overlaps old and new pods; Recreate stops every old pod first, leaving a gap' }),
    },
    {
      tag: 'Recap',
      title: 'Change without closing',
      body: `<ul><li>Changing the <b>pod template</b> starts a <b>rolling update</b>: a new ReplicaSet grows, the old one shrinks.</li><li><b>maxSurge</b> and <b>maxUnavailable</b> (25% each by default) set the pace.</li><li><code>kubectl rollout status</code> watches; <code>kubectl rollout undo</code> goes back.</li></ul>`,
      scene: () => svg(`${ground(226)}
        ${[0, 1, 2, 3].map((i) => at(28 + i * 78, 132, vpod(i < 2 ? 2 : 1, '', 1), { s: 1, d: .1 + i * .15 })).join('')}
        ${flow('M20 208 H 340', { color: C.mint, dur: 2, dots: 3, delay: .6 })}
        ${pill(70, 50, 'rolling', { bg: C.mint, d: .8 })}${pill(180, 34, 'status', { bg: C.sky, d: 1 })}${pill(290, 50, 'undo', { bg: C.lilac, d: 1.2 })}
        ${at(142, 62, nimbus({ mood: 'happy' }), { s: .75, anim: 'float', d: 1.3 })}
      `, { label: 'Recap: a row of pods turning from blue v1 to green v2 one at a time' }),
    },
  ],
  quiz: [
    { q: 'You change a Deployment from 3 replicas to 5. Nothing else changes. Does a rollout start?', options: ['Yes: every spec change starts one', 'Only if maxSurge is set to 0', 'No: only template changes do', 'Yes, but only for the two new pods'], answer: 2, why: 'Scaling does not create a new revision. A rollout starts when <code>.spec.template</code> changes.' },
    { q: '8 replicas, maxUnavailable 25%, maxSurge 25%. What is the fewest pods that stay available?', options: ['6', '8', '2', '10'], answer: 0, why: '25% of 8 is 2, so at least 8 − 2 = 6 stay available. (At most 8 + 2 = 10 exist.)' },
    { q: 'A new image has a typo and the rollout is stuck. What is the quickest way back to the last working version?', options: ['Delete the namespace', '<code>kubectl rollout undo</code>', 'Set maxSurge to 0', 'Wait: it fixes itself'], answer: 1, why: '[[Rollback|rollback]] with <code>kubectl rollout undo</code> puts the previous pod template back.' },
    { q: 'Which strategy stops every old pod before starting new ones?', options: ['RollingUpdate', 'maxSurge', 'Canary', 'Recreate'], answer: 3, why: 'Recreate kills all existing pods first, so there is a gap with nothing serving.' },
  ],
  recap: 'A <b>rolling update</b> swaps pods a few at a time when the <b>pod template</b> changes. <b>maxSurge</b> and <b>maxUnavailable</b> (25% each by default) set the pace, <code>kubectl rollout status</code> watches it, and <code>kubectl rollout undo</code> <b>rolls back</b>.',
  sources: [
    { label: 'Kubernetes docs: Deployments', url: 'https://kubernetes.io/docs/concepts/workloads/controllers/deployment/' },
    { label: 'Kubernetes tutorial: Performing a Rolling Update', url: 'https://kubernetes.io/docs/tutorials/kubernetes-basics/update/update-intro/' },
  ],
};
