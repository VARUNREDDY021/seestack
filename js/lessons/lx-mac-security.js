import { svg, at, C, person, server, check, cross, warn, flow, pill, txt, nimbus, ground } from '../art.js';
import { terminal, shield, key, doc, robot } from '../art2.js';
import { card, area, tx, code, versus, widget, good, bad, note } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';

/** A door in a corridor, 50 x 84. */
const door = (c = C.sky, open = false) => `<rect width="50" height="84" rx="6" fill="${C.steel}"/><rect x="5" y="5" width="40" height="79" rx="4" fill="${open ? '#FFF3C4' : c}"/>
  ${open ? `<path d="M5 5 L30 12 V78 L5 84z" fill="${c}"/>` : `<circle cx="37" cy="46" r="3" fill="#fff"/>`}`;

/** Keycard reader, 22 x 34, with a coloured light. */
const reader = (ok = true) => `<rect width="22" height="34" rx="5" fill="${C.ink2}"/><rect x="4" y="5" width="14" height="10" rx="2" fill="#2B3160"/><circle cx="11" cy="25" r="4" fill="${ok ? C.mint : C.coral}"/>`;

/** Label tag (SELinux type), auto width. */
const tag = (x, y, t, c, d = 0) => { const w = Math.round(t.length * 6.4 + 18); return `<g transform="translate(${x - w / 2} ${y})"><g class="pop" style="--d:${d}s"><rect width="${w}" height="22" rx="6" fill="#fff" stroke="${c}" stroke-width="1.8"/><circle cx="9" cy="11" r="3" fill="${c}"/><text x="${w / 2 + 4}" y="15" text-anchor="middle" font-size="10.5" font-weight="700" fill="${C.ink}" ${MONO}>${t}</text></g></g>`; };

