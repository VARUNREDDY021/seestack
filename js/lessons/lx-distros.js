import { svg, at, C, server, laptop, check, cross, warn, flow, pill, txt, nimbus, ground, esc } from '../art.js';
import { terminal, core, container, shield, packet } from '../art2.js';
import { card, area, tx, widget, good, bad, note, sortGame } from '../kit.js';
import { tone } from '../light.js';

const nb = (s) => s.replace(/ {2,}/g, (m) => ' '.repeat(m.length));

// A small car, side view, ~84 x 44.
const car = (c) => `<path d="M4 24 q1 -9 12 -10 l11 -11 h28 l13 11 h7 q8 1 8 10 v8 a3 3 0 0 1 -3 3 h-73 a3 3 0 0 1 -3 -3z" fill="${c}"/>
  <path d="M30 6 h11 v9 h-20z M45 6 h9 l9 9 h-18z" fill="#EAF1FF"/><path d="M8 24 h76" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>
  <circle cx="22" cy="35" r="8" fill="${C.ink}"/><circle cx="22" cy="35" r="3.4" fill="#C9D3F5"/><circle cx="66" cy="35" r="8" fill="${C.ink}"/><circle cx="66" cy="35" r="3.4" fill="#C9D3F5"/>
  <rect x="78" y="17" width="6" height="4" rx="2" fill="${C.sun}"/>`;

// Rounded name tag used in the family tree.
const node = (x, y, w, label, c, d) => `<g transform="translate(${x} ${y})"><g class="pop" style="--d:${d}s"><rect width="${w}" height="26" rx="10" fill="${c}"/>${tx(w / 2, 17.5, label, { size: 11, color: '#fff', weight: 800 })}</g></g>`;

// ----- support timeline (as of December 2026) -----
// Years as decimals. Phases: [from, to, kind]; kind 'free' | 'lts' | 'paid'.
const ROWS = [
  { n: 'Debian 13', ph: [[2025.6, 2028.6, 'free'], [2028.6, 2030.5, 'lts']], note: 'to June 2030' },
  { n: 'Ubuntu 26.04', ph: [[2026.3, 2031.37, 'free'], [2031.37, 2036.37, 'paid'], [2036.37, 2041.37, 'paid2']], note: 'to 2031, or 2036/41 with Pro' },
  { n: 'RHEL 10', ph: [[2025.38, 2035.38, 'free']], note: 'about 10 years' },
  { n: 'Fedora 45', ph: [[2026.8, 2027.9, 'free']], note: 'about 13 months' },
  { n: 'Alpine 3.25', ph: [[2026.85, 2028.83, 'free']], note: 'main repo to Nov 2028' },
  { n: 'Arch', ph: [[2025, 2041.9, 'roll']], note: 'rolling: keep updating' },
];
const KCOL = { free: C.mint, lts: C.lilac, paid: C.sun, paid2: '#FFD98A', roll: C.sky };
const X = (y) => 92 + (y - 2025) * 15.6;

