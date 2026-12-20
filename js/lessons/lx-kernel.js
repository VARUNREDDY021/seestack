import { svg, at, C, person, chip, check, cross, flow, pill, txt, nimbus, ground, drawLine } from '../art.js';
import { terminal, core, router, doc, stopwatch, shield } from '../art2.js';
import { card, area, tx, code, widget, good, bad, note } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';

/** Small app window, w x 52. */
const win = (label, c = C.sky, w = 82) => `<rect width="${w}" height="52" rx="10" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>
  <path d="M0 10 a10 10 0 0 1 10 -10 h${w - 20} a10 10 0 0 1 10 10 v4 h-${w}z" fill="${c}"/>
  <circle cx="9" cy="7.5" r="2.2" fill="#fff" opacity=".85"/><circle cx="16" cy="7.5" r="2.2" fill="#fff" opacity=".6"/>
  <rect x="10" y="22" width="${w - 32}" height="4" rx="2" fill="#DCE2F5"/><rect x="10" y="30" width="${w - 46}" height="4" rx="2" fill="#DCE2F5"/>
  ${tx(w / 2, 47, label, { size: 9.5, weight: 800, color: C.ink2 })}`;

/** Glass counter wall with a pass-through slot between y0 and y1. */
const glassWall = (x, top, bottom, y0, y1) => `<g class="fadein">
  <rect x="${x - 5}" y="${top}" width="10" height="${y0 - top}" rx="5" fill="#CFE0FF" stroke="#9DB6F5" stroke-width="1.4"/>
  <rect x="${x - 5}" y="${y1}" width="10" height="${bottom - y1}" rx="5" fill="#CFE0FF" stroke="#9DB6F5" stroke-width="1.4"/>
  <path d="M${x - 2} ${top + 8} V${y0 - 8} M${x - 2} ${y1 + 8} V${bottom - 8}" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".9"/>
  <rect x="${x - 14}" y="${y1 - 2}" width="28" height="6" rx="3" fill="${C.ink2}"/></g>`;

/** Memory stick, ~56 x 22. */
const ram = () => `<rect width="56" height="18" rx="3" fill="${C.mint}"/>${[0, 1, 2, 3].map((i) => `<rect x="${5 + i * 12.5}" y="4" width="9" height="9" rx="1.5" fill="#0B6B54"/>`).join('')}${[...Array(10)].map((_, i) => `<rect x="${3 + i * 5.2}" y="18" width="3" height="4" fill="#C9A24A"/>`).join('')}`;

/** Disk, ~44 x 30. */
const disk = () => `<rect width="44" height="30" rx="6" fill="${C.steel2}"/><circle cx="16" cy="15" r="9" fill="#C9D1F7"/><circle cx="16" cy="15" r="2.4" fill="${C.steel}"/><path d="M16 15 L32 22" stroke="${C.sun}" stroke-width="2.4" stroke-linecap="round"/><circle cx="37" cy="7" r="2" fill="${C.mint}"/>`;

