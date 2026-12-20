import { svg, at, C, esc, check, cross, flow, pill, txt, bubble, nimbus, lock, panel } from '../art.js';
import { container, doc } from '../art2.js';
import { tone } from '../light.js';
import { tx, widget, good, bad, note, code } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';

/** One flat slab of a layer stack, drawn in light perspective: w wide, 16 tall face + top. */
const slab = (w, color, label = '', { fg = '#fff', depth = 10 } = {}) => `<path d="M${depth} 0 H${w + depth} L${w} ${depth} H0z" fill="${tone(color, 14)}"/>
  <rect x="0" y="${depth}" width="${w}" height="20" rx="3" fill="${color}"/><path d="M${w} ${depth} L${w + depth} 0 V20 L${w} ${depth + 20}z" fill="${tone(color, -16)}"/>
  ${label ? `<text x="${w / 2}" y="${depth + 14}" text-anchor="middle" font-size="10.5" font-weight="800" fill="${fg}" font-family="DM Sans, sans-serif">${esc(label)}</text>` : ''}`;

/** A plate with food, ~70 x 40. */
const plate = (food) => `<ellipse cx="35" cy="26" rx="35" ry="14" fill="#E6EAF8"/><ellipse cx="35" cy="23" rx="35" ry="14" fill="#FFFFFF"/><ellipse cx="35" cy="23" rx="24" ry="9" fill="#F1F4FF"/>
  <ellipse cx="30" cy="18" rx="12" ry="7" fill="${food}"/><ellipse cx="42" cy="20" rx="9" ry="5.5" fill="${tone(food, 12)}"/><circle cx="36" cy="14" r="3.5" fill="${C.mint}"/>`;