export default {
  id: 'lx-mac-security',
  title: 'SELinux and AppArmor',
  steps: [
    {
      tag: 'Story',
      title: 'Your key, or the building’s rules?',
      body: `<p>In an office, the person who owns a room can copy its key and give it to anyone. That’s convenient, and risky.</p>
             <p>Big buildings add a second layer: the <b>security office</b>. Your keycard opens only the doors on its list, whoever lent you a key. Linux has both layers too.</p>`,
      key: 'Owner’s key first, then the building’s rulebook.',
      scene: () => svg(`${ground(232)}
        <g class="rise"><rect x="10" y="64" width="340" height="140" rx="18" fill="#fff" fill-opacity=".7" stroke="#D5DCF7" stroke-width="1.6"/></g>
        ${[0, 1, 2].map((i) => `${at(140 + i * 66, 100, door([C.sky, C.coral, C.mint][i], i === 0), { d: .2 + i * .15 })}${at(194 + i * 66, 124, reader(i === 0), { s: .8, d: .4 + i * .15 })}`).join('')}
        ${at(26, 128, person({ color: C.sun }), { s: 1.35, d: .4 })}${at(74, 152, key(C.sun), { s: .9, d: .6 })}
        ${flow('M112 160 L 146 160', { color: C.sun, dur: .9, dots: 1, delay: 1 })}
        ${at(24, 10, doc({ lines: 4, accent: C.lilac }), { s: .85, d: .8 })}${pill(150, 32, 'security office rulebook', { bg: C.lilac, size: 10.5, d: .9 })}
        ${flow('M232 42 C 232 70, 214 96, 204 120', { color: C.lilac, dur: 1.2, dots: 1, delay: 1.2 })}
        ${pill(240, 222, 'card opens only listed doors', { bg: C.ink, size: 10.5, d: 1.2 })}
      `, { label: 'A person with a key walks to three doors; card readers allow one door and block the others according to the security office rulebook' }),
    },
    {
      tag: 'Big idea',
      title: 'DAC and MAC',
      body: `<ul><li><b>[[DAC|discretionary-access-control]]</b> (discretionary access control) is the normal permissions you know: the owner decides with <code>chmod</code>. Root bypasses these checks.</li>
             <li><b>[[MAC|mandatory-access-control]]</b> (mandatory access control) is a policy set by the administrator. Users and programs can’t bypass it, so a confined program stays inside its rules even when it runs as root.</li></ul>`,
      key: 'DAC: the owner decides. MAC: the policy decides.',
      scene: () => svg(versus(
        { title: 'DAC', color: C.sky, icon: `<g transform="translate(0 8) scale(1.1)">${key(C.sun)}</g>`, lines: ['owner decides', 'chmod, chown', 'rwxr-xr-x', 'root bypasses it'] },
        { title: 'MAC', color: C.lilac, icon: `<g transform="translate(4 -2) scale(1.1)">${shield(C.lilac)}</g>`, lines: ['policy decides', 'set by the admin', 'users can’t bypass', 'programs confined'] },
        { y: 20, h: 214 }), { label: 'Discretionary access control lets the owner decide; mandatory access control follows a policy users cannot bypass' }),
    },
    {
      tag: 'Fact',
      title: 'Two checks on every request',
      body: `<p>Remember system calls? When a program asks to open a file, the kernel checks the normal permissions first. Only if those pass does it ask the MAC policy. <b>Both</b> must say yes.</p>
             <p>MAC systems plug into the kernel as <b>Linux Security Modules</b>. The best known are <b>[[SELinux|selinux]]</b> and <b>[[AppArmor|apparmor]]</b>.</p>`,
      key: 'Permissions say yes, then the policy must say yes too.',
      scene: () => svg(`
        ${at(12, 96, `<rect width="70" height="52" rx="10" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/><path d="M0 10 a10 10 0 0 1 10 -10 h50 a10 10 0 0 1 10 10 v4 h-70z" fill="${C.coral}"/>${tx(35, 40, 'web app', { size: 10.5, weight: 800, color: C.ink2 })}`, { d: .1 })}
        ${pill(47, 166, 'open(file)', { bg: C.ink, size: 10, d: .2 })}
        ${flow('M84 122 L 114 122', { color: C.coral, dur: .7, dots: 1, delay: .5 })}
        <g class="pop" style="--d:.4s"><rect x="116" y="76" width="84" height="92" rx="16" fill="${C.sky}"/>${tx(158, 104, '1', { size: 20, color: '#fff', weight: 800 })}${tx(158, 128, 'permissions', { size: 10.5, color: '#fff', weight: 800 })}${tx(158, 144, 'DAC', { size: 10, color: '#E4ECFF' })}</g>
        ${flow('M202 122 L 226 122', { color: C.sky, dur: .7, dots: 1, delay: 1 })}
        <g class="pop" style="--d:.8s"><rect x="228" y="76" width="84" height="92" rx="16" fill="${C.lilac}"/>${tx(270, 104, '2', { size: 20, color: '#fff', weight: 800 })}${tx(270, 128, 'policy', { size: 10.5, color: '#fff', weight: 800 })}${tx(270, 144, 'SELinux or', { size: 9.5, color: '#ECE6FF' })}${tx(270, 157, 'AppArmor', { size: 9.5, color: '#ECE6FF' })}</g>
        ${flow('M314 122 L 330 122', { color: C.lilac, dur: .6, dots: 1, delay: 1.4 })}${at(324, 106, doc({ lines: 3 }), { s: .6, d: 1.2 })}
        ${pill(180, 40, 'inside the kernel', { bg: '#fff', fg: C.lilac, size: 10.5, d: .6 })}
        ${at(147, 182, check(), { d: 1.4 })}${txt(158, 222, 'yes', { size: 11, color: '#0B7A60', d: 1.5 })}${at(259, 182, check(), { d: 1.7 })}${txt(270, 222, 'yes', { size: 11, color: '#0B7A60', d: 1.8 })}
      `, { label: 'A request to open a file passes the normal permission check, then the SELinux or AppArmor policy check, before reaching the file' }),
    },
    {
      tag: 'Big idea',
      title: 'SELinux: labels on everything',
      body: `<p>SELinux puts a <b>label</b> (security context) on every process and file: <code>user:role:type:level</code>. The rules mostly talk about the <b>type</b>.</p>
             <p>The web server runs as type <code>httpd_t</code>. Web pages are <code>httpd_sys_content_t</code>. A rule lets the first read the second. Anything not allowed is denied. See labels with <code>ls -Z</code> and <code>ps -Z</code>. Red Hat Enterprise Linux runs SELinux in enforcing mode by default.</p>`,
      key: 'Process type + file type + a rule = allowed.',
      scene: () => svg(`
        ${at(26, 74, server(), { s: 1.3, d: .1 })}${tag(56, 170, 'httpd_t', C.coral, .3)}${txt(56, 210, 'web server process', { size: 10, color: C.ink2, d: .4 })}
        ${at(262, 26, doc({ lines: 4, accent: C.mint }), { s: 1.1, d: .5 })}${tag(284, 88, 'httpd_sys_content_t', C.mint, .6)}
        ${flow('M90 110 C 150 84, 200 60, 256 54', { color: C.mint, dur: 1.2, dots: 2, delay: 1 })}${at(160, 54, check(), { d: 1.3 })}${pill(171, 40, 'rule: may read', { bg: C.mint, size: 10, d: 1.2 })}
        ${at(262, 150, doc({ lines: 4, accent: C.coral }), { s: 1.1, d: .7 })}${tag(287, 212, 'home files', C.coral, .8)}
        ${flow('M90 130 C 150 160, 200 176, 256 176', { color: C.coral, dur: 1.2, dots: 1, delay: 1.5 })}${at(166, 152, cross(), { d: 1.8 })}${pill(176, 218, 'no rule: denied', { bg: C.coral, size: 10, d: 1.9 })}
      `, { label: 'The httpd_t web server process may read files labelled httpd_sys_content_t, but has no rule for home files, so that is denied' }),
    },
    {
      tag: 'Big idea',
      title: 'AppArmor: a profile per program',
      body: `<p>AppArmor, used by default on Ubuntu, works per program. Each one can have a <b>profile</b> in <code>/etc/apparmor.d/</code> listing the files and abilities it may use, mostly by <b>path</b>.</p>
             <p>A profile is in one of two modes: <b>enforce</b> (block and log) or <b>complain</b> (allow but log, for building and testing profiles). <code>sudo aa-status</code> shows them all.</p>`,
      key: 'SELinux labels things; AppArmor lists paths per program.',
      scene: () => svg(`
        ${code(12, 16, 210, [
          ['# example profile', '#8F97C9'],
          ['/usr/sbin/myapp {', '#DCE2FF'],
          ['  /srv/www/** r,', '#5BE3B5'],
          ['  /var/log/myapp/* w,', '#FFD98A'],
          ['}', '#DCE2FF'],
        ], { size: 10.5 })}
        ${pill(117, 132, 'r = read · w = write', { bg: '#fff', fg: C.ink2, size: 10, d: .5 })}
        ${at(262, 20, robot({ color: C.sky }), { s: 1.3, d: .3 })}${pill(293, 112, 'myapp', { bg: C.sky, size: 10.5, d: .4 })}
        ${[['enforce', 'blocks + logs', C.coral, 12], ['complain', 'allows + logs', C.sun, 186]].map(([t, s, c, x], i) => `<g class="rise" style="--d:${(.8 + i * .2).toFixed(1)}s"><rect x="${x}" y="156" width="162" height="84" rx="16" fill="#fff" stroke="${c}" stroke-width="2"/><rect x="${x}" y="156" width="162" height="8" rx="4" fill="${c}"/>${tx(x + 81, 192, t, { size: 15, weight: 800 })}${tx(x + 81, 214, s, { size: 11, color: C.muted })}</g>`).join('')}
      `, { label: 'An example AppArmor profile lets myapp read /srv/www and write its own log; profiles run in enforce or complain mode' }),
    },
    {
      tag: 'Try it',
      title: 'Switch the mode',
      body: `<p>SELinux has three modes: <b>enforcing</b>, <b>permissive</b> (allow everything but log what would be denied) and <b>disabled</b>. AppArmor’s enforce and complain are similar.</p>
             <p>Pick a mode, then pick what the web server tries to do.</p>`,
      key: 'Permissive shows problems without blocking. Disabled shows nothing.',
      mount(el) {
        let mode = 'enf', act = 'hack';
        const paint = widget(el, {
          view: '0 0 360 200', label: 'A web server action under the chosen SELinux mode',
          controls: `<div class="w-row"><button class="w-pill" data-m="enf">Enforcing</button><button class="w-pill" data-m="perm">Permissive</button><button class="w-pill" data-m="dis">Disabled</button></div>
            <div class="w-row"><button class="w-pill" data-a="web">Serve web pages</button><button class="w-pill" data-a="hack">Hacked: read home files</button></div>`,
        }, (sv, ro) => {
          const hack = act === 'hack';
          const allowed = !hack || mode !== 'enf';
          const logged = hack && mode !== 'dis';
          sv.innerHTML = `<g transform="translate(18 50) scale(1.15)">${server({ led: hack ? C.coral : C.mint })}</g>${tx(44, 140, hack ? 'hacked server' : 'web server', { size: 10.5, color: hack ? '#B5321E' : C.ink2 })}
            <g transform="translate(276 44) scale(1.2)">${doc({ lines: 4, accent: hack ? C.coral : C.mint })}</g>${tx(300, 120, hack ? 'home files' : 'web pages', { size: 10.5, color: C.ink2 })}
            <rect x="150" y="34" width="60" height="96" rx="14" fill="${mode === 'dis' ? '#EEF0F8' : C.lilac2}" stroke="${mode === 'dis' ? '#C9CEE3' : C.lilac}" stroke-width="2" ${mode === 'dis' ? 'stroke-dasharray="5 4"' : ''}/>${tx(180, 150, mode === 'enf' ? 'enforcing' : mode === 'perm' ? 'permissive' : 'disabled', { size: 11, color: mode === 'dis' ? C.muted : C.lilac, weight: 800 })}
            <g transform="translate(166 64) scale(.82)">${shield(mode === 'dis' ? '#C9CEE3' : C.lilac)}</g>
            ${flow(allowed ? 'M72 82 L 272 82' : 'M72 82 L 146 82', { color: hack ? C.coral : C.mint, dur: 1.2, dots: 2 })}
            ${allowed ? `<g transform="translate(246 128)">${hack ? '' : check()}</g>` : `<g transform="translate(118 96)">${cross()}</g>`}
            <rect x="20" y="166" width="320" height="28" rx="9" fill="${C.ink}"/><text x="32" y="184" font-size="10.5" font-weight="600" fill="${logged ? '#FF9C8A' : '#8F97C9'}" ${MONO}>${logged ? 'audit.log: avc: denied { read } ...' : 'audit.log: (nothing new)'}</text>`;
          ro.innerHTML = !hack ? good('Allowed by the policy in every mode') : mode === 'enf' ? good('Blocked and logged. The damage is contained.') : mode === 'perm' ? bad('Allowed! Only logged as “would be denied”') : bad('Allowed, and nothing was logged at all');
          el.querySelectorAll('[data-m]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.m === mode)));
          el.querySelectorAll('[data-a]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.a === act)));
        });
        el.onclick = (e) => { const m = e.target.closest('[data-m]'), a = e.target.closest('[data-a]'); if (m) mode = m.dataset.m; if (a) act = a.dataset.a; if (m || a) paint(); };
      },
    },
    {
      tag: 'Careful',
      title: 'Fix the label, don’t switch it off',
      body: `<p>Red Hat shows a classic case: a page was <b>moved</b> into <code>/var/www/html</code>, kept its old label, and the site returned <b>403 Forbidden</b>.</p>
             <p>Turning SELinux off would “fix” it and remove protection for every service. Instead read the denial (<code>/var/log/audit/audit.log</code> or <code>journalctl</code>) and fix the label: <code>sudo restorecon -v /var/www/html/index.html</code>. For tests, permissive is safer than disabled.</p>`,
      key: 'A denial is information. Fix the cause, keep the guard.',
      scene: () => svg(`
        ${area(10, 12, 166, 206, 'BEFORE', { color: C.coral, fill: C.coral2, dash: false })}
        ${at(65, 38, doc({ lines: 4, accent: C.coral }), { s: 1.4, d: .2 })}${tag(93, 116, 'wrong label', C.coral, .4)}
        ${at(79, 148, cross(), { s: 1.3, d: .7 })}${txt(93, 202, '403 Forbidden', { size: 13, color: '#B5321E', d: .8 })}
        ${area(184, 12, 166, 206, 'AFTER', { color: C.mint, fill: C.mint2, dash: false, d: .9 })}
        ${at(239, 38, doc({ lines: 4, accent: C.mint }), { s: 1.4, d: 1.1 })}${tag(267, 116, 'httpd_sys_content_t', C.mint, 1.2)}
        ${at(253, 148, check(), { s: 1.3, d: 1.4 })}${txt(267, 202, 'page loads', { size: 13, color: '#0B7A60', d: 1.5 })}
        ${flow('M120 238 L 240 238', { color: C.mint, dur: 1.2, dots: 1, delay: 1.1 })}${pill(180, 238, 'sudo restorecon -v index.html', { bg: C.ink, size: 10.5, d: 1 })}
      `, { label: 'Before: a moved file with the wrong label gives 403 Forbidden. After restorecon sets httpd_sys_content_t, the page loads' }),
    },
    {
      tag: 'Fact',
      title: 'The commands you’ll use',
      body: `<ul><li><code>getenforce</code> and <code>sestatus</code>: the current SELinux mode.</li><li><code>sudo setenforce 0</code> or <code>1</code>: permissive or enforcing, for the running system only. The mode at boot comes from <code>/etc/selinux/config</code>.</li><li><code>sudo aa-status</code>, <code>sudo aa-complain /path/to/bin</code>, <code>sudo aa-enforce /path/to/bin</code>: AppArmor.</li></ul>
             <p>AppArmor denials appear in the kernel log as <code>apparmor="DENIED"</code>.</p>`,
      key: 'Look first (getenforce, aa-status), then change carefully.',
      scene: () => svg(`
        ${at(10, 16, terminal(['$ getenforce', ['Enforcing', '#5BE3B5'], '$ sudo setenforce 0', '$ getenforce', ['Permissive', '#FFD98A']], { w: 166, h: 130, size: 10, title: 'SELinux' }))}
        ${at(184, 16, terminal(['$ sudo aa-status', ['apparmor module is loaded.', '#A9B2E6'], ['... profiles are in', '#A9B2E6'], ['    enforce mode.', '#5BE3B5']], { w: 166, h: 130, size: 9.5, title: 'AppArmor', d: .8 }))}
        ${pill(93, 172, 'Red Hat family', { bg: C.coral, size: 10.5, d: 2.2 })}${pill(267, 172, 'Ubuntu', { bg: C.sun, fg: C.ink, size: 10.5, d: 2.4 })}
        ${at(142, 188, nimbus({ mood: 'wink' }), { s: .9, anim: 'float', d: 2.6 })}
      `, { label: 'Two terminals: getenforce and setenforce for SELinux, aa-status for AppArmor' }),
    },
    {
      tag: 'Recap',
      title: 'The building’s rulebook',
      body: `<ul><li><b>DAC</b>: owners set permissions; root bypasses them.</li><li><b>MAC</b>: an admin policy nobody can bypass, checked after DAC.</li><li><b>SELinux</b> labels every process and file; <b>AppArmor</b> gives programs path-based profiles.</li><li>When something is denied, <b>read the log and fix the cause</b>. Don’t disable it.</li></ul>`,
      scene: () => svg(`${ground(232)}
        ${[0, 1, 2].map((i) => `${at(70 + i * 84, 110, door([C.sky, C.lilac, C.mint][i], i === 1), { d: .2 + i * .15 })}${at(124 + i * 84, 134, reader(i === 1), { s: .8, d: .4 + i * .15 })}`).join('')}
        ${at(148, 22, shield(C.lilac), { s: 1.5, d: .8 })}${pill(70, 46, 'DAC', { bg: C.sky, size: 12, d: 1 })}${pill(292, 46, 'MAC', { bg: C.lilac, size: 12, d: 1.1 })}
      `, { label: 'Recap: three doors with card readers under a MAC shield' }),
    },
  ],
  quiz: [
    { q: 'A file is <code>chmod 777</code>, but the web server still can’t read it on an SELinux system. Why?', options: ['777 is not a valid chmod number', 'The disk was mounted read-only', 'DAC says yes, but the SELinux policy says no', 'The web server is not in the right group'], answer: 2, why: 'Both checks must pass. Normal permissions are [[DAC|discretionary-access-control]]; SELinux is [[MAC|mandatory-access-control]] and is checked as well.' },
    { q: 'You put SELinux in permissive mode. What happens to an action the policy forbids?', options: ['It is allowed, and logged as a denial', 'It is blocked, and logged as a denial', 'It is blocked silently, with no log', 'It is allowed, and nothing is logged'], answer: 0, why: 'Permissive mode loads the policy but does not enforce it, so you can see problems without breaking things.' },
    { q: 'After moving index.html into <code>/var/www/html</code>, the site shows 403. What is the best fix?', options: ['Turn SELinux off with <code>setenforce 0</code>', 'Run <code>chmod 777</code> on the folder', 'Reinstall the web server package', 'Restore the right label with <code>restorecon</code>'], answer: 3, why: 'The moved file kept its old label. <code>restorecon</code> gives it the label the policy expects, here <code>httpd_sys_content_t</code>.' },
    { q: 'How does AppArmor usually describe what a program may touch?', options: ['With a label stored on every file', 'With a profile listing paths for that program', 'With chmod numbers for each user', 'With a list of open firewall ports'], answer: 1, why: '[[AppArmor|apparmor]] profiles in <code>/etc/apparmor.d/</code> list paths and abilities per program.' },
  ],
  recap: '<b>MAC</b> adds an admin-set policy on top of normal <b>DAC</b> permissions. <b>SELinux</b> uses labels, <b>AppArmor</b> uses per-program profiles. Use <b>permissive</b> or <b>complain</b> to debug, then fix the cause instead of disabling it.',
  sources: [
    { label: 'SELinux Notebook: Mandatory Access Control (DAC checked before MAC)', url: 'https://github.com/SELinuxProject/selinux-notebook/blob/main/src/mac.md' },
    { label: 'SELinux Notebook: Permissive and enforcing modes', url: 'https://github.com/SELinuxProject/selinux-notebook/blob/main/src/modes.md' },
    { label: 'Red Hat Developer: How SELinux improves RHEL security', url: 'https://developers.redhat.com/articles/2023/09/21/how-selinux-improves-red-hat-enterprise-linux-security' },
    { label: 'Ubuntu Server docs: AppArmor', url: 'https://ubuntu.com/server/docs/how-to/security/apparmor/' },
    { label: 'man7.org: capabilities(7) (root bypasses permission checks)', url: 'https://man7.org/linux/man-pages/man7/capabilities.7.html' },
  ],
};
