import { svg, at, C, esc, person, laptop, server, check, cross, flow, pill, txt, bubble, ground, nimbus, truck, warn, panel, cloud } from '../art.js';
import { container, ship, doc, folder, core, gauge } from '../art2.js';
import { tone } from '../light.js';
import { tx, widget, good, bad, note, pills, press } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';

/** A small labelled brick, w x 22. Flat fill; light.js shades it. */
const brick = (w, label, color, { fg = '#fff', mono = false } = {}) => `<rect width="${w}" height="22" rx="7" fill="${color}"/>
  <path d="M6 1.6 H${w - 6}" stroke="#fff" stroke-opacity=".45" stroke-width="1.2" stroke-linecap="round"/>
  <text x="${w / 2}" y="15" text-anchor="middle" font-size="${mono ? 10 : 10.5}" font-weight="800" fill="${fg}" ${mono ? MONO : 'font-family="DM Sans, sans-serif"'}>${esc(label)}</text>`;

/** Sea waves across the bottom of a scene. */
const sea = (y) => `<g aria-hidden="true"><path d="M0 ${y} Q 22.5 ${y - 7} 45 ${y} T 90 ${y} T 135 ${y} T 180 ${y} T 225 ${y} T 270 ${y} T 315 ${y} T 360 ${y} V260 H0z" fill="#9CB8FF"/>
  <path d="M0 ${y + 12} Q 30 ${y + 5} 60 ${y + 12} T 120 ${y + 12} T 180 ${y + 12} T 240 ${y + 12} T 300 ${y + 12} T 360 ${y + 12} V260 H0z" fill="#7FA0F5"/>
  <path d="M0 ${y} Q 22.5 ${y - 7} 45 ${y} T 90 ${y} T 135 ${y} T 180 ${y} T 225 ${y} T 270 ${y} T 315 ${y} T 360 ${y}" stroke="#fff" stroke-opacity=".8" stroke-width="1.6" fill="none"/></g>`;

// Machines for the "ship it" game. What each one has installed.
const PLACES = [
  { id: 'laptop', name: 'Your laptop', has: 'v2', note: 'where you wrote it' },
  { id: 'test', name: 'Test server', has: 'v1', note: 'older tool' },
  { id: 'cloud', name: 'Cloud server', has: 'none', note: 'tool missing' },
];

