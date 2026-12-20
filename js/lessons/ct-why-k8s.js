import { svg, at, C, server, person, nimbus, check, cross, flow, pill, txt, bubble, ground, clock } from '../art.js';
import { container, ship, helm, bell } from '../art2.js';
import { tone } from '../light.js';
import { tx, code, widget, good, bad, note, pills, press } from '../kit.js';

/** Open sea from y down, with a soft second swell. Drawn behind ships. */
const sea = (y) => `<g aria-hidden="true"><path d="M0 ${y} Q45 ${y - 6} 90 ${y} T180 ${y} T270 ${y} T360 ${y} V260 H0z" fill="#BCD0FF" data-flat=""/>
  <path d="M0 ${y + 16} Q45 ${y + 10} 90 ${y + 16} T180 ${y + 16} T270 ${y + 16} T360 ${y + 16} V260 H0z" fill="#A9C0FB" opacity=".75" data-flat=""/>
  <path d="M0 ${y} Q45 ${y - 6} 90 ${y} T180 ${y} T270 ${y} T360 ${y}" stroke="#fff" stroke-opacity=".9" stroke-width="1.6" fill="none"/></g>`;

/** Straight arrow with a head. */
const arrow = (x1, y1, x2, y2, c = C.ink2, d = 0, w = 2.6) => {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
  const bx = x2 - ux * 10, by = y2 - uy * 10;
  return `<g class="fadein" style="--d:${d}s"><path d="M${x1} ${y1} L${bx.toFixed(1)} ${by.toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>
    <path d="M${x2} ${y2} L${(bx - uy * 5.5).toFixed(1)} ${(by + ux * 5.5).toFixed(1)} L${(bx + uy * 5.5).toFixed(1)} ${(by - ux * 5.5).toFixed(1)}z" fill="${c}" data-flat=""/></g>`;
};

/** Home thermostat, ~70 x 70. */
const thermostat = (set) => `<rect width="70" height="70" rx="18" fill="#FFFFFF" stroke="#D5DCF7" stroke-width="1.6"/>
  <circle cx="35" cy="35" r="25" fill="none" stroke="${C.sky2}" stroke-width="6"/>
  <path d="M14.6 48.5 A25 25 0 1 1 55.4 48.5" fill="none" stroke="${C.coral}" stroke-width="6" stroke-linecap="round" stroke-dasharray="70 200"/>
  ${tx(35, 41, set, { size: 16, color: C.ink, weight: 800 })}`;

