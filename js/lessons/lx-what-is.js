import { svg, at, C, server, rack, phone, laptop, datacenter, person, chip, boxPkg, flow, pill, txt, nimbus, ground, shadow } from '../art.js';
import { terminal, core, doc, stat } from '../art2.js';
import { tx, widget, good, bad, note, pills, press } from '../kit.js';

// A small car, ~112 x 56. The engine bay glows: the kernel is the engine.
const car = (c = C.sky, name = '') => `${shadow(112, 56, 56)}
  <path d="M2 44 V30 a6 6 0 0 1 5 -6 l20 -4 l15 -14 a6 6 0 0 1 4 -2 h34 a6 6 0 0 1 4 1.6 l17 14.4 l13 3 a6 6 0 0 1 5 6 V44 a4 4 0 0 1 -4 4 H6 a4 4 0 0 1 -4 -4z" fill="${c}"/>
  <path d="M30 20 l14 -12 h14 v12z" fill="#DCE8FF"/><path d="M62 20 v-12 h16 l14 12z" fill="#DCE8FF"/>
  <path d="M6 30 h104" stroke="#fff" stroke-opacity=".35" stroke-width="1.4" stroke-linecap="round"/>
  <rect x="96" y="27" width="10" height="5" rx="2.5" fill="#FFE7A3"/>
  ${[26, 88].map((x) => `<circle cx="${x}" cy="48" r="10" fill="${C.ink}"/><circle cx="${x}" cy="48" r="4.2" fill="#C9D1F7"/>`).join('')}
  ${name ? `<text x="57" y="40" text-anchor="middle" font-size="10" font-weight="800" fill="#fff" font-family="DM Sans, sans-serif">${name}</text>` : ''}`;