export default {
  id: 'ct-why',
  title: 'Why containers?',
  steps: [
    {
      tag: 'Story',
      title: '“It works on my machine!”',
      body: `<p>Asha writes an app on her laptop. It needs a helper tool, and her laptop has <b>version 2</b> of it. Everything works.</p>
             <p>She copies the code to the company [[server]]. That server has <b>version 1</b> of the tool. The app crashes. Same code, different machine, different result.</p>`,
      key: 'Same code, different machine, different result.',
      scene: () => svg(`${ground(234)}
        ${at(22, 168, person({ color: C.lilac }), { s: 1.2, d: .1 })}
        ${at(64, 186, laptop(), { s: .78, d: .2 })}
        ${bubble(14, 70, ['It works on', 'my machine!'], { w: 104, d: .5 })}
        ${at(62, 128, brick(72, 'app', C.sky), { d: .35 })}${at(62, 153, brick(72, 'tool v2', C.mint), { d: .45 })}
        ${at(138, 140, check(), { d: .7 })}
        ${flow('M150 200 C 180 186, 210 186, 238 196', { color: C.sky, dur: 1.3, dots: 2, delay: .6 })}
        ${txt(194, 226, 'copy the code', { size: 10.5, color: C.muted, d: .7 })}
        ${at(262, 140, server({ led: C.coral }), { s: 1.4, d: .4 })}
        ${at(232, 74, brick(72, 'app', C.sky), { d: .55 })}${at(232, 99, brick(72, 'tool v1', C.sun, { fg: C.ink }), { d: .65 })}
        ${at(310, 84, cross(), { d: 1 })}
        ${pill(296, 52, 'crashes', { bg: C.coral, size: 11, d: 1.1 })}
      `, { label: 'Asha’s laptop has the app with tool version 2 and it works. The server has the app with tool version 1 and it crashes' }),
    },
    {
      tag: 'Big idea',
      title: 'An app is more than its code',
      body: `<p>Your code is only the tip of the iceberg. To run, it also needs a <b>language runtime</b> (like Node.js or Python), <b>libraries</b> other people wrote, <b>settings</b>, and files from the [[operating system|os]].</p>
             <p>All of these are its <b>[[dependencies|package-dependency]]</b>. If any one is missing or a different version, the app can break.</p>`,
      key: 'The code needs everything under the water too.',
      scene: () => svg(`
        <rect x="0" y="92" width="360" height="168" fill="#CFDDFF" class="fadein" style="--d:0s"/>
        <path d="M0 92 Q 45 86 90 92 T 180 92 T 270 92 T 360 92" stroke="#fff" stroke-width="2" fill="none" class="fadein" style="--d:0s"/>
        <g class="rise" style="--d:.1s"><path d="M150 92 L170 46 L182 58 L196 34 L214 92z" fill="#FFFFFF" stroke="#C9D6FA" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M66 92 L294 92 L318 150 L296 214 L238 248 L130 250 L70 216 L44 150z" fill="#E9F0FF" stroke="#B9CBF7" stroke-width="1.5" stroke-linejoin="round"/></g>
        ${pill(182, 72, 'your code', { bg: C.sky, size: 12, d: .3 })}
        ${txt(24, 60, 'what you see', { size: 10.5, color: C.muted, anchor: 'start', d: .2 })}
        <path d="M94 56 H138" stroke="${C.muted}" stroke-width="1.4" stroke-dasharray="3 3" class="fadein" style="--d:.25s"/>
        ${at(92, 112, brick(176, 'language runtime', C.lilac), { d: .5 })}
        ${at(92, 140, brick(176, 'libraries', C.mint), { d: .65 })}
        ${at(92, 168, brick(176, 'settings', C.sun, { fg: C.ink }), { d: .8 })}
        ${at(92, 196, brick(176, 'operating system files', C.steel3), { d: .95 })}
        ${txt(180, 238, 'what it needs to run', { size: 10.5, color: C.ink2, d: 1.1 })}
      `, { label: 'An iceberg: your code is the small tip above water. Under the water: language runtime, libraries, settings and operating system files' }),
    },
    {
      tag: 'Big idea',
      title: 'Pack it all in one box',
      body: `<p>The fix: don’t send only the code. Pack the code <b>and</b> its runtime, libraries and settings into one sealed package, called an <b>[[image|container-image]]</b>.</p>
             <p>When you run an image, you get a <b>[[container]]</b>: your app, running with everything it needs. The tool most people use for this is <b>[[Docker|docker]]</b>.</p>`,
      key: 'Ship the app with everything it needs.',
      scene: () => svg(`
        ${[['code', C.sky, 34, 30], ['runtime', C.lilac, 26, 92], ['libraries', C.mint, 40, 154], ['settings', '#E0A21E', 30, 210]].map(([l, col, x, y], i) => `
          ${at(x, y - 6, doc({ lines: 3, accent: col }), { s: .62, d: .1 + i * .12 })}
          ${txt(x + 32, y + 15, l, { size: 11, anchor: 'start', color: C.ink2, d: .15 + i * .12 })}
          ${flow(`M${x + 92} ${y + 10} C 170 ${y + 10}, 168 128, 196 128`, { color: col, dur: 1.3, dots: 1, delay: .6 + i * .18, r: 3.6 })}`).join('')}
        <g class="pop" style="--d:.5s"><circle cx="268" cy="128" r="74" fill="${C.sky2}"/><circle cx="268" cy="128" r="56" fill="#fff" opacity=".7"/></g>
        ${at(212, 110, container({ color: C.sky, label: 'my app', w: 112 }), { d: .7 })}
        ${pill(268, 186, 'one sealed package', { bg: C.ink, size: 11, d: 1.2 })}
        ${at(305, 76, check(), { d: 1.4 })}
      `, { label: 'Code, runtime, libraries and settings all flow into one container box labelled my app' }),
    },
    {
      tag: 'Story',
      title: 'Why “container”?',
      body: `<p>Think of a port. Ships, trains and trucks carry shoes, bananas and bikes. Loading each sack and barrel by hand is slow.</p>
             <p>With standard-size steel boxes, every crane, ship and truck handles every box the same way, whatever is inside. Software containers copy that idea: <b>different insides, the same outside</b>.</p>`,
      key: 'Different insides, the same outside.',
      scene: () => svg(`${sea(206)}
        ${at(24, 34, cloud(), { s: .62, anim: 'float', d: .1 })}${at(116, 62, cloud(), { s: .42, anim: 'float', d: .3 })}
        <g class="rise" style="--d:.05s"><path d="M286 196 V40 M286 44 H210 M286 44 L318 64" stroke="${C.steel2}" stroke-width="5" stroke-linecap="round" fill="none"/>
        <path d="M286 64 L 318 64 L 286 40" stroke="${C.steel3}" stroke-width="2.5" fill="none"/></g>
        <path d="M222 44 V86" stroke="${C.ink2}" stroke-width="1.8" class="fadein" style="--d:.4s"/>
        ${at(196, 88, container({ color: C.coral, w: 52 }), { anim: 'float', d: .5 })}
        ${at(36, 150, ship({ cargo: [C.sky, C.mint, C.sun] }), { s: 1.35, anim: 'float', d: .2 })}
        ${[['shoes', C.sky], ['fruit', C.mint], ['bikes', '#E0A21E']].map(([l, col], i) => pill(78 + i * 42, 128, l, { bg: col, size: 9.5, d: .8 + i * .12 })).join('')}
        <g class="rise" style="--d:.05s"><rect x="236" y="196" width="124" height="64" fill="#C3CEEE"/><rect x="236" y="196" width="124" height="6" fill="#E3E9FA"/></g>
        ${at(276, 160, truck(), { s: .8, d: .9 })}
        ${txt(280, 32, 'same box, any carrier', { size: 10.5, color: C.ink2, d: 1 })}
      `, { label: 'A port: a crane lifts a box onto a ship already carrying boxes of shoes, fruit and bikes, and a truck waits on the dock' }),
    },
    {
      tag: 'Fact',
      title: 'What a container really is',
      body: `<p>Docker’s own guide says it plainly: a container is an ordinary <b>[[process]]</b> on your computer, run <b>in isolation</b>. It gets:</p>
             <ul><li><b>its own files</b>: it sees only what it was started with</li><li><b>its own view</b>: its own processes, network and name</li><li><b>limits</b> you can set on memory and CPU</li></ul>`,
      key: 'A normal program, walled off from the rest.',
      scene: () => svg(`
        ${panel(14, 18, 332, 226, { fill: '#FFFFFF', r: 22, d: 0 })}
        ${tx(30, 42, 'one computer', { size: 11, anchor: 'start', color: C.muted })}
        ${[0, 1, 2].map((i) => `${at(26 + i * 42, 64, `<circle cx="18" cy="18" r="18" fill="${[C.sun, C.pink, C.lilac][i]}"/><rect x="9" y="13" width="18" height="3" rx="1.5" fill="#fff" opacity=".8"/><rect x="9" y="20" width="12" height="3" rx="1.5" fill="#fff" opacity=".8"/>`, { d: .1 + i * .1 })}`).join('')}
        ${txt(84, 118, 'other programs', { size: 10.5, color: C.ink2, d: .3 })}
        <g class="pop" style="--d:.4s"><rect x="186" y="54" width="146" height="176" rx="20" fill="${C.sky2}" stroke="${C.sky}" stroke-width="2.4" stroke-dasharray="7 5"/></g>
        ${at(222, 64, container({ color: C.sky, label: 'app', w: 74 }), { d: .5 })}
        ${[['own files', C.sun, C.ink], ['own view', C.mint, '#fff'], ['limits', C.coral, '#fff']].map(([l, col, fg], i) => at(204, 116 + i * 34, brick(110, l, col, { fg }), { d: .7 + i * .15 })).join('')}
        <g class="fadein" style="--d:1s"><path d="M150 82 H182" stroke="${C.coral}" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="4 4"/></g>
        ${at(156, 72, cross(), { s: .9, d: 1.2 })}
        ${txt(90, 160, 'others can’t see in,', { size: 10.5, color: C.muted, d: 1.2 })}${txt(90, 176, 'and it can’t see out', { size: 10.5, color: C.muted, d: 1.3 })}
      `, { label: 'One computer: other programs on the left, and on the right a walled-off container with its own files, its own view and limits' }),
    },
    {
      tag: 'Try it',
      title: 'Ship it three ways',
      body: `<p>Three machines have different versions of the helper tool. Pick how you send the app, then pick a machine. Does it run?</p>`,
      key: 'A container brings its own tool, so the machine’s version doesn’t matter.',
      mount(el) {
        let mode = 'code', place = 'test';
        const paint = widget(el, {
          view: '0 0 360 196', label: 'Send the app as code only or as a container to three machines with different tool versions',
          controls: `${pills([['code', 'Copy only the code'], ['box', 'Send a container']], mode, 'data-m')}${pills(PLACES.map((p) => [p.id, p.name]), place, 'data-p')}`,
        }, (sv, ro) => {
          const box = mode === 'box';
          let o = '';
          PLACES.forEach((p, i) => {
            const x = 10 + i * 118, on = p.id === place;
            const toolOk = box || p.has === 'v2';
            o += `<rect x="${x}" y="8" width="104" height="180" rx="18" fill="${on ? '#FFFFFF' : '#F4F6FF'}" stroke="${on ? C.ink : '#D5DCF7'}" stroke-width="${on ? 2.4 : 1.6}"/>`;
            o += tx(x + 52, 28, p.name, { size: 11, weight: 800 });
            // machine's own installed tool
            o += `<rect x="${x + 12}" y="148" width="80" height="28" rx="9" fill="${p.has === 'none' ? '#fff' : '#E6E9F7'}" ${p.has === 'none' ? 'stroke="#C3CBEB" stroke-dasharray="4 3" stroke-width="1.6"' : ''}/>`;
            o += tx(x + 52, 166, p.has === 'none' ? 'no tool' : `has tool ${p.has}`, { size: 10.5, color: C.ink2 });
            if (on) {
              if (box) {
                o += `<g transform="translate(${x + 14} 44)"><rect width="76" height="78" rx="10" fill="${C.sky}"/><path d="M8 2 H68" stroke="#fff" stroke-opacity=".5" stroke-width="1.4"/>
                  <rect x="8" y="10" width="60" height="22" rx="7" fill="#fff"/>${tx(38, 25, 'app', { size: 10.5 })}
                  <rect x="8" y="38" width="60" height="22" rx="7" fill="${C.mint}"/>${tx(38, 53, 'tool v2', { size: 10.5, color: '#fff' })}
                  ${tx(38, 74, 'container', { size: 10.5, color: '#fff' })}</g>`;
              } else {
                o += `<rect x="${x + 14}" y="62" width="76" height="26" rx="9" fill="${C.sky}"/>${tx(x + 52, 79, 'app code', { size: 10.5, color: '#fff' })}`;
                o += `<path d="M${x + 52} 92 V 142" stroke="${toolOk ? C.mint : C.coral}" stroke-width="2.4" stroke-dasharray="4 4" stroke-linecap="round"/>`;
                o += `<rect x="${x + 24}" y="108" width="56" height="18" rx="9" fill="#fff" stroke="${toolOk ? C.mint : C.coral}" stroke-width="1.4"/>${tx(x + 52, 121.5, 'needs v2', { size: 10.5, color: C.ink2 })}`;
              }
              o += `<g transform="translate(${x + 80} 36)">${toolOk ? check() : cross()}</g>`;
            } else {
              o += tx(x + 52, 92, 'tap below', { size: 10.5, color: '#8C93BE', weight: 600 });
              o += tx(x + 52, 107, 'to try it', { size: 10.5, color: '#8C93BE', weight: 600 });
            }
          });
          sv.innerHTML = o;
          const p = PLACES.find((q) => q.id === place);
          const where = p.id === 'laptop' ? 'your laptop' : `the ${p.name.toLowerCase()}`;
          if (mode === 'box') ro.innerHTML = good(`Runs on ${where}: the container carries tool v2 inside it`);
          else if (p.has === 'v2') ro.innerHTML = good('Runs: this machine happens to have tool v2') + note('Try another machine');
          else ro.innerHTML = bad(`Crashes on ${where}: ${p.has === 'none' ? 'the tool is missing' : 'it has tool v1'}`);
          press(el, mode, 'data-m'); press(el, place, 'data-p');
        });
        el.onclick = (e) => {
          const m = e.target.closest('[data-m]'), p = e.target.closest('[data-p]');
          if (m) { mode = m.dataset.m; paint(); }
          if (p) { place = p.dataset.p; paint(); }
        };
      },
    },
    {
      tag: 'Fact',
      title: 'One open standard',
      body: `<p>Containers aren’t tied to one company. In 2015 Docker, CoreOS and others started the <b>Open Container Initiative</b> (OCI) under the Linux Foundation.</p>
             <p>It writes open rules for how an image is laid out and how a container is run. That’s why many different tools can build and run the same images.</p>`,
      key: 'A shared rulebook, so images work across tools.',
      scene: () => svg(`
        ${at(136, 16, `<rect width="88" height="64" rx="16" fill="${C.ink}"/><path d="M12 2 H76" stroke="#fff" stroke-opacity=".3" stroke-width="1.4"/>`, { d: .1 })}
        ${txt(180, 44, 'OCI', { size: 20, color: '#fff', head: true, d: .2 })}${txt(180, 64, 'open rules', { size: 10.5, color: '#C9D1FF', d: .25 })}
        ${['image format', 'how to run'].map((l, i) => pill(66 + i * 228, 48, l, { bg: [C.lilac, C.mint][i] === C.mint ? '#12997B' : C.lilac, size: 10.5, d: .4 + i * .1 })).join('')}
        ${at(148, 104, container({ color: C.sky, label: 'image', w: 64 }), { d: .5 })}
        ${[0, 1, 2].map((i) => {
          const x = 30 + i * 112;
          return `${flow(`M180 142 C 180 160, ${x + 38} 156, ${x + 38} 176`, { color: [C.sky, C.mint, C.lilac][i], dur: 1.2, dots: 1, delay: .8 + i * .2, r: 3.6 })}
            <g class="rise" style="--d:${(.7 + i * .15).toFixed(2)}s"><rect x="${x}" y="180" width="76" height="58" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/></g>
            ${at(x + 22, 186, gauge(.4 + i * .2, { color: [C.sky, C.mint, C.lilac][i] }), { s: .46, d: .9 + i * .15 })}
            ${txt(x + 38, 230, `tool ${'ABC'[i]}`, { size: 10.5, color: C.ink2, d: 1 + i * .15 })}`;
        }).join('')}
      `, { label: 'The OCI writes open rules for the image format and how to run it, so one image can go to tool A, tool B or tool C' }),
    },
    {
      tag: 'Careful',
      title: 'What containers don’t fix',
      body: `<p>Every container on a machine <b>shares that machine’s [[kernel]]</b>, the core of the operating system. Linux containers need a Linux kernel, so on a Mac or Windows PC, Docker Desktop runs them inside a small hidden Linux [[virtual machine|vm]].</p>
             <p>And the machine still needs a container tool, such as Docker, installed.</p>`,
      key: 'Containers share the machine’s kernel.',
      scene: () => svg(`
        ${panel(14, 22, 332, 216, { fill: '#FFFFFF', r: 22 })}
        ${tx(30, 46, 'a Mac or Windows PC', { size: 11, anchor: 'start', color: C.muted })}
        <g class="pop" style="--d:.3s"><rect x="34" y="60" width="292" height="150" rx="18" fill="${C.lilac2}" stroke="${C.lilac}" stroke-width="2" stroke-dasharray="6 5"/></g>
        ${tx(50, 82, 'small Linux VM', { size: 11, anchor: 'start', color: '#5638C9', weight: 800 })}
        ${[0, 1, 2].map((i) => at(56 + i * 88, 96, container({ color: [C.sky, C.mint, C.coral][i], w: 72 }), { d: .5 + i * .12 })).join('')}
        <g class="rise" style="--d:.9s"><rect x="56" y="150" width="248" height="40" rx="12" fill="${C.steel2}"/></g>
        ${at(70, 156, core(C.lilac), { s: .46, d: 1 })}
        ${txt(186, 175, 'one shared Linux kernel', { size: 11.5, color: '#fff', d: 1.1 })}
        ${at(300, 34, warn(), { s: .9, d: 1.3 })}
      `, { label: 'On a Mac or Windows PC, three containers run inside a small Linux virtual machine and share its one Linux kernel' }),
    },
    {
      tag: 'Recap',
      title: 'Why containers',
      body: `<ul><li>Apps break when a machine has <b>different versions</b> of what they need.</li><li>An <b>image</b> packs the code with its runtime, libraries and settings.</li><li>A running image is a <b>container</b>: an isolated process.</li><li>Like shipping boxes: <b>different insides, same outside</b>.</li></ul>`,
      scene: () => svg(`${sea(214)}
        ${at(40, 140, ship({ cargo: [C.sky, C.coral, C.mint] }), { s: 1.6, anim: 'float', d: .1 })}
        ${at(250, 60, nimbus({ mood: 'happy' }), { s: 1, anim: 'float', d: .4 })}
        ${bubble(208, 120, ['Runs the same', 'everywhere'], { w: 120, d: .7, tail: 'br' })}
        ${at(40, 40, laptop(), { s: .7, d: .8 })}${at(112, 36, server(), { s: .7, d: .9 })}${at(158, 42, check(), { s: .9, d: 1.1 })}
      `, { label: 'Recap: a ship carrying containers, Nimbus saying runs the same everywhere, a laptop and a server with a tick' }),
    },
  ],
  quiz: [
    { q: 'An app works on your laptop but crashes on a server. What is the most likely cause?', options: ['The copy of the code got damaged on the way', 'The server has other versions of its tools', 'Servers need the code compiled differently', 'The laptop has a faster processor'], answer: 1, why: 'The code is the same. What usually differs is the runtime, libraries or settings around it.' },
    { q: 'What goes inside a container image?', options: ['Your source code only, nothing else', 'A full operating system, including a kernel', 'Your code plus its runtime, libraries and settings', 'Your code plus a list of tools to fetch at start'], answer: 2, why: 'An image packs everything the app needs to start, so it doesn’t depend on what the machine has installed.' },
    { q: 'What is a running container, really?', options: ['An ordinary process, run in isolation', 'A small virtual computer with its own kernel', 'A compressed copy of your source code', 'A program that pretends to be hardware'], answer: 0, why: 'Docker describes a container as a normal process with its own files, its own view of the system and limits.' },
    { q: 'You send a container to a machine with an old version of a tool your app needs. What happens?', options: ['The app crashes because the tool is too old', 'Docker upgrades the machine’s tool first', 'Docker refuses to start the container', 'The app uses the copy packed in its container'], answer: 3, why: 'The container carries its own copy of the tool, so the version on the machine doesn’t matter.' },
  ],
  recap: 'Apps break when machines differ. A <b>container image</b> packs the code with its <b>runtime, libraries and settings</b>, and a running image is a <b>container</b>: an isolated process that runs the same on any machine with a container tool.',
  sources: [
    { label: 'Docker Docs: What is a container?', url: 'https://docs.docker.com/learn/content/what-is-a-container/' },
    { label: 'Open Container Initiative: About the OCI', url: 'https://opencontainers.org/about/overview/' },
    { label: 'man7.org: namespaces(7)', url: 'https://man7.org/linux/man-pages/man7/namespaces.7.html' },
  ],
};