export default {
  id: 'ct-why-k8s',
  title: 'Why Kubernetes?',
  steps: [
    {
      tag: 'Story',
      title: 'From one ship to a fleet',
      body: `<p>On your laptop, one <code>docker run</code> starts one [[container]]. You watch it yourself.</p>
             <p>A real app might need <b>hundreds</b> of containers on <b>dozens of machines</b>, day and night. Think of a whole fleet of cargo ships. Somebody has to steer all of them.</p>`,
      key: 'One container is easy. A fleet needs a captain.',
      scene: () => svg(`${sea(150)}
        ${at(16, 108, ship({ cargo: [C.sky] }), { s: .85, d: .1 })}
        ${pill(66, 182, 'one container', { bg: C.sky, size: 10.5, d: .3 })}
        ${at(170, 122, ship({ cargo: [C.coral, C.mint, C.sun] }), { s: .6, d: .4 })}
        ${at(266, 122, ship({ cargo: [C.lilac, C.sky, C.coral] }), { s: .6, d: .55 })}
        ${at(200, 162, ship({ cargo: [C.mint, C.pink, C.sky] }), { s: .6, d: .7 })}
        ${at(288, 168, ship({ cargo: [C.sun, C.lilac, C.mint] }), { s: .55, d: .85 })}
        ${at(298, 104, cross(), { s: .8, d: 1.2 })}
        ${pill(240, 238, 'hundreds, on many machines', { bg: C.ink, size: 10.5, d: 1 })}
        ${at(14, 22, nimbus({ mood: 'worried' }), { s: .8, d: 1.1, anim: 'float' })}
        ${bubble(80, 16, ['who watches', 'all of these?'], { w: 112, tail: 'l', d: 1.3 })}
      `, { label: 'One small ship with one container on the left; a fleet of ships full of containers on the right, one with a problem' }),
    },
    {
      tag: 'Big idea',
      title: 'Jobs that never stop',
      body: `<p>Running many containers in production means work that never ends:</p>
             <ul><li>A container <b>crashes</b>: start another one.</li><li>A machine <b>dies</b>: move its containers somewhere else.</li><li>Traffic <b>grows</b>: add copies.</li></ul>
             <p>Doing this by hand means someone is always on call, even at 3 a.m.</p>`,
      key: 'If a container goes down, another one must start. Who does it?',
      scene: () => svg(`${ground(226)}
        ${at(118, 154, server(), { s: 1.05, d: .1 })}${at(202, 154, server({ off: true }), { s: 1.05, d: .2 })}${at(286, 154, server(), { s: 1.05, d: .3 })}
        ${at(110, 116, container({ color: C.sky, w: 60 }), { s: .75, d: .4 })}${at(130, 106, check(), { s: .8, d: 1.3 })}
        ${at(194, 116, container({ color: tone(C.steel3, 20), w: 60 }), { s: .75, d: .5 })}${at(214, 106, cross(), { s: .8, d: 1.1 })}
        ${at(278, 116, container({ color: C.coral, w: 60 }), { s: .75, d: .6 })}${at(298, 106, cross(), { s: .8, d: 1.2 })}
        ${pill(226, 88, 'machine died', { bg: C.ink2, size: 10, d: 1.1 })}${pill(310, 66, 'app crashed', { bg: C.coral, size: 10, d: 1.2 })}
        ${at(22, 158, person({ color: C.lilac }), { s: 1.25, d: .2 })}
        ${at(50, 120, bell({ color: C.sun }), { s: .9, d: .7 })}
        ${at(18, 22, clock(), { s: 1.4, d: .5 })}${txt(86, 44, '3 a.m.', { size: 15, color: C.ink, d: .6, head: true })}
        ${bubble(16, 70, ['again?!'], { w: 70, tail: 'bl', d: 1.4 })}
      `, { label: 'Three servers: one healthy, one dead, one with a crashed app; a tired person with a ringing alarm at 3 a.m.' }),
    },
    {
      tag: 'Big idea',
      title: 'Meet the helmsman',
      body: `<p><b>[[Kubernetes|kubernetes]]</b> is open-source software that runs containers across many machines for you and keeps them healthy. Google made it open source in 2014.</p>
             <p>The name comes from Greek and means <b>helmsman</b> or <b>pilot</b>: the person who steers the ship. People shorten it to <b>K8s</b>: K, then 8 letters, then s.</p>`,
      key: 'Kubernetes steers your containers. K8s = K + 8 letters + s.',
      scene: () => svg(`
        <circle cx="180" cy="86" r="66" fill="${C.sky2}" class="fadein" style="--d:0s"/>
        ${at(126, 32, helm(C.sky), { s: 2.45, d: .1 })}
        ${pill(70, 40, 'Greek: helmsman', { bg: C.lilac, size: 10.5, d: .6 })}${pill(296, 40, 'or pilot', { bg: C.lilac, size: 10.5, d: .7 })}
        <g class="rise" style="--d:.8s">
          <rect x="40" y="176" width="40" height="44" rx="10" fill="${C.sky}"/>${tx(60, 206, 'K', { size: 24, color: '#fff', weight: 800 })}
          ${'ubernete'.split('').map((ch, i) => `<rect x="${86 + i * 24}" y="176" width="20" height="44" rx="7" fill="#FFFFFF" stroke="#D5DCF7" stroke-width="1.4"/>${tx(96 + i * 24, 204, ch, { size: 15, color: C.muted, weight: 700 })}`).join('')}
          <rect x="280" y="176" width="40" height="44" rx="10" fill="${C.sky}"/>${tx(300, 206, 's', { size: 24, color: '#fff', weight: 800 })}
        </g>
        <path d="M88 230 v6 h186 v-6 M181 236 v6" stroke="${C.coral}" stroke-width="2" fill="none" stroke-linecap="round" class="fadein" style="--d:1.1s"/>
        ${pill(181, 248, '8 letters  →  K8s', { bg: C.coral, size: 10.5, d: 1.2 })}
      `, { label: 'A large ship’s wheel; the word Kubernetes spelled out, with the 8 middle letters bracketed to show why it is shortened to K8s' }),
    },
    {
      tag: 'Big idea',
      title: 'What you want vs what is',
      body: `<p>A home thermostat works like this: you set the <b>wanted</b> temperature, it checks the <b>actual</b> one, and switches the heater on or off until they match.</p>
             <p>Kubernetes does the same with apps. You tell it the <b>[[desired state|desired-state]]</b> (“3 copies of my web app”). It keeps checking the actual state and fixes any difference.</p>`,
      key: 'Kubernetes keeps moving the actual state toward the desired state.',
      scene: () => svg(`
        ${at(18, 18, thermostat('22°'), { d: .1 })}${txt(53, 106, 'thermostat', { size: 9.5, color: C.ink2, d: .2 })}
        ${pill(150, 42, 'want 22°', { bg: C.coral, size: 11, d: .3 })}${pill(150, 72, 'room is 19°', { bg: C.ink2, size: 11, d: .4 })}
        ${arrow(196, 57, 236, 57, C.ink2, .5)}
        ${pill(292, 57, 'heater on', { bg: C.sun, fg: C.ink, size: 11, d: .6 })}
        <path d="M20 128 H340" stroke="#D5DCF7" stroke-width="1.6" stroke-dasharray="4 6" class="fadein" style="--d:.7s"/>
        <g class="rise" style="--d:.8s"><rect x="18" y="148" width="70" height="88" rx="18" fill="#FFFFFF" stroke="#D5DCF7" stroke-width="1.6"/></g>
        ${at(31, 162, helm(C.sky), { s: 1, d: .9 })}${txt(53, 224, 'Kubernetes', { size: 9.5, color: C.ink2, d: 1 })}
        ${pill(150, 170, 'want 3 copies', { bg: C.sky, size: 11, d: 1 })}
        <g class="fadein" style="--d:1.1s">${[0, 1].map((i) => `<g transform="translate(${106 + i * 34} 190) scale(.72)">${container({ color: C.mint, w: 40 })}</g>`).join('')}</g>
        <rect x="174" y="189" width="29" height="25" rx="4" fill="#FFFFFF" fill-opacity=".5" stroke="${C.coral}" stroke-width="1.8" stroke-dasharray="4 3" class="fadein" style="--d:1.2s"/>
        ${txt(150, 232, 'running: 2', { size: 10.5, color: C.ink2, d: 1.2 })}
        ${arrow(196, 192, 236, 192, C.ink2, 1.3)}
        ${pill(292, 192, 'start 1 more', { bg: C.mint, size: 11, d: 1.4 })}
      `, { label: 'Top: a thermostat wants 22 degrees, the room is 19, so the heater goes on. Bottom: Kubernetes wants 3 copies, 2 are running, so it starts one more' }),
    },
    {
      tag: 'Try it',
      title: 'Break things, with and without',
      body: `<p>Your app needs <b>4 copies</b> spread over 3 machines. Pick who is in charge, then <b>crash a container</b> or <b>kill a machine</b>.</p>`,
      key: 'With Kubernetes, the fix happens without a person.',
      mount(el) {
        const st = { k8s: false, dead: false, copies: [] };
        const reset = () => { st.dead = false; st.copies = [[0, 'ok'], [0, 'ok'], [1, 'ok'], [2, 'ok']]; };
        reset();
        const cols = [C.sky, C.mint, C.lilac, C.sun];
        const paint = widget(el, {
          view: '0 0 360 200', label: 'Three machines carrying four copies of an app; events break them and Kubernetes may repair them',
          controls: `${pills([['0', 'No one in charge'], ['1', 'Kubernetes']], '0', 'data-m')}
            <div class="w-row"><button class="w-pill" data-e="crash">Crash a container</button><button class="w-pill" data-e="kill">Kill machine 1</button><button class="w-pill" data-e="reset">Reset</button></div>`,
        }, (sv, ro) => {
          const running = st.copies.filter(([, s]) => s !== 'down').length;
          let o = `<path d="M0 150 Q45 144 90 150 T180 150 T270 150 T360 150 V200 H0z" fill="#BCD0FF"/>`;
          [0, 1, 2].forEach((n) => {
            const x = 14 + n * 116, dead = st.dead && n === 0;
            o += `<g transform="translate(${x} 104) scale(.88)" opacity="${dead ? .35 : 1}">${ship({ cargo: [], color: dead ? C.muted : C.steel2 })}</g>`;
            o += tx(x + 53, 188, `machine ${n + 1}`, { size: 10.5, color: dead ? C.coral : C.ink2 });
            if (dead) o += `<g transform="translate(${x + 42} 112)">${cross()}</g>`;
            st.copies.forEach(([cn, s], i) => {
              if (cn !== n) return;
              const k = st.copies.slice(0, i).filter(([m]) => m === n).length;
              const cx = x + 8 + k * 32, cy = 100;
              const col = s === 'down' ? '#C3CBEB' : cols[i];
              o += `<g transform="translate(${cx} ${cy}) scale(.5)">${container({ color: col, w: 58 })}</g>`;
              if (s === 'down') o += `<g transform="translate(${cx + 5} ${cy - 22}) scale(.75)">${cross()}</g>`;
              if (s === 'new' || s === 'restarted') o += `<rect x="${cx - 2}" y="${cy - 18}" width="32" height="14" rx="7" fill="${C.mint}"/>${tx(cx + 14, cy - 8, s === 'new' ? 'new' : 'again', { size: 9.5, color: '#fff' })}`;
            });
          });
          o += `<rect x="14" y="10" width="332" height="34" rx="17" fill="#FFFFFF" stroke="#D5DCF7" stroke-width="1.4"/>
            ${tx(30, 32, 'wanted: 4 copies', { size: 11.5, anchor: 'start', color: C.ink2 })}
            <rect x="214" y="16" width="124" height="22" rx="11" fill="${running === 4 ? C.mint : C.coral}"/>${tx(276, 31, `running: ${running}`, { size: 11.5, color: '#fff', weight: 800 })}`;
          sv.innerHTML = o;
          const changed = st.dead || st.copies.some(([, s]) => s !== 'ok');
          if (!changed) ro.innerHTML = note('All 4 copies are running. Now break something.');
          else if (running === 4) ro.innerHTML = good('Kubernetes noticed and fixed it: still 4 copies running');
          else ro.innerHTML = bad(`Only ${running} of 4 running`) + note('until a person wakes up and fixes it');
          press(el, st.k8s ? '1' : '0', 'data-m');
        });
        el.onclick = (e) => {
          const m = e.target.closest('[data-m]'), ev = e.target.closest('[data-e]');
          if (m) { st.k8s = m.dataset.m === '1'; reset(); paint(); return; }
          if (!ev) return;
          const a = ev.dataset.e;
          if (a === 'reset') reset();
          if (a === 'crash') {
            const c = st.copies.find(([n, s]) => s === 'ok' && !(st.dead && n === 0));
            if (c) c[1] = st.k8s ? 'restarted' : 'down';
          }
          if (a === 'kill' && !st.dead) {
            st.dead = true;
            st.copies.forEach((c) => {
              if (c[0] !== 0) return;
              if (st.k8s) {
                const load = [1, 2].map((n) => [n, st.copies.filter(([m]) => m === n).length]).sort((p, q) => p[1] - q[1]);
                c[0] = load[0][0]; c[1] = 'new';
              } else c[1] = 'down';
            });
          }
          paint();
        };
      },
    },
    {
      tag: 'Fact',
      title: 'You describe, it does',
      body: `<p>You don’t give Kubernetes a list of steps. You write down <b>what you want</b>, usually in a [[YAML|yaml]] file, and hand it over.</p>
             <p>Small control programs inside Kubernetes keep comparing that wish with reality and act on any difference. This style is called <b>[[declarative|declarative]]</b>.</p>`,
      key: 'Write down the result you want, not the steps to get there.',
      scene: () => svg(`
        ${code(14, 42, 178, [['kind: Deployment', '#9FB2FF'], ['spec:', '#DCE2FF'], ['  replicas: 3', '#FFD36B'], ['  template:', '#DCE2FF'], ['    containers:', '#DCE2FF'], ['    - image: nginx:1.14.2', '#5BE3B5']], { size: 10, d: .1 })}
        ${txt(103, 28, 'what you want (shortened)', { size: 11, color: C.ink2, d: .2 })}
        ${flow('M196 104 C 222 104, 226 86, 250 86', { color: C.sky, dur: 1.4, dots: 2, delay: .5 })}
        <circle cx="290" cy="82" r="40" fill="${C.sky2}" class="fadein" style="--d:.4s"/>
        ${at(262, 54, helm(C.sky), { s: 1.3, d: .5 })}
        ${txt(290, 140, 'Kubernetes', { size: 11, color: C.ink2, d: .6 })}
        ${[0, 1, 2].map((i) => at(214 + i * 48, 176, container({ color: C.mint, w: 46 }), { s: .9, d: 1 + i * .15 })).join('')}
        ${flow('M290 148 V 172', { color: C.mint, dur: 1, dots: 1, delay: .9 })}
        ${txt(262, 222, 'what you get: 3 nginx copies', { size: 11, color: C.ink2, d: 1.4 })}
        ${pill(103, 186, 'no step-by-step list', { bg: C.ink, size: 10, d: 1.2 })}
      `, { label: 'A short YAML file asking for 3 replicas of nginx flows into a ship’s wheel, which produces three nginx containers' }),
    },
    {
      tag: 'Careful',
      title: 'What Kubernetes is not',
      body: `<p>Kubernetes <b>runs</b> containers. It does not <b>build</b> your app or turn source code into images. Your build pipeline still does that.</p>
             <p>It also doesn’t come with a built-in database, message queue or logging system. Those can run <i>on</i> Kubernetes, but you pick and set them up.</p>`,
      key: 'It runs and heals containers. Building and choosing tools is still your job.',
      scene: () => svg(`
        <g class="rise" style="--d:.1s"><rect x="14" y="20" width="160" height="220" rx="18" fill="#FFFFFF" stroke="#D5DCF7" stroke-width="1.6"/><path d="M14 38 a18 18 0 0 1 18 -18 h124 a18 18 0 0 1 18 18 v10 h-160z" fill="${C.mint}"/></g>
        ${txt(94, 41, 'Kubernetes does', { size: 12, color: '#fff', d: .15 })}
        <g class="rise" style="--d:.35s"><rect x="186" y="20" width="160" height="220" rx="18" fill="#FFFFFF" stroke="#D5DCF7" stroke-width="1.6"/><path d="M186 38 a18 18 0 0 1 18 -18 h124 a18 18 0 0 1 18 18 v10 h-160z" fill="${C.coral}"/></g>
        ${txt(266, 41, 'not its job', { size: 12, color: '#fff', d: .4 })}
        ${['run containers', 'restart crashes', 'add copies', 'spread the load'].map((s, i) => `${at(28, 66 + i * 42, check(), { s: .85, d: .5 + i * .15 })}${txt(54, 82 + i * 42, s, { size: 11, color: C.ink2, anchor: 'start', d: .5 + i * .15 })}`).join('')}
        ${['build your image', 'turn code into apps', 'built-in database', 'pick your logging'].map((s, i) => `${at(200, 66 + i * 42, cross(), { s: .85, d: .7 + i * .15 })}${txt(226, 82 + i * 42, s, { size: 11, color: C.ink2, anchor: 'start', d: .7 + i * .15 })}`).join('')}
      `, { label: 'Two lists. Kubernetes does: run containers, restart crashes, add copies, spread the load over machines. Not its job: build images, turn code into apps, provide a database, choose logging' }),
    },
    {
      tag: 'Recap',
      title: 'A captain for the fleet',
      body: `<ul><li>Many containers on many machines need constant care.</li><li><b>Kubernetes</b> (K8s, “helmsman”) does that care for you.</li><li>You give it the <b>desired state</b>; it keeps the <b>actual state</b> matching.</li><li>That is how it <b>heals itself</b>: crashed or lost containers are replaced.</li></ul>`,
      scene: () => svg(`${sea(184)}
        <circle cx="180" cy="74" r="52" fill="#FFFFFF" opacity=".7" class="fadein" style="--d:0s"/>
        ${at(144, 38, helm(C.sky), { s: 1.65, d: .1 })}
        ${at(20, 150, ship({ cargo: [C.sky, C.mint, C.coral] }), { s: .7, d: .3 })}
        ${at(134, 158, ship({ cargo: [C.lilac, C.sun, C.sky] }), { s: .78, d: .45 })}
        ${at(258, 150, ship({ cargo: [C.mint, C.pink, C.lilac] }), { s: .7, d: .6 })}
                ${flow('M150 92 C 100 100, 70 120, 62 146', { color: C.sky, dur: 1.6, dots: 1, delay: .8 })}
        ${flow('M180 128 V 156', { color: C.sky, dur: 1.2, dots: 1, delay: 1 })}
        ${flow('M210 92 C 260 100, 290 120, 300 146', { color: C.sky, dur: 1.6, dots: 1, delay: 1.2 })}
        ${pill(64, 34, 'desired state', { bg: C.sky, size: 10.5, d: 1.1 })}${pill(298, 34, 'self-healing', { bg: C.mint, size: 10.5, d: 1.3 })}
      `, { label: 'Recap: a ship’s wheel above a calm fleet of three container ships, linked by steady flows' }),
    },
  ],
  quiz: [
    { q: 'You told Kubernetes you want 5 copies of an app. One machine dies and takes 2 copies with it. What does Kubernetes do?', options: ['Waits for you to restart the 2 lost copies', 'Lowers its target to 3 to match what is left', 'Starts 2 new copies on healthy machines', 'Shuts down the other 3 to stay consistent'], answer: 2, why: 'The [[desired state|desired-state]] is still 5. Kubernetes sees only 3 running and starts 2 more elsewhere.' },
    { q: 'What does “K8s” mean?', options: ['Kubernetes: K, 8 letters, s', 'Kubernetes version 8', 'A cluster of eight machines', 'The eight core parts of Kubernetes'], answer: 0, why: 'There are 8 letters between the K and the s, so Kubernetes is shortened to K8s.' },
    { q: 'Which is a <b>declarative</b> instruction?', options: ['“Log in to machine 2, then run docker run twice”', '“Restart the app on every machine at 9 a.m.”', '“Copy the image to each server, one by one”', '“Keep 3 copies of the web app running”'], answer: 3, why: 'A [[declarative|declarative]] instruction says the result you want. Kubernetes works out the steps.' },
    { q: 'Your team wants Kubernetes to turn their source code into a container image. What’s true?', options: ['Kubernetes builds an image whenever you apply source code', 'Kubernetes runs images; other tools build them', 'Kubernetes needs source code and can’t run ready-made images', 'Kubernetes refuses images that were built somewhere else'], answer: 1, why: 'Kubernetes does not build your application. A build pipeline makes the image; Kubernetes runs it.' },
  ],
  recap: '<b>Kubernetes</b> (K8s, Greek for <b>helmsman</b>) runs containers on many machines. You give it a <b>desired state</b>, and it keeps the actual state matching, replacing anything that fails (<b>self-healing</b>).',
  sources: [
    { label: 'Kubernetes docs: Overview (what Kubernetes is and is not)', url: 'https://kubernetes.io/docs/concepts/overview/' },
    { label: 'Kubernetes docs: Controllers (the thermostat and control loops)', url: 'https://kubernetes.io/docs/concepts/architecture/controller/' },
    { label: 'Kubernetes docs: Deployments', url: 'https://kubernetes.io/docs/concepts/workloads/controllers/deployment/' },
  ],
};