// Small hardware pieces for the "layers" picture.
const ram = () => `<rect width="54" height="18" rx="3" fill="${C.mint}"/>${[0, 1, 2, 3].map((i) => `<rect x="${5 + i * 12}" y="4" width="9" height="8" rx="1.5" fill="${C.ink2}"/>`).join('')}${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<rect x="${4 + i * 6.2}" y="15" width="3" height="3" fill="#E0B44A"/>`).join('')}`;
const disk = () => `<rect width="44" height="34" rx="6" fill="${C.steel2}"/><circle cx="22" cy="17" r="11" fill="#C9D1F7"/><circle cx="22" cy="17" r="3" fill="${C.steel}"/><path d="M22 17 L34 27" stroke="${C.coral}" stroke-width="2.4" stroke-linecap="round"/>`;
const win = (c, w = 40, h = 28) => `<rect width="${w}" height="${h}" rx="5" fill="#fff" stroke="#CDD5F2" stroke-width="1.2"/><path d="M0 5 a5 5 0 0 1 5 -5 h${w - 10} a5 5 0 0 1 5 5 v3 h-${w}z" fill="${c}"/><rect x="6" y="13" width="${w * 0.55}" height="3" rx="1.5" fill="#C6CDEA"/><rect x="6" y="19" width="${w * 0.35}" height="3" rx="1.5" fill="#C6CDEA"/>`;

export default {
  id: 'lx-what-is',
  title: 'What is Linux?',
  steps: [
    {
      tag: 'Story',
      title: 'One engine, many cars',
      body: `<p>Different car makers can put the same engine into very different cars. The engine makes it go. The maker adds the seats, the wheels and the paint.</p>
             <p><b>Linux</b> works the same way. Its heart is the <b>[[kernel|kernel]]</b>, the engine. Groups like Ubuntu, Debian and Fedora build complete systems around it, called <b>[[distributions|distribution]]</b>.</p>`,
      key: 'Linux is the engine. A distribution is the whole car.',
      scene: () => svg(`${ground(236)}
        ${at(22, 92, core(C.lilac), { s: 1.45 })}${pill(66, 196, 'kernel = engine', { bg: C.lilac, size: 10.5, d: .3 })}
        ${[['Ubuntu', C.coral, 22], ['Debian', C.pink, 96], ['Fedora', C.sky, 170]].map(([n, c, y], i) => `${flow(`M118 135 C 160 135, 170 ${y + 30}, 214 ${y + 30}`, { color: c, dur: 1.2, dots: 1, delay: .6 + i * .25 })}${at(220, y, car(c, n), { s: 1.08, d: .4 + i * .2 })}`).join('')}
        ${txt(282, 252, 'distributions = whole cars', { size: 10.5, color: C.ink2, d: 1.2 })}
      `, { label: 'One glowing kernel engine feeds three different cars named Ubuntu, Debian and Fedora' }),
    },
    {
      tag: 'Big idea',
      title: 'What the kernel does',
      body: `<p>Every computer needs an <b>[[operating system|os]]</b>: the software that runs the machine for all your apps. Its core is the kernel.</p>
             <p>The kernel decides which program gets the processor next, shares out memory, and talks to disks, screens and networks. Apps <b>ask</b> the kernel. They don’t touch the hardware themselves.</p>`,
      key: 'Apps ask the kernel; the kernel drives the hardware.',
      scene: () => svg(`
        <rect x="14" y="12" width="332" height="62" rx="16" fill="#fff" fill-opacity=".75" stroke="#D5DCF7" stroke-width="1.6" class="fadein"/>
        ${tx(28, 30, 'APPS', { size: 9.5, color: C.muted, anchor: 'start', weight: 800 })}
        ${[[C.sky, 'browser'], [C.coral, 'music'], [C.mint, 'editor']].map(([c, n], i) => `${at(96 + i * 82, 26, win(c, 46, 32), { d: .1 + i * .12 })}${txt(119 + i * 82, 70, n, { size: 9.5, color: C.ink2, d: .2 + i * .12 })}`).join('')}
        ${at(150, 92, core(C.lilac), { s: 1, d: .4 })}${pill(258, 122, 'kernel', { bg: C.lilac, size: 11, d: .6 })}
        ${[[119, 'M119 78 C 119 92, 160 96, 168 108'], [201, 'M201 78 L 186 104'], [283, 'M283 78 C 283 94, 220 98, 204 110']].map(([, p], i) => flow(p, { color: C.sky, dur: 1.1, dots: 1, delay: .8 + i * .2, r: 3.6 })).join('')}
        <rect x="14" y="174" width="332" height="74" rx="16" fill="#fff" fill-opacity=".75" stroke="#D5DCF7" stroke-width="1.6" class="fadein" style="--d:.2s"/>
        ${tx(28, 192, 'HARDWARE', { size: 9.5, color: C.muted, anchor: 'start', weight: 800 })}
        ${at(70, 196, chip(), { s: 1, d: .5 })}${at(146, 204, ram(), { s: 1, d: .6 })}${at(248, 194, disk(), { s: 1, d: .7 })}
        ${[['processor', 88], ['memory', 173], ['disk', 270]].map(([n, x], i) => txt(x, 244, n, { size: 9.5, color: C.ink2, d: .7 + i * .1 })).join('')}
        ${[['M170 150 C 150 160, 100 170, 88 190'], ['M180 152 L 174 198'], ['M190 150 C 210 162, 262 170, 270 190']].map(([p], i) => flow(p, { color: C.mint, dur: 1.1, dots: 1, delay: 1.2 + i * .2, r: 3.6 })).join('')}
      `, { label: 'Three apps send requests down to the kernel, which drives the processor, memory and disk' }),
    },
    {
      tag: 'Big idea',
      title: 'Kernel + tools = a distribution',
      body: `<p>A kernel alone gives you nothing to type into. A <b>distribution</b> bundles the kernel with a [[shell|shell]], everyday tools, a way to install software and often a desktop.</p>
             <p>Strictly, “Linux” means only the kernel. In daily talk people use it for the whole system. Ubuntu, Debian, Fedora and Amazon Linux are all distributions.</p>`,
      key: 'Same kernel inside; different packaging outside.',
      scene: () => svg(`
        ${[['kernel', core(C.lilac), .62, -4, -4], ['shell & tools', terminal(['$ ls'], { w: 52, h: 38, size: 9.5, title: '', cursor: false }), 1, 0, 2], ['software installer', boxPkg(), 1.25, 4, 2], ['desktop', win(C.sky, 46, 32), 1, 0, 2]].map(([n, p, s, dx, dy], i) => `<g transform="translate(12 ${16 + i * 58})"><g class="rise" style="--d:${i * .18}s"><rect width="176" height="48" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/><g transform="translate(${8 + dx} ${6 + dy}) scale(${s})">${p}</g>${tx(68, 28, n, { size: 11, anchor: 'start', weight: 800 })}</g></g>${flow(`M190 ${40 + i * 58} C 214 ${40 + i * 58}, 214 128, 234 128`, { color: [C.lilac, C.ink2, C.sun, C.sky][i], dur: 1.2, dots: 1, delay: .8 + i * .15, r: 3.6 })}`).join('')}
        <g transform="translate(234 64)"><g class="pop" style="--d:1.1s"><rect width="112" height="128" rx="20" fill="${C.ink}"/><rect x="8" y="8" width="96" height="112" rx="14" fill="${C.steel2}"/>${tx(56, 30, 'a distribution', { size: 10.5, color: '#fff', weight: 800 })}
          ${['Ubuntu', 'Debian', 'Fedora', 'Amazon Linux'].map((n, i) => `<rect x="16" y="${42 + i * 18}" width="80" height="14" rx="7" fill="${[C.coral, C.pink, C.sky, C.sun][i]}"/>${tx(56, 52.5 + i * 18, n, { size: 9.5, color: i === 3 ? C.ink : '#fff', weight: 800 })}`).join('')}</g></g>
      `, { label: 'The kernel, shell and tools, a software installer and a desktop are bundled into one distribution, such as Ubuntu, Debian, Fedora or Amazon Linux' }),
    },
    {
      tag: 'Try it',
      title: 'Build a system, layer by layer',
      body: `<p>Start with bare hardware. Add one layer at a time and watch what you can do with the machine.</p>`,
      key: 'Each layer sits on the one below it.',
      mount(el) {
        let lv = 0;
        const L = [
          ['hardware', C.steel3], ['kernel', C.lilac], ['shell & tools', C.ink2], ['package manager', C.sun], ['desktop', C.sky],
        ];
        const paint = widget(el, {
          view: '0 0 360 220', label: 'A stack of layers on a computer, from hardware up to a desktop',
          controls: pills([['0', 'Hardware'], ['1', '+ Kernel'], ['2', '+ Tools'], ['3', '+ Installer'], ['4', '+ Desktop']], '0'),
        }, (sv, ro) => {
          const stack = L.map(([n, c], i) => {
            const on = i <= lv, y = 182 - i * 38;
            return `<g transform="translate(14 ${y})" opacity="${on ? 1 : .35}"><rect width="150" height="32" rx="10" fill="${on ? c : 'none'}" stroke="${on ? 'none' : '#B7BEDF'}" stroke-width="1.6" stroke-dasharray="${on ? '' : '5 4'}"/>${tx(75, 20.5, n, { size: 11, color: on ? (i === 3 ? C.ink : '#fff') : C.muted, weight: 800 })}</g>`;
          }).join('');
          // The screen on the right shows what the user gets.
          const scr = lv === 0 ? `<rect x="10" y="10" width="152" height="96" rx="6" fill="#0E1230"/>`
            : lv === 1 ? `<rect x="10" y="10" width="152" height="96" rx="6" fill="#0E1230"/><text x="20" y="32" font-size="10" fill="#8F9AD6" font-family="ui-monospace, Menlo, monospace">kernel running…</text>`
              : lv < 4 ? `<rect x="10" y="10" width="152" height="96" rx="6" fill="#161A36"/><text x="20" y="32" font-size="10.5" font-weight="700" fill="#5BE3B5" font-family="ui-monospace, Menlo, monospace">$ <tspan fill="#F4F6FF">${lv === 3 ? 'install an app' : 'ls'}</tspan></text><text x="20" y="50" font-size="10.5" fill="#DCE2FF" font-family="ui-monospace, Menlo, monospace">${lv === 3 ? 'done' : 'notes.txt'}</text><rect x="20" y="58" width="6.5" height="11" fill="#5BE3B5" class="blink"/>`
                : `<rect x="10" y="10" width="152" height="96" rx="6" fill="#CFDDFF"/><g transform="translate(22 22)">${win(C.coral, 64, 44)}</g><g transform="translate(76 46)">${win(C.mint, 72, 50)}</g><rect x="10" y="96" width="152" height="10" fill="#fff" opacity=".7"/>`;
          sv.innerHTML = `${stack}
            <g transform="translate(182 46)"><rect width="172" height="116" rx="12" fill="${C.ink}"/>${scr}<rect x="70" y="116" width="32" height="14" fill="${C.ink2}"/><rect x="50" y="130" width="72" height="8" rx="4" fill="${C.ink2}"/></g>
            ${tx(268, 30, 'what you get', { size: 10.5, color: C.muted, weight: 800 })}`;
          ro.innerHTML = [
            bad('A dark screen: nothing uses the hardware'),
            bad('The engine runs, but nothing to talk to'),
            note('You can type commands now'),
            good('Commands and new software: like a server'),
            good('Windows and a mouse: like a desktop'),
          ][lv];
        });
        el.onclick = (e) => { const b = e.target.closest('[data-v]'); if (b) { lv = +b.dataset.v; press(el, lv); paint(); } };
      },
    },
    {
      tag: 'Fact',
      title: 'Where Linux runs',
      body: `<ul><li><b>Cloud servers.</b> AWS makes its own distribution, Amazon Linux, for running apps in its cloud.</li>
             <li><b>Phones.</b> The Android kernel is based on a long-term Linux kernel, with Android changes added.</li>
             <li><b>Supercomputers.</b> The world’s fastest computers run it (next step).</li></ul>
             <p>It began on ordinary PCs and now runs on many kinds of processor.</p>`,
      key: 'The same kernel family runs in phones, servers and supercomputers.',
      scene: () => svg(`${ground(240)}
        ${at(150, 10, core(C.lilac), { s: 1 })}
        ${[['M164 66 C 130 90, 70 92, 62 116', C.sky], ['M180 72 L 180 128', C.coral], ['M196 66 C 230 90, 290 92, 296 116', C.mint]].map(([p, c], i) => flow(p, { color: c, dur: 1.2, dots: 1, delay: .5 + i * .2 })).join('')}
        ${at(30, 120, rack({ units: 4 }), { d: .3 })}${at(160, 136, phone(), { s: 1.2, d: .45 })}${at(236, 140, datacenter(), { s: .9, d: .6 })}
        ${pill(62, 226, 'cloud servers', { bg: C.sky, size: 10.5, d: .7 })}${pill(180, 226, 'Android', { bg: C.coral, size: 10.5, d: .8 })}${pill(296, 226, 'supercomputers', { bg: C.mint, size: 10.5, d: .9 })}
      `, { label: 'The Linux kernel feeds cloud servers, Android phones and supercomputers' }),
    },
    {
      tag: 'Fact',
      title: '500 out of 500',
      body: `<p>Twice a year the <b>TOP500</b> project lists the 500 fastest supercomputers in the world.</p>
             <p>On the <b>November 2026</b> list, <b>all 500</b> run Linux. When people need the most computing power on Earth, they choose Linux.</p>`,
      key: 'Every one of the 500 fastest supercomputers runs Linux (November 2026).',
      scene: () => {
        let dots = '';
        for (let r = 0; r < 20; r++) {
          let row = '';
          for (let c = 0; c < 25; c++) row += `<circle cx="${c * 8.6}" cy="0" r="3.1" fill="${C.mint}" data-flat=""/>`;
          dots += `<g transform="translate(0 ${r * 9})"><g class="pop" style="--d:${(r * .05).toFixed(2)}s">${row}</g></g>`;
        }
        return svg(`<rect x="12" y="44" width="228" height="196" rx="16" fill="#fff" fill-opacity=".8" stroke="#D5DCF7" stroke-width="1.6" class="fadein"/>
          <g transform="translate(23 58)">${dots}</g>
          ${tx(126, 32, 'each dot = one supercomputer', { size: 10, color: C.muted })}
          ${stat(250, 70, '500', 'run Linux', { color: C.mint, d: 1.1, w: 100 })}
          ${txt(300, 158, 'of 500', { size: 13, color: C.ink, d: 1.3, head: true })}${txt(300, 176, 'TOP500 list', { size: 10, color: C.muted, d: 1.4 })}${txt(300, 190, 'November 2026', { size: 10, color: C.muted, d: 1.4 })}
        `, { label: 'Five hundred green dots, one per supercomputer on the November 2026 TOP500 list, all running Linux' });
      },
    },
    {
      tag: 'Big idea',
      title: 'Open for anyone to read',
      body: `<p>Linux is <b>[[open source|open-source]]</b>: anyone may read its code, change it and share it, free of charge.</p>
             <p>The kernel uses the <b>GNU General Public License, version 2</b>. One rule matters most: if you share a changed version, you must also make its code available. So improvements flow back to everyone.</p>`,
      key: 'Free to read, change and share, as long as you share your changes too.',
      scene: () => svg(`${ground(238)}
        ${at(146, 18, doc({ lines: 5, accent: C.lilac }), { s: 1.7 })}${pill(180, 116, 'GPL version 2', { bg: C.lilac, size: 10.5, d: .3 })}
        ${[[30, C.coral, 'read'], [160, C.sky, 'change'], [290, C.mint, 'share']].map(([x, c, n], i) => `${at(x, 162, person({ color: c }), { s: 1.4, d: .4 + i * .2 })}${pill(x + 21, 148, n, { bg: c, size: 10.5, d: .6 + i * .2 })}`).join('')}
        ${flow('M142 64 C 90 66, 54 96, 51 134', { color: C.coral, dur: 1.4, dots: 1, delay: .9 })}
        ${flow('M314 134 C 310 96, 272 66, 220 64', { color: C.mint, dur: 1.4, dots: 1, delay: 1.1 })}
        ${at(206, 170, doc({ lines: 3, accent: C.sky }), { s: .8, d: 1 })}
      `, { label: 'Open code that people can read, change and share, with changes flowing back' }),
    },
    {
      tag: 'Recap',
      title: 'Linux in one picture',
      body: `<ul><li>The <b>kernel</b> is the engine: it shares the hardware between programs.</li><li>A <b>distribution</b> adds a shell, tools, an installer and often a desktop.</li><li>Linux runs cloud servers, Android phones and all 500 top supercomputers (November 2026).</li><li>It is <b>open source</b> under GPL version 2.</li></ul>`,
      scene: () => svg(`${ground(238)}
        ${at(30, 126, car(C.coral, 'distro'), { s: 1.25 })}${at(66, 40, core(C.lilac), { s: .8, d: .3 })}${pill(132, 52, 'kernel', { bg: C.lilac, size: 10, d: .5 })}${flow('M90 90 L 90 130', { color: C.lilac, dur: .9, dots: 1, delay: .7 })}
        ${at(200, 150, server(), { s: 1, d: .5 })}${at(256, 158, phone(), { s: .95, d: .6 })}${at(300, 144, rack({ units: 3 }), { s: .75, d: .7 })}
        ${at(208, 34, nimbus({ mood: 'happy' }), { s: 1.05, anim: 'float', d: .9 })}
      `, { label: 'Recap: a kernel engine inside a distribution car, next to a server, a phone and a rack' }),
    },
  ],
  quiz: [
    { q: 'Ubuntu and Fedora look different. What do they have in common?', options: ['They share the same desktop and apps', 'The same company makes both of them', 'Both are built around the Linux kernel', 'They use the same package installer'], answer: 2, why: 'Both are [[distributions|distribution]]: different packaging around the same kind of engine, the Linux [[kernel|kernel]].' },
    { q: 'A music app wants to read a song from the disk. What happens?', options: ['It asks the kernel, which reads the disk', 'It talks to the disk hardware itself', 'It asks the desktop to fetch the file', 'It asks the installer to copy the song'], answer: 0, why: 'Apps never touch the hardware directly. They ask the kernel, and the kernel drives the disk.' },
    { q: 'You fix a bug in the Linux kernel and give your version to customers. What does the GPL version 2 ask of you?', options: ['Nothing, once the code is yours', 'Pay a licence fee to Linus Torvalds', 'Keep your changed code secret', 'Make the code of your version available'], answer: 3, why: 'That is the deal of this [[open source|open-source]] licence: shared changes come with their code.' },
    { q: 'You install a distribution with no desktop. What do you use it with?', options: ['A mouse and on-screen menus', 'Typed commands in a shell', 'Nothing: it cannot be used', 'A special phone app only'], answer: 1, why: 'Without a desktop you still have the [[shell|shell]] and tools, so you type commands. Many servers work this way.' },
  ],
  recap: 'The Linux <b>kernel</b> is the engine that shares the hardware between programs. A <b>distribution</b> wraps it with a shell, tools and an installer, and it runs everything from Android phones to all 500 top supercomputers.',
  sources: [
    { label: 'kernel.org: What is Linux?', url: 'https://www.kernel.org/linux.html' },
    { label: 'AWS Docs: What is Amazon Linux 2023?', url: 'https://docs.aws.amazon.com/linux/al2023/ug/what-is-amazon-linux.html' },
    { label: 'kernel.org docs: Linux kernel licensing rules (GPL-2.0)', url: 'https://www.kernel.org/doc/html/latest/process/license-rules.html' },
    { label: 'Android Open Source Project: Kernel overview', url: 'https://source.android.com/docs/core/architecture/kernel' },
    { label: 'TOP500: List statistics, operating system family (November 2026)', url: 'https://www.top500.org/statistics/list/' },
  ],
};
