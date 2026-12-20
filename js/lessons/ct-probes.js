import { svg, at, C, crowd, snow, check, cross, flow, pill, txt, bubble } from '../art.js';
import { container, pod, robot, gauge, stopwatch } from '../art2.js';
import { tone } from '../light.js';
import { tx, code, list, widget, good, bad, note, pills, press } from '../kit.js';

/** Straight arrow with a head. */
const arrow = (x1, y1, x2, y2, c = C.ink2, d = 0, w = 2.6) => {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
  const bx = x2 - ux * 10, by = y2 - uy * 10;
  return `<g class="fadein" style="--d:${d}s"><path d="M${x1} ${y1} L${bx.toFixed(1)} ${by.toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>
    <path d="M${x2} ${y2} L${(bx - uy * 5.5).toFixed(1)} ${(by + ux * 5.5).toFixed(1)} L${(bx + uy * 5.5).toFixed(1)} ${(by - ux * 5.5).toFixed(1)}z" fill="${c}" data-flat=""/></g>`;
};

/** A little shop front with a striped awning, ~130 x 120. */
const shop = (sign = 'OPEN', signCol = C.mint) => `<rect x="6" y="34" width="118" height="86" rx="6" fill="#FFF6E8"/>
  <path d="M0 14 H130 L124 38 H6z" fill="${C.coral}"/>${[0, 1, 2, 3, 4].map((i) => `<path d="M${10 + i * 26} 14 h13 l-1.4 24 h-13z" fill="#FFFFFF" opacity=".85" data-flat=""/>`).join('')}
  <path d="M6 38 q6.5 8 13 0 t13 0 t13 0 t13 0 t13 0 t13 0 t13 0 t13 0 t13 0" fill="${C.coral}" data-flat=""/>
  <rect x="16" y="58" width="50" height="38" rx="5" fill="${C.sky2}" stroke="#C7D3F5" stroke-width="2"/>
  <rect x="78" y="58" width="34" height="62" rx="4" fill="${C.ink2}"/><circle cx="104" cy="90" r="2.2" fill="${C.sun}"/>
  <rect x="20" y="102" width="42" height="13" rx="6.5" fill="${signCol}"/>${tx(41, 112, sign, { size: 9.5, color: '#fff', weight: 800 })}
  <rect x="0" y="0" width="130" height="16" rx="5" fill="${C.ink}"/>${tx(65, 12, 'SHOP', { size: 10, color: '#fff', weight: 800 })}`;

/** Probe light with a label, ~100 x 30. state: pass | fail | wait | off */
const light = (name, state) => {
  const col = { pass: C.mint, fail: C.coral, wait: C.sun, off: '#C3CBEB' }[state];
  const word = { pass: 'passing', fail: 'failing', wait: 'waiting', off: 'not set' }[state];
  return `<rect width="104" height="40" rx="14" fill="#FFFFFF" stroke="${col}" stroke-width="2"/>
    <circle cx="18" cy="20" r="7" fill="${col}"/>${tx(32, 17, name, { size: 10.5, anchor: 'start', color: C.ink })}${tx(32, 31.5, word, { size: 10.5, anchor: 'start', color: C.muted, weight: 600 })}`;
};

