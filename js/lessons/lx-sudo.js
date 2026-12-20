import { svg, at, C, esc, person, check, cross, flow, pill, txt, nimbus, warn, panel, gear, lock } from '../art.js';
import { terminal, doc, key, shield } from '../art2.js';
import { tx, widget, good, bad, note, versus } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';

/** Hotel-style door, 46 x 80, with a room number. open: shows a warm gap. */
const door = (num, color = C.sky, open = false) => `<rect x="-4" y="-4" width="54" height="88" rx="8" fill="#DCE3FA"/>
  ${open ? `<rect width="46" height="80" rx="5" fill="#FFE7A8"/><path d="M0 0 L30 6 V86 L0 80z" fill="${color}"/>` : `<rect width="46" height="80" rx="5" fill="${color}"/><rect x="7" y="8" width="32" height="26" rx="4" fill="#fff" opacity=".22"/><rect x="7" y="42" width="32" height="30" rx="4" fill="#fff" opacity=".16"/>`}
  <circle cx="${open ? 25 : 38}" cy="46" r="2.8" fill="#FFD36E"/>
  <rect x="13" y="-18" width="20" height="11" rx="3" fill="${C.ink}"/><text x="23" y="-9.6" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff" ${MONO}>${esc(num)}</text>`;

/** A name badge, centred on 0. */
const badge = (name, sub, color) => `<rect x="-38" y="0" width="76" height="34" rx="10" fill="#FFFFFF" stroke="${color}" stroke-width="1.8"/><rect x="-38" y="0" width="76" height="7" rx="3.5" fill="${color}"/>
  <text x="0" y="20" text-anchor="middle" font-size="11" font-weight="800" fill="${C.ink}" ${MONO}>${esc(name)}</text><text x="0" y="30" text-anchor="middle" font-size="8.5" font-weight="700" fill="${C.muted}" font-family="DM Sans, sans-serif">${esc(sub)}</text>`;

