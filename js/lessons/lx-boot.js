import { svg, at, C, esc, person, chip, flow, pill, txt, nimbus, ground, drawLine, boxPkg, gear, wrench, check, cross, warn } from '../art.js';
import { terminal, doc, core } from '../art2.js';
import { tx, widget, good, note, F } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
const mono = (x, y, s, { size = 10.5, color = '#DCE2FF', anchor = 'start', weight = 600 } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${color}" ${MONO}>${esc(s)}</text>`;

/** Power button, 40 x 40. */
const power = (c = C.mint) => `<circle cx="20" cy="20" r="26" fill="${c}" fill-opacity=".18" class="throb"/><circle cx="20" cy="20" r="20" fill="${c}"/>
  <path d="M20 9.5 v10" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/><path d="M13.2 14.2 a9.6 9.6 0 1 0 13.6 0" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round"/>`;

/** A monitor with a dark display, w x h. */
const monitor = (w, h, inner = '') => `<rect x="${w / 2 - 16}" y="${h}" width="32" height="10" fill="${C.steel2}"/><rect x="${w / 2 - 34}" y="${h + 8}" width="68" height="7" rx="3.5" fill="${C.steel}"/>
  <rect width="${w}" height="${h}" rx="12" fill="${C.steel}"/><rect x="6" y="6" width="${w - 12}" height="${h - 12}" rx="7" fill="#0F1330" data-flat=""/>${inner}`;

/** Memory stick, w x 26. */
const ram = (w = 96, c = C.mint) => `<rect width="${w}" height="24" rx="4" fill="${c}"/>${[0, 1, 2, 3].map((i) => `<rect x="${7 + i * (w - 10) / 4}" y="5" width="${(w - 10) / 4 - 6}" height="11" rx="2" fill="${C.steel}"/>`).join('')}
  ${[...Array(Math.floor((w - 8) / 6))].map((_, i) => `<rect x="${5 + i * 6}" y="24" width="3" height="4" fill="#C9A24A" data-flat=""/>`).join('')}`;

/** A disk drawn as a bar split into partitions. parts: [{f, color, label}]. */
const slab = (parts, { w = 200, h = 34, size = 9.5 } = {}) => {
  let x = 4, o = '';
  const inner = w - 8 - (parts.length - 1) * 3;
  parts.forEach((p) => {
    const pw = p.f * inner;
    o += `<rect x="${x}" y="4" width="${pw}" height="${h - 8}" rx="5" fill="${p.color}"/>${p.label ? `<text x="${x + pw / 2}" y="${h / 2 + size * 0.36}" text-anchor="middle" font-size="${size}" font-weight="800" fill="#fff" ${F}>${esc(p.label)}</text>` : ''}`;
    x += pw + 3;
  });
  return `<rect width="${w}" height="${h}" rx="9" fill="${C.steel}"/>${o}`;
};

const STAGES = [
  { name: 'Power', color: C.muted },
  { name: 'Firmware', color: C.sun },
  { name: 'GRUB', color: C.sky },
  { name: 'Kernel', color: C.lilac },
  { name: 'systemd', color: C.mint },
  { name: 'Login', color: C.coral },
];

/** What the screen shows at each stage of the step-through. */
function bootScreen(i) {
  const W = 250, H = 132;
  const L = (k, s, c) => mono(20, 30 + k * 18, s, { color: c, size: 10.5 });
  let inner = '';
  if (i === 0) inner = `<g transform="translate(105 38)">${power(C.mint)}</g>${tx(125, 108, 'press the power button', { size: 10.5, color: '#A9B2E6' })}`;
  if (i === 1) inner = `${L(0, 'UEFI firmware', '#FFD98A')}${L(1, '> set up CPU and memory')}${L(2, '> find the boot entry')}${L(3, '> start the boot loader', '#5BE3B5')}`;
  if (i === 2) inner = `${mono(125, 26, 'GNU GRUB', { anchor: 'middle', color: '#A9B2E6', size: 10 })}
    <rect x="16" y="34" width="218" height="17" rx="3" fill="${C.sky}" data-flat=""/>${mono(22, 46, '*Linux', { color: '#fff' })}
    ${mono(22, 66, ' Advanced options')}${mono(22, 84, ' UEFI Firmware Settings')}${mono(125, 114, 'booting in 5s', { anchor: 'middle', color: '#FFD98A', size: 10 })}`;
  if (i === 3) inner = `${L(0, 'kernel: set up CPU, memory', '#CDBDFF')}${L(1, 'kernel: load drivers')}${L(2, 'initramfs: find root disk')}${L(3, 'switch root to /', '#5BE3B5')}`;
  if (i === 4) inner = [['Local File Systems'], ['Basic System'], ['Multi-User System']].map(([t], k) =>
    `${mono(16, 34 + k * 22, '[', { color: '#DCE2FF', size: 10 })}${mono(23, 34 + k * 22, ' OK ', { color: '#5BE3B5', size: 10, weight: 800 })}${mono(52, 34 + k * 22, ']', { color: '#DCE2FF', size: 10 })}${mono(62, 34 + k * 22, `Reached target ${t}`, { size: 9.5 })}`).join('')
    + mono(16, 108, 'systemd is PID 1', { color: '#A9B2E6', size: 10 });
  if (i === 5) inner = `${L(1, 'web1 login: ')}<rect x="113" y="39" width="7" height="12" rx="1" fill="#5BE3B5" class="blink" data-flat=""/>${mono(125, 108, 'type your user name', { anchor: 'middle', color: '#A9B2E6', size: 10 })}`;
  return monitor(W, H, inner);
}

export default {
  id: 'lx-boot',
  title: 'How Linux boots',
  steps: [
    {
      tag: 'Story',
      title: 'A relay race at power-on',
      body: `<p>Starting a computer is like a <b>relay race</b>. No single runner does the whole lap. Each one runs a short stretch, then hands the baton to the next.</p>
             <p>When you press power, four runners take turns: the <b>[[firmware|firmware]]</b>, the <b>[[boot loader|boot-loader]]</b>, the <b>kernel</b> and <b>[[systemd|systemd]]</b>. At the finish line you see a login prompt.</p>`,
      key: 'Booting is a hand-over: each stage starts the next one.',
      scene: () => svg(`${ground(236)}
        ${at(14, 24, power(), { s: .8 })}${txt(30, 74, 'power on', { size: 10, color: C.ink2, d: .1 })}
        ${at(232, 14, terminal(['web1 login:'], { w: 116, h: 52, title: '', size: 10, d: 1.4 }), { d: 1.3 })}${txt(290, 84, 'finish line', { size: 10, color: C.ink2, d: 1.5 })}
        ${drawLine('M28 206 C 120 214, 240 214, 336 200', { color: '#fff', width: 8, d: .1, len: 340 })}
        ${STAGES.slice(1, 5).map((s, i) => {
          const x = 30 + i * 78, y = 132 - (i % 2) * 8;
          return `${at(x, y, person({ color: s.color }), { s: 1.05, d: .3 + i * .25 })}${pill(x + 16, y - 16, s.name, { bg: s.color === C.sun ? '#C98A06' : s.color, size: 10, d: .4 + i * .25 })}
            ${txt(x + 16, y + 74, String(i + 1), { size: 12, weight: 800, color: C.ink2, d: .5 + i * .25, head: true })}`;
        }).join('')}
        ${flow('M50 104 C 60 88, 104 88, 116 96 C 134 84, 180 84, 192 96 C 212 88, 258 88, 270 96 C 286 86, 300 80, 304 82', { color: C.coral, dur: 2.6, dots: 1, delay: .9, r: 5 })}
      `, { label: 'Four runners pass a baton: firmware, GRUB, kernel and systemd, from power on to the login prompt' }),
    },
    {
      tag: 'Big idea',
      title: 'Runner 1: the firmware',
      body: `<p>The <b>firmware</b> is a small program stored on the motherboard. It runs first, sets up the bare hardware, then looks for a boot loader and starts it.</p>
             <p>Modern PCs use <b>[[UEFI|uefi]]</b> firmware. It reads the boot loader as a file from a small partition called the <b>EFI System Partition</b>. Older PCs use <b>BIOS</b>.</p>`,
      key: 'Firmware wakes the hardware and starts the boot loader.',
      scene: () => svg(`
        <g class="rise" style="--d:0s"><rect x="18" y="40" width="140" height="150" rx="16" fill="#1E7F67"/>
        ${[0, 1, 2, 3, 4].map((k) => `<path d="M30 ${60 + k * 26} h${30 + (k % 3) * 18} l10 10 h${40 - (k % 2) * 14}" stroke="#7FE3C6" stroke-opacity=".55" stroke-width="2" fill="none" stroke-linecap="round"/>`).join('')}</g>
        ${at(60, 82, chip(), { s: 1.55, d: .3 })}${pill(88, 176, 'UEFI firmware', { bg: '#C98A06', size: 10.5, d: .5 })}
        ${flow('M160 116 C 200 116, 196 150, 226 156', { color: C.sun, dur: 1.2, dots: 2, delay: .8 })}
        ${txt(270, 112, 'the disk', { size: 10.5, color: C.ink2, d: .6 })}
        ${at(190, 120, slab([{ f: .26, color: C.sun, label: 'EFI' }, { f: .74, color: C.sky, label: 'Linux files' }], { w: 160, h: 36 }), { d: .6 })}
        ${at(200, 176, doc({ accent: C.sun }), { s: .8, d: 1 })}${drawLine('M218 158 L 218 172', { color: C.sun, width: 2, d: 1, len: 20 })}
        ${pill(284, 198, 'boot loader .efi', { bg: '#C98A06', size: 10, d: 1.1 })}
      `, { label: 'UEFI firmware on the motherboard finds the boot loader file on the EFI System Partition' }),
    },
    {
      tag: 'Big idea',
      title: 'Runner 2: GRUB, the boot loader',
      body: `<p>On most Linux PCs and servers the boot loader is <b>GRUB</b>. It shows a short menu, then boots the default entry after a timeout (5 seconds unless changed).</p>
             <p>GRUB loads two files into memory: the <b>kernel</b> and the <b>[[initramfs|initramfs]]</b>. It also hands the kernel a line of settings, the <b>kernel command line</b>. See it later with <code>cat /proc/cmdline</code>.</p>`,
      key: 'GRUB picks an entry and loads the kernel and initramfs.',
      scene: () => svg(`
        ${at(12, 26, bootScreen(2), { s: .8, d: 0 })}
        ${flow('M216 70 C 246 70, 250 64, 262 64', { color: C.sky, dur: 1, dots: 1, delay: .6 })}
        ${flow('M216 100 C 246 100, 250 128, 262 128', { color: C.lilac, dur: 1, dots: 1, delay: .8 })}
        ${at(266, 36, doc({ accent: C.sky }), { s: .9, d: .6 })}${txt(318, 64, 'kernel', { size: 10.5, color: C.ink2, d: .7, anchor: 'start', weight: 800 })}
        ${at(266, 100, doc({ accent: C.lilac }), { s: .9, d: .8 })}${txt(306, 128, 'initramfs', { size: 10.5, color: C.ink2, d: .9, anchor: 'start', weight: 800 })}
        ${flow('M290 154 L 290 182', { color: C.mint, dur: .9, dots: 1, delay: 1.1 })}
        ${at(244, 188, ram(96), { d: 1.1 })}${txt(292, 236, 'memory (RAM)', { size: 10.5, color: C.ink2, d: 1.2 })}
        ${pill(110, 210, 'root=UUID=… ro quiet', { bg: C.ink, size: 10, d: 1.3 })}${txt(110, 238, 'kernel command line', { size: 10, color: C.muted, d: 1.4 })}
      `, { label: 'The GRUB menu loads the kernel and the initramfs into memory and passes a command line' }),
    },
    {
      tag: 'Big idea',
      title: 'Runner 3: the kernel and its toolkit',
      body: `<p>The <b>kernel</b> is the core of Linux: it controls the CPU, memory and devices. First it unpacks the <b>initramfs</b>, a small bag of tools, into memory.</p>
             <p>Those tools find the real root disk (it may need a special driver, or a password to unlock it) and mount it. Then the system <b>switches root</b> to that disk and the bag is thrown away.</p>`,
      key: 'The initramfs helps the kernel reach the real root disk.',
      scene: () => svg(`<g transform="translate(0 12)">
        ${at(20, 92, core(), { s: 1.3 })}${pill(59, 186, 'kernel', { bg: C.lilac, size: 10.5, d: .2 })}
        ${flow('M104 132 L 130 132', { color: C.lilac, dur: .8, dots: 1, delay: .3 })}
        ${at(132, 108, boxPkg(), { s: 1.9, d: .3 })}${pill(157, 186, 'initramfs', { bg: C.ink, size: 10.5, d: .4 })}
        ${at(140, 54, wrench(), { s: 1, d: .6, anim: 'float' })}${at(168, 46, gear(C.sky), { s: .7, d: .7 })}
        ${txt(158, 34, 'drivers + tools', { size: 10.5, color: C.ink2, d: .8 })}
        ${flow('M190 132 C 224 132, 232 132, 248 132', { color: C.mint, dur: 1, dots: 2, delay: 1 })}
        ${at(252, 110, slab([{ f: 1, color: C.mint, label: '/  real root' }], { w: 96, h: 44, size: 10.5 }), { d: 1 })}
        ${at(289, 70, check(), { d: 1.3 })}
        ${pill(300, 186, 'switch root', { bg: '#0B7A60', size: 10.5, d: 1.3 })}
        ${txt(180, 228, '1 unpack  ·  2 find and mount /  ·  3 switch to it', { size: 10.5, color: C.ink2, d: 1.5 })}</g>
      `, { label: 'The kernel unpacks the initramfs, which finds and mounts the real root disk, then switches to it' }),
    },
    {
      tag: 'Try it',
      title: 'Step through a boot',
      body: `<p>Tap <b>Next</b> to walk through a boot one stage at a time. Watch what the screen shows and who holds the baton.</p>`,
      key: 'Firmware → GRUB → kernel + initramfs → systemd → login.',
      mount(el) {
        let i = 0;
        const INFO = [
          note('The machine is off. Press <b>Next</b> to switch it on.'),
          note('<b>Firmware</b> sets up the hardware and starts the boot loader.'),
          note('<b>GRUB</b> shows its menu, then loads the kernel and initramfs.'),
          note('The <b>kernel</b> starts, and the <b>initramfs</b> mounts the real root disk.'),
          note('<b>systemd</b> runs as process 1 and starts every service.'),
          good('Booted! A login prompt is waiting.'),
        ];
        const paint = widget(el, {
          view: '0 0 360 222', label: 'Step-by-step boot: a progress track and the screen at each stage',
          controls: `<div class="w-row"><button class="w-pill" data-s="-1">← Back</button><button class="w-pill" data-s="1">Next →</button><button class="w-pill" data-s="0">Start again</button></div>`,
        }, (sv, ro) => {
          const X = (k) => 30 + k * 60;
          sv.innerHTML = `<path d="M${X(0)} 20 H${X(5)}" stroke="#DCE2F5" stroke-width="5" stroke-linecap="round"/>
            <path d="M${X(0)} 20 H${X(i)}" stroke="${STAGES[i].color}" stroke-width="5" stroke-linecap="round"/>
            ${STAGES.map((s, k) => `<circle cx="${X(k)}" cy="20" r="${k === i ? 10 : 7}" fill="${k <= i ? s.color : '#fff'}" stroke="${k <= i ? '#fff' : '#C9D1EE'}" stroke-width="2.4"/>
              ${tx(X(k), 46, s.name, { size: 10.5, color: k === i ? C.ink : C.muted, weight: k === i ? 800 : 600 })}`).join('')}
            <g transform="translate(55 60)">${bootScreen(i)}</g>`;
          ro.innerHTML = INFO[i];
          el.querySelector('[data-s="-1"]').disabled = i === 0;
          el.querySelector('[data-s="1"]').disabled = i === 5;
        });
        el.onclick = (e) => {
          const b = e.target.closest('[data-s]'); if (!b) return;
          const s = +b.dataset.s;
          i = s === 0 ? 0 : Math.max(0, Math.min(5, i + s));
          paint();
        };
      },
    },
    {
      tag: 'Big idea',
      title: 'Runner 4: systemd, process number 1',
      body: `<p>The kernel starts one program as <b>[[PID 1|pid-1]]</b>, the first process. On most distributions today that is <b>systemd</b>. It starts every other service and keeps them running.</p>
             <p>It works towards a goal called <b>default.target</b>. On servers this is usually <code>multi-user.target</code> (text login). On desktops it is <code>graphical.target</code>. Check yours with <code>systemctl get-default</code>.</p>`,
      key: 'systemd is the first process and starts all the others.',
      scene: () => svg(`
        ${at(130, 14, `<rect width="100" height="52" rx="16" fill="${C.mint}"/>${tx(50, 24, 'systemd', { size: 13, color: '#fff', weight: 800 })}${tx(50, 41, 'PID 1', { size: 10.5, color: '#E8FFF7' })}`, { d: 0 })}
        ${['sshd', 'nginx', 'cron', 'journald'].map((n, k) => {
          const x = 22 + k * 82;
          return `${drawLine(`M180 66 C 180 86, ${x + 36} 82, ${x + 36} 104`, { color: '#9FD9C7', width: 2.4, d: .3 + k * .1, len: 160 })}
            ${at(x, 104, `<rect width="72" height="34" rx="11" fill="#fff" stroke="#CFE9E0" stroke-width="1.8"/>${tx(36, 22, n, { size: 11, color: C.ink })}`, { d: .4 + k * .12 })}`;
        }).join('')}
        ${txt(180, 168, 'it works towards a goal: a target', { size: 10.5, color: C.ink2, d: .9 })}
        ${[['sysinit', C.sky], ['basic', C.lilac], ['multi-user', C.mint]].map(([n, c], k) => `${pill(64 + k * 116, 200, `${n}.target`, { bg: c, size: 10, d: 1 + k * .15 })}${k < 2 ? `<path d="M${112 + k * 116} 200 h12" stroke="${C.muted}" stroke-width="2" stroke-linecap="round" class="fadein" style="--d:${1.1 + k * .15}s"/><path d="M${120 + k * 116} 196 l5 4 l-5 4" stroke="${C.muted}" stroke-width="2" fill="none" stroke-linecap="round" class="fadein" style="--d:${1.1 + k * .15}s"/>` : ''}`).join('')}
        ${txt(296, 236, 'server default', { size: 10, color: C.muted, d: 1.5 })}
      `, { label: 'systemd, process 1, starts services like sshd and nginx and works through targets up to multi-user.target' }),
    },
    {
      tag: 'Fact',
      title: 'How long did the boot take?',
      body: `<p><code>systemd-analyze</code> prints how long each part of the last boot took. <code>systemd-analyze blame</code> lists services from slowest to fastest.</p>
             <p>The numbers here are the example from the systemd manual. A slow service in <code>blame</code> may only be waiting for another one, so read it as a hint.</p>`,
      key: 'systemd-analyze shows where boot time goes.',
      scene: () => {
        const parts = [['kernel', 2.584, C.lilac], ['initrd', 19.176, C.sky], ['userspace', 47.847, C.mint]];
        const tot = parts.reduce((a, p) => a + p[1], 0);
        let x = 20;
        const bars = parts.map(([n, v, c], k) => {
          const w = Math.max(26, (v / tot) * 300);
          const o = `<g class="grow-x" style="--d:${.9 + k * .2}s;transform-origin:${x}px 0"><rect x="${x}" y="176" width="${w - 3}" height="26" rx="7" fill="${c}"/></g>
            ${tx(x + (w - 3) / 2, 222, n, { size: 10.5, color: C.ink2 })}${tx(x + (w - 3) / 2, 238, `${v.toFixed(1)}s`, { size: 10, color: C.muted })}`;
          x += w; return o;
        }).join('');
        return svg(`
          ${at(20, 14, terminal(['$ systemd-analyze', ['Startup finished in 2.584s (kernel)', '#DCE2FF'], ['+ 19.176s (initrd) + 47.847s (userspace)', '#DCE2FF'], ['= 1min 9.608s', '#5BE3B5']], { w: 320, h: 118, title: 'example from the man page', size: 10.5 }))}
          ${txt(180, 160, 'the same boot as a bar', { size: 10.5, color: C.ink2, d: .8 })}${bars}
        `, { label: 'systemd-analyze shows a boot split into kernel, initrd and userspace time, drawn as a bar' });
      },
    },
    {
      tag: 'Careful',
      title: 'Change GRUB the right way',
      body: `<p>GRUB reads a file called <code>grub.cfg</code>, but that file is <b>generated</b>. Your hand edits there are lost the next time it is rebuilt.</p>
             <p>Change settings like <code>GRUB_TIMEOUT</code> in <code>/etc/default/grub</code>, then run your distribution’s command to rebuild <code>grub.cfg</code> (it runs <code>grub-mkconfig</code>). A wrong boot setting can stop the machine from starting, so keep console access.</p>`,
      key: 'Edit /etc/default/grub, then rebuild. Never hand-edit grub.cfg.',
      scene: () => svg(`
        ${at(16, 40, `<rect width="128" height="104" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><rect width="128" height="24" rx="12" fill="${C.sky}"/><rect y="12" width="128" height="12" fill="${C.sky}"/>
          ${tx(64, 16, '/etc/default/grub', { size: 10, color: '#fff', weight: 800 })}
          ${mono(10, 46, 'GRUB_DEFAULT=0', { color: C.ink2, size: 9.5 })}${mono(10, 64, 'GRUB_TIMEOUT=5', { color: C.ink2, size: 9.5 })}${mono(10, 82, 'GRUB_CMDLINE_…', { color: C.ink2, size: 9.5 })}`, { d: 0 })}
        ${at(42, 152, check(), { d: .4 })}${txt(70, 168, 'edit here', { size: 11, color: '#0B7A60', anchor: 'start', d: .5 })}
        ${flow('M148 92 L 188 92', { color: C.sky, dur: .9, dots: 1, delay: .6 })}
        ${at(162, 104, gear(C.ink2), { s: .8, d: .6 })}${txt(180, 156, 'rebuild', { size: 10.5, color: C.ink2, d: .7 })}
        ${flow('M196 92 L 220 92', { color: C.sky, dur: .9, dots: 1, delay: .9 })}
        ${at(222, 40, `<rect width="124" height="104" rx="14" fill="#F1F3FB" stroke="#D5DCF7" stroke-width="1.8"/><rect width="124" height="24" rx="12" fill="${C.ink2}"/><rect y="12" width="124" height="12" fill="${C.ink2}"/>
          ${tx(62, 16, 'grub.cfg', { size: 10, color: '#fff', weight: 800 })}${[0, 1, 2, 3].map((k) => `<rect x="12" y="${38 + k * 14}" width="${[96, 70, 84, 52][k]}" height="5" rx="2.5" fill="#C6CDEA"/>`).join('')}`, { d: .9 })}
        ${at(262, 152, cross(), { d: 1.2 })}${txt(290, 168, 'generated', { size: 11, color: '#B5321E', anchor: 'start', d: 1.3 })}
        ${at(40, 202, warn(), { s: .8, d: 1.4 })}${txt(66, 218, 'a bad setting can stop the boot', { size: 11, color: C.ink2, anchor: 'start', d: 1.5 })}
      `, { label: 'Edit /etc/default/grub, rebuild, and leave the generated grub.cfg alone' }),
    },
    {
      tag: 'Recap',
      title: 'From power button to login',
      body: `<ul><li><b>Firmware</b> (UEFI or BIOS) wakes the hardware.</li><li><b>GRUB</b> loads the kernel and initramfs.</li><li>The <b>kernel</b> and <b>initramfs</b> mount the real root disk.</li><li><b>systemd</b> (PID 1) starts services up to the default target.</li></ul>`,
      scene: () => svg(`${ground()}
        ${STAGES.slice(1).map((s, k) => `${at(18 + k * 68, 150, `<rect width="56" height="40" rx="12" fill="${s.color === C.sun ? '#E0A21A' : s.color}"/>${tx(28, 25, s.name, { size: 10, color: '#fff', weight: 800 })}`, { d: .2 + k * .15 })}${k < 4 ? `<path d="M${76 + k * 68} 170 h8" stroke="${C.ink2}" stroke-width="2.4" stroke-linecap="round" class="fadein" style="--d:${.3 + k * .15}s"/>` : ''}`).join('')}
        ${at(144, 40, nimbus(), { s: 1.05, anim: 'float', d: .9 })}
      `, { label: 'Recap: firmware, GRUB, kernel, systemd and login in a row' }),
    },
  ],
  quiz: [
    { q: 'You set GRUB_TIMEOUT=10 in /etc/default/grub and reboot, but the menu still waits 5 seconds. What did you miss?', options: ['The kernel ignores GRUB', 'Rebuilding grub.cfg after the edit', 'Restarting systemd', 'Formatting the EFI partition'], answer: 1, why: 'GRUB reads the generated <code>grub.cfg</code>. Rebuild it (grub-mkconfig, or your distribution’s wrapper) so it picks up the new setting.' },
    { q: 'The kernel needs a special driver to reach the root disk. Where does that driver usually come from during boot?', options: ['The initramfs', 'The login prompt', 'The crontab', 'The firmware screen'], answer: 0, why: 'The <b>[[initramfs|initramfs]]</b> carries the drivers and tools needed to find and mount the real root, before switching to it.' },
    { q: 'Which order is right?', options: ['GRUB → firmware → systemd → kernel', 'Kernel → GRUB → firmware → systemd', 'Firmware → GRUB → kernel → systemd', 'systemd → kernel → GRUB → firmware'], answer: 2, why: 'Firmware starts the boot loader, the boot loader starts the kernel, and the kernel starts <b>systemd</b> as PID 1.' },
    { q: 'A server boots to a text login with no desktop. What does systemctl get-default most likely print?', options: ['graphical.target', 'emergency.target', 'timers.target', 'multi-user.target'], answer: 3, why: '<code>multi-user.target</code> is the usual non-graphical goal. <code>graphical.target</code> adds a graphical login on top.' },
  ],
  recap: 'Boot is a relay: <b>firmware</b> → <b>GRUB</b> → <b>kernel + initramfs</b> → <b>systemd</b> (PID 1), which starts services up to the <b>default target</b>.',
  sources: [
    { label: 'systemd: bootup(7), the system boot-up process', url: 'https://www.freedesktop.org/software/systemd/man/latest/bootup.html' },
    { label: 'GNU GRUB manual: Overview and Simple configuration', url: 'https://www.gnu.org/software/grub/manual/grub/html_node/Simple-configuration.html' },
    { label: 'Linux kernel docs: Using the initial RAM disk (initrd)', url: 'https://docs.kernel.org/admin-guide/initrd.html' },
    { label: 'Linux kernel docs: The EFI boot stub (EFI System Partition)', url: 'https://docs.kernel.org/admin-guide/efi-stub.html' },
    { label: 'man7.org: systemd-analyze(1) and systemd.special(7)', url: 'https://man7.org/linux/man-pages/man1/systemd-analyze.1.html' },
  ],
};