export default {
  id: 'ct-probes',
  title: 'Health checks: probes',
  steps: [
    {
      tag: 'Story',
      title: 'Three questions for a shop',
      body: `<p>A manager walks past a shop and asks three different questions:</p>
             <ul><li>Has it <b>finished setting up</b> this morning?</li><li>Is anyone <b>alive in there</b>, or has it frozen?</li><li>Is it <b>ready for customers</b> right now?</li></ul>
             <p>Kubernetes asks your containers the same three questions, with <b>[[probes|probe]]</b>.</p>`,
      key: 'Started? Alive? Ready? Three questions, three probes.',
      scene: () => svg(`
        <path d="M0 226 H360 V260 H0z" fill="#C9D7FF" data-flat=""/>
        ${at(200, 106, shop(), { d: .1, anim: 'rise' })}
        ${at(84, 160, robot({ color: C.sky }), { s: 1.1, d: .3 })}
        ${pill(110, 240, 'kubelet', { bg: C.sky, size: 10.5, d: .4 })}
        ${bubble(40, 66, ['started?', 'alive?', 'ready?'], { w: 100, tail: 'bl', d: .6, size: 12.5 })}
        ${flow('M136 186 C 160 176, 180 170, 198 170', { color: C.sky, dur: 1.2, dots: 2, delay: 1.1 })}
        ${pill(206, 30, 'startup', { bg: C.lilac, size: 10.5, d: 1.2 })}${pill(276, 30, 'liveness', { bg: C.coral, size: 10.5, d: 1.3 })}${pill(240, 60, 'readiness', { bg: C.mint, size: 10.5, d: 1.4 })}
      `, { label: 'A kubelet robot outside a shop, asking three questions: started? alive? ready? Three probes: startup, liveness, readiness' }),
    },
    {
      tag: 'Big idea',
      title: 'Running is not the same as working',
      body: `<p>If your app <b>crashes</b>, the container stops and Kubernetes notices. But an app can also <b>freeze</b>, for example in a <b>[[deadlock|deadlock]]</b>. The process is still there, so it looks “running”, yet it answers nobody.</p>
             <p>A probe is a small test the <b>[[kubelet|kubelet]]</b> runs again and again to ask the app itself how it is doing.</p>`,
      key: 'Probes check the app, not just the process.',
      scene: () => svg(`
        <g class="rise" style="--d:.1s"><rect x="150" y="54" width="190" height="150" rx="22" fill="#FFFFFF" stroke="#D5DCF7" stroke-width="1.6"/></g>
        ${at(184, 90, container({ color: C.sky, w: 120, label: 'web app' }), { d: .3 })}
        ${at(232, 140, snow(C.sky), { s: 1.1, d: .6 })}${txt(245, 186, 'frozen inside', { size: 10.5, color: C.ink2, d: .7 })}
        ${pill(245, 54, 'status: Running', { bg: C.mint, size: 11, d: .5 })}
        ${at(16, 120, crowd(4), { s: 1.1, d: .4 })}${at(30, 72, stopwatch(C.coral), { s: 1, d: .8 })}
        ${bubble(66, 54, ['hello?'], { w: 64, tail: 'bl', d: 1 })}
        ${flow('M90 150 H 146', { color: C.coral, dur: 1.2, dots: 2, delay: 1.1 })}
        ${pill(84, 214, 'no answer', { bg: C.coral, size: 10.5, d: 1.3 })}
        ${pill(245, 228, 'looks fine, isn’t', { bg: C.ink, size: 10.5, d: 1.4 })}
      `, { label: 'A container marked Running while the app inside is frozen; waiting users get no answer' }),
    },
    {
      tag: 'Big idea',
      title: 'How a probe asks',
      body: `<p>You choose how the kubelet asks:</p>
             <ul><li><b>HTTP GET</b> a path, like <code>/healthz</code>: a status code from 200 to 399 means healthy.</li><li><b>TCP</b>: can it open a connection to a port?</li><li><b>exec</b>: run a command in the container; exit code 0 means healthy.</li><li><b>gRPC</b>: for apps that use the gRPC health check.</li></ul>`,
      key: 'A probe passes or fails; nothing in between.',
      scene: () => svg(`
        ${at(14, 96, robot({ color: C.sky }), { s: 1.15, d: .1 })}${pill(42, 180, 'kubelet', { bg: C.sky, size: 10.5, d: .2 })}
        ${[['HTTP GET /healthz', '200', C.sky], ['TCP connect :8080', 'opened', C.lilac], ['exec cat /tmp/healthy', 'exit 0', C.coral]].map(([q, a, c], i) => `
          ${arrow(76, 124, 104, 52 + i * 64, '#C8D1F0', .2 + i * .15, 2)}
          <g class="rise" style="--d:${.3 + i * .2}s"><rect x="108" y="${30 + i * 64}" width="240" height="44" rx="16" fill="#FFFFFF" stroke="#D5DCF7" stroke-width="1.6"/>
          <rect x="108" y="${30 + i * 64}" width="8" height="44" rx="4" fill="${c}"/></g>
          ${txt(124, 57 + i * 64, q, { size: 10.5, color: C.ink, anchor: 'start', d: .35 + i * .2 })}
          ${pill(286, 52 + i * 64, a, { bg: C.mint, size: 10.5, d: .6 + i * .2 })}${at(320, 41 + i * 64, check(), { d: .8 + i * .2 })}`).join('')}
        ${txt(228, 236, 'anything else = probe failed', { size: 10.5, color: C.coral, d: 1.4 })}
      `, { label: 'The kubelet asks three ways: HTTP GET /healthz returns 200, a TCP connection to port 8080 opens, a command exits with 0' }),
    },
    {
      tag: 'Big idea',
      title: 'Liveness: stuck? Restart it',
      body: `<p>A <b>[[liveness probe|liveness-probe]]</b> asks “are you still working?”. If it fails more times in a row than you allow, the kubelet <b>restarts the container</b>.</p>
             <p>In this example from the docs, the kubelet waits 3 seconds after the start, then asks <code>/healthz</code> on port 8080 every 3 seconds.</p>`,
      key: 'Liveness fails → the container is restarted.',
      scene: () => svg(`
        ${code(12, 16, 190, [['livenessProbe:  # shortened', '#FF9C8A'], ['  httpGet:', '#DCE2FF'], ['    path: /healthz', '#5BE3B5'], ['    port: 8080', '#5BE3B5'], ['  initialDelaySeconds: 3', '#FFD36B'], ['  periodSeconds: 3', '#FFD36B']], { size: 9.5, d: .1 })}
        ${[0, 1, 2].map((i) => `${at(226 + i * 40, 26, cross(), { d: .5 + i * .2 })}`).join('')}
        ${txt(278, 66, 'fails again and again', { size: 10.5, color: C.coral, d: 1 })}
        ${at(22, 168, container({ color: '#B8C2EA', w: 90 }), { d: .4 })}${at(56, 150, snow(C.steel3), { s: .9, d: .6 })}${txt(67, 222, 'stuck', { size: 10.5, color: C.muted, d: .6 })}
        <path d="M124 186 C 160 150, 200 150, 230 186" stroke="${C.sky}" stroke-width="2.6" fill="none" stroke-dasharray="5 4" class="dash"/>
        ${arrow(222, 176, 232, 188, C.sky, 1.1)}${pill(178, 144, 'restart', { bg: C.sky, size: 11, d: 1.1 })}
        ${at(246, 168, container({ color: C.mint, w: 90 }), { d: 1.3 })}${at(320, 150, check(), { s: .9, d: 1.5 })}
        ${pill(290, 230, 'RESTARTS: 1', { bg: C.ink, size: 10.5, d: 1.5 })}
      `, { label: 'A liveness probe on /healthz port 8080 fails three times, so a stuck container is restarted fresh and the restart count goes to 1' }),
    },
    {
      tag: 'Big idea',
      title: 'Readiness: not now, no traffic',
      body: `<p>A <b>[[readiness probe|readiness-probe]]</b> asks “can you take visitors right now?”. While it fails, the pod is taken off every matching <b>[[Service|k8s-service]]</b>, so no traffic reaches it.</p>
             <p>The container is <b>not</b> restarted. When the probe passes again, traffic comes back. Readiness probes keep running for the container’s whole life.</p>`,
      key: 'Readiness fails → traffic stops, nothing restarts.',
      scene: () => svg(`
        ${at(12, 112, crowd(4), { s: 1.05, d: .1 })}
        <g class="pop" style="--d:.2s"><rect x="92" y="100" width="76" height="48" rx="16" fill="${C.ink}"/></g>
        ${txt(130, 129, 'Service', { size: 12, color: '#fff', d: .25 })}
        ${flow('M72 124 H 90', { color: C.sky, dur: .8, dots: 1, delay: .6 })}
        ${flow('M170 116 C 195 100, 200 60, 220 56', { color: C.mint, dur: 1.2, dots: 2, delay: .8 })}
        ${flow('M170 132 C 195 148, 200 196, 220 200', { color: C.mint, dur: 1.2, dots: 2, delay: 1 })}
        <path d="M170 124 H 214" stroke="#C3CBEB" stroke-width="2.4" stroke-dasharray="4 5"/>${at(194, 113, cross(), { d: 1.1 })}
        ${at(222, 28, pod({ n: 1, colors: [C.mint], label: 'ready' }), { d: .4 })}
        ${at(222, 96, `<g opacity=".6">${pod({ n: 1, colors: [C.sun], label: 'not ready' })}</g>`, { d: .5 })}
        ${at(222, 172, pod({ n: 1, colors: [C.mint], label: 'ready' }), { d: .6 })}
        ${txt(130, 174, 'skips the pod that', { size: 10.5, color: C.ink2, d: 1.2 })}${txt(130, 189, 'is still warming up', { size: 10.5, color: C.ink2, d: 1.25 })}
      `, { label: 'Users send traffic to a Service, which sends it only to the two ready pods and skips the pod that is not ready' }),
    },
    {
      tag: 'Big idea',
      title: 'Startup: give slow apps time',
      body: `<p>Some apps take minutes to start. A <b>[[startup probe|startup-probe]]</b> runs only at the start. Until it passes once, the liveness and readiness probes <b>wait</b>, so a slow start isn’t mistaken for a freeze.</p>
             <p>In the docs’ example it may fail 30 times, 10 seconds apart: up to <b>300 seconds</b> to start. If it never passes, the container is killed and restarted.</p>`,
      key: 'Startup first; the other probes wait for it.',
      scene: () => svg(`
        ${txt(180, 34, '30 tries × 10 s = up to 300 s', { size: 13, color: C.ink, d: .1, head: true })}
        <g class="rise" style="--d:.2s"><rect x="20" y="56" width="320" height="30" rx="15" fill="#FFFFFF" stroke="#D5DCF7" stroke-width="1.6"/></g>
        <rect x="24" y="60" width="200" height="22" rx="11" fill="${C.lilac}" class="grow-x" style="--d:.4s"/>
        ${[...Array(9)].map((_, i) => `<circle cx="${42 + i * 22}" cy="71" r="4" fill="#fff" opacity=".7" class="fadein" style="--d:${.5 + i * .08}s"/>`).join('')}
        ${pill(270, 102, 'startup probe: trying…', { bg: C.lilac, size: 10.5, d: .7 })}
        ${at(30, 120, stopwatch(C.lilac), { s: 1.3, d: .5 })}
        <g class="rise" style="--d:.9s"><rect x="94" y="140" width="116" height="44" rx="16" fill="#FFFFFF" stroke="#D5DCF7" stroke-width="1.6"/><rect x="226" y="140" width="116" height="44" rx="16" fill="#FFFFFF" stroke="#D5DCF7" stroke-width="1.6"/></g>
        ${['liveness', 'readiness'].map((s, i) => `<g class="fadein" style="--d:${1 + i * .1}s"><rect x="${108 + i * 132}" y="153" width="5" height="18" rx="2" fill="${C.sun}"/><rect x="${117 + i * 132}" y="153" width="5" height="18" rx="2" fill="${C.sun}"/></g>${txt(132 + i * 132, 167, s, { size: 11, color: C.ink, anchor: 'start', d: 1 + i * .1 })}`).join('')}
        ${txt(218, 206, 'paused until startup passes once', { size: 10.5, color: C.muted, d: 1.2 })}
        ${pill(180, 236, 'never passes → killed, restarted', { bg: C.coral, size: 10.5, d: 1.4 })}
      `, { label: 'A startup probe progress bar allowing 30 tries 10 seconds apart; the liveness and readiness probes are paused until it passes' }),
    },
    {
      tag: 'Try it',
      title: 'The probe lab',
      body: `<p>Pick what is happening inside the app, then switch the <b>liveness probe</b> on or off. Watch the probe lights, the traffic and what the kubelet does.</p>`,
      key: 'Each probe has one job: wait, restart, or stop traffic.',
      mount(el) {
        let app = 'ok', live = true;
        const paint = widget(el, {
          view: '0 0 360 200', label: 'A pod with three probe lights, the traffic from a Service, and what Kubernetes does',
          controls: `${pills([['ok', 'Healthy'], ['start', 'Still starting'], ['warm', 'Busy warming up'], ['stuck', 'Stuck']], app, 'data-app')}
            ${pills([['1', 'Liveness probe on'], ['0', 'Liveness probe off']], '1', 'data-live')}`,
        }, (sv, ro) => {
          const S = app === 'start' ? 'wait' : 'pass';
          const L = !live ? 'off' : app === 'start' ? 'wait' : app === 'stuck' ? 'fail' : 'pass';
          const R = app === 'start' ? 'wait' : app === 'ok' ? 'pass' : 'fail';
          const traffic = R === 'pass';
          const restart = L === 'fail';
          const podCol = app === 'stuck' ? '#B8C2EA' : app === 'start' ? C.lilac : app === 'warm' ? C.sun : C.mint;
          let o = `<rect x="10" y="74" width="66" height="40" rx="14" fill="${C.ink}"/>${tx(43, 98, 'Service', { size: 11, color: '#fff' })}
            <path d="M78 94 H 146" stroke="${traffic ? C.mint : '#C3CBEB'}" stroke-width="${traffic ? 4 : 2.4}" stroke-linecap="round" ${traffic ? 'class="dash"' : 'stroke-dasharray="4 5"'}/>
            ${traffic ? '' : `<g transform="translate(101 83)">${cross()}</g>`}
            <rect x="150" y="46" width="96" height="96" rx="26" fill="#F4F2FF" stroke="${C.lilac}" stroke-width="2.2" stroke-dasharray="6 4"/>${tx(198, 64, 'pod', { size: 10.5, color: C.lilac })}
            <g transform="translate(166 76) scale(1)">${container({ color: podCol, w: 64 })}</g>
            ${app === 'stuck' ? `<g transform="translate(186 80) scale(1.1)">${snow(C.steel3)}</g>` : ''}
            ${restart ? `<rect x="156" y="148" width="84" height="22" rx="11" fill="${C.sky}"/>${tx(198, 163, 'restarting', { size: 10.5, color: '#fff' })}` : ''}`;
          [['startup', S], ['liveness', L], ['readiness', R]].forEach(([n, st], i) => { o += `<g transform="translate(250 ${14 + i * 48})">${light(n, st)}</g>`; });
          o += `<rect x="10" y="176" width="232" height="20" rx="10" fill="${traffic ? C.mint2 : C.coral2}"/>${tx(126, 190, traffic ? 'gets traffic' : 'no traffic', { size: 10.5, color: traffic ? '#0B6B54' : '#B5321E' })}`;
          sv.innerHTML = o;
          const msg = {
            ok: [good('All probes pass: the pod gets traffic'), ''],
            start: [note('Startup probe still trying. Liveness and readiness wait, so no traffic yet.'), ''],
            warm: [bad('Readiness fails: traffic stops'), note('Liveness passes, so no restart. Traffic returns once it’s ready.')],
            stuck: live ? [bad('Liveness fails: the kubelet restarts the container'), note('Readiness also fails, so no traffic meanwhile.')]
              : [bad('No liveness probe: it stays stuck'), note('Readiness keeps traffic away, but nothing restarts it.')],
          }[app];
          ro.innerHTML = msg.join('');
          press(el, app, 'data-app'); press(el, live ? '1' : '0', 'data-live');
        });
        el.onclick = (e) => {
          const a = e.target.closest('[data-app]'), l = e.target.closest('[data-live]');
          if (a) app = a.dataset.app;
          if (l) live = l.dataset.live === '1';
          if (a || l) paint();
        };
      },
    },
    {
      tag: 'Careful',
      title: 'A bad liveness probe makes things worse',
      body: `<p>Under heavy load, a healthy but busy app may answer slowly. A strict liveness probe then <b>restarts</b> it. Now fewer pods share the same load, they slow down too, and get restarted: a <b>cascading failure</b>.</p>
             <p>Make liveness check only for failures a restart really fixes, like a deadlock. If your app already crashes when it breaks, you may not need one.</p>`,
      key: 'Liveness = “restart fixes this”. Nothing more.',
      scene: () => svg(`
        ${at(14, 34, crowd(6), { s: 1.1, d: .1 })}${txt(60, 90, 'heavy load', { size: 10.5, color: C.ink2, d: .2 })}
        ${[0, 1, 2].map((i) => `${at(130 + i * 76, 30, gauge([.95, .97, .99][i]), { s: .9, d: .3 + i * .2 })}
          ${at(136 + i * 76, 90, pod({ n: 1, colors: [i === 0 ? '#B8C2EA' : C.sun], label: '' }), { s: .9, d: .4 + i * .2 })}`).join('')}
        ${pill(162, 162, 'restarting', { bg: C.sky, size: 10, d: .9 })}
        <g class="rise" style="--d:1.2s"><rect x="40" y="196" width="280" height="48" rx="16" fill="${C.coral2}"/></g>
        ${txt(180, 216, 'fewer pods → more load each', { size: 11.5, color: '#B5321E', d: 1.3 })}
        ${txt(180, 233, '→ more restarts', { size: 11, color: '#B5321E', d: 1.4 })}
      `, { label: 'Heavy load pushes three pods to the limit; one is restarted by its liveness probe, so the rest get even more load and restart too' }),
    },
    {
      tag: 'Recap',
      title: 'Three probes, three jobs',
      body: `<ul><li><b>Startup</b>: “finished starting?” The others wait for it. Never passes: killed and restarted.</li><li><b>Liveness</b>: “still working?” Fails: the container is <b>restarted</b>.</li><li><b>Readiness</b>: “ready for traffic?” Fails: <b>no traffic</b>, no restart.</li></ul>`,
      scene: () => svg(`
        ${list([
          { title: 'Startup probe', lines: ['others wait until it passes'], icon: stopwatch(C.lilac), color: C.lilac },
          { title: 'Liveness probe', lines: ['fails → container restarted'], icon: cross(), color: C.coral },
          { title: 'Readiness probe', lines: ['fails → no traffic, no restart'], icon: check(), color: C.mint },
        ], { x: 20, y: 28, w: 320, h: 58, gap: 12 })}
        ${pill(180, 238, 'all run by the kubelet', { bg: C.sky, size: 10.5, d: .9 })}
      `, { label: 'Recap cards: startup probe makes the others wait; liveness failure restarts the container; readiness failure stops traffic' }),
    },
  ],
  quiz: [
    { q: 'An app is loading a big cache and can’t answer requests for a minute. Which probe should fail?', options: ['Liveness, so the kubelet restarts it', 'Startup, so the container is killed', 'None: probes can’t see this', 'Readiness, so it gets no traffic for now'], answer: 3, why: 'It is healthy, just busy. The [[readiness probe|readiness-probe]] keeps traffic away without restarting it.' },
    { q: 'A liveness probe keeps failing. What does the kubelet do?', options: ['Restarts the container', 'Removes the pod from the Service only', 'Moves the pod to a new node', 'Waits until a person checks it'], answer: 0, why: 'A failing [[liveness probe|liveness-probe]] means “stuck”, so the kubelet restarts the container.' },
    { q: 'A Java app needs up to 4 minutes to start, but its liveness probe gives up after 30 seconds. What helps?', options: ['Remove the readiness probe', 'Run more replicas of the app', 'Add a startup probe with enough tries', 'Make the liveness period shorter'], answer: 2, why: 'Liveness and readiness wait until the [[startup probe|startup-probe]] passes, so a slow start isn’t treated as a freeze.' },
    { q: 'An HTTP probe gets the status code 503. What does it count as?', options: ['A pass, because the app answered', 'A failure', 'A pass, if it answered within the timeout', 'A pass on the second try'], answer: 1, why: 'Only codes from 200 to 399 count as success. Anything else is a failure.' },
  ],
  recap: 'The kubelet runs <b>probes</b>. A <b>startup probe</b> gives slow apps time; a failing <b>liveness probe</b> restarts the container; a failing <b>readiness probe</b> stops traffic without a restart. Use liveness only for failures a restart fixes.',
  sources: [
    { label: 'Kubernetes docs: Liveness, Readiness, and Startup Probes', url: 'https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/' },
    { label: 'Kubernetes docs: Configure Liveness, Readiness and Startup Probes', url: 'https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/' },
    { label: 'Kubernetes docs: Overview (self-healing)', url: 'https://kubernetes.io/docs/concepts/overview/' },
  ],
};
