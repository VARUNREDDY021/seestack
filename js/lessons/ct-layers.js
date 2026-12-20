import { svg, at, C, person, nimbus, check, cross, flow, pill, txt, bubble, ground, globe, gear } from '../art.js';
import { doc, terminal } from '../art2.js';
import { tone } from '../light.js';
import { tx, code, widget, good, bad, note, pills, press } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
/** Monospace label without animation. */
const mono = (x, y, s, { size = 10, color = '#fff', anchor = 'start', weight = 700 } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${color}" ${MONO}>${s.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`;

/** One image layer drawn as a slab with a lit top and a dark side, w wide, h tall front. */
const slab = (w, color, label, { sub = '', h = 24, font = 'mono', dash = false } = {}) => {
  const top = dash ? '#fff' : tone(color, 16), side = dash ? '#EEF1FB' : tone(color, -16);
  const front = dash
    ? `<rect y="8" width="${w}" height="${h}" rx="4" fill="#fff" fill-opacity=".7" stroke="${color}" stroke-width="1.8" stroke-dasharray="5 4"/>`
    : `<rect y="8" width="${w}" height="${h}" rx="4" fill="${color}"/>`;
  const fg = dash ? color : '#fff';
  const lab = font === 'mono' ? mono(10, 8 + h / 2 + 3.6, label, { color: fg }) : tx(10, 8 + h / 2 + 4, label, { size: 10.5, anchor: 'start', color: fg, weight: 800 });
  return `<path d="M3 8 L12 1 H${w + 9} L${w} 8z" fill="${top}" data-flat=""/>${front}
    ${dash ? '' : `<path d="M${w} 8 L${w + 9} 1 V${h} L${w} ${h + 8}z" fill="${side}" data-flat=""/>`}
    ${lab}${sub ? tx(w - 9, 8 + h / 2 + 4, sub, { size: 9.5, anchor: 'end', color: fg, weight: 700 }) : ''}`;
};

/** A cake tier for the story, w wide. */
const tier = (w, color, h = 22) => `<rect width="${w}" height="${h}" rx="7" fill="${color}"/>
  <path d="M6 3 H${w - 6}" stroke="#fff" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/>`;

// Two Dockerfile orders used in the Try it.
const ORDERS = {
  fast: [
    ['FROM node:22', 'base'], ['WORKDIR /app', 'none'], ['COPY package*.json ./', 'deps'],
    ['RUN npm ci', 'install'], ['COPY src ./src', 'code'], ['CMD ["node", "src/index.js"]', 'none'],
  ],
  slow: [
    ['FROM node:22', 'base'], ['WORKDIR /app', 'none'], ['COPY . .', 'deps code'],
    ['RUN npm ci', 'install'], ['CMD ["node", "src/index.js"]', 'none'],
  ],
};

export default {
  id: 'ct-layers',
  title: 'Layers and the build cache',
  steps: [
    {
      tag: 'Story',
      title: 'A cake made in layers',
      body: `<p>A baker makes a cake one layer at a time: sponge, then cream, then fruit, then icing. Each layer sits on the ones below.</p>
             <p>If a customer wants different icing, a smart baker keeps the bottom layers and <b>remakes only the top</b>. A container image is built the same way, in <b>[[layers|image-layer]]</b>.</p>`,
      key: 'Change a layer, and only it and the ones above it are redone.',
      scene: () => svg(`${ground(226)}
        ${at(22, 152, person({ color: C.coral, hair: '#3B2A1E' }), { s: 1.35, d: .1 })}
        ${at(110, 194, tier(150, '#E8B77A', 26), { d: .3, anim: 'rise' })}
        ${at(118, 172, tier(134, '#FFF4E0'), { d: .5, anim: 'rise' })}
        ${at(126, 150, tier(118, C.pink), { d: .7, anim: 'rise' })}
        ${at(134, 126, `<rect x="-6" y="-6" width="${102 + 12}" height="${24 + 12}" rx="12" fill="${C.coral}" opacity=".18" class="throb"/>${tier(102, C.lilac, 24)}`, { d: 1.1, anim: 'rise' })}
        ${txt(185, 207, 'sponge', { size: 10.5, color: '#7A4A16', d: .4 })}${txt(185, 187, 'cream', { size: 10.5, color: C.ink2, d: .6 })}
        ${txt(185, 165, 'fruit', { size: 10.5, color: '#fff', d: .8 })}${txt(185, 142, 'new icing', { size: 10.5, color: '#fff', d: 1.2 })}
        ${at(268, 178, check(), { s: .9, d: 1.3 })}${pill(312, 189, 'kept', { bg: C.mint, size: 10, d: 1.3 })}
        ${pill(296, 138, 'remade', { bg: C.coral, size: 10, d: 1.2 })}
        ${bubble(16, 70, ['Only the top', 'changes!'], { w: 104, d: .9 })}
        ${at(286, 34, doc({ accent: C.coral, lines: 5 }), { s: 1.2, d: .2 })}${txt(310, 108, 'recipe', { size: 10.5, color: C.muted, d: .3 })}
      `, { label: 'A baker keeps the sponge, cream and fruit layers of a cake and remakes only the new icing on top' }),
    },
    {
      tag: 'Big idea',
      title: 'Each step adds a layer',
      body: `<p>A <b>[[Dockerfile|dockerfile]]</b> is the recipe. Instructions that change files, such as <code>COPY</code> and <code>RUN</code>, each add one <b>layer</b> on top of the last. <code>FROM</code> brings in the base image’s layers.</p>
             <p>Some instructions, such as <code>CMD</code>, only store a setting and add no files.</p>`,
      key: 'An image is a stack of layers, one per file-changing step.',
      scene: () => {
        const lines = [['FROM node:22', C.sky], ['WORKDIR /app', '#9AA3D6'], ['COPY package*.json ./', C.lilac], ['RUN npm ci', C.mint], ['COPY src ./src', C.coral], ['CMD ["node", "src/index.js"]', '#9AA3D6']];
        const stack = [['base image', C.sky], ['package files', C.lilac], ['installed packages', C.mint], ['your code', C.coral]];
        return svg(`
          ${txt(98, 30, 'Dockerfile', { size: 12, head: true, d: 0 })}
          ${code(12, 40, 174, lines.map(([l]) => l), { size: 9.5, d: .1 })}
          ${lines.map(([, c], i) => `<circle cx="196" cy="${56 + i * 16}" r="4.5" fill="${c}" class="pop" style="--d:${.3 + i * .1}s"/>`).join('')}
          ${txt(276, 30, 'the image', { size: 12, head: true, d: .2 })}
          ${stack.map(([l, c], i) => at(212, 196 - i * 34, slab(122, c, l, { font: 'sans' }), { d: .5 + i * .25, anim: 'rise' })).join('')}
          ${at(212, 58, slab(122, C.muted, 'CMD: a setting', { font: 'sans', dash: true }), { d: 1.6, anim: 'rise' })}
          ${txt(98, 196, 'top to bottom in the file', { size: 10, color: C.muted, d: .9 })}
          ${txt(98, 212, '=', { size: 12, color: C.muted, d: .95 })}
          ${txt(98, 228, 'bottom to top in the image', { size: 10, color: C.muted, d: 1 })}
        `, { label: 'A six-line Dockerfile next to the image it builds: base image, package files, installed packages and your code stacked as layers, with CMD stored as a setting only' });
      },
    },
    {
      tag: 'Big idea',
      title: 'Layers never change, so they can be shared',
      body: `<p>Once a layer is made, it is <b>read-only</b>: it never changes. Building again makes new layers; it doesn’t edit old ones.</p>
             <p>Because of that, images can <b>reuse</b> the same layers. Two images built on <code>node:22</code> can share its layers, and your computer keeps one copy.</p>`,
      key: 'Read-only layers can be shared between images.',
      scene: () => svg(`
        ${at(36, 186, slab(272, C.sky, 'node:22 base layers', { font: 'sans', sub: 'stored once', h: 28 }), { d: .1, anim: 'rise' })}
        ${[0, 1].map((k) => {
          const x = 46 + k * 148, cols = k ? [C.sun, C.pink] : [C.mint, C.coral], name = k ? 'blog' : 'shop';
          return `${at(x, 150, slab(110, cols[0], `${name}: packages`, { font: 'sans' }), { d: .4 + k * .3, anim: 'rise' })}
            ${at(x, 116, slab(110, cols[1], `${name}: code`, { font: 'sans' }), { d: .6 + k * .3, anim: 'rise' })}
            ${pill(x + 58, 96, `image “${name}”`, { bg: C.ink, size: 10.5, d: .8 + k * .3 })}`;
        }).join('')}
        ${txt(180, 32, 'two images, one shared base', { size: 13, head: true, d: 0 })}
        ${pill(180, 56, 'layers are read-only', { bg: C.lilac, size: 10.5, d: 1.4 })}
      `, { label: 'Two images, shop and blog, each with their own package and code layers, standing on one shared node:22 base stored once' }),
    },
    {
      tag: 'Big idea',
      title: 'The build cache',
      body: `<p>Docker keeps the layers it builds in a <b>[[build cache|build-cache]]</b>. Next time, a step is reused if the step itself and its inputs are the same. For <code>COPY</code>, the inputs are the files. For <code>RUN</code>, it is the command text.</p>
             <p>Reused steps show <code>CACHED</code> in the build output and finish almost at once.</p>`,
      key: 'Same step, same inputs: Docker reuses the old layer.',
      scene: () => svg(`
        ${[['base image', C.sky], ['package files', C.lilac], ['installed packages', C.mint]].map(([l, c], i) => `${at(40, 128 - i * 34, slab(150, c, l, { font: 'sans' }), { d: .1 + i * .2, anim: 'rise' })}${at(212, 136 - i * 34, check(), { s: .85, d: .3 + i * .2 })}`).join('')}
        ${at(40, 26, slab(150, C.coral, 'your code', { font: 'sans' }), { d: .9, anim: 'rise' })}
        ${at(206, 22, gear(C.coral), { s: .9, d: 1 })}
        ${pill(290, 40, 'built again', { bg: C.coral, size: 10.5, d: 1.1 })}
        ${pill(284, 108, 'reused', { bg: C.mint, size: 10.5, d: .8 })}
        ${at(16, 176, terminal(['$ docker build -t shop .', ['=> CACHED [4/5] RUN npm ci', '#5BE3B5']], { w: 328, h: 72, size: 10.5, d: .4, title: 'terminal · output shortened' }), { d: .3, anim: 'rise' })}
      `, { label: 'A rebuild reuses the base, package file and installed package layers from the cache and builds only the code layer again; the terminal shows CACHED for RUN npm ci' }),
    },
    {
      tag: 'Careful',
      title: 'One change rebuilds everything above it',
      body: `<p>Each layer is built on top of the one before it. So when a step runs again, <b>every step after it runs again too</b>, even if those steps would make the same result.</p>
             <p>That’s why order matters. Put steps that change <b>rarely and take long</b> (installing packages) <b>early</b>, and your often-edited code <b>late</b>.</p>`,
      key: 'Rarely changed and slow steps first, your code last.',
      scene: () => {
        const col = (x, title, rows, hot, msg, ok) => `
          <g class="fadein" style="--d:${x > 100 ? .5 : .1}s"><rect x="${x}" y="16" width="164" height="212" rx="18" fill="#fff" fill-opacity=".75" stroke="${ok ? C.mint : C.coral}" stroke-width="2"/></g>
          ${pill(x + 82, 36, title, { bg: ok ? C.mint : C.coral, size: 11, d: x > 100 ? .6 : .2 })}
          ${rows.map((r, i) => at(x + 14, 170 - i * 32, slab(128, i >= hot ? C.coral : '#B9C3E8', r, { h: 22, font: 'mono' }), { d: (x > 100 ? .7 : .3) + i * .12, anim: 'rise' })).join('')}
          ${txt(x + 82, 212, msg, { size: 10.5, color: ok ? '#0B7A60' : '#B5321E', d: 1.2 })}`;
        return svg(`
          ${col(10, 'slow order', ['FROM node:22', 'COPY . .', 'RUN npm ci'], 1, 'npm ci runs again', false)}
          ${col(186, 'fast order', ['FROM node:22', 'COPY package*', 'RUN npm ci', 'COPY src'], 3, 'npm ci reused', true)}
          ${pill(180, 243, 'you edited one line of code', { bg: C.ink, size: 10, d: 1.4 })}
        `, { label: 'After editing one line of code, the slow order rebuilds COPY and npm ci, while the fast order rebuilds only the last COPY' });
      },
    },
    {
      tag: 'Try it',
      title: 'Change a line, see what rebuilds',
      body: `<p>Pick a Dockerfile order, then make a change. Green steps come from the cache. Red steps run again.</p>`,
      key: 'Copy dependency files and install before copying your code.',
      mount(el) {
        let order = 'fast', change = 'code';
        const paint = widget(el, {
          view: '0 0 360 214', label: 'A Dockerfile whose steps turn green when reused from the cache and red when they run again',
          controls: `${pills([['fast', 'Packages first'], ['slow', 'Copy everything']], order, 'data-o')}${pills([['code', 'Edit my code'], ['deps', 'Add a package'], ['base', 'Use node:24']], change, 'data-c')}`,
        }, (sv, ro) => {
          const rows = ORDERS[order].map(([l, kind]) => [change === 'base' && l.startsWith('FROM') ? 'FROM node:24' : l, kind]);
          const first = rows.findIndex(([, kind]) => kind.split(' ').includes(change));
          let o = '';
          rows.forEach(([l, kind], i) => {
            const y = 10 + i * 33, re = i >= first, slow = kind === 'install';
            o += `<rect x="12" y="${y}" width="336" height="27" rx="9" fill="${re ? C.coral2 : C.mint2}" stroke="${re ? C.coral : C.mint}" stroke-width="1.6"/>
              <circle cx="28" cy="${y + 13.5}" r="8" fill="${re ? C.coral : C.mint}"/>
              ${re ? `<path d="M24.5 ${y + 10} l7 7 M31.5 ${y + 10} l-7 7" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>` : `<path d="M24 ${y + 14} l3 3 l5.5 -6" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`}
              ${mono(44, y + 18, l, { size: 11, color: C.ink })}
              ${slow ? `<rect x="224" y="${y + 5.5}" width="44" height="16" rx="8" fill="${C.sun}"/>${tx(246, y + 17.5, 'slow', { size: 10.5, color: C.ink, weight: 800 })}` : ''}
              ${tx(338, y + 18, re ? 'runs again' : 'CACHED', { size: 10.5, anchor: 'end', color: re ? '#B5321E' : '#0B6B54', weight: 800 })}`;
          });
          sv.innerHTML = o;
          const runs = rows.length - first;
          const installAgain = rows.findIndex(([, k]) => k === 'install') >= first;
          const what = { code: 'You edited your code', deps: 'You added a package', base: 'You changed the base image' }[change];
          ro.innerHTML = (installAgain ? (change === 'code' ? bad(`${what}: npm ci runs again`) : note(`${what}: npm ci has to run again`)) : good(`${what}: npm ci came from the cache`))
            + note(`${runs} of ${rows.length} steps run`);
          press(el, order, 'data-o'); press(el, change, 'data-c');
        });
        el.onclick = (e) => {
          const o = e.target.closest('[data-o]'), c = e.target.closest('[data-c]');
          if (o) { order = o.dataset.o; paint(); }
          if (c) { change = c.dataset.c; paint(); }
        };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Careful',
      title: 'The cache doesn’t check the internet',
      body: `<p>For <code>RUN</code>, Docker compares the <b>command text</b>, not what the command would download. If <code>RUN npm ci</code> is cached, it keeps the old result even if newer packages exist online.</p>
             <p>To build every step fresh, run <code>docker build --no-cache .</code></p>`,
      key: 'Same command text means the old result, until you skip the cache.',
      scene: () => svg(`
        ${at(26, 132, slab(150, C.mint, 'RUN npm ci', { sub: 'CACHED' }), { d: .1, anim: 'rise' })}
        ${at(26, 166, slab(150, C.lilac, 'COPY package*.json', { h: 22 }), { d: 0, anim: 'rise' })}
        ${at(268, 74, globe(42), { d: .3 })}
        ${pill(268, 134, 'newer packages online', { bg: C.sky, size: 10, d: .5 })}
        ${flow('M228 82 C 200 82, 190 110, 186 128', { color: C.sky, dur: 1.2, dots: 1, delay: .7 })}
        ${at(186, 98, cross(), { s: .95, d: 1.1 })}
        ${txt(100, 116, 'same command text', { size: 10.5, color: C.muted, d: .6 })}
        ${at(26, 210, `<rect width="308" height="34" rx="12" fill="${C.ink}"/>${mono(16, 22, '$ docker build --no-cache .', { size: 12, color: '#DCE2FF' })}`, { d: 1.3, anim: 'rise' })}
        ${pill(270, 196, 'builds every step fresh', { bg: C.coral, size: 10, d: 1.5 })}
      `, { label: 'A cached RUN npm ci layer ignores newer packages online; docker build --no-cache builds every step fresh' }),
    },
    {
      tag: 'Recap',
      title: 'Build smart, build fast',
      body: `<ul><li>File-changing steps each add a <b>layer</b>.</li><li>Layers are <b>read-only</b> and can be shared.</li><li>Unchanged steps come from the <b>build cache</b>.</li><li>A changed step rebuilds <b>everything above it</b>.</li><li>Put <b>dependency files and installs first</b>, your code last.</li></ul>`,
      scene: () => svg(`${ground(228)}
        ${[['base image', C.sky], ['package files', C.lilac], ['installed packages', C.mint], ['your code', C.coral]].map(([l, c], i) => at(96, 190 - i * 34, slab(168, c, l, { font: 'sans', sub: i < 3 ? 'cached' : 'fresh' }), { d: .1 + i * .2, anim: 'rise' })).join('')}
        ${at(22, 42, nimbus({ mood: 'happy' }), { s: .9, anim: 'float', d: 1 })}
        ${bubble(98, 28, ['slow steps first,', 'code last'], { w: 120, tail: 'l', d: 1.2 })}
        ${at(288, 52, gear(C.mint), { s: 1.1, d: .9 })}
      `, { label: 'Recap: a four-layer image where the base, package and install layers are cached and only the code layer is fresh' }),
    },
  ],
  quiz: [
    { q: 'Your Dockerfile copies package files, runs npm ci, then copies src. You edit only src/index.js. What runs again?', options: ['Every step, from FROM down', 'COPY src and the steps after it', 'Only npm ci, to check the packages', 'Nothing: the cache keeps the old code'], answer: 1, why: 'Only the <code>COPY src</code> step’s inputs changed, so it and the steps after it rebuild. <code>npm ci</code> comes from the [[build cache|build-cache]].' },
    { q: 'Step 3 of a 6-step build has to run again. What happens to steps 4, 5 and 6?', options: ['They are reused from the cache', 'Only step 6 runs', 'They run again too', 'The build stops'], answer: 2, why: 'Each [[layer|image-layer]] is built on the one before it, so every step after a rebuilt step runs again.' },
    { q: 'Why copy package.json and run npm ci before copying the rest of your code?', options: ['So a code edit doesn’t redo the slow install', 'Because COPY must always come before RUN', 'So the packages land in a read-only layer', 'So the image downloads faster for others'], answer: 0, why: 'Your code changes often, the package list rarely. Putting the install first keeps it cached.' },
    { q: 'RUN npm ci was cached weeks ago. A newer package came out today. What does a normal docker build do?', options: ['Downloads the newer package', 'Fails: the cache is out of date', 'Clears the cache, then reinstalls', 'Reuses the old npm ci result'], answer: 3, why: 'The cache compares the command text, not the internet. Use <code>docker build --no-cache .</code> to build every step fresh.' },
  ],
  recap: 'An image is a stack of read-only <b>layers</b>. The <b>build cache</b> reuses unchanged steps, but a changed step rebuilds <b>every step after it</b>, so copy <b>dependency files and install first</b> and your code last.',
  sources: [
    { label: 'Docker Docs: Using the build cache', url: 'https://docs.docker.com/get-started/docker-concepts/building-images/using-the-build-cache/' },
    { label: 'Docker Docs: Docker build cache', url: 'https://docs.docker.com/build/cache/' },
    { label: 'Docker Docs: docker image pull (layers reused between images)', url: 'https://docs.docker.com/reference/cli/docker/image/pull/' },
  ],
};