export default {
  id: 'lx-kernel',
  title: 'Kernel, system calls and user space',
  steps: [
    {
      tag: 'Story',
      title: 'The bank counter',
      body: `<p>In a bank you never walk into the vault. You go to the counter, fill in a slip, and a clerk behind the glass does it for you.</p>
             <p>Linux works the same way. Your programs live in the hall. The <b>[[kernel|kernel]]</b> sits behind the glass with the disks, memory and network. A <b>[[system call|system-call]]</b> is the slip you pass through the window.</p>`,
      key: 'Programs ask; the kernel does the real work.',
      scene: () => svg(`
        ${area(10, 14, 166, 232, 'USER SPACE', { color: C.sky, fill: C.sky2, fo: .55 })}
        ${area(186, 14, 164, 232, 'KERNEL SPACE', { color: C.lilac, fill: C.lilac2, fo: .55, d: .15 })}
        ${glassWall(181, 40, 236, 118, 160)}
        ${at(30, 150, person({ color: C.coral }), { s: 1.35, d: .3 })}
        ${at(92, 166, person({ color: C.sun }), { s: 1.05, d: .45 })}
        ${at(22, 60, `<g transform="scale(.9)">${win('my app', C.coral)}</g>`, { d: .35 })}
        ${pill(124, 112, 'system call', { bg: C.ink, size: 10, d: .7 })}
        ${flow('M78 160 C 120 158, 150 140, 214 140', { color: C.sun, dur: 1.4, dots: 2, delay: .9 })}
        ${at(228, 48, core(C.lilac), { s: 1.15, d: .5 })}
        ${at(206, 158, chip(), { d: .8 })}${at(254, 160, disk(), { s: .9, d: .9 })}${at(298, 164, ram(), { s: .78, d: 1 })}
        ${txt(268, 226, 'disks · memory · network', { size: 10, color: C.ink2, d: 1.1 })}
      `, { label: 'Programs in user space pass a request through a glass counter to the kernel, which guards the hardware' }),
    },
    {
      tag: 'Big idea',
      title: 'Two worlds: user space and kernel space',
      body: `<p>Everything you run, from the shell to a web server, runs in <b>[[user space|user-space]]</b>. It can’t touch hardware directly.</p>
             <p>The kernel runs in <b>kernel space</b>. It shares the CPU between programs, hands out memory, and talks to disks and network cards. <code>vmstat</code> even splits CPU time this way: <code>us</code> is user code, <code>sy</code> is kernel code.</p>`,
      key: 'User space asks. Kernel space controls the hardware.',
      scene: () => svg(`
        <g class="rise"><rect x="12" y="10" width="336" height="76" rx="16" fill="${C.sky2}" stroke="${C.sky}" stroke-width="1.6"/></g>
        ${tx(26, 28, 'USER SPACE', { size: 10, anchor: 'start', color: C.sky, weight: 800 })}
        ${at(26, 32, win('shell', C.mint, 92), { s: .92, d: .2 })}${at(132, 32, win('web server', C.coral, 92), { s: .92, d: .3 })}${at(238, 32, win('editor', C.sun, 92), { s: .92, d: .4 })}
        ${[72, 178, 284].map((x, i) => flow(`M${x} 84 L${x} 116`, { color: [C.mint, C.coral, C.sun][i], dur: .9, dots: 1, delay: .7 + i * .15 })).join('')}
        <path d="M12 100 H348" stroke="${C.ink2}" stroke-width="1.6" stroke-dasharray="5 5" class="fadein" style="--d:.5s"/>
        ${pill(180, 100, 'system calls', { bg: C.ink, size: 10, d: .6 })}
        <g class="rise" style="--d:.5s"><rect x="12" y="116" width="336" height="64" rx="16" fill="${C.lilac2}" stroke="${C.lilac}" stroke-width="1.6"/></g>
        ${tx(26, 134, 'KERNEL', { size: 10, anchor: 'start', color: C.lilac, weight: 800 })}
        ${at(150, 117, core(C.lilac), { s: 1, d: .7 })}
        ${pill(80, 160, 'processes · memory', { bg: '#fff', fg: C.ink2, size: 9.5, d: .9 })}${pill(282, 160, 'files · network', { bg: '#fff', fg: C.ink2, size: 9.5, d: 1 })}
        ${tx(26, 204, 'HARDWARE', { size: 10, anchor: 'start', color: C.muted, weight: 800 })}
        ${at(110, 194, chip(), { d: 1.1 })}${at(168, 198, ram(), { s: .9, d: 1.2 })}${at(232, 196, disk(), { s: .9, d: 1.3 })}${at(286, 188, router(), { s: .7, d: 1.4 })}
      `, { label: 'Three layers: programs in user space, the kernel below them, and the hardware at the bottom' }),
    },
    {
      tag: 'Big idea',
      title: 'How a call crosses the glass',
      body: `<p>Your code rarely makes system calls by hand. It calls a small <b>wrapper</b> in the C library (usually <b>glibc</b>), such as <code>read()</code>.</p>
             <p>The wrapper puts the call’s number and arguments in CPU registers and runs a special instruction (<code>syscall</code> on x86-64). The CPU jumps into the kernel, which does the work and hands back a result.</p>`,
      key: 'Your code → C library wrapper → kernel → result back.',
      scene: () => svg(`
        ${at(14, 84, win('your code', C.coral, 84), { d: .1 })}${pill(56, 154, 'read(fd, buf, n)', { bg: '#fff', fg: C.ink2, size: 9.5, d: .3 })}
        ${flow('M100 110 L 128 110', { color: C.coral, dur: .8, dots: 1, delay: .5 })}
        <g class="pop" style="--d:.4s"><rect x="130" y="84" width="70" height="52" rx="12" fill="${C.sky}"/>${tx(165, 106, 'C library', { size: 10.5, color: '#fff', weight: 800 })}${tx(165, 121, 'glibc', { size: 9.5, color: '#E4ECFF', weight: 700 })}</g>
        <path d="M222 28 V232" stroke="${C.ink2}" stroke-width="2" stroke-dasharray="6 5" class="fadein" style="--d:.5s"/>
        ${tx(214, 40, 'user', { size: 10, anchor: 'end', color: C.sky, weight: 800 })}${tx(230, 40, 'kernel', { size: 10, anchor: 'start', color: C.lilac, weight: 800 })}
        ${flow('M202 110 L 252 110', { color: C.sun, dur: .8, dots: 1, delay: .8 })}${pill(222, 76, 'syscall', { bg: C.sun, fg: C.ink, size: 10, d: .9 })}
        ${at(252, 80, core(C.lilac), { d: .7 })}
        ${flow('M282 142 L 282 176', { color: C.lilac, dur: .8, dots: 1, delay: 1.1 })}${at(260, 178, disk(), { d: 1 })}
        ${flow('M250 124 C 200 196, 120 200, 58 158', { color: C.mint, dur: 1.6, dots: 1, delay: 1.4 })}${pill(150, 210, 'result: 120 bytes', { bg: C.mint, size: 10, d: 1.5 })}
      `, { label: 'Your code calls a C library wrapper, which uses the syscall instruction to enter the kernel; the kernel reads the disk and returns a result' }),
    },
    {
      tag: 'Try it',
      title: 'Watch a program read a file',
      body: `<p>A program that prints a file usually makes four system calls. Tap <b>Next call</b> and watch each one cross into the kernel and come back with a number.</p>
             <p>The number <b>3</b> is a <b>file descriptor</b>: the kernel’s ticket for the open file.</p>`,
      key: 'openat → read → write → close. Each one is a trip to the kernel.',
      mount(el) {
        const S = [
          { call: '', res: '', m: 'The program is ready. It wants notes.txt on the screen.', c: C.muted },
          { call: 'openat(AT_FDCWD, "notes.txt", O_RDONLY)', res: '= 3', m: 'openat: “Open notes.txt for reading.” The kernel returns ticket 3.', c: C.sky },
          { call: 'read(3, ..., 4096)', res: '= 120', m: 'read: “Give me up to 4096 bytes from ticket 3.” The kernel copies 120 bytes.', c: C.mint },
          { call: 'write(1, ..., 120)', res: '= 120', m: 'write: “Put 120 bytes on ticket 1.” Ticket 1 is the screen (standard output).', c: C.sun },
          { call: 'close(3)', res: '= 0', m: 'close: “I’m done with ticket 3.” 0 means it worked.', c: C.lilac },
        ];
        let i = 0;
        const paint = widget(el, {
          view: '0 0 360 220', label: 'A program making openat, read, write and close system calls one by one',
          controls: '<div class="w-row"><button class="w-pill" data-a="next">Next call ▶</button><button class="w-pill" data-a="reset">↺ Start again</button></div>',
        }, (sv, ro) => {
          const s = S[i];
          const log = S.slice(1, i + 1).map((x, k) => `<text x="20" y="${161 + k * 14}" font-size="10.5" font-weight="600" fill="${k === i - 1 ? '#F4F6FF' : '#8F97C9'}" ${MONO}>${x.call} ${x.res}</text>`).join('');
          sv.innerHTML = `<rect x="8" y="6" width="166" height="128" rx="14" fill="${C.sky2}" stroke="${C.sky}" stroke-width="1.4"/>${tx(20, 22, 'USER SPACE', { size: 10, anchor: 'start', color: C.sky, weight: 800 })}
            <rect x="186" y="6" width="166" height="128" rx="14" fill="${C.lilac2}" stroke="${C.lilac}" stroke-width="1.4"/>${tx(198, 22, 'KERNEL', { size: 10, anchor: 'start', color: C.lilac, weight: 800 })}
            <g transform="translate(30 42)">${win('program', C.coral, 84)}</g>
            <g transform="translate(240 34) scale(.9)">${core(C.lilac)}</g>
            ${i === 4 ? '' : `<g transform="translate(206 96) scale(.62)">${doc({ accent: C.sky })}</g>${tx(232, 130, 'notes.txt', { size: 10.5, color: C.ink2 })}`}
            ${i >= 3 ? `<g transform="translate(292 86)"><rect width="50" height="32" rx="5" fill="${C.ink}"/><rect x="5" y="5" width="40" height="18" rx="2" fill="#2B3160"/><path d="M10 11 h24 M10 16 h16" stroke="#5BE3B5" stroke-width="2" stroke-linecap="round"/></g>${tx(317, 128, 'screen', { size: 10.5, color: C.ink2 })}` : ''}
            ${i ? `${flow('M116 62 C 160 50, 200 50, 238 58', { color: s.c, dur: 1, dots: 1 })}${flow('M240 80 C 200 92, 160 92, 116 82', { color: C.mint, dur: 1, dots: 1, delay: .5 })}<g transform="translate(130 92)"><rect width="${s.res.length * 7.5 + 14}" height="20" rx="10" fill="${C.mint}"/>${tx((s.res.length * 7.5 + 14) / 2, 14, s.res, { size: 11, color: '#fff', weight: 800 })}</g>` : ''}
            <rect x="8" y="142" width="344" height="72" rx="12" fill="${C.ink}"/>
            ${i ? log : `<text x="22" y="164" font-size="10.5" font-weight="600" fill="#8F97C9" ${MONO}>strace would log each call here</text>`}`;
          ro.innerHTML = i === 0 ? note(s.m) : i === 4 ? good(s.m) : note(s.m);
          el.querySelector('[data-a="next"]').disabled = i === 4;
        });
        el.onclick = (e) => { const b = e.target.closest('[data-a]'); if (!b) return; i = b.dataset.a === 'reset' ? 0 : Math.min(4, i + 1); paint(); };
      },
    },
    {
      tag: 'Fact',
      title: 'strace: listen at the counter',
      body: `<p><b>[[strace|strace]]</b> runs a program and prints every system call it makes, with the arguments and the result. You don’t need the program’s source code.</p>
             <ul><li><code>strace -e trace=openat cat /etc/hostname</code>: only show opens.</li><li><code>strace -c ls</code>: a count of calls and time, not each line.</li><li><code>sudo strace -p 1234</code>: attach to a running process.</li></ul>`,
      key: 'strace shows what a program asks the kernel for.',
      scene: () => svg(`
        ${at(10, 22, terminal([
          '$ strace -e trace=openat cat /etc/hostname',
          ['openat(AT_FDCWD, "/etc/ld.so.cache", ...) = 3', '#A9B2E6'],
          ['openat(AT_FDCWD, "/lib/.../libc.so.6", ...) = 3', '#A9B2E6'],
          ['openat(AT_FDCWD, "/etc/hostname", O_RDONLY) = 3', '#5BE3B5'],
          ['web-01', '#FFD98A'],
          ['+++ exited with 0 +++', '#A9B2E6'],
        ], { w: 340, h: 150, size: 10, title: 'strace' }))}
        ${pill(96, 200, 'libraries load first', { bg: C.steel2, size: 10.5, d: 2 })}${pill(262, 200, 'then your file: ticket 3', { bg: C.mint, size: 10.5, d: 2.2 })}
        ${flow('M96 188 L 96 172', { color: C.steel3, dur: .9, dots: 1, delay: 2.2 })}${flow('M262 188 L 262 172', { color: C.mint, dur: .9, dots: 1, delay: 2.4 })}
      `, { label: 'Terminal running strace on cat: it opens shared libraries first, then /etc/hostname, which gets file descriptor 3' }),
    },
    {
      tag: 'Fact',
      title: 'Errors come back as names',
      body: `<p>When a call fails, strace shows <code>-1</code> and an error name, then its meaning:</p>
             <p><code>openat(AT_FDCWD, "nope.txt", O_RDONLY) = -1 ENOENT (No such file or directory)</code></p>
             <p>This is often the fastest way to see <b>which</b> file a program could not find or open, when its own error message is vague.</p>`,
      key: '-1 ENOENT: missing file. -1 EACCES: permission denied.',
      scene: () => svg(`
        ${code(12, 20, 336, [['openat(..., "nope.txt", O_RDONLY)', '#DCE2FF'], ['  = -1 ENOENT (No such file or directory)', '#FF9C8A']], { size: 10 })}
        ${card(12, 92, 164, 66, { title: '-1', lines: ['the call failed'], icon: cross(), color: C.coral, d: .4, size: 16 })}
        ${card(184, 92, 164, 66, { title: 'ENOENT', lines: ['no such file'], icon: `<g transform="translate(3 0) scale(.55)">${doc({ accent: C.coral })}</g>`, color: C.coral, d: .6, size: 12.5 })}
        ${card(12, 168, 336, 66, { title: 'EACCES: Permission denied', lines: ['the file exists, but you may not open it'], icon: `<g transform="translate(2 0) scale(.62)">${shield(C.sun)}</g>`, color: C.sun, d: .8, size: 12.5 })}
      `, { label: 'A failed openat returns minus one with ENOENT, meaning no such file; EACCES means permission denied' }),
    },
    {
      tag: 'Careful',
      title: 'Listening slows the counter',
      body: `<p>strace stops the program at every call so it can read it. The strace manual says it plainly: a traced process runs more slowly.</p>
             <p>On a busy production server, trace briefly, narrow it with <code>-e trace=</code>, and detach with <b>Ctrl+C</b>. Don’t leave it attached.</p>`,
      key: 'strace is a microscope, not a monitor. Use it briefly.',
      scene: () => svg(`
        ${area(12, 22, 336, 96, 'NORMAL', { color: C.mint, fill: C.mint2, dash: false })}
        ${at(26, 52, win('app', C.mint, 70), { s: .9 })}${flow('M96 76 L 300 76', { color: C.mint, dur: .7, dots: 4 })}${at(300, 58, core(C.lilac), { s: .62, d: .2 })}
        ${area(12, 134, 336, 104, 'TRACED BY STRACE', { color: C.coral, fill: C.coral2, dash: false, d: .3 })}
        ${at(26, 166, win('app', C.coral, 70), { s: .9, d: .4 })}${flow('M96 190 L 300 190', { color: C.coral, dur: 3, dots: 2, delay: .6 })}${at(300, 172, core(C.lilac), { s: .62, d: .5 })}
        <g class="pop" style="--d:.8s"><circle cx="196" cy="168" r="13" fill="#fff" stroke="${C.ink2}" stroke-width="3"/><path d="M205 177 l9 9" stroke="${C.ink2}" stroke-width="4" stroke-linecap="round"/><circle cx="196" cy="168" r="7" fill="${C.sky2}"/></g>
        ${at(316, 142, stopwatch(C.coral), { s: .7, d: 1 })}
      `, { label: 'An app making calls quickly, and the same app traced by strace making calls slowly' }),
    },
    {
      tag: 'Fact',
      title: 'A promise that keeps old programs working',
      body: `<p>Kernel developers treat system calls as a contract. The kernel’s own guide says a new system call “has to be supported indefinitely”.</p>
             <p>That’s why a program built years ago usually still runs on today’s kernel: it asks through the same windows in the same way.</p>`,
      key: 'System calls are a long-term contract between programs and the kernel.',
      scene: () => svg(`${ground(226)}
        ${drawLine('M30 204 H330', { color: C.ink2, width: 2.4, len: 320 })}
        ${[['years ago', 50], ['today', 300]].map(([t, x], i) => `<circle cx="${x}" cy="204" r="5" fill="${C.ink2}" class="pop" style="--d:${.2 + i * .3}s"/>${txt(x, 222, t, { size: 10.5, color: C.ink2, d: .3 + i * .3 })}`).join('')}
        ${at(14, 92, win('old program', C.sun, 92), { d: .3 })}${at(264, 66, core(C.lilac), { s: 1.2, d: .6 })}${pill(300, 152, 'kernel today', { bg: C.lilac, size: 10, d: .8 })}
        ${flow('M108 118 C 160 100, 210 100, 262 100', { color: C.sun, dur: 1.3, dots: 2, delay: 1 })}${flow('M262 118 C 210 136, 160 136, 108 128', { color: C.mint, dur: 1.3, dots: 2, delay: 1.5 })}
        ${pill(184, 70, 'same system calls', { bg: C.ink, size: 10, d: 1.1 })}${at(172, 150, check(), { d: 1.6 })}
      `, { label: 'A program built years ago still talks to today’s kernel through the same system calls' }),
    },
    {
      tag: 'Recap',
      title: 'Behind the glass',
      body: `<ul><li><b>User space</b>: your programs. No direct hardware access.</li><li><b>Kernel space</b>: the kernel shares CPU, memory, disks and network.</li><li><b>System calls</b> like <code>openat</code>, <code>read</code>, <code>write</code> and <code>close</code> are the window between them.</li><li><code>strace</code> shows those calls, but slows the program.</li></ul>`,
      scene: () => svg(`
        ${at(140, 70, core(C.lilac), { s: 1.35 })}
        ${[[20, 30, 'shell', C.mint], [254, 30, 'web', C.coral], [20, 170, 'database', C.sky], [254, 170, 'editor', C.sun]].map(([x, y, l, c], i) => `${at(x, y, win(l, c, 86), { d: .3 + i * .15 })}${flow(`M${x < 100 ? 108 : 252} ${y + 26} C ${x < 100 ? 140 : 220} ${y + 26}, ${x < 100 ? 150 : 210} 110, ${x < 100 ? 160 : 200} 112`, { color: c, dur: 1.2, dots: 1, delay: .8 + i * .2 })}`).join('')}
        ${at(140, 182, nimbus({ mood: 'wink' }), { s: .9, anim: 'float', d: 1.2 })}
      `, { label: 'Recap: four programs send system calls to the kernel in the middle' }),
    },
  ],
  quiz: [
    { q: 'A web server wants to read a photo from disk. What does it do?', options: ['Talks to the disk hardware directly', 'Asks the kernel with a system call such as read', 'Asks another program to lend it the disk', 'Loads its own disk driver into memory'], answer: 1, why: 'Programs in [[user space|user-space]] can’t touch hardware. They ask the [[kernel|kernel]] with a [[system call|system-call]].' },
    { q: 'strace shows <code>openat(..., "config.yml", O_RDONLY) = -1 ENOENT</code>. What is wrong?', options: ['The disk is full, so the file can’t open', 'The program has no permission to read it', 'config.yml was not found at that path', 'The file is too big to open read-only'], answer: 2, why: 'ENOENT means “No such file or directory”. Check the path the program is really using.' },
    { q: 'Why not leave strace attached to a busy production process all day?', options: ['It fills the disk by deleting old logs', 'It is only allowed on test machines', 'It changes the program’s code as it runs', 'It makes the traced process run slower'], answer: 3, why: 'strace stops the process at each call. Trace briefly, narrow with <code>-e trace=</code>, then detach.' },
    { q: 'A program from years ago still runs on a brand-new kernel. Why is that usually true?', options: ['The kernel keeps supporting existing system calls', 'Old programs are copied into the kernel itself', 'Old programs never use any system calls', 'Every program is rebuilt by the kernel at boot'], answer: 0, why: 'Kernel developers treat system calls as a long-term contract that has to be supported indefinitely.' },
  ],
  recap: 'Programs run in <b>user space</b> and ask the <b>kernel</b> for everything through <b>system calls</b> like <code>openat</code>, <code>read</code> and <code>write</code>. <b>strace</b> lets you watch those calls.',
  sources: [
    { label: 'man7.org: syscalls(2), the Linux system call list', url: 'https://man7.org/linux/man-pages/man2/syscalls.2.html' },
    { label: 'man7.org: syscall(2), how calls enter the kernel on each CPU', url: 'https://man7.org/linux/man-pages/man2/syscall.2.html' },
    { label: 'man7.org: strace(1)', url: 'https://man7.org/linux/man-pages/man1/strace.1.html' },
    { label: 'kernel.org: Adding a new system call', url: 'https://docs.kernel.org/process/adding-syscalls.html' },
    { label: 'man7.org: vmstat(8), user and system CPU time', url: 'https://man7.org/linux/man-pages/man8/vmstat.8.html' },
  ],
};
