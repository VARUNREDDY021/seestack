import { svg, at, C, server, laptop, person, check, flow, pill, txt, nimbus, ground, esc } from '../art.js';
import { terminal, doc, gauge, shield, key, robot, stat } from '../art2.js';
import { card, list, area, tx, versus, widget, good, note, pills, press, sortGame } from '../kit.js';
import { tone } from '../light.js';

const nb = (s) => s.replace(/ {2,}/g, (m) => ' '.repeat(m.length));

// Rosette medal, ~42 x 50.
const medal = (c = C.sun) => `<path d="M9 0 h10 l5 18 h-8z M33 0 h-10 l-5 18 h8z" fill="${C.coral}"/><circle cx="21" cy="32" r="17" fill="${c}"/><circle cx="21" cy="32" r="11.5" fill="#fff" opacity=".45"/><path d="M21 23 l2.8 5.8 l6.3 .9 l-4.6 4.4 l1.1 6.3 l-5.6 -3 l-5.6 3 l1.1 -6.3 l-4.6 -4.4 l6.3 -.9z" fill="#fff"/>`;
// Milestone flag, ~26 x 40.
const flag = (c) => `<path d="M3 0 V40" stroke="${C.ink2}" stroke-width="2.6" stroke-linecap="round"/><path d="M4 2 h20 l-5 7 l5 7 h-20z" fill="${c}"/>`;

// Exam facts, from each official page, December 2026.
const EXAMS = {
  lfcs: { name: 'LFCS', by: 'Linux Foundation', color: C.sky, tiles: [['2 hours', 'to do the tasks'], ['Hands-on', 'command-line tasks'], ['Any distro', 'not distro-specific'], ['2 years', 'valid for']], tip: 'Taken online with a proctor. One retake is included.' },
  rhcsa: { name: 'RHCSA (EX200)', by: 'Red Hat', color: C.coral, tiles: [['Hands-on', 'real tasks'], ['RHEL 10', 'the exam is based on'], ['No internet', 'only system docs'], ['3 years', 'counts as current']], tip: 'A step on the way to Red Hat Certified Engineer (RHCE).' },
  lplus: { name: 'Linux+ (XK0-006)', by: 'CompTIA', color: C.lilac, tiles: [['90 min', 'up to 90 questions'], ['Mixed', 'choice + hands-on'], ['720', 'to pass, of 100–900'], ['3 years', 'renew with CE credits']], tip: 'CompTIA suggests about 12 months of hands-on Linux first.' },
};

function compare(el) {
  let k = 'lfcs';
  const paint = widget(el, {
    view: '0 0 360 186', label: 'Facts about the chosen Linux certification exam',
    controls: pills([['lfcs', 'LFCS'], ['rhcsa', 'RHCSA'], ['lplus', 'Linux+']], k),
  }, (sv, ro) => {
    const e = EXAMS[k];
    sv.innerHTML = `<rect x="10" y="6" width="340" height="50" rx="16" fill="${e.color}"/>${tx(180, 28, e.name, { size: 15, color: '#fff', weight: 800 })}${tx(180, 46, e.by, { size: 11.5, color: '#fff' })}
      ${e.tiles.map(([a, b], i) => { const x = 10 + (i % 2) * 173, y = 66 + Math.floor(i / 2) * 58; return `<rect x="${x}" y="${y}" width="167" height="50" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><rect x="${x}" y="${y + 12}" width="4" height="26" rx="2" fill="${e.color}"/>${tx(x + 14, y + 24, a, { size: 15, anchor: 'start', weight: 800, color: tone(e.color, -22) })}${tx(x + 14, y + 41, b, { size: 10.5, anchor: 'start', color: C.muted })}`; }).join('')}`;
    ro.innerHTML = note(e.tip); press(el, k);
  });
  el.onclick = (ev) => { const b = ev.target.closest('[data-v]'); if (b) { k = b.dataset.v; paint(); } };
  return () => { el.onclick = null; };
}