function timeline(el) {
  let year = 2030;
  const paint = widget(el, {
    view: '0 0 360 200', label: 'Support timelines for six Linux releases from 2025 to 2041, with a line for the year you pick',
    controls: `<div class="w-ctrl"><label for="lxd-y" style="white-space:nowrap">Server must run until <span data-y style="font-weight:800">2030</span></label><input id="lxd-y" type="range" min="2026" max="2041" step="1" value="2030" aria-label="Year the server must run until"/></div>`,
  }, (sv, ro) => {
    const t = year + 0.5;
    const lx = X(t);
    let o = '';
    [2026, 2030, 2035, 2040].forEach((y) => { o += `<path d="M${X(y)} 10 V178" stroke="#DCE2F5" stroke-width="1.2"/>${tx(X(y), 192, String(y), { size: 10.5, color: C.muted })}`; });
    const ok = [];
    ROWS.forEach((r, i) => {
      const y = 14 + i * 27;
      const on = r.ph.find(([a, b]) => t >= a && t < b);
      if (on) ok.push(r.n + (on[2].startsWith('paid') ? ' (with Ubuntu Pro)' : ''));
      o += tx(84, y + 14, r.n, { size: 10.5, anchor: 'end', color: on ? C.ink : C.muted, weight: on ? 800 : 700 });
      r.ph.forEach(([a, b, k]) => {
        const x1 = X(a), x2 = Math.min(X(b), 352);
        o += `<rect x="${x1.toFixed(1)}" y="${y + 3}" width="${Math.max(3, x2 - x1).toFixed(1)}" height="15" rx="7" fill="${KCOL[k]}" opacity="${on ? 1 : 0.45}"/>`;
      });
      if (r.ph[0][2] === 'roll') o += `<path d="M346 ${y + 4} l6 6.5 l-6 6.5" fill="none" stroke="${C.sky}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;
    });
    o += `<path d="M${lx.toFixed(1)} 8 V180" stroke="${C.coral}" stroke-width="2.4" stroke-dasharray="5 4"/><circle cx="${lx.toFixed(1)}" cy="8" r="4.5" fill="${C.coral}"/>`;
    sv.innerHTML = o;
    el.querySelector('[data-y]').textContent = year;
    ro.innerHTML = ok.length ? good(`Still getting fixes in mid-${year}: ${ok.join(', ')}`) : bad('Nothing here is supported that long');
  });
  el.querySelector('#lxd-y').oninput = (e) => { year = +e.target.value; paint(); };
  return () => {};
}

export default {
  id: 'lx-distros',
  title: 'Distros and long-term support',
  steps: [
    {
      tag: 'Story',
      title: 'Same engine, different cars',
      body: `<p>Many car makers can use the same engine. They still build very different cars: a family van, a tiny city car, a race car.</p>
             <p>Linux [[distributions|distribution]] (“distros”) are like that. Most share the Linux [[kernel|kernel]] as their engine. Each one picks its own tools, its own way to install software, and how long it keeps fixing each version.</p>`,
      key: 'One kernel, many distros. They differ in tools, pace and support.',
      scene: () => svg(`${ground(236)}
        ${at(150, 12, core(C.lilac), { s: 1 })}${pill(180, 86, 'Linux kernel', { bg: C.lilac, size: 10.5, d: .3 })}
        ${['Debian', 'Ubuntu', 'Fedora', 'Alpine'].map((n, i) => {
          const x = 8 + i * 88;
          return `${flow(`M180 98 C 180 130, ${x + 42} 120, ${x + 42} 150`, { color: [C.coral, C.sun, C.sky, C.mint][i], dur: 1.3, dots: 1, delay: .5 + i * .15 })}${at(x, 156, car([C.coral, C.sun, C.sky, C.mint][i]), { s: .95, d: .3 + i * .15 })}${txt(x + 42, 222, n, { size: 11.5, d: .5 + i * .15 })}`;
        }).join('')}
      `, { label: 'One glowing kernel engine feeds four different cars named Debian, Ubuntu, Fedora and Alpine' }),
    },
    {
      tag: 'Big idea',
      title: 'The family tree',
      body: `<ul><li><b>Debian</b> family: <b>Ubuntu</b> is built on Debian. Both install software with <code>apt</code>.</li>
             <li><b>Red Hat</b> family: <b>Fedora</b>, <b>CentOS Stream</b>, <b>RHEL</b>, and free RHEL-compatible distros like <b>AlmaLinux</b> and <b>Rocky Linux</b>. They use <code>dnf</code>.</li>
             <li>Independents: <b>Alpine</b> (<code>apk</code>) and <b>Arch</b> (<code>pacman</code>).</li></ul>
             <p>Learn one family well and its relatives feel familiar.</p>`,
      key: 'Know the family, and you know its package tool.',
      scene: () => svg(`
        ${area(10, 8, 340, 62, 'Debian family · apt', { color: C.coral, fill: C.coral2, fo: .45, size: 10.5 })}
        ${node(24, 34, 82, 'Debian', C.coral, .1)}${flow('M110 47 L 150 47', { color: C.coral, dur: 1, dots: 1, delay: .4 })}${node(154, 34, 82, 'Ubuntu', '#E8613F', .3)}
        ${area(10, 78, 340, 110, 'Red Hat family · dnf', { color: C.sky, fill: C.sky2, fo: .45, size: 10.5 })}
        ${node(18, 104, 70, 'Fedora', C.sky, .4)}${flow('M90 117 L 108 117', { color: C.sky, dur: .9, dots: 1, delay: .7 })}
        ${node(110, 104, 112, 'CentOS Stream', '#3A68E8', .5)}${flow('M224 117 L 242 117', { color: C.sky, dur: .9, dots: 1, delay: .8 })}
        ${node(244, 104, 64, 'RHEL', '#2448B8', .6)}
        ${flow('M262 132 C 262 144, 228 140, 228 152', { color: C.lilac, dur: 1, dots: 1, delay: 1 })}${flow('M290 132 C 290 142, 310 142, 310 152', { color: C.lilac, dur: 1, dots: 1, delay: 1.1 })}
        ${node(182, 154, 88, 'AlmaLinux', C.lilac, .9)}${node(274, 154, 72, 'Rocky', C.lilac, 1)}
        ${txt(30, 168, 'RHEL-compatible →', { size: 10, color: C.muted, anchor: 'start', d: 1 })}
        ${area(10, 196, 340, 58, 'independent', { color: C.mint, fill: C.mint2, fo: .45, size: 10.5 })}
        ${node(24, 222, 132, 'Alpine · apk', C.mint, 1.2)}${node(190, 222, 132, 'Arch · pacman', '#13A383', 1.3)}
      `, { label: 'Family tree: Debian leads to Ubuntu; Fedora to CentOS Stream to RHEL, with AlmaLinux and Rocky compatible with it; Alpine and Arch stand alone' }),
    },
    {
      tag: 'Big idea',
      title: 'Fixed releases or rolling?',
      body: `<p><b>Fixed releases</b> (Debian, Ubuntu, RHEL) freeze a set of versions. After release you get <b>fixes</b>, not big new features, until the next version. Ubuntu ships an [[LTS|lts]] every two years.</p>
             <p><b>[[Rolling|rolling-release]]</b> (Arch) never freezes. One command, <code>pacman -Syu</code>, keeps it up to date with no reinstall. <b>Fedora</b> sits between: a new version twice a year.</p>`,
      key: 'Fixed = calm and predictable. Rolling = always newest.',
      scene: () => svg(`
        ${txt(14, 26, 'Fixed releases', { size: 12, anchor: 'start', head: true })}
        ${[['22.04', 0], ['24.04', 1], ['26.04', 2]].map(([v, i]) => `<g class="rise" style="--d:${.2 + i * .3}s"><rect x="${30 + i * 104}" y="${96 - i * 26}" width="100" height="${24 + i * 26}" rx="8" fill="${[C.coral2, '#FFC9BD', C.coral][i]}"/>${tx(80 + i * 104, 113 - i * 26, `Ubuntu ${v}`, { size: 10.5, color: i === 2 ? '#fff' : '#B5321E', weight: 800 })}</g>`).join('')}
        ${pill(196, 30, 'only fixes in between', { bg: C.ink, size: 10, d: 1.1 })}
        <path d="M14 140 H346" stroke="#DCE2F5" stroke-width="1.5"/>
        ${txt(14, 164, 'Rolling release', { size: 12, anchor: 'start', head: true })}
        <path d="M30 238 C 120 236, 230 214, 340 184" stroke="${C.sky}" stroke-width="10" stroke-linecap="round" fill="none" opacity=".28"/>
        ${flow('M30 238 C 120 236, 230 214, 340 184', { color: C.sky, dur: 2.4, dots: 4, delay: .6 })}
        ${pill(102, 196, 'pacman -Syu', { bg: C.sky, size: 10.5, d: 1.2 })}
        ${txt(346, 250, 'time →', { size: 10, color: C.muted, anchor: 'end' })}
      `, { label: 'Top: Ubuntu 22.04, 24.04 and 26.04 as separate steps with only fixes in between. Bottom: a smooth rolling ramp of constant updates' }),
    },
    {
      tag: 'Try it',
      title: 'How long will it be fixed?',
      body: `<p>Move the slider to the year your server must keep running. Which releases still get security fixes then? Dates come from each project’s official page, <b>as of December 2026</b>.</p>
             <p><small>Green: standard support. Purple: Debian LTS. Yellow: with an Ubuntu Pro subscription.</small></p>`,
      key: 'For a server you’ll keep for years, pick a release with a long support window.',
      mount: timeline,
    },
    {
      tag: 'Careful',
      title: 'End of life means no more fixes',
      body: `<p>When a version reaches [[end of life|end-of-life]], new security holes stay open forever. The server still boots, so nobody notices. That makes it dangerous.</p>
             <p>Know what you run: <code>cat /etc/os-release</code>. Some distros even list a <code>SUPPORT_END=</code> date there. Put the date in your calendar and upgrade well before it.</p>`,
      key: 'A running server isn’t a safe server. Upgrade before end of life.',
      scene: () => svg(`
        ${at(12, 14, terminal(['$ cat /etc/os-release', 'PRETTY_NAME="Debian GNU/Linux 13 (trixie)"', 'NAME="Debian GNU/Linux"', 'VERSION_ID="13"', 'VERSION_CODENAME=trixie', 'ID=debian'], { w: 336, h: 124, size: 10, title: 'server' }))}
        <path d="M30 206 H330" stroke="#C9D3F5" stroke-width="4" stroke-linecap="round" class="fadein" style="--d:.8s"/>
        <path d="M30 206 H220" stroke="${C.mint}" stroke-width="4" stroke-linecap="round" class="fadein" style="--d:1s"/>
        ${at(70, 156, shield(C.mint), { s: .95, d: 1.1 })}${txt(87, 228, 'fixes arrive', { size: 10.5, d: 1.2 })}
        <circle cx="220" cy="206" r="6" fill="${C.coral}" stroke="#fff" stroke-width="2" class="pop" style="--d:1.3s"/>${txt(220, 182, 'end of life', { size: 10.5, color: '#B5321E', d: 1.3 })}
        ${at(270, 160, warn(), { s: 1.4, d: 1.5 })}${txt(288, 228, 'holes stay open', { size: 10.5, color: '#B5321E', d: 1.6 })}
      `, { label: 'Terminal shows /etc/os-release for Debian 13; below, a timeline where fixes stop at end of life and warnings follow' }),
    },
    {
      tag: 'Fact',
      title: 'RHEL and its free twins',
      body: `<p>Red Hat’s work flows down a river: <b>Fedora</b> tries new ideas, <b>CentOS Stream</b> runs just ahead of the next RHEL, then <b>RHEL</b> ships with about <b>10 years</b> of support for each major version (RHEL 10 came out in May 2025).</p>
             <p><b>AlmaLinux</b> and <b>Rocky Linux</b> are free, community-run distros built to be compatible with RHEL, so software made for RHEL runs on them.</p>`,
      key: 'Fedora → CentOS Stream → RHEL → free compatible distros.',
      scene: () => svg(`
        <path d="M70 20 C 70 70, 70 70, 70 112 C 70 150, 70 150, 70 168" stroke="${C.sky}" stroke-width="16" stroke-linecap="round" fill="none" opacity=".16"/>
        ${flow('M70 34 L 70 178', { color: C.sky, dur: 2, dots: 3, delay: .3, dashed: false })}
        ${[['Fedora', 'Tries new ideas', 'a new version twice a year', C.sky, 16], ['CentOS Stream', 'Just ahead of RHEL', 'continuously delivered', '#3A68E8', 82], ['RHEL', 'About 10 years', 'per major version', '#2448B8', 148]].map(([n, t, s, c, y], i) => `${node(14, y, 112, n, c, .2 + i * .3)}${card(150, y - 9, 196, 44, { title: t, lines: [s], color: c, d: .3 + i * .3, size: 11.5 })}`).join('')}
        ${flow('M54 178 C 40 196, 36 200, 36 212', { color: C.lilac, dur: 1, dots: 1, delay: 1.3 })}${flow('M86 178 C 100 196, 116 200, 130 212', { color: C.lilac, dur: 1, dots: 1, delay: 1.4 })}
        ${node(6, 214, 86, 'AlmaLinux', C.lilac, 1.2)}${node(98, 214, 72, 'Rocky', C.lilac, 1.3)}
        ${pill(262, 226, 'free, RHEL-compatible', { bg: C.lilac, size: 10.5, d: 1.5 })}
      `, { label: 'A river flows from Fedora to CentOS Stream to RHEL, then splits into the RHEL-compatible AlmaLinux and Rocky Linux' }),
    },
    {
      tag: 'Fact',
      title: 'Alpine: the tiny one',
      body: `<p><b>Alpine</b> is built on <b>musl libc</b> and <b>BusyBox</b> instead of the larger tools most distros use. Its official Docker image is only about <b>5 MB</b>, so it’s a common base for [[container images|container-image]]. You add software with <code>apk add</code>.</p>
             <p>It makes a new stable branch every May and November, each supported for about two years.</p>`,
      key: 'Small, simple, security-minded: great inside containers.',
      scene: () => svg(`${ground(238)}
        ${[['apk', C.mint], ['BusyBox', C.sky], ['musl libc', C.lilac]].map(([n, c], i) => `${at(40, 112 + i * 38, container({ color: c, w: 128 }), { d: .2 + (2 - i) * .25, anim: 'rise' })}${pill(104, 129 + i * 38, n, { bg: '#fff', fg: tone(c, -30), size: 10.5, d: .4 + (2 - i) * .25 })}`).join('')}
        ${pill(104, 92, 'alpine image', { bg: C.ink, size: 11, d: .9 })}
        <path d="M196 112 V218 M190 112 H202 M190 218 H202" stroke="${C.ink2}" stroke-width="2" stroke-linecap="round" class="fadein" style="--d:1s"/>
        ${txt(212, 162, 'about', { size: 11, anchor: 'start', color: C.muted, d: 1.1 })}${txt(212, 186, '5 MB', { size: 26, anchor: 'start', weight: 800, head: true, d: 1.1 })}
        ${at(280, 30, nimbus({ mood: 'wow' }), { s: .9, anim: 'float', d: 1.3 })}
      `, { label: 'An Alpine image drawn as three small stacked containers, musl libc, BusyBox and apk, measuring about 5 megabytes' }),
    },
    {
      tag: 'Try it',
      title: 'Pick the right distro',
      body: `<p>There’s no single best distro, only the best fit for the job. Sort each situation.</p>`,
      key: 'Long support for servers, small for containers, newest for exploring.',
      mount: (el) => sortGame(el, {
        prompt: 'What matters most here?',
        bins: [{ id: 'long', name: 'Long support', sub: 'Debian, Ubuntu LTS, RHEL' }, { id: 'small', name: 'Small', sub: 'Alpine' }, { id: 'new', name: 'Newest', sub: 'Fedora, Arch' }],
        items: [
          ['A company server that must get security fixes until 2034', 'long', 'RHEL 10 has about 10 years; Ubuntu 26.04 with Pro reaches 2036.'],
          ['A container image that should download fast', 'small', 'Alpine’s image is about 5 MB.'],
          ['Your own laptop, and you want new versions every week', 'new', 'Arch is rolling: pacman -Syu brings the newest packages.'],
          ['A school website you’ll set up once and keep for years', 'long', 'A long support window means fewer big upgrades.'],
          ['Trying new Linux features soon after they appear', 'new', 'Fedora ships a new version twice a year.'],
        ],
      }),
    },
    {
      tag: 'Recap',
      title: 'Choose by the job',
      body: `<ul><li>Distros share the kernel but differ in tools, pace and support.</li><li><b>apt</b>: Debian, Ubuntu. <b>dnf</b>: Fedora, RHEL and rebuilds. <b>apk</b>: Alpine. <b>pacman</b>: Arch.</li><li><b>Fixed</b> releases and <b>LTS</b> for servers; <b>rolling</b> for the newest.</li><li>Check <code>/etc/os-release</code> and upgrade before end of life.</li></ul>`,
      scene: () => svg(`${ground(236)}
        ${[[C.coral, 'servers'], [C.mint, 'containers'], [C.sky, 'exploring']].map(([c, t], i) => `${at(18 + i * 116, 164, car(c), { s: 1.05, d: .2 + i * .2 })}${txt(62 + i * 116, 228, t, { size: 11, d: .3 + i * .2 })}`).join('')}
        ${at(150, 22, core(C.lilac), { s: 1 })}${at(52, 30, nimbus({ mood: 'happy' }), { s: .85, anim: 'float', d: 1 })}
      `, { label: 'Recap: one kernel above three cars for servers, containers and exploring' }),
    },
  ],
  quiz: [
    { q: 'Ubuntu and Debian both install software with which tool?', options: ['dnf', 'pacman', 'apt', 'apk'], answer: 2, why: 'Ubuntu is built on Debian, and both use apt. dnf is the Red Hat family, apk is Alpine, pacman is Arch.' },
    { q: 'You need a server that will get security fixes for many years with little change. Which kind of release fits?', options: ['A long-term support (LTS) or enterprise release', 'A rolling release', 'Whatever is newest this week', 'An interim release'], answer: 0, why: '[[LTS|lts]] and enterprise releases freeze versions and keep fixing them for years.' },
    { q: 'What happens when a release reaches end of life?', options: ['The server stops booting', 'It deletes your files', 'It upgrades itself', 'It stops getting security fixes, but keeps running'], answer: 3, why: 'That is why [[end of life|end-of-life]] is easy to miss and dangerous. Plan the upgrade before the date.' },
    { q: 'What are AlmaLinux and Rocky Linux?', options: ['Rolling releases like Arch', 'Free community distros built to be compatible with RHEL', 'Versions of Ubuntu', 'Container runtimes'], answer: 1, why: 'AlmaLinux says it is binary compatible with RHEL, and Rocky Linux aims to be bug-for-bug compatible. Both are free.' },
  ],
  recap: 'Distros share the <b>Linux kernel</b> but differ in package tools (<b>apt, dnf, apk, pacman</b>), pace (<b>fixed</b> or <b>rolling</b>) and <b>support length</b>. For servers, pick a long-support release and upgrade before <b>end of life</b>.',
  sources: [
    { label: 'Debian: Releases (support dates for trixie and bookworm)', url: 'https://www.debian.org/releases/' },
    { label: 'Ubuntu: Release cycle', url: 'https://ubuntu.com/about/release-cycle' },
    { label: 'Red Hat: RHEL life cycle', url: 'https://access.redhat.com/support/policy/updates/errata' },
    { label: 'Alpine Linux: Releases', url: 'https://alpinelinux.org/releases/' },
    { label: 'Fedora wiki: Release life cycle (about 13 months)', url: 'https://fedoraproject.org/wiki/Fedora_Release_Life_Cycle' },
    { label: 'AlmaLinux: binary compatible with RHEL, free', url: 'https://almalinux.org/' },
    { label: 'Rocky Linux: bug-for-bug compatible with RHEL', url: 'https://rockylinux.org/' },
    { label: 'Arch Linux: Download (always updated with pacman -Syu)', url: 'https://archlinux.org/download/' },
  ],
};
