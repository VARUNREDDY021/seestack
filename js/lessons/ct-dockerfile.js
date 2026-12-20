import { svg, at, C, esc, person, check, cross, warn, flow, pill, txt, bubble, nimbus, laptop, lock, gear, panel } from '../art.js';
import { terminal, container, robot, doc, folder, shield } from '../art2.js';
import { tone } from '../light.js';
import { tx, widget, good, note, code } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';

// The Dockerfile from Docker's "Write your first Dockerfile" guide.
const DF = ['FROM node:22', 'WORKDIR /usr/local/app', 'COPY backend ./', 'RUN npm ci', 'EXPOSE 3000', 'CMD ["node", "src/index.js"]'];
const KW = { FROM: '#8FB0FF', WORKDIR: '#C9B8FF', COPY: '#5BE3B5', RUN: '#FFC23D', EXPOSE: '#FF9CC2', CMD: '#FF9C8A' };

/** One Dockerfile line, keyword coloured. */
const dfLine = (x, y, s, size = 10.5, dim = false) => {
  const [k, ...rest] = s.split(' ');
  return `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" ${MONO} opacity="${dim ? .35 : 1}" xml:space="preserve"><tspan fill="${KW[k]}" font-weight="800">${k}</tspan><tspan fill="#DCE2FF"> ${esc(rest.join(' '))}</tspan></text>`;
};

/** Flat slab with a light top edge, w x 22. */
const slab = (w, label, color, fg = '#fff') => `<path d="M8 0 H${w + 8} L${w} 8 H0z" fill="${tone(color, 14)}"/><rect y="8" width="${w}" height="20" rx="3" fill="${color}"/><path d="M${w} 8 L${w + 8} 0 V20 L${w} 28z" fill="${tone(color, -16)}"/>
  <text x="${w / 2}" y="22" text-anchor="middle" font-size="10.5" font-weight="800" fill="${fg}" font-family="DM Sans, sans-serif">${esc(label)}</text>`;

// Build steps for the Try it widget: [Dockerfile line, what it adds, colour, build output line or null]
const BUILD = [
  [0, 'Node.js 22 base', C.sky, '[1/4] FROM docker.io/library/node:22'],
  [1, 'app folder', C.lilac, '[2/4] WORKDIR /usr/local/app'],
  [2, 'your backend code', C.mint, '[3/4] COPY backend ./'],
  [3, 'installed packages', '#E0A21E', '[4/4] RUN npm ci'],
  [4, 'note: port 3000', C.pink, null],
  [5, 'start command', C.coral, null],
];