/** A recipe card, ~96 x 120. */
const recipe = () => `<rect width="96" height="120" rx="10" fill="#FFFFFF" stroke="#CDD5F2" stroke-width="1.4"/><rect width="96" height="26" rx="10" fill="${C.coral}"/><rect y="16" width="96" height="10" fill="${C.coral}"/>
  <text x="48" y="18" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" font-family="DM Sans, sans-serif">Recipe</text>
  ${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="14" cy="${42 + i * 13}" r="2.4" fill="${i < 3 ? C.sun : C.sky}"/><rect x="22" y="${40 + i * 13}" width="${[54, 44, 60, 50, 38, 56][i]}" height="4" rx="2" fill="#C6CDEA"/>`).join('')}`;

const NOTE_COLORS = [C.sun, C.pink, C.mint, C.lilac];

export default {
  id: 'ct-images',
  title: 'Images and containers',
  steps: [
    {
      tag: 'Story',
      title: 'One recipe, many meals',
      body: `<p>A recipe card tells you exactly what goes into a dish and how to make it. From one card you can cook one meal or a hundred, and they all start the same.</p>
             <p>Eating a meal doesn’t change the recipe. In Docker, the recipe is the <b>[[image|container-image]]</b> and each meal is a <b>[[container]]</b>.</p>`,
      key: 'Image = the recipe. Container = a meal made from it.',
      scene: () => svg(`
        <g class="pop" style="--d:.05s"><circle cx="84" cy="128" r="80" fill="${C.coral2}"/></g>
        ${at(36, 66, recipe(), { s: 1, d: .2 })}
        ${pill(84, 206, 'image', { bg: C.coral, size: 12, d: .5 })}
        ${[0, 1, 2].map((i) => `${flow(`M140 128 C 180 128, 190 ${54 + i * 72}, 222 ${54 + i * 72}`, { color: [C.sun, C.mint, C.lilac][i], dur: 1.3, dots: 1, delay: .6 + i * .2 })}
          ${at(228, 34 + i * 72, plate(['#E0A21E', '#E86A4F', '#C98E66'][i]), { s: 1.05, d: .8 + i * .2 })}`).join('')}
        ${txt(264, 248, 'containers', { size: 12, color: C.ink2, d: 1.4 })}
      `, { label: 'A recipe card labelled image on the left, with three identical plates of food on the right labelled containers' }),
    },
    {
      tag: 'Big idea',
      title: 'What’s inside an image',
      body: `<p>An image is a package of <b>everything a container needs to start</b>: operating system files, the language runtime, the app’s libraries and code, and settings such as <b>which command to run</b>.</p>
             <p>It’s built as a stack of <b>layers</b>. Each layer adds or changes some files.</p>`,
      key: 'Files plus one instruction: what to run.',
      scene: () => svg(`
        ${[['settings: run node src/index.js', C.sun, C.ink], ['your app’s code', C.sky, '#fff'], ['libraries', C.mint, '#fff'], ['language runtime', C.lilac, '#fff'], ['OS files', C.steel3, '#fff']].map(([l, col, fg], i) => {
          const y = 34 + i * 40;
          return `${at(40, y, slab(150, col, '', { fg }), { anim: 'rise', d: 1 - i * .18 })}
            <path d="M206 ${y + 20} H226" stroke="#B8C2EA" stroke-width="1.6" stroke-dasharray="3 3" class="fadein" style="--d:${(1.1 - i * .18).toFixed(2)}s"/>
            ${txt(232, y + 24, l.startsWith('settings') ? 'settings' : l, { size: 11.5, anchor: 'start', color: C.ink, d: 1.1 - i * .18 })}`;
        }).join('')}
        <text x="232" y="74" font-size="9.5" font-weight="700" fill="${C.muted}" ${MONO} class="fadein" style="--d:1.2s">node src/index.js</text>
        ${txt(115, 248, 'one image', { size: 12, color: C.ink2, head: true, d: 1.2 })}
      `, { label: 'An image drawn as a stack of five layers: OS files, language runtime, libraries, your app’s code, and on top the settings, such as the command node src/index.js' }),
    },
    {
      tag: 'Big idea',
      title: 'Images never change',
      body: `<p>Images are <b>[[immutable]]</b>: once built, an image never changes. Ten containers started from one image all start from <b>exactly the same files</b>, today or next month.</p>
             <p>Want something different? You don’t edit the image. You <b>build a new one</b>.</p>`,
      key: 'To change an image, build a new one.',
      scene: () => svg(`
        ${[0, 1, 2].map((i) => at(30, 120 - i * 26, slab(118, [C.steel3, C.lilac, C.sky][i]), { anim: 'rise', d: .1 + i * .12 })).join('')}
        ${at(76, 140, `<circle cx="13" cy="15" r="20" fill="#fff"/>${lock(C.ink)}`, { s: 1, d: .5 })}
        ${pill(94, 198, 'image v1', { bg: C.ink, size: 11.5, d: .6 })}
        ${txt(94, 222, 'read-only', { size: 10.5, color: C.muted, d: .7 })}
        <g class="fadein" style="--d:.8s"><path d="M174 44 l26 -26 l8 8 l-26 26z" fill="${C.sun}"/><path d="M174 44 l-4 12 l12 -4z" fill="${C.ink2}"/></g>
        <path d="M172 62 C 160 74, 150 74, 146 70" stroke="${C.coral}" stroke-width="2.2" fill="none" stroke-dasharray="4 4" class="fadein" style="--d:1s"/>
        ${at(134, 52, cross(), { s: .9, d: 1.1 })}
        ${txt(196, 82, 'edit it?', { size: 10.5, color: '#B5321E', d: 1 })}
        ${flow('M168 150 L 214 150', { color: C.mint, dur: 1.1, dots: 2, delay: 1.2 })}
        ${txt(191, 136, 'build', { size: 10.5, color: '#0B7A60', d: 1.2 })}
        ${[0, 1, 2].map((i) => at(222, 120 - i * 26, slab(108, [C.steel3, C.lilac, C.mint][i]), { anim: 'rise', d: 1.3 + i * .12 })).join('')}
        ${pill(282, 198, 'image v2', { bg: '#12997B', size: 11.5, d: 1.7 })}
        ${txt(282, 222, 'a brand-new image', { size: 10.5, color: C.muted, d: 1.8 })}
      `, { label: 'Image v1 with a lock: a pencil trying to edit it is refused. An arrow labelled build leads to a separate new image v2' }),
    },
    {
      tag: 'Big idea',
      title: 'A container adds a thin top layer',
      body: `<p>A container is a <b>running instance</b> of an image. When it starts, it uses the image’s layers as they are and adds one thin <b>writable layer</b> of its own on top.</p>
             <p>Anything the app writes lands in that layer, never in the image. Containers <b>share</b> the image’s layers, so starting a second one is cheap.</p>`,
      key: 'Shared read-only layers, plus one writable layer each.',
      scene: () => svg(`
        ${[0, 1, 2].map((i) => at(110, 194 - i * 28, slab(130, [C.steel3, C.lilac, C.sky][i]), { anim: 'rise', d: .1 + i * .1 })).join('')}
        ${at(150, 224, lock(C.ink2), { s: .7, d: .4 })}${txt(194, 239, 'image (read-only)', { size: 10.5, anchor: 'start', color: C.ink2, d: .4 })}
        ${[0, 1, 2].map((i) => {
          const x = 12 + i * 114, col = [C.sun, C.pink, C.mint][i];
          return `${flow(`M${x + 48} 92 C ${x + 48} 124, 180 120, 180 140`, { color: col, dur: 1.4, dots: 1, delay: .9 + i * .2, r: 3.4 })}
            ${at(x, 56, slab(96, col, 'writable', { fg: i === 0 ? C.ink : '#fff' }), { d: .6 + i * .15 })}
            ${txt(x + 53, 44, `container ${i + 1}`, { size: 11, color: C.ink, d: .7 + i * .15 })}`;
        }).join('')}
      `, { label: 'One image made of three locked layers at the bottom. Above it, three containers, each with its own thin writable layer, all sharing the image below' }),
    },
    {
      tag: 'Fact',
      title: 'If you know some code: class and object',
      body: `<p>In many programming languages a <b>class</b> describes a kind of thing, and an <b>object</b> is one real copy made from it.</p>
             <p>An image is like the class. A container is like an object: you can make many, and each keeps its own state.</p>`,
      key: 'Image is to container as class is to object.',
      scene: () => svg(`
        ${code(16, 22, 196, [['class Dog:', '#8FB0FF'], ['    sound = "woof"', '#DCE2FF'], ['', '#DCE2FF'], ['rex = Dog()', '#5BE3B5'], ['fido = Dog()', '#5BE3B5']], { size: 11, d: .1 })}
        ${pill(70, 140, 'class', { bg: C.sky, size: 11, d: .4 })}${pill(150, 140, 'objects', { bg: '#12997B', size: 11, d: .5 })}
        ${txt(240, 42, 'like', { size: 11, color: C.muted, anchor: 'start', d: .6 })}
        <g class="rise" style="--d:.6s"><rect x="236" y="54" width="110" height="40" rx="12" fill="${C.sky2}"/></g>${txt(291, 79, 'image', { size: 12, color: '#2448B8', d: .7 })}
        <g class="rise" style="--d:.8s"><rect x="236" y="104" width="110" height="40" rx="12" fill="${C.mint2}"/></g>${txt(291, 129, 'containers', { size: 12, color: '#0B6B54', d: .9 })}
        ${at(28, 176, slab(70, C.sky, 'image'), { d: 1 })}
        ${flow('M116 194 C 140 194, 150 183, 168 183', { color: C.mint, dur: 1.1, dots: 1, delay: 1.2, r: 3.4 })}${flow('M116 200 C 140 200, 150 223, 168 223', { color: C.mint, dur: 1.1, dots: 1, delay: 1.4, r: 3.4 })}
        ${at(172, 166, container({ color: C.mint, label: 'rex', w: 56 }), { d: 1.3 })}${at(172, 206, container({ color: C.mint, label: 'fido', w: 56 }), { d: 1.4 })}
        ${txt(232, 198, 'two copies,', { size: 10.5, anchor: 'start', color: C.muted, d: 1.5 })}${txt(232, 213, 'own state each', { size: 10.5, anchor: 'start', color: C.muted, d: 1.5 })}
      `, { label: 'Code: class Dog, then two objects rex and fido made from it. A class is like an image; objects are like containers' }),
    },
    {
      tag: 'Try it',
      title: 'One image, many containers',
      body: `<p>Start containers from one image. Tap a container to pick it, write notes into it, then remove it. Watch what happens to the notes and to the image.</p>`,
      key: 'Notes live in the container. The image never changes.',
      mount(el) {
        let list = [{ n: 1, notes: 0 }], sel = 0, next = 2, msg = null;
        const paint = widget(el, {
          view: '0 0 360 200', label: 'An image at the bottom and up to three containers above it, each with notes in its writable layer',
          controls: `<div class="w-row"><button class="w-pill" data-a="start">Start a container</button><button class="w-pill" data-a="write">Write a note</button><button class="w-pill" data-a="rm">Remove it</button></div>`,
        }, (sv, ro) => {
          let o = '';
          [0, 1, 2].forEach((i) => o += `<g transform="translate(110 ${150 - i * 18})">${slab(130, [C.steel3, C.lilac, C.sky][i], '', { depth: 8 })}</g>`);
          o += `<g transform="translate(36 160) scale(.8)">${lock(C.ink2)}</g>${tx(60, 176, 'image', { size: 11, anchor: 'start', color: C.ink2 })}${tx(346, 176, 'never changes', { size: 10.5, anchor: 'end', color: '#0B7A60' })}`;
          list.forEach((c, i) => {
            const x = 14 + i * 116, on = i === sel, col = [C.sun, C.pink, C.mint][(c.n - 1) % 3];
            o += `<path d="M${x + 52} 108 C ${x + 52} 120, 180 116, 180 128" stroke="#B8C2EA" stroke-width="1.6" fill="none" stroke-dasharray="3 3"/>`;
            o += `<g data-c="${i}" style="cursor:pointer" role="button" aria-label="Container ${c.n}"><rect x="${x}" y="8" width="104" height="100" rx="14" fill="#fff" stroke="${on ? C.ink : '#D5DCF7'}" stroke-width="${on ? 2.4 : 1.6}"/>
              ${tx(x + 52, 26, `container ${c.n}`, { size: 11, weight: 800 })}
              <rect x="${x + 8}" y="34" width="88" height="64" rx="9" fill="${tone(col, 30)}"/>${tx(x + 52, 93, 'writable layer', { size: 10.5, color: C.ink2, weight: 600 })}`;
            for (let k = 0; k < Math.min(c.notes, 6); k++) o += `<rect x="${x + 14 + (k % 3) * 26}" y="${40 + Math.floor(k / 3) * 22}" width="22" height="18" rx="4" fill="${NOTE_COLORS[k % 4]}"/><path d="M${x + 18 + (k % 3) * 26} ${46 + Math.floor(k / 3) * 22} h14 M${x + 18 + (k % 3) * 26} ${51 + Math.floor(k / 3) * 22} h10" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>`;
            o += '</g>';
          });
          for (let i = list.length; i < 3; i++) {
            const x = 14 + i * 116;
            o += `<rect x="${x}" y="8" width="104" height="100" rx="14" fill="none" stroke="#C3CBEB" stroke-width="1.6" stroke-dasharray="5 4"/>${tx(x + 52, 62, 'empty slot', { size: 10.5, color: '#A3AAD0', weight: 600 })}`;
          }
          sv.innerHTML = o;
          const c = list[sel];
          if (msg) ro.innerHTML = msg;
          else if (!c) ro.innerHTML = note('No containers. The image is still there: start one');
          else ro.innerHTML = good(`Container ${c.n}: ${c.notes} note${c.notes === 1 ? '' : 's'}`) + note('Image: 0 changes');
          msg = null;
        });
        el.onclick = (e) => {
          const c = e.target.closest('[data-c]'), a = e.target.closest('[data-a]');
          if (c) { sel = +c.dataset.c; paint(); return; }
          if (!a) return;
          const act = a.dataset.a;
          if (act === 'start') {
            if (list.length >= 3) msg = note('Three is enough for this picture. Remove one first');
            else { list.push({ n: next++, notes: 0 }); sel = list.length - 1; msg = good(`Started container ${next - 1}: same files as the others, empty writable layer`); }
          } else if (act === 'write') {
            if (!list[sel]) msg = note('Start a container first');
            else { list[sel].notes = Math.min(6, list[sel].notes + 1); msg = good(`Note saved in container ${list[sel].n}’s writable layer`) + note('The others don’t see it'); }
          } else if (act === 'rm') {
            if (!list[sel]) msg = note('Nothing to remove');
            else { const g = list.splice(sel, 1)[0]; sel = Math.max(0, Math.min(sel, list.length - 1)); msg = bad(`Container ${g.n} removed, with its ${g.notes} note${g.notes === 1 ? '' : 's'}`) + note('Image: unchanged'); }
          }
          paint();
        };
      },
    },
    {
      tag: 'Careful',
      title: 'Remove a container, lose what it wrote',
      body: `<p>The writable layer belongs to the container. Delete the container and everything it wrote goes with it.</p>
             <p>A new container from the same image starts clean. To keep data, store it <b>outside</b> the container. Later lessons show how, with <b>volumes</b>.</p>`,
      key: 'Containers are throwaway. Keep data outside them.',
      scene: () => svg(`
        <g class="rise" style="--d:.1s"><rect x="14" y="22" width="160" height="214" rx="18" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/></g>
        ${tx(94, 46, 'old container', { size: 11.5, weight: 800 })}
        ${at(46, 62, slab(84, C.sun, 'writable', { fg: C.ink }), { d: .3 })}
        ${[0, 1, 2].map((k) => at(44 + k * 32, 104, `<rect width="26" height="22" rx="4" fill="${NOTE_COLORS[k]}"/><path d="M5 7 h16 M5 13 h11" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>`, { d: .4 + k * .1 })).join('')}
        ${pill(94, 154, 'docker rm', { bg: C.coral, size: 11, d: .8 })}
        <g class="fadein" style="--d:.9s"><path d="M64 178 h60 l-6 46 h-48z" fill="${C.steel3}"/><rect x="58" y="172" width="72" height="8" rx="3" fill="${C.steel2}"/><path d="M80 186 v30 M94 186 v30 M108 186 v30" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-linecap="round"/></g>
        <g class="rise" style="--d:.5s"><rect x="186" y="22" width="160" height="214" rx="18" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/></g>
        ${tx(266, 46, 'new container', { size: 11.5, weight: 800 })}
        ${at(218, 62, slab(84, C.mint, 'writable'), { d: 1 })}
        <rect x="216" y="104" width="100" height="22" rx="6" fill="none" stroke="#C3CBEB" stroke-width="1.6" stroke-dasharray="4 3" class="fadein" style="--d:1.1s"/>
        ${txt(266, 119, 'empty', { size: 10.5, color: C.muted, d: 1.1 })}
        ${txt(266, 160, 'same image,', { size: 10.5, color: C.ink2, d: 1.2 })}${txt(266, 176, 'fresh start', { size: 10.5, color: C.ink2, d: 1.2 })}
        ${at(254, 192, cross(), { d: 1.3 })}${txt(266, 228, 'old notes gone', { size: 10.5, color: '#B5321E', d: 1.4 })}
      `, { label: 'Left: an old container with three notes in its writable layer is removed into a bin. Right: a new container from the same image starts with an empty writable layer' }),
    },
    {
      tag: 'Fact',
      title: 'Image names and tags',
      body: `<p>Images have a <b>name</b> and a <b>[[tag|image-tag]]</b>, joined by a colon. In <code>node:22</code>, the name is <code>node</code> and the tag <code>22</code> picks a version.</p>
             <p>If you don’t give a tag, Docker uses <code>latest</code>. So <code>todo-app</code> means <code>todo-app:latest</code>.</p>`,
      key: 'name:tag. No tag means latest.',
      scene: () => svg(`
        ${[[56, 'node', '22', C.sky, 'which image', 'which version'], [150, 'todo-app', 'latest', C.lilac, '', 'added for you']].map(([y, n, t, col, a, b], i) => `
          <g class="rise" style="--d:${(.1 + i * .3).toFixed(2)}s"><path d="M40 ${y} h236 a12 12 0 0 1 12 12 v36 a12 12 0 0 1 -12 12 h-236 l-22 -30z" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><circle cx="38" cy="${y + 30}" r="5" fill="#E6E9F7" stroke="#C3CBEB"/></g>
          <text x="${i ? 104 : 104}" y="${y + 38}" text-anchor="middle" font-size="${i ? 18 : 21}" font-weight="800" fill="${col}" ${MONO} class="fadein" style="--d:${(.3 + i * .3).toFixed(2)}s">${n}</text>
          <text x="${i ? 168 : 150}" y="${y + 38}" text-anchor="middle" font-size="21" font-weight="800" fill="${C.muted}" ${MONO} class="fadein" style="--d:${(.4 + i * .3).toFixed(2)}s">:</text>
          <text x="${i ? 222 : 196}" y="${y + 38}" text-anchor="middle" font-size="${i ? 18 : 21}" font-weight="800" fill="${i ? '#0B7A60' : '#E0A21E'}" ${MONO} class="fadein" style="--d:${(.5 + i * .3).toFixed(2)}s">${t}</text>
          ${a ? txt(104, y - 8, a, { size: 10.5, color: C.muted, d: .6 }) : ''}${txt(i ? 222 : 196, y - 8, b, { size: 10.5, color: C.muted, d: .7 + i * .3 })}`).join('')}
        ${at(300, 60, container({ color: C.sky, w: 46 }), { d: .6 })}${at(300, 154, container({ color: C.lilac, w: 46 }), { d: .9 })}
        ${txt(180, 244, 'name : tag', { size: 12, color: C.ink2, head: true, d: 1.1 })}
      `, { label: 'Two name tags: node colon 22, where node is the image and 22 the version; and todo-app colon latest, where latest is added for you' }),
    },
    {
      tag: 'Recap',
      title: 'Recipe and meals',
      body: `<ul><li>An <b>image</b> is a read-only package: files plus the command to run.</li><li>It never changes. To change it, <b>build a new one</b>.</li><li>A <b>container</b> is a running instance with its own thin <b>writable layer</b>.</li><li>Remove the container and its writes are gone.</li></ul>`,
      scene: () => svg(`
        ${at(30, 70, recipe(), { s: .9, d: .1 })}
        ${[0, 1, 2].map((i) => at(136 + i * 70, 178, plate(['#E0A21E', '#E86A4F', '#C98E66'][i]), { s: .85, d: .4 + i * .15 })).join('')}
        ${pill(73, 196, 'image', { bg: C.coral, size: 11.5, d: .5 })}${pill(240, 230, 'containers', { bg: '#12997B', size: 11.5, d: .8 })}
        ${at(210, 34, nimbus({ mood: 'happy' }), { s: 1, anim: 'float', d: .9 })}
        ${bubble(168, 98, ['One recipe,', 'many meals'], { w: 104, d: 1.1, tail: 'br' })}
      `, { label: 'Recap: a recipe card labelled image and three plates labelled containers, with Nimbus saying one recipe, many meals' }),
    },
  ],
  quiz: [
    { q: 'Your app inside a container writes a file. Where does it go?', options: ['Into the image, so every container sees it', 'Into the container’s own writable layer', 'Into a shared layer all containers use', 'Nowhere: container files are read-only'], answer: 1, why: 'The image is read-only. Each container gets a thin writable layer on top, and writes land there.' },
    { q: 'You need a newer library in your image. What do you do?', options: ['Edit the image in place', 'Restart the container', 'Build a new image', 'Rename the tag'], answer: 2, why: 'Images are immutable. To change one, you build a new image.' },
    { q: 'You remove a container and start a new one from the same image. What does the new one have?', options: ['A fresh, empty writable layer', 'The old container’s files', 'A copy of every past container', 'Nothing: the image is gone too'], answer: 0, why: 'The writable layer belongs to the removed container. The new container starts from the unchanged image with a new writable layer.' },
    { q: 'What does <code>docker run todo-app</code> start, if you give no tag?', options: ['todo-app:22', 'The newest file on your disk', 'Nothing: a tag is required', 'todo-app:latest'], answer: 3, why: 'Docker adds the tag <code>latest</code> when you don’t give one.' },
  ],
  recap: 'An <b>image</b> is a read-only package of files plus the command to run, and it <b>never changes</b>. A <b>container</b> is a running instance of it with its own thin <b>writable layer</b>, which disappears when the container is removed.',
  sources: [
    { label: 'Docker Docs: What is a container? (What an image is)', url: 'https://docs.docker.com/learn/content/what-is-a-container/' },
    { label: 'Docker Docs: Run your first container', url: 'https://docs.docker.com/learn/content/run-your-first-container/' },
    { label: 'Open Container Initiative: About the OCI (image format)', url: 'https://opencontainers.org/about/overview/' },
  ],
};