export default {
  id: 'lx-sudo',
  title: 'Users, root and sudo',
  steps: [
    {
      tag: 'Story',
      title: 'Room keys and the master key',
      body: `<p>In a hotel, each guest’s key opens only their own room. The manager has a <b>master key</b> that opens every door.</p>
             <p>Linux works the same way. Each person has a <b>user</b> account that can touch only its own things. One special user, <b>root</b>, can open everything.</p>`,
      key: 'Normal users have room keys; root has the master key.',
      scene: () => svg(`
        <rect x="0" y="206" width="360" height="54" fill="#DCE3FA" opacity=".7"/>
        ${[['101', C.sky], ['102', C.mint], ['103', C.lilac]].map(([n, col], i) => `${at(30 + i * 76, 108, door(n, col, i === 2), { s: 1.15, d: .1 + i * .12 })}`).join('')}
        ${at(14, 176, person({ color: C.sky }), { s: .75, d: .5 })}${at(42, 196, key(C.sky), { s: .5, d: .7 })}
        ${at(88, 176, person({ color: C.mint }), { s: .75, d: .6 })}${at(116, 196, key(C.mint), { s: .5, d: .8 })}
        ${at(268, 136, person({ color: C.sun }), { s: 1.4, d: .7 })}
        ${at(234, 70, key(C.sun), { s: 1.6, d: 1 })}
        ${pill(270, 46, 'master key: root', { bg: '#D08E10', size: 11, d: 1.1 })}
        ${flow('M232 96 C 210 96, 200 110, 194 120', { color: C.sun, dur: 1.2, dots: 1, delay: 1.3, r: 3.4 })}
      `, { label: 'Three hotel doors; two guests each hold a key for their own room, and a manager holds a large master key labelled root that opens a door' }),
    },
    {
      tag: 'Big idea',
      title: 'Who am I?',
      body: `<p>Each user has a name and a number called a <b>[[UID|uid]]</b>. <code>whoami</code> prints your user name. <code>id</code> prints your UID and the [[groups|user-group]] you belong to.</p>
             <p>Linux checks permissions using these numbers, not your name.</p>`,
      key: 'whoami = your name; id = your numbers and groups.',
      scene: () => svg(`
        ${at(26, 40, person({ color: C.sky }), { s: 1.6 })}
        ${at(50, 140, badge('asha', 'uid 1000', C.sky), { d: .5 })}
        ${at(112, 30, terminal(['$ whoami', 'asha', '$ id', ['uid=1000(asha) gid=1000(asha)', '#9FB2FF'], ['groups=1000(asha),27(sudo)', '#9FB2FF']], { w: 236, h: 130, size: 10.5 }), { anim: 'rise', d: .1 })}
        ${pill(180, 198, 'name: asha', { bg: C.sky, size: 11, d: 1.8 })}${pill(282, 198, 'number: 1000', { bg: C.lilac, size: 11, d: 2 })}
        ${txt(230, 236, 'example output: your numbers may differ', { size: 10, color: C.muted, d: 2.1 })}
      `, { label: 'A user named asha with a badge, and a terminal where whoami prints asha and id prints her user number and groups' }),
    },
    {
      tag: 'Big idea',
      title: 'root: the superuser',
      body: `<p><b>root</b> is the <b>[[superuser|superuser]]</b>. Its UID is <b>0</b>. Programs running as root skip the normal permission checks, so root can read, change or delete any file.</p>
             <p>That is why system jobs, like installing software, need root’s power.</p>`,
      key: 'root (UID 0) skips the permission checks.',
      scene: () => svg(`
        ${at(140, 28, `<circle cx="40" cy="40" r="44" fill="#FFE7A8" opacity=".55"/>`, { anim: 'fadein' })}
        ${at(158, 34, person({ color: C.sun }), { s: 1.45, d: .1 })}
        ${at(130, 132, badge('root', 'uid 0', '#D08E10'), { s: 1, d: .4 })}
        <g transform="translate(166 18)"><g class="pop" style="--d:.3s"><path d="M0 14 L5 0 L13 9 L21 0 L29 9 L37 0 L42 14z" fill="${C.sun}" stroke="#D08E10" stroke-width="1.4" stroke-linejoin="round"/></g></g>
        ${[[24, 40], [24, 120], [24, 196], [282, 40], [282, 120], [282, 196]].map(([x, y], i) => `${at(x, y, doc({ lines: 3, accent: [C.sky, C.mint, C.coral, C.lilac, C.pink, C.sky][i] }), { s: .9, d: .5 + i * .1 })}${at(x + 30, y - 6, check(), { s: .75, d: 1 + i * .1 })}`).join('')}
        ${[[70, 62], [70, 142], [70, 214], [278, 62], [278, 142], [278, 214]].map(([x, y], i) => flow(`M${i < 3 ? 150 : 212} 110 L ${x} ${y}`, { color: C.sun, dur: 1.5, dots: 1, delay: .9 + i * .12, r: 3 })).join('')}
        ${txt(180, 194, 'opens every file', { size: 11, color: '#8A5A00', d: 1.5 })}
      `, { label: 'root, wearing a crown and a badge saying UID 0, in the middle; six files around it, all ticked as open to root' }),
    },
    {
      tag: 'Big idea',
      title: 'sudo: borrow the master key',
      body: `<p><code>sudo</code> runs <b>one command</b> as root. Put it in front: <code>sudo apt update</code>.</p>
             <p>It asks for <b>your own</b> password, not root’s. By default it then remembers you for about <b>5 minutes</b> in that terminal. When the command ends, you are a normal user again.</p>`,
      key: 'sudo = one command with root’s power.',
      scene: () => svg(`
        ${at(14, 70, person({ color: C.sky }), { s: 1.3 })}
        ${txt(34, 158, 'asha', { size: 11, color: C.ink2, d: .2 })}
        ${flow('M62 104 L 140 104', { color: C.sky, dur: 1, dots: 2, delay: .3 })}
        ${at(144, 80, shield(C.sun), { s: 1.3, d: .3 })}
        ${pill(166, 150, 'sudo', { bg: '#D08E10', size: 12, d: .5 })}
        ${flow('M196 104 L 272 104', { color: C.sun, dur: 1, dots: 2, delay: .8 })}
        ${at(280, 76, gear(C.sun), { s: 1.6, d: .7 })}
        ${txt(306, 146, 'runs as root', { size: 11, color: '#8A5A00', d: .9 })}
        ${at(14, 176, terminal(['$ sudo apt update', ['[sudo] password for asha:', '#FFD36E']], { w: 332, h: 72, size: 10.5 }), { anim: 'rise', d: .6 })}
      `, { label: 'asha passes through a gate labelled sudo; her command then runs as root. Below, a terminal asks for asha’s own password' }),
    },
    {
      tag: 'Try it',
      title: 'With or without sudo',
      body: `<p>Pick a command, then switch <b>sudo</b> on or off. Watch who runs it and what happens.</p>
             <p><code>/etc/shadow</code> holds the scrambled passwords, so normal users can’t read it.</p>`,
      key: 'Same command, different user, different result.',
      mount(el) {
        let cmd = 'whoami', su = false;
        const CMDS = { whoami: 'whoami', id: 'id -u', shadow: 'cat /etc/shadow' };
        const paint = widget(el, {
          view: '0 0 360 220', label: 'A command runs either as asha or, with sudo, as root, and the terminal shows the result',
          controls: `<div class="w-row">${Object.entries(CMDS).map(([k, l]) => `<button class="w-pill" data-c="${k}">${l}</button>`).join('')}</div>
            <div class="w-row"><button class="w-pill" data-s="0">as asha</button><button class="w-pill" data-s="1">with sudo</button></div>`,
        }, (sv, ro) => {
          const out = {
            whoami: [su ? 'root' : 'asha'],
            id: [su ? '0' : '1000'],
            shadow: su ? [['root:*:...', '#DCE2FF'], ['asha:(hidden hash):...', '#DCE2FF']] : [['cat: /etc/shadow: Permission denied', '#FF9C8A']],
          }[cmd];
          const lines = [`$ ${su ? 'sudo ' : ''}${CMDS[cmd]}`, ...(su ? [['[sudo] password for asha:', '#FFD36E']] : []), ...out];
          const col = su ? C.sun : C.sky;
          sv.innerHTML = `<g transform="translate(16 46) scale(1.3)">${person({ color: col })}</g>
            <rect x="8" y="130" width="72" height="34" rx="10" fill="#fff" stroke="${su ? '#D08E10' : C.sky}" stroke-width="1.8"/>
            <text x="44" y="151" text-anchor="middle" font-size="12" font-weight="800" fill="${C.ink}" ${MONO}>${su ? 'root' : 'asha'}</text>
            ${tx(44, 186, su ? 'uid 0' : 'uid 1000', { size: 11, color: C.muted })}
            ${su ? `<path d="M30 30 L35 16 L43 25 L51 16 L59 25 L64 30z" fill="${C.sun}" stroke="#D08E10" stroke-width="1.4" stroke-linejoin="round"/>` : ''}
            <g transform="translate(98 14)">${terminal(lines, { w: 252, h: 150, size: 10.5, cursor: false })}</g>
            ${tx(224, 196, su ? 'running as root (UID 0)' : 'running as asha (UID 1000)', { size: 11.5, color: su ? '#8A5A00' : '#2448B8' })}`;
          ro.innerHTML = cmd === 'shadow'
            ? (su ? good('With sudo the file opens: root skips the permission check') : bad('Refused: asha has no read permission on /etc/shadow'))
            : su ? note('sudo ran this one command as root') : note('Without sudo, commands run as you');
          el.querySelectorAll('[data-c]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.c === cmd)));
          el.querySelectorAll('[data-s]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.s === (su ? '1' : '0'))));
        });
        el.onclick = (e) => {
          const c = e.target.closest('[data-c]'), s = e.target.closest('[data-s]');
          if (c) cmd = c.dataset.c; else if (s) su = s.dataset.s === '1'; else return;
          paint();
        };
      },
    },
    {
      tag: 'Careful',
      title: 'Don’t live as root',
      body: `<p>If you log in as root, <b>every</b> command has full power. One typo in a delete command can wreck the whole system, with nothing to stop it.</p>
             <p>With <code>sudo</code> you use root’s power only when you ask for it, and the system can record who ran what. Ubuntu even disables logging in as root by default.</p>`,
      key: 'Work as yourself; use sudo only for the step that needs it.',
      scene: () => svg(versus(
        { title: 'Logged in as root', color: C.coral, icon: `<g transform="translate(4 6)">${warn()}</g>`, lines: ['full power, all the time', 'a typo can hit everything', 'hard to tell who did what'] },
        { title: 'You + sudo', color: '#12997B', icon: `<g transform="translate(3 0)">${shield(C.mint)}</g>`, lines: ['power only when asked', 'one command at a time', 'each use can be logged'] },
        { y: 20, h: 210 }), { label: 'Comparison: logged in as root, every command is all-powerful and risky; as yourself with sudo, power is used one command at a time and can be logged' }),
    },
    {
      tag: 'Fact',
      title: 'Who is allowed to sudo?',
      body: `<p>Not everyone. sudo follows a rule list called <b>[[sudoers|sudoers]]</b>, kept in <code>/etc/sudoers</code>.</p>
             <p>On Ubuntu, members of the <b>sudo</b> group may use it, and the first user made during installation is in that group. Anyone else is refused.</p>`,
      key: 'Only users the sudoers rules allow can use sudo.',
      scene: () => svg(`
        <g class="rise" style="--d:0s"><rect x="112" y="18" width="136" height="176" rx="14" fill="#FFFFFF" stroke="#CDD5F2" stroke-width="1.6"/><rect x="152" y="10" width="56" height="18" rx="6" fill="${C.steel2}"/></g>
        ${txt(180, 50, '/etc/sudoers', { size: 11, color: C.ink, d: .2 })}
        ${txt(180, 70, 'group sudo may', { size: 10.5, color: C.muted, d: .25 })}
        ${txt(180, 84, 'run any command', { size: 10.5, color: C.muted, d: .3 })}
        ${[['asha', 'in group sudo', true], ['ravi', 'not in it', false]].map(([n, s, ok], i) => `
          <g class="fadein" style="--d:${(.5 + i * .3).toFixed(2)}s"><rect x="126" y="${102 + i * 44}" width="108" height="36" rx="10" fill="${ok ? C.mint2 : C.coral2}"/></g>
          ${txt(140, 118 + i * 44, n, { size: 12, anchor: 'start', color: C.ink, d: .5 + i * .3 })}${txt(140, 131 + i * 44, s, { size: 9.5, anchor: 'start', color: C.muted, d: .5 + i * .3 })}
          ${at(206, 109 + i * 44, ok ? check() : cross(), { s: .95, d: .7 + i * .3 })}`).join('')}
        ${at(26, 92, person({ color: C.sky }), { s: 1.3 })}${txt(46, 180, 'asha', { size: 11, color: C.ink2, d: .3 })}
        ${at(296, 92, person({ color: C.mint }), { s: 1.3 })}${txt(316, 180, 'ravi', { size: 11, color: C.ink2, d: .4 })}
        ${flow('M70 120 L 122 120', { color: C.mint, dur: 1, dots: 1, delay: .9 })}
        ${flow('M292 164 L 240 164', { color: C.coral, dur: 1, dots: 1, delay: 1.1 })}
        ${pill(90, 220, 'sudo works', { bg: '#12997B', size: 11, d: 1.2 })}${pill(276, 220, 'refused', { bg: C.coral, size: 11, d: 1.4 })}
      `, { label: 'The sudoers list allows the sudo group. asha is in it and gets a tick; ravi is not and is refused' }),
    },
    {
      tag: 'Recap',
      title: 'Keys to the building',
      body: `<ul><li>Each person is a <b>user</b> with a name and a <b>UID</b>: check with <code>whoami</code> and <code>id</code>.</li><li><b>root</b> (UID 0) can do anything.</li><li><code>sudo</code> runs one command as root, using your own password.</li><li>Only users allowed by <b>sudoers</b> can use it.</li></ul>`,
      scene: () => svg(`
        ${panel(16, 30, 328, 70, { fill: C.ink, stroke: C.ink, r: 18 })}
        <text x="34" y="62" font-size="15" font-weight="800" fill="#5BE3B5" ${MONO} class="fadein" style="--d:.2s">$</text>
        <text x="52" y="62" font-size="15" font-weight="800" fill="#FFFFFF" ${MONO} class="fadein" style="--d:.3s"><tspan fill="#FFD36E">sudo</tspan> apt update</text>
        ${txt(52, 84, 'one command, with root’s power', { size: 11, anchor: 'start', color: '#A9B2E6', d: .5 })}
        ${at(40, 132, person({ color: C.sky }), { s: 1.1, d: .5 })}${at(78, 166, key(C.sky), { s: .6, d: .6 })}
        ${at(150, 140, lock(), { s: 1.6, d: .7 })}
        ${at(232, 128, person({ color: C.sun }), { s: 1.1, d: .8 })}${at(270, 166, key(C.sun), { s: .9, d: .9 })}
        ${txt(56, 238, 'you', { size: 11, color: C.ink2, d: .6 })}${txt(248, 238, 'root', { size: 11, color: '#8A5A00', d: .9 })}
        ${at(296, 110, nimbus({ mood: 'wink' }), { s: .7, anim: 'float', d: 1.1 })}
      `, { label: 'Recap: the command sudo apt update; you with a small key, a lock, and root with the master key' }),
    },
  ],
  quiz: [
    { q: 'You type <code>sudo whoami</code>. What does it print?', options: ['your own user name', 'root', 'sudo', 'nothing'], answer: 1, why: 'sudo runs that one command as root, so whoami reports root.' },
    { q: 'When sudo asks for a password, whose password do you type (on a typical Ubuntu setup)?', options: ['Your own', 'root’s', 'The Wi-Fi password', 'No password exists'], answer: 0, why: 'sudo checks that <b>you</b> are you, using your own password. Ubuntu doesn’t even give root a usable password by default.' },
    { q: 'Why is working logged in as root all day a bad idea?', options: ['root is slower', 'root can’t install software', 'Every command, even a typo, runs with full power', 'root can’t read files'], answer: 2, why: 'Nothing protects the system from your mistakes. With sudo, power is only used for the command that needs it.' },
    { q: '<code>id</code> shows <code>uid=0(root)</code>. What does that tell you?', options: ['You have no permissions', 'You are a guest', 'Your account is broken', 'You are running as the superuser'], answer: 3, why: 'UID 0 is root, the superuser, which skips normal permission checks.' },
  ],
  recap: 'Every person is a <b>user</b> with a <b>UID</b> (<code>whoami</code>, <code>id</code>). <b>root</b> (UID 0) can do anything, so don’t work as root: use <b>sudo</b> to run one command with root’s power, if the <b>sudoers</b> rules allow you.',
  sources: [
    { label: 'sudo.ws: sudo manual', url: 'https://www.sudo.ws/docs/man/sudo.man/' },
    { label: 'Ubuntu Server docs: User management (root and sudo)', url: 'https://ubuntu.com/server/docs/how-to/security/user-management/' },
    { label: 'man7.org: id(1)', url: 'https://www.man7.org/linux/man-pages/man1/id.1.html' },
    { label: 'man7.org: credentials(7) (user IDs and permission checks)', url: 'https://www.man7.org/linux/man-pages/man7/credentials.7.html' },
    { label: 'man7.org: capabilities(7) (UID 0 skips permission checks)', url: 'https://www.man7.org/linux/man-pages/man7/capabilities.7.html' },
  ],
};