export default {
  id: 'lx-careers',
  title: 'Certifications and next steps',
  steps: [
    {
      tag: 'Story',
      title: 'The grade exam and the musician',
      body: `<p>A music grade certificate doesn’t make you a musician. Hours of practice do. But the certificate shows a stranger your level in one glance.</p>
             <p>Linux certifications work the same way. You’ve climbed all four SeeStack levels. Now let’s see which exams exist, what they test, and what to do next.</p>`,
      key: 'Skills first. A certificate shows them to others.',
      scene: () => svg(`${ground()}
        <path d="M10 220 C 80 214, 90 186, 150 178 S 240 150, 300 112" stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round" opacity=".9" class="fadein"/>
        <path d="M10 220 C 80 214, 90 186, 150 178 S 240 150, 300 112" stroke="${C.sky}" stroke-width="3" fill="none" stroke-dasharray="2 8" stroke-linecap="round" class="fadein" style="--d:.2s"/>
        ${[[46, 176, C.mint, 'Beginner'], [118, 146, C.sky, 'Intermediate'], [190, 136, C.lilac, 'Advanced'], [252, 98, C.coral, 'Professional']].map(([x, y, c, t], i) => `${at(x, y, flag(c), { d: .2 + i * .25 })}${txt(x + 12, y + 56, t, { size: 10.5, d: .3 + i * .25 })}`).join('')}
        ${at(270, 54, person({ color: C.sun }), { s: .95, d: 1.1 })}${at(312, 40, medal(), { s: .85, d: 1.3 })}
        ${at(14, 22, terminal(['$ echo "next?"', 'next?'], { w: 128, h: 72, size: 10, title: 'you' }), { d: .1 })}
      `, { label: 'A winding path with four flags, Beginner to Professional, ends at a person beside a medal' }),
    },
    {
      tag: 'Big idea',
      title: 'Two kinds of exam',
      body: `<p><b>Hands-on</b> ([[performance-based|performance-based-exam]]): you get a real Linux system and a list of tasks, like “add this user” or “mount this disk at boot”. The system is checked afterwards. LFCS and RHCSA work like this.</p>
             <p><b>Mixed</b>: mostly multiple-choice questions plus some hands-on ones. CompTIA Linux+ works like this.</p>`,
      key: 'Hands-on exams check what you can do, not what you can recognise.',
      scene: () => svg(versus(
        { title: 'Hands-on', color: C.mint, icon: `<g transform="translate(-6 0)"><rect width="52" height="40" rx="9" fill="#161A36"/><rect width="52" height="9" rx="4" fill="${C.steel2}"/><path d="M10 18 l7 6 l-7 6" stroke="#5BE3B5" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="22" y="28" width="14" height="3.4" rx="1.5" fill="#5BE3B5" class="blink" data-flat=""/></g>`, lines: ['a real system', 'tasks, not options', 'LFCS, RHCSA'] },
        { title: 'Mixed', color: C.lilac, icon: `<g transform="translate(0 0)">${[0, 1, 2].map((i) => `<rect x="${-4}" y="${i * 14}" width="48" height="10" rx="5" fill="${i === 1 ? C.lilac : '#E4E8F8'}"/><circle cx="${2}" cy="${i * 14 + 5}" r="3" fill="#fff"/>`).join('')}</g>`, lines: ['multiple choice', '+ some hands-on', 'CompTIA Linux+'] },
        { y: 20, h: 210 }), { label: 'Comparison: hands-on exams give a real terminal and tasks; mixed exams have multiple choice plus some hands-on questions' }),
    },
    {
      tag: 'Try it',
      title: 'Compare three exams',
      body: `<p>Tap an exam to see its facts, taken from each official page <b>as of December 2026</b>. Exams and prices change, so check the official page again before you book.</p>`,
      key: 'LFCS and RHCSA are fully hands-on; Linux+ mixes question types.',
      mount: compare,
    },
    {
      tag: 'Big idea',
      title: 'What LFCS asks you to do',
      body: `<p>The Linux Foundation splits the LFCS into five parts. Networking and running systems weigh the most:</p>
             <p><small>Operations deployment 25%, networking 25%, storage 20%, essential commands 20%, users and groups 10% (December 2026).</small></p>
             <p>“Troubleshoot disk space issues” is on the list. You did that in the disk-full incident.</p>`,
      key: 'Practise each part in proportion to its weight.',
      scene: () => svg(`${[['Operations', 25, C.sky], ['Networking', 25, C.mint], ['Storage', 20, C.sun], ['Commands', 20, C.coral], ['Users, groups', 10, C.lilac]].map(([t, v, c], i) => `${txt(102, 46 + i * 44, t, { size: 12, anchor: 'end', d: .1 + i * .15 })}<g class="rise" style="--d:${.1 + i * .15}s"><rect x="112" y="${26 + i * 44}" width="${v * 8}" height="30" rx="10" fill="${c}"/></g>${txt(122 + v * 8, 47 + i * 44, `${v}%`, { size: 13.5, anchor: 'start', weight: 800, d: .3 + i * .15 })}`).join('')}`, { label: 'LFCS domains: operations 25, networking 25, storage 20, essential commands 20, users and groups 10 percent' }),
    },
    {
      tag: 'Fact',
      title: 'RHCSA: you’ve met most of it',
      body: `<p>Red Hat’s RHCSA list includes shell scripts, permissions, SSH, services, logs and journals, cron and systemd timers, SELinux and storage. You’ve seen most of these on SeeStack.</p>
             <p>New things to practise: <b>LVM</b> (flexible disk volumes), <b>firewalld</b>, <b>NFS</b> and <b>autofs</b>, and installing <b>Flatpak</b> apps.</p>`,
      key: 'Turn the official objectives into a checklist and tick them off.',
      scene: () => svg(`
        ${area(12, 12, 166, 236, 'met on SeeStack', { color: C.mint, fill: C.mint2, fo: .5, size: 10.5 })}
        ${['shell scripts', 'permissions', 'SSH keys', 'systemd services', 'logs, journals', 'cron, timers', 'SELinux modes'].map((t, i) => `${at(24, 36 + i * 30, check(), { s: .78, d: .2 + i * .1 })}${txt(48, 50 + i * 30, t, { size: 11, anchor: 'start', d: .25 + i * .1 })}`).join('')}
        ${area(186, 12, 162, 236, 'practise next', { color: C.coral, fill: C.coral2, fo: .5, size: 10.5 })}
        ${['LVM volumes', 'firewalld', 'NFS, autofs', 'Flatpak apps'].map((t, i) => `<circle cx="${207}" cy="${46 + i * 30}" r="8.5" fill="#fff" stroke="${C.coral}" stroke-width="2" class="pop" style="--d:${1 + i * .12}s"/>${txt(224, 50 + i * 30, t, { size: 11, anchor: 'start', d: 1 + i * .12 })}`).join('')}
        ${at(236, 168, robot({ color: C.coral, mood: 'think' }), { s: 1, d: 1.6 })}
      `, { label: 'Two columns: seven RHCSA topics already met on SeeStack are ticked; LVM, firewalld, NFS and autofs, and Flatpak are still to practise' }),
    },
    {
      tag: 'Careful',
      title: 'No internet in the exam room',
      body: `<p>Red Hat says the RHCSA gives you <b>no internet access</b> and no notes, only the documentation that comes with the system. So practise finding answers the offline way.</p>
             <p><code>man -k volume</code> searches every manual page for a word. Then <code>man lvcreate</code> opens one. Get fast at this before exam day.</p>`,
      key: 'Practise with man pages, not search engines.',
      scene: () => svg(`
        ${at(12, 16, terminal(['$ man -k volume', ['lvcreate (8)  - Create a logical volume', '#9FE6CB'], ['vgcreate (8)  - Create a volume group', '#9FE6CB'], '$ man lvcreate'].map((l) => (Array.isArray(l) ? [nb(l[0]), l[1]] : l)), { w: 336, h: 104, size: 10.5, title: 'exam machine' }))}
        <g class="pop" style="--d:1.4s"><circle cx="86" cy="186" r="40" fill="#fff" stroke="${C.coral}" stroke-width="5"/><path d="M58 158 L114 214" stroke="${C.coral}" stroke-width="5" stroke-linecap="round"/><path d="M62 186 q24 -22 48 0 M70 196 q16 -14 32 0" stroke="${C.ink2}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="86" cy="204" r="4" fill="${C.ink2}"/></g>
        ${txt(86, 246, 'no internet', { size: 11, color: '#B5321E', d: 1.5 })}
        ${at(226, 148, doc({ lines: 5, accent: C.mint }), { s: 1.3, d: 1.7 })}${at(260, 196, check(), { d: 1.9 })}
        ${txt(252, 246, 'system docs: yes', { size: 11, color: '#0B7A60', d: 1.9 })}
      `, { label: 'A terminal searches manual pages with man -k; below, a crossed-out wifi sign beside a ticked document: no internet, but system docs are allowed' }),
    },
    {
      tag: 'Try it',
      title: 'Sort the LFCS tasks',
      body: `<p>These tasks come from the official LFCS list. Which part of the exam does each belong to?</p>`,
      mount: (el) => sortGame(el, {
        prompt: 'Which LFCS part?',
        bins: [{ id: 'ops', name: 'Operations', sub: '25%' }, { id: 'net', name: 'Networking', sub: '25%' }, { id: 'sto', name: 'Storage', sub: '20%' }, { id: 'usr', name: 'Users & groups', sub: '10%' }],
        items: [
          ['Manage or schedule jobs that run commands', 'ops', 'Like cron and systemd timers: running the system.'],
          ['Configure the OpenSSH server and client', 'net', 'SSH is how machines talk over the network.'],
          ['Configure and manage swap space', 'sto', 'Swap lives on disk, so it’s storage.'],
          ['Create and manage local user and group accounts', 'usr', 'Accounts and groups are their own part.'],
          ['Configure and manage LVM storage', 'sto', 'LVM groups disks into flexible volumes.'],
          ['Set and sync the time using time servers', 'net', 'Time comes from servers over the network.'],
        ],
      }),
    },
    {
      tag: 'Big idea',
      title: 'Next steps beyond the exam',
      body: `<ul><li><b>Build a [[home lab|home-lab]]</b>: a few virtual machines on your laptop are enough.</li><li><b>Break it on purpose</b>, then fix it: fill a disk, stop a service, lose a key.</li><li><b>Automate it</b> with Ansible so you can rebuild it in minutes.</li><li><b>Write up</b> what you learned, and read and help with [[open-source|open-source]] projects.</li></ul>`,
      key: 'Build, break, fix, automate, explain. Repeat.',
      scene: () => svg(`
        <path d="M30 210 C 90 210, 70 150, 130 150 S 180 90, 240 92 S 300 40, 330 36" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round" opacity=".85"/>
        <path d="M30 210 C 90 210, 70 150, 130 150 S 180 90, 240 92 S 300 40, 330 36" stroke="${C.ink2}" stroke-width="2.4" fill="none" stroke-dasharray="3 7" stroke-linecap="round" class="fadein"/>
        ${[[8, 160, 'build', laptop(), C.sky, .6], [104, 98, 'break', gauge(1), C.coral, .6], [196, 40, 'automate', robot({ color: C.lilac }), C.lilac, .55], [282, 14, 'explain', doc({ accent: C.mint }), C.mint, .8]].map(([x, y, t, ic, c, s], i) => `<g transform="translate(${x} ${y})"><g class="pop" style="--d:${.2 + i * .3}s"><rect width="70" height="64" rx="16" fill="#fff" stroke="${c}" stroke-width="2"/><g transform="translate(${35 - (ic.includes('M5 38 a30') ? 35 : ic.includes('rx="12"') ? 38 : 24) * s} 8) scale(${s})">${ic}</g>${tx(35, 58, t, { size: 11, color: tone(c, -25), weight: 800 })}</g></g>`).join('')}
        ${at(16, 26, nimbus({ mood: 'wink' }), { s: .85, anim: 'float', d: 1.4 })}
      `, { label: 'A winding path with four stops: build with a laptop, break with a full gauge, automate with a robot, and explain with a document' }),
    },
    {
      tag: 'Recap',
      title: 'You know Linux. Now show it.',
      body: `<ul><li><b>LFCS</b> and <b>RHCSA</b>: fully hands-on. <b>Linux+</b>: mixed.</li><li>Use the official objectives as your checklist.</li><li>Practise with <code>man</code>, offline.</li><li>Keep building: home lab, break and fix, automate, write it up.</li></ul>`,
      scene: () => svg(`${ground()}
        ${at(36, 150, server({ led: C.mint }), { s: 1.15 })}${at(98, 154, laptop(), { s: 1.05, d: .2 })}
        ${[[C.sky, 'LFCS'], [C.coral, 'RHCSA'], [C.lilac, 'Linux+']].map(([c, t], i) => `${at(196 + i * 52, 70 + (i % 2) * 18, medal(c), { s: .95, d: .5 + i * .2 })}${txt(217 + i * 52, 140 + (i % 2) * 18, t, { size: 10.5, d: .6 + i * .2 })}`).join('')}
        ${at(60, 30, nimbus({ mood: 'happy' }), { s: 1, anim: 'float', d: 1.2 })}
      `, { label: 'Recap: a server and laptop next to three medals for LFCS, RHCSA and Linux+' }),
    },
  ],
  quiz: [
    { q: 'Which two exams are fully hands-on, on a real Linux system?', options: ['LFCS and RHCSA', 'Linux+ and RHCSA', 'Only Linux+', 'None of them'], answer: 0, why: 'LFCS and RHCSA are [[performance-based|performance-based-exam]]. Linux+ mixes multiple choice with some hands-on questions.' },
    { q: 'You can’t remember an option during the RHCSA. What can you use?', options: ['A web search', 'Your notes', 'The man pages and docs on the system', 'A friend on chat'], answer: 2, why: 'Red Hat gives no internet and no notes, but the documentation that ships with the system is usually there. Practise <code>man</code> and <code>man -k</code>.' },
    { q: 'Why check the official exam page just before booking?', options: ['It’s required by law', 'Objectives, versions and prices can change', 'To get free answers', 'Exams never change, so no need'], answer: 1, why: 'For example, the RHCSA is now based on RHEL 10 and Linux+ moved to exam XK0-006. Facts here are dated December 2026.' },
    { q: 'What prepares you best for a hands-on exam?', options: ['Memorising question banks', 'Watching videos only', 'Reading the glossary', 'Doing real tasks in a home lab, against the clock'], answer: 3, why: 'Hands-on exams check the result on a real system. A [[home lab|home-lab]] lets you practise exactly that.' },
  ],
  recap: '<b>LFCS</b> and <b>RHCSA</b> test you with real tasks; <b>Linux+</b> mixes question types. Use the official objectives as a checklist, practise offline with <b>man</b>, and keep a <b>home lab</b> to build, break, fix and automate.',
  sources: [
    { label: 'Linux Foundation: LFCS certification', url: 'https://training.linuxfoundation.org/certification/linux-foundation-certified-sysadmin-lfcs/' },
    { label: 'Red Hat: EX200 RHCSA exam objectives', url: 'https://www.redhat.com/en/services/training/ex200-red-hat-certified-system-administrator-rhcsa-exam' },
    { label: 'Red Hat: certification datasheet (current for 3 years)', url: 'https://redhat.com/en/resources/validate-your-expertise-certification-datasheet' },
    { label: 'CompTIA: Linux+ (XK0-006)', url: 'https://www.comptia.org/en-us/certifications/linux/' },
    { label: 'CompTIA: Continuing Education FAQ (three-year cycle)', url: 'https://www.comptia.org/en/resources/ce/learn/comptia-continuing-education-program-faq/' },
  ],
};