export default {
  id: 'ct-dockerfile',
  title: 'Writing a Dockerfile',
  steps: [
    {
      tag: 'Story',
      title: 'A recipe the computer follows',
      body: `<p>Setting up an app often means a list of steps: install this version, run that, then start it. Every person follows the list a little differently, and some get it wrong.</p>
             <p>A <b>[[Dockerfile|dockerfile]]</b> turns that list into a file the computer follows <b>the same way every time</b>. The result is an [[image|container-image]].</p>`,
      key: 'Write the steps once; Docker follows them exactly.',
      scene: () => svg(`
        <g class="rise" style="--d:.05s"><rect x="12" y="14" width="160" height="232" rx="18" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/></g>
        ${tx(92, 36, 'steps on paper', { size: 11.5, weight: 800 })}
        ${at(72, 46, doc({ lines: 4, accent: C.muted }), { d: .2 })}
        ${[[C.sky, check()], [C.pink, cross()], [C.sun, `<g transform="translate(-2 -2)">${warn()}</g>`]].map(([col, mark], i) => `${at(22 + i * 50, 132, person({ color: col }), { s: .9, d: .4 + i * .12 })}${at(40 + i * 50, 196, mark, { s: .8, d: .8 + i * .12 })}`).join('')}
        ${txt(92, 234, 'three different results', { size: 10.5, color: '#B5321E', d: 1.1 })}
        <g class="rise" style="--d:.3s"><rect x="188" y="14" width="160" height="232" rx="18" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/></g>
        ${tx(268, 36, 'a Dockerfile', { size: 11.5, weight: 800 })}
        ${at(208, 50, robot({ color: C.sky }), { s: .9, d: .5 })}
        ${at(264, 50, doc({ lines: 4, accent: C.sky, label: 'Dockerfile' }), { s: 1.2, d: .6 })}
        ${[0, 1, 2].map((i) => `${at(206 + i * 46, 150, container({ color: C.sky, w: 38 }), { d: .9 + i * .12 })}${at(220 + i * 46, 194, check(), { s: .8, d: 1.1 + i * .12 })}`).join('')}
        ${txt(268, 234, 'the same every time', { size: 10.5, color: '#0B7A60', d: 1.3 })}
      `, { label: 'Left: three people follow setup steps on paper and get three different results. Right: a robot follows a Dockerfile and makes three identical images' }),
    },
    {
      tag: 'Big idea',
      title: 'What a Dockerfile looks like',
      body: `<p>A Dockerfile is a plain text file named exactly <code>Dockerfile</code>, with no extension. Each line starts with an <b>instruction</b> in capitals, then its details.</p>
             <p>Docker runs the lines <b>from top to bottom</b>. The result is an image. This one, from Docker’s guide, packs a small to-do app.</p>`,
      key: 'Instructions in capitals, run top to bottom.',
      scene: () => svg(`
        <g class="rise" style="--d:.1s"><rect x="12" y="20" width="226" height="150" rx="16" fill="${C.ink}"/></g>
        ${tx(26, 40, 'Dockerfile', { size: 10.5, anchor: 'start', color: '#A9B2E6' })}
        ${DF.map((l, i) => `<g class="fadein" style="--d:${(.3 + i * .15).toFixed(2)}s">${dfLine(26, 64 + i * 18, l, 10.5)}</g>`).join('')}
        ${flow('M246 94 C 268 94, 272 120, 290 132', { color: C.sky, dur: 1.2, dots: 2, delay: 1.3 })}
        ${[0, 1, 2, 3].map((i) => at(262, 196 - i * 22, slab(78, '', [C.sky, C.lilac, C.mint, '#E0A21E'][i]), { anim: 'rise', d: 1.4 + i * .12 })).join('')}
        ${pill(301, 236, 'image', { bg: C.ink, size: 11.5, d: 1.9 })}
        <path d="M228 64 V 160" stroke="#5BE3B5" stroke-width="2" stroke-linecap="round" class="fadein" style="--d:1.2s"/>
        ${txt(125, 194, 'top to bottom', { size: 11, color: C.ink2, d: 1.2 })}
        ${txt(125, 212, 'one instruction per line', { size: 10.5, color: C.muted, d: 1.3 })}
      `, { label: 'A six-line Dockerfile: FROM node:22, WORKDIR /usr/local/app, COPY backend ./, RUN npm ci, EXPOSE 3000, CMD node src/index.js. It is read top to bottom and builds an image' }),
    },
    {
      tag: 'Big idea',
      title: 'FROM and WORKDIR',
      body: `<p><code>FROM node:22</code> picks the <b>[[base image|base-image]]</b> to build on. Every Dockerfile starts with one. <code>node:22</code> already has Node.js 22 installed, so you don’t have to.</p>
             <p><code>WORKDIR /usr/local/app</code> picks the folder <b>inside the image</b> that later lines work in. Docker creates it if it’s missing.</p>`,
      key: 'FROM: start here. WORKDIR: work in this folder.',
      scene: () => svg(`
        ${code(12, 16, 214, [['FROM node:22', '#8FB0FF'], ['WORKDIR /usr/local/app', '#C9B8FF']], { size: 11.5, d: .1 })}
        <g class="pop" style="--d:.3s"><ellipse cx="180" cy="214" rx="150" ry="22" fill="${C.sky2}"/></g>
        ${at(70, 168, slab(210, 'base image: node:22 (has Node.js)', C.sky), { d: .5 })}
        ${at(150, 110, folder({ color: C.lilac }), { s: 1.1, d: .9 })}
        <text x="176" y="102" text-anchor="middle" font-size="11" font-weight="800" fill="#5638C9" ${MONO} class="fadein" style="--d:1s">/usr/local/app</text>
        <path d="M176 154 V 168" stroke="${C.lilac}" stroke-width="2" stroke-dasharray="3 3" class="fadein" style="--d:1s"/>
        ${pill(276, 132, 'created for you', { bg: C.lilac, size: 10.5, d: 1.2 })}
        ${pill(66, 136, 'start here', { bg: C.sky, size: 10.5, d: .7 })}
      `, { label: 'Code: FROM node:22 and WORKDIR /usr/local/app. Picture: a base image slab with Node.js, and on top a folder /usr/local/app that is created for you' }),
    },
    {
      tag: 'Big idea',
      title: 'COPY and RUN',
      body: `<p><code>COPY backend ./</code> copies files from your project into the image. The first path is on your computer, the second is inside the image (<code>./</code> means the WORKDIR folder).</p>
             <p><code>RUN npm ci</code> runs a command <b>while building</b>, here installing the app’s packages. What it produces is saved in the image.</p>`,
      key: 'COPY brings files in. RUN does work during the build.',
      scene: () => svg(`
        ${at(18, 60, laptop(), { s: 1.2, d: .1 })}
        ${at(42, 70, folder({ color: C.mint }), { s: .78, d: .3 })}
        ${txt(66, 140, 'your backend/ folder', { size: 10.5, color: C.ink2, d: .3 })}
        ${flow('M116 84 C 160 84, 180 110, 214 116', { color: C.mint, dur: 1.2, dots: 2, delay: .6 })}
        ${pill(160, 72, 'COPY', { bg: '#12997B', size: 11, d: .5 })}
        <g class="rise" style="--d:.2s"><rect x="210" y="20" width="138" height="220" rx="18" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/></g>
        ${tx(279, 42, 'inside the image', { size: 11, weight: 800 })}
        ${at(220, 196, slab(110, 'node:22', C.sky), { d: .3 })}
        ${at(220, 166, slab(110, 'your code', C.mint), { d: .9 })}
        ${at(220, 136, slab(110, 'packages', '#E0A21E'), { d: 1.5 })}
        ${at(256, 66, gear(C.ink2), { s: 1.1, d: 1.2 })}
        ${pill(279, 116, 'RUN npm ci', { bg: '#E0A21E', size: 10.5, d: 1.3 })}
        ${code(18, 168, 180, [['COPY backend ./', '#5BE3B5'], ['RUN npm ci', '#FFC23D']], { size: 11, d: .4 })}
      `, { label: 'COPY moves the backend folder from your laptop into the image. RUN npm ci runs during the build and adds installed packages on top' }),
    },
    {
      tag: 'Big idea',
      title: 'RUN happens once. CMD happens every start.',
      body: `<p><code>CMD ["node", "src/index.js"]</code> sets the <b>default command</b> a container runs when it starts. The image only remembers what the command is.</p>
             <p><code>RUN</code> happens <b>once, at build time</b>. <code>CMD</code> happens <b>every time</b> a container starts. (<code>EXPOSE 3000</code> only notes the app’s [[port]]; it doesn’t open it.)</p>`,
      key: 'RUN: at build time. CMD: at each start.',
      scene: () => svg(`
        <g class="rise" style="--d:.1s"><rect x="12" y="20" width="120" height="216" rx="18" fill="${C.sun2}" stroke="#E0A21E" stroke-width="1.8"/></g>
        ${tx(72, 44, 'build time', { size: 12, weight: 800, color: '#8A5A00' })}
        ${at(54, 62, gear('#E0A21E'), { s: 1.2, d: .3 })}
        ${pill(72, 124, 'RUN npm ci', { bg: '#E0A21E', size: 10.5, d: .4 })}
        ${txt(72, 156, 'once', { size: 14, color: '#8A5A00', head: true, d: .5 })}
        ${at(36, 172, slab(66, 'image', C.sky), { d: .6 })}
        ${flow('M136 128 L 160 128', { color: C.sky, dur: 1, dots: 1, delay: .8, r: 3.4 })}
        <g class="rise" style="--d:.4s"><rect x="164" y="20" width="184" height="216" rx="18" fill="${C.coral2}" stroke="${C.coral}" stroke-width="1.8"/></g>
        ${tx(256, 44, 'each start', { size: 12, weight: 800, color: '#B5321E' })}
        ${[0, 1, 2].map((i) => `${at(178, 62 + i * 50, container({ color: [C.sky, C.mint, C.lilac][i], w: 52 }), { d: .7 + i * .2 })}
          <text x="240" y="${84 + i * 50}" font-size="10" font-weight="700" fill="${C.ink}" ${MONO} class="fadein" style="--d:${(.8 + i * .2).toFixed(2)}s">node src/index.js</text>`).join('')}
        ${pill(256, 222, 'CMD', { bg: C.coral, size: 11, d: 1.4 })}
      `, { label: 'Build time: RUN npm ci happens once and makes the image. Each start: three containers each run the CMD, node src/index.js' }),
    },
    {
      tag: 'Try it',
      title: 'Build it step by step',
      body: `<p>Tap <b>Next line</b> to let Docker follow the Dockerfile, one instruction at a time. Watch the image grow. Then start a container from it.</p>`,
      key: 'FROM, WORKDIR, COPY and RUN add files. EXPOSE and CMD only add settings.',
      mount(el) {
        let k = 0, ran = false;
        const paint = widget(el, {
          view: '0 0 360 204', label: 'A Dockerfile on the left with the current line highlighted, and the image it builds on the right',
          controls: `<div class="w-row"><button class="w-pill" data-a="next">Next line</button><button class="w-pill" data-a="run">Start a container</button><button class="w-pill" data-a="reset">Start over</button></div>`,
        }, (sv, ro) => {
          let o = `<rect x="6" y="6" width="196" height="192" rx="14" fill="${C.ink}"/>${tx(18, 26, 'Dockerfile', { size: 10.5, anchor: 'start', color: '#A9B2E6' })}`;
          DF.forEach((l, i) => {
            const y = 52 + i * 24;
            if (i === k - 1) o += `<rect x="10" y="${y - 15}" width="188" height="22" rx="6" fill="#39407A"/><path d="M12 ${y - 12} V ${y + 4}" stroke="#5BE3B5" stroke-width="3" stroke-linecap="round"/>`;
            o += dfLine(18, y, l, 10.5, i >= k);
          });
          // image being built
          o += `<rect x="212" y="6" width="142" height="192" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>${tx(283, 26, k ? 'your image' : 'no image yet', { size: 11, weight: 800, color: k ? C.ink : C.muted })}`;
          const files = BUILD.slice(0, Math.min(k, 4)), sets = BUILD.slice(4, Math.max(4, k));
          files.forEach(([, label, col], i) => {
            o += `<rect x="222" y="${164 - i * 27}" width="122" height="24" rx="8" fill="${col}"/><path d="M228 ${165.5 - i * 27} H338" stroke="#fff" stroke-opacity=".45" stroke-width="1.2"/>${tx(283, 180 - i * 27, label, { size: 10.5, color: '#fff' })}`;
          });
          sets.forEach(([, label, col], i) => {
            o += `<rect x="222" y="${34 + i * 23}" width="122" height="20" rx="10" fill="#fff" stroke="${col}" stroke-width="1.8" stroke-dasharray="4 3"/>${tx(283, 48 + i * 23, label, { size: 10.5, color: C.ink2 })}`;
          });
          if (ran) o += `<rect x="222" y="32" width="122" height="46" rx="10" fill="${C.mint2}" stroke="${C.mint}" stroke-width="1.8"/>${tx(283, 52, 'container running:', { size: 10.5, color: '#0B6B54' })}<text x="283" y="70" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0B6B54" ${MONO}>node src/index.js</text>`;
          sv.innerHTML = o;
          if (ran) ro.innerHTML = good('Container started: it ran the CMD') + note('RUN did not run again');
          else if (!k) ro.innerHTML = note('Tap Next line to start the build');
          else {
            const [, label, , out] = BUILD[k - 1];
            ro.innerHTML = out ? good(`Build output: ${out}`) + note(`Adds ${label}`) : note(`${DF[k - 1].split(' ')[0]} adds a setting, not files: no build step number`);
          }
        });
        el.onclick = (e) => {
          const a = e.target.closest('[data-a]');
          if (!a) return;
          if (a.dataset.a === 'next') { if (k < DF.length) k++; ran = false; }
          if (a.dataset.a === 'reset') { k = 0; ran = false; }
          if (a.dataset.a === 'run') {
            if (k < DF.length) { paint(); el.querySelector('.w-readout').innerHTML = note('Finish the build first: the image needs its CMD'); return; }
            ran = true;
          }
          paint();
        };
      },
    },
    {
      tag: 'Fact',
      title: 'docker build -t todo-app .',
      body: `<p>Run this in the folder that holds the Dockerfile. <code>-t todo-app</code> gives the image a name (tag). With no version given, Docker adds <code>latest</code>, so it’s <code>todo-app:latest</code>.</p>
             <p>The final <code>.</code> is the <b>[[build context|build-context]]</b>: the folder whose files Docker may use. <code>.</code> means “this folder”. The output below is shortened: Docker prints more lines, with timings.</p>`,
      key: '-t names it. The dot says which folder to send.',
      scene: () => svg(`
        ${at(12, 12, terminal(['$ docker build -t todo-app .', ['[+] Building 45.3s (9/9) FINISHED', '#A9B2E6'], ['=> [1/4] FROM docker.io/library/node:22', '#8FB0FF'], ['=> [2/4] WORKDIR /usr/local/app', '#C9B8FF'], ['=> [3/4] COPY backend ./', '#5BE3B5'], ['=> [4/4] RUN npm ci', '#FFC23D'], ['=> => naming to docker.io/library/todo-app:latest', '#DCE2FF']], { w: 336, h: 152, size: 10, cursor: false, title: 'terminal · output shortened' }), { anim: 'rise' })}
        ${[['-t todo-app', 'name it', C.sky, 70], ['. (dot)', 'this folder', '#12997B', 190], [':latest', 'added for you', C.lilac, 296]].map(([a, b, col, x], i) => `
          ${pill(x, 190, a, { bg: col, size: 12, d: 1.6 + i * .2 })}${txt(x, 224, b, { size: 10.5, color: C.ink2, d: 1.7 + i * .2 })}`).join('')}
      `, { label: 'Terminal: docker build -t todo-app . runs steps 1 to 4, FROM, WORKDIR, COPY and RUN, and names the image todo-app:latest' }),
    },
    {
      tag: 'Careful',
      title: 'Keep secrets out of the build',
      body: `<p>Docker sends <b>everything</b> in the build context to the builder, used or not. A secret file such as <code>.env</code> is one careless <code>COPY</code> away from ending up inside the image.</p>
             <p>A <code>.dockerignore</code> file lists what to leave out, like <code>.gitignore</code> does for Git. Note: a plain name like <code>node_modules</code> matches only at the top folder; <code>**/node_modules</code> matches at any depth.</p>`,
      key: 'List what to leave out in .dockerignore.',
      scene: () => svg(`
        <g class="rise" style="--d:.1s"><rect x="12" y="20" width="150" height="220" rx="18" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/></g>
        ${tx(87, 42, 'project folder', { size: 11, weight: 800 })}
        ${[['Dockerfile', C.sky, true], ['backend/', C.mint, true], ['node_modules/', C.muted, false], ['.env (secret)', C.coral, false]].map(([l, col, ok], i) => `
          <g class="fadein" style="--d:${(.3 + i * .12).toFixed(2)}s"><rect x="24" y="${56 + i * 44}" width="126" height="34" rx="10" fill="${ok ? '#F4F6FF' : C.coral2}"/>
          <rect x="32" y="${65 + i * 44}" width="14" height="16" rx="3" fill="${col}"/>
          <text x="54" y="${77 + i * 44}" font-size="10.5" font-weight="700" fill="${C.ink}" ${MONO}>${esc(l)}</text></g>`).join('')}
        ${at(176, 92, shield(C.mint), { s: 1.1, d: .8 })}
        ${code(214, 34, 134, [['.dockerignore', '#A9B2E6'], ['**/node_modules', '#DCE2FF'], ['.env', '#DCE2FF']], { size: 10.5, d: .9 })}
        ${flow('M150 73 C 200 73, 230 170, 268 186', { color: C.mint, dur: 1.4, dots: 1, delay: 1.2, r: 3.4 })}
        ${flow('M150 117 C 196 117, 226 178, 268 192', { color: C.mint, dur: 1.4, dots: 1, delay: 1.4, r: 3.4 })}
        ${at(154, 164, cross(), { s: .8, d: 1.3 })}${at(154, 208, cross(), { s: .8, d: 1.4 })}
        ${at(270, 170, container({ color: C.sky, label: 'image', w: 72 }), { d: 1.6 })}
        ${txt(306, 228, 'only what it needs', { size: 10.5, color: '#0B7A60', d: 1.8 })}
      `, { label: 'A project folder with Dockerfile, backend, node_modules and a secret .env. A .dockerignore file keeps node_modules and .env out, so only the Dockerfile and backend reach the image' }),
    },
    {
      tag: 'Recap',
      title: 'Six lines, one image',
      body: `<ul><li><code>FROM</code> picks a base image; <code>WORKDIR</code> picks the folder.</li><li><code>COPY</code> brings files in; <code>RUN</code> runs commands <b>at build time</b>.</li><li><code>CMD</code> is what runs <b>at each start</b>.</li><li><code>docker build -t name .</code> builds it. Use <code>.dockerignore</code> to keep files out.</li></ul>`,
      scene: () => svg(`
        <g class="rise" style="--d:.1s"><rect x="14" y="30" width="200" height="140" rx="16" fill="${C.ink}"/></g>
        ${DF.map((l, i) => `<g class="fadein" style="--d:${(.2 + i * .1).toFixed(2)}s">${dfLine(28, 56 + i * 20, l, l.length > 24 ? 9.5 : 10.5)}</g>`).join('')}
        ${[0, 1, 2, 3].map((i) => at(250, 150 - i * 22, slab(80, '', [C.sky, C.lilac, C.mint, '#E0A21E'][i]), { anim: 'rise', d: .9 + i * .12 })).join('')}
        ${pill(290, 196, 'todo-app', { bg: C.ink, size: 11.5, d: 1.4 })}
        ${at(40, 186, nimbus({ mood: 'happy' }), { s: .85, anim: 'float', d: 1.2 })}
        ${bubble(118, 196, ['Built it!'], { w: 80, d: 1.5, tail: 'l' })}
      `, { label: 'Recap: the six-line Dockerfile next to the image it builds, named todo-app, and Nimbus saying built it' }),
    },
  ],
  quiz: [
    { q: 'Which line installs the app’s packages while the image is being built?', options: ['CMD ["node", "src/index.js"]', 'RUN npm ci', 'EXPOSE 3000', 'WORKDIR /usr/local/app'], answer: 1, why: '<code>RUN</code> runs a command during the build and saves the result in the image.' },
    { q: 'You start the same image three times. How many times does its <code>CMD</code> run?', options: ['Never: CMD is only a note', 'Once, during the build', 'Three times, once per start', 'Only for containers run with -d'], answer: 2, why: '<code>CMD</code> is the default command each container runs when it starts.' },
    { q: 'What does the <code>.</code> at the end of <code>docker build -t todo-app .</code> mean?', options: ['Use this folder as the build context', 'Build the newest version of the image', 'Save the image in the current folder', 'Nothing: it is optional decoration'], answer: 0, why: 'The dot is the build context: the folder whose files Docker sends to the builder.' },
    { q: 'Your project has a <code>.env</code> file with passwords. What should you do before building?', options: ['Rename the Dockerfile to .Dockerfile', 'Mark it with EXPOSE so it stays private', 'Build with -t secret to protect it', 'List it in .dockerignore'], answer: 3, why: 'Everything in the build context is sent to the builder. <code>.dockerignore</code> keeps files out of it.' },
  ],
  recap: 'A <b>Dockerfile</b> lists the steps to build an image: <b>FROM</b> a base image, <b>WORKDIR</b>, <b>COPY</b> your files, <b>RUN</b> commands at build time, and <b>CMD</b> to run at each start. <b>docker build -t name .</b> builds it, and <b>.dockerignore</b> keeps files out.',
  sources: [
    { label: 'Docker Docs: Write your first Dockerfile', url: 'https://docs.docker.com/learn/content/write-your-first-dockerfile/' },
    { label: 'Docker Docs: Dockerfile reference', url: 'https://docs.docker.com/reference/dockerfile/' },
    { label: 'Docker Docs: Run your first container', url: 'https://docs.docker.com/learn/content/run-your-first-container/' },
  ],
};
