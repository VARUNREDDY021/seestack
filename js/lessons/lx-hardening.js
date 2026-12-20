import { svg, at, C, server, person, laptop, crowd, check, cross, warn, boxPkg, clock, flow, pill, txt, nimbus, ground, lock } from '../art.js';
import { terminal, shield, firewall, key, port, robot, bell, doc } from '../art2.js';
import { tone } from '../light.js';
import { card, list, area, tx, code, widget, good, bad, note } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';

/** Upright brick wall, 34 wide and h tall. */
const wallCol = (h, c = C.coral) => { let b = ''; for (let r = 0; r * 12 < h; r++) { const off = r % 2 ? 9 : 0; for (let x = -off; x < 34; x += 18) { const x0 = Math.max(0, x), x1 = Math.min(34, x + 17); if (x1 - x0 > 3) b += `<rect x="${x0}" y="${r * 12}" width="${x1 - x0 - 1}" height="11" rx="2" fill="${r % 2 ? tone(c, -6) : c}"/>`; } } return `<rect x="-2" y="-2" width="38" height="${h + 3}" rx="5" fill="${tone(c, -22)}"/>${b}`; };

/** Crown (the root account), ~34 x 24. */
const crown = (c = C.sun) => `<path d="M2 22 L0 4 L9 12 L17 0 L25 12 L34 4 L32 22z" fill="${c}" stroke="#D08E10" stroke-width="1.4" stroke-linejoin="round"/><rect x="2" y="20" width="30" height="5" rx="2" fill="#E0A21B"/><circle cx="17" cy="13" r="2.6" fill="${C.coral}"/>`;

/** Password field, ~92 x 26. */
const pwd = () => `<rect width="92" height="26" rx="8" fill="#fff" stroke="#CBD3F1" stroke-width="1.6"/>${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${14 + i * 11}" cy="13" r="3.4" fill="${C.ink2}"/>`).join('')}<rect x="80" y="6" width="2" height="14" fill="${C.sky}"/>`;

export default {
  id: 'lx-hardening',
  title: 'Hardening a server',
  steps: [
    {
      tag: 'Story',
      title: 'Locking up a shop',
      body: `<p>A shopkeeper closing for the night doesn’t trust one lock. They lock the door with a proper key, pull down the shutter, fix any broken window, and only give staff the keys they need.</p>
             <p><b>[[Hardening|hardening]]</b> a Linux server is the same: several small locks, each covering a different way in.</p>`,
      key: 'No single lock. Many small ones.',
      scene: () => svg(`${ground(230)}
        ${at(150, 92, server(), { s: 1.9, d: .1 })}
        ${at(36, 150, firewall(), { s: 1.05, d: .4 })}${pill(73, 138, 'firewall', { bg: C.coral, size: 10.5, d: .5 })}
        ${at(276, 134, shield(C.mint), { s: 1.3, d: .6 })}${pill(298, 122, 'updates', { bg: C.mint, size: 10.5, d: .7 })}
        ${at(46, 62, key(C.sun), { s: 1.3, d: .8 })}${pill(74, 46, 'SSH keys only', { bg: C.ink, size: 10.5, d: .9 })}
        ${at(266, 46, `${crown()}`, { s: 1.1, d: 1 })}${at(290, 40, cross(), { s: .8, d: 1.1 })}${pill(290, 92, 'no root login', { bg: C.ink2, size: 10.5, d: 1.2 })}
      `, { label: 'A server surrounded by layers of protection: SSH keys, a firewall, updates and no root login' }),
    },
    {
      tag: 'Big idea',
      title: 'Keys only, no passwords',
      body: `<p>Automated attackers often try password after password on SSH. The fix is to stop accepting passwords and accept only <b>SSH keys</b>.</p>
             <p>In <code>/etc/ssh/sshd_config</code> set <code>PasswordAuthentication no</code>. Also set <code>KbdInteractiveAuthentication no</code>, because that method can ask for a password too. Both are <b>yes</b> by default.</p>`,
      key: 'A guessable password is a door anyone can try. A key isn’t.',
      scene: () => svg(`
        ${code(12, 16, 336, [
          ['# /etc/ssh/sshd_config', '#8F97C9'],
          ['PubkeyAuthentication yes', '#5BE3B5'],
          ['PasswordAuthentication no', '#FFD98A'],
          ['KbdInteractiveAuthentication no', '#FFD98A'],
        ], { size: 11 })}
        <g class="rise" style="--d:.4s"><rect x="12" y="120" width="164" height="118" rx="16" fill="${C.coral2}" stroke="${C.coral}" stroke-width="1.6"/></g>
        ${at(48, 140, pwd(), { d: .6 })}${at(82, 182, cross(), { s: 1.2, d: .9 })}${txt(94, 228, 'password: refused', { size: 11, color: '#B5321E', d: 1 })}
        <g class="rise" style="--d:.6s"><rect x="184" y="120" width="164" height="118" rx="16" fill="${C.mint2}" stroke="${C.mint}" stroke-width="1.6"/></g>
        ${at(236, 144, key(C.sun), { s: 1.5, d: .8 })}${at(254, 182, check(), { s: 1.2, d: 1.1 })}${txt(266, 228, 'key: welcome', { size: 11, color: '#0B7A60', d: 1.2 })}
      `, { label: 'sshd_config with password and keyboard-interactive login turned off: a password is refused, a key is accepted' }),
    },
    {
      tag: 'Careful',
      title: 'Don’t lock yourself out',
      body: `<ol style="padding-left:18px"><li>Copy your key first: <code>ssh-copy-id you@server</code>.</li><li>Check the file: <code>sudo sshd -t</code>.</li><li>Reload: <code>sudo systemctl reload ssh</code> (<code>sshd</code> on Fedora/RHEL).</li><li>Test in a <b>new</b> window. Keep the old session open until it works.</li></ol>
             <p>sshd uses the <b>first</b> value it reads, so a file in <code>/etc/ssh/sshd_config.d/</code> can win. <code>sudo sshd -T</code> prints what is really in force.</p>`,
      key: 'Keep one door open until you’ve tested the new one.',
      scene: () => svg(`
        ${at(10, 20, terminal(['$ ssh you@server', ['you@server:~$', '#5BE3B5'], ['(old session: keep open)', '#FFD98A']], { w: 166, h: 104, size: 10, title: 'window 1', typing: false }))}
        ${at(184, 20, terminal(['$ ssh you@server', ['Welcome!', '#5BE3B5'], ['key login works', '#A9B2E6']], { w: 166, h: 104, size: 10, title: 'window 2: test', d: .6 }))}
        ${at(318, 92, check(), { d: 1.8 })}
        ${at(156, 142, server(), { s: 1.1, d: .3 })}
        ${flow('M92 126 C 92 150, 120 168, 152 172', { color: C.sun, dur: 1.2, dots: 1, delay: .6 })}${flow('M268 126 C 268 150, 240 168, 208 172', { color: C.mint, dur: 1.2, dots: 1, delay: 1.4 })}
        ${pill(180, 238, 'old session stays as your way back', { bg: C.ink, size: 10.5, d: 1.6 })}
      `, { label: 'Two terminal windows: an old SSH session kept open, and a new window testing key login before closing the old one' }),
    },
    {
      tag: 'Big idea',
      title: 'No root login, small keys for everyone',
      body: `<p>Set <code>PermitRootLogin no</code>. Each admin logs in as themselves and uses <code>sudo</code> when needed. If one laptop is stolen, you remove one account’s key, not everyone’s.</p>
             <p>This is <b>[[least privilege|least-privilege]]</b>: every person and every service gets only the access its job needs. A web server runs as its own user, not as root.</p>`,
      key: 'Named accounts plus sudo. Never a shared root door.',
      scene: () => svg(`
        ${at(160, 80, server(), { s: 1.6, d: .1 })}
        ${at(22, 40, person({ color: C.coral }), { s: 1.1, d: .3 })}${at(22, 150, person({ color: C.sky }), { s: 1.1, d: .4 })}
        ${pill(41, 110, 'asha', { bg: '#fff', fg: C.ink, size: 10, d: .5 })}${pill(41, 220, 'ravi', { bg: '#fff', fg: C.ink, size: 10, d: .6 })}
        ${flow('M62 68 C 100 70, 120 110, 156 120', { color: C.coral, dur: 1.2, dots: 1, delay: .8 })}${flow('M62 178 C 100 176, 120 150, 156 140', { color: C.sky, dur: 1.2, dots: 1, delay: 1 })}
        ${pill(110, 84, 'own key', { bg: C.sun, fg: C.ink, size: 10, d: .9 })}${pill(110, 182, 'own key + sudo', { bg: C.sun, fg: C.ink, size: 10, d: 1 })}
        ${at(276, 50, crown(), { s: 1.5, d: .6 })}${at(300, 44, cross(), { d: 1.2 })}${pill(302, 104, 'root: no login', { bg: C.coral, size: 10.5, d: 1.3 })}
        ${flow('M272 72 C 256 90, 246 110, 230 120', { color: C.coral, dur: 1.4, dots: 1, delay: 1.4 })}
        ${area(224, 150, 126, 74, 'nginx workers run as', { color: C.mint, fill: C.mint2, d: 1.4, size: 9.5 })}${txt(287, 204, 'www-data', { size: 13, color: '#0B7A60', d: 1.5 })}
      `, { label: 'Two admins log in with their own keys and sudo; root login is blocked; nginx runs as its own user www-data' }),
    },
    {
      tag: 'Try it',
      title: 'Build the firewall in the right order',
      body: `<p>A <b>[[firewall|firewall]]</b> decides which ports strangers can reach. Your server runs SSH (22), a website (443) and a database (5432) that only the server itself should use.</p>
             <p>Turn rules on and off. First check what is listening with <code>sudo ss -tlnp</code>.</p>`,
      key: 'Allow SSH before you enable the firewall.',
      mount(el) {
        const st = { on: false, ssh: false, web: false };
        const paint = widget(el, {
          view: '0 0 360 220', label: 'You, visitors and a stranger reaching ports 22, 443 and 5432 through a firewall',
          controls: `<div class="w-row"><button class="w-pill" data-k="ssh">Allow 22 (SSH)</button><button class="w-pill" data-k="web">Allow 443 (web)</button><button class="w-pill" data-k="on">Firewall on</button></div>`,
        }, (sv, ro) => {
          const pass = (k) => !st.on || st[k];
          const rows = [
            { y: 44, who: 'you', p: 22, ok: pass('ssh'), c: C.sun, art: `<g transform="translate(14 26) scale(.62)">${laptop()}</g>` },
            { y: 112, who: 'visitors', p: 443, ok: pass('web'), c: C.sky, art: `<g transform="translate(10 96) scale(.9)">${crowd(3)}</g>` },
            { y: 180, who: 'stranger', p: 5432, ok: !st.on, c: C.coral, art: `<g transform="translate(18 158) scale(.75)">${robot({ color: C.coral, mood: 'oops' })}</g>` },
          ];
          sv.innerHTML = `${rows.map((r) => `${r.art}${tx(38, r.y + 32, r.who, { size: 10.5, color: C.ink2 })}
              ${flow(r.ok ? `M70 ${r.y} L 248 ${r.y}` : `M70 ${r.y} L 150 ${r.y}`, { color: r.ok ? r.c : C.muted, dur: r.ok ? 1.3 : .8, dots: 1 })}
              ${r.ok ? '' : `<g transform="translate(154 ${r.y - 11})">${cross()}</g>`}
              <g transform="translate(252 ${r.y - 21}) scale(1.4)">${port(r.p, { color: r.c, open: r.ok })}</g>`).join('')}
            <g opacity="${st.on ? 1 : .15}"><g transform="translate(176 14)">${wallCol(180)}</g></g>${tx(193, 214, st.on ? 'firewall ON' : 'firewall off', { size: 11, color: st.on ? '#B5321E' : C.muted, weight: 800 })}
            <g transform="translate(310 84) scale(.9)">${server()}</g>`;
          ro.innerHTML = !st.on ? bad('Off: the database is open to the whole internet') : !st.ssh ? bad('Locked out! SSH is blocked, even for you') : !st.web ? bad('Safe, but visitors can’t reach the website') : good('Only 22 and 443 are open. The database is hidden.');
          el.querySelectorAll('[data-k]').forEach((b) => b.setAttribute('aria-pressed', String(st[b.dataset.k])));
        });
        el.onclick = (e) => { const b = e.target.closest('[data-k]'); if (b) { st[b.dataset.k] = !st[b.dataset.k]; paint(); } };
      },
    },
    {
      tag: 'Fact',
      title: 'ufw and nftables',
      body: `<p>Linux filters packets inside the kernel with <b>netfilter</b>. <b>[[nftables|nftables]]</b> is its modern rule system and replaces iptables. <b>[[ufw|ufw]]</b> (“uncomplicated firewall”, on Ubuntu) is a friendly front end that writes the rules for you.</p>
             <p>ufw is <b>off</b> after installation. Its default is to deny incoming and allow outgoing. <code>sudo nft list ruleset</code> shows the real rules underneath.</p>`,
      key: 'ufw for humans, nftables underneath, netfilter in the kernel.',
      scene: () => svg(`
        ${at(10, 14, terminal([
          '$ sudo ufw default deny incoming',
          '$ sudo ufw allow 22/tcp',
          '$ sudo ufw allow 443/tcp',
          '$ sudo ufw enable',
          '$ sudo ufw status verbose',
          ['Status: active', '#5BE3B5'],
        ], { w: 340, h: 140, size: 10.5, title: 'ufw' }))}
        ${[['ufw', C.sky, 'friendly commands'], ['nftables', C.lilac, 'the rules'], ['netfilter', C.ink2, 'in the kernel']].map(([t, c, s], i) => `<g class="rise" style="--d:${(2.4 + i * .2).toFixed(1)}s"><rect x="${12 + i * 114}" y="170" width="108" height="64" rx="14" fill="${c}"/>${tx(66 + i * 114, 197, t, { size: 13, color: '#fff', weight: 800 })}${tx(66 + i * 114, 216, s, { size: 10, color: '#E4E8FF', weight: 700 })}</g>${i < 2 ? `<path d="M${122 + i * 114} 202 l6 0" stroke="${C.ink2}" stroke-width="2.4" stroke-linecap="round"/>` : ''}`).join('')}
      `, { label: 'Terminal with ufw commands, above three layers: ufw, nftables, and netfilter in the kernel' }),
    },
    {
      tag: 'Big idea',
      title: 'Fix broken windows: updates',
      body: `<p>New security holes are found all the time, and the fixes arrive as updates. On Ubuntu, <code>unattended-upgrades</code> is installed by default and applies <b>security updates</b> every day.</p>
             <p>It does <b>not</b> reboot by default. Some updates, like a new kernel, only take effect after a reboot. Ubuntu marks this with the file <code>/var/run/reboot-required</code>. By hand: <code>sudo apt update && sudo apt upgrade</code>, or <code>sudo dnf upgrade</code> on Fedora/RHEL.</p>`,
      key: 'Patch daily. Plan the reboots.',
      scene: () => svg(`${ground(232)}
        ${at(150, 112, server(), { s: 1.5, d: .1 })}
        ${[0, 1, 2].map((i) => `${at(24 + i * 44, 44 + (i % 2) * 18, boxPkg(), { s: 1.1, d: .3 + i * .2 })}`).join('')}${pill(76, 30, 'security fixes', { bg: C.mint, size: 10.5, d: .4 })}
        ${flow('M92 96 C 120 110, 130 130, 150 140', { color: C.mint, dur: 1.2, dots: 3, delay: .9 })}
        ${at(36, 150, clock(), { s: 1.4, d: .5 })}${txt(54, 206, 'every day', { size: 11, color: C.ink2, d: .6 })}
        ${at(272, 66, bell({ color: C.sun }), { s: 1.3, d: 1.2 })}${pill(290, 130, 'reboot-required', { bg: C.sun, fg: C.ink, size: 10.5, d: 1.4 })}
        ${pill(290, 156, 'new kernel waits', { bg: '#fff', fg: C.ink2, size: 10, d: 1.6 })}
      `, { label: 'Security update packages arrive at a server every day; a bell rings because a reboot is required for the new kernel' }),
    },
    {
      tag: 'Fact',
      title: 'fail2ban: an optional guard',
      body: `<p><b>[[fail2ban|fail2ban]]</b> reads log files such as <code>/var/log/auth.log</code>. When one IP address fails to log in too many times, it adds a firewall rule that blocks that address for a while.</p>
             <p>Its own README is honest: it cuts down failed attempts but cannot fix weak logins. Keys are the real fix. ufw has a simpler cousin: <code>sudo ufw limit ssh/tcp</code> denies an address that opens 6 or more connections in 30 seconds.</p>`,
      key: 'fail2ban slows attackers; keys stop them.',
      scene: () => svg(`
        ${at(22, 36, doc({ lines: 5, accent: C.coral }), { s: 1.6, d: .1 })}${txt(54, 134, 'auth.log', { size: 11, color: C.ink2, d: .2 })}
        ${['Failed password', 'Failed password', 'Failed password'].map((l, i) => pill(104, 160 + i * 26, `${l} 203.0.113.9`, { bg: C.coral2, fg: '#B5321E', size: 9.5, d: .3 + i * .2 })).join('')}
        ${at(150, 58, robot({ color: C.sky, mood: 'think' }), { s: 1.25, d: .5 })}${pill(180, 44, 'fail2ban', { bg: C.sky, size: 10.5, d: .6 })}
        ${flow('M90 90 L 146 92', { color: C.coral, dur: 1, dots: 2, delay: .8 })}${flow('M216 100 L 252 100', { color: C.sky, dur: .9, dots: 1, delay: 1.2 })}
        ${at(254, 74, firewall(), { s: .85, d: 1 })}${pill(284, 140, 'ban 203.0.113.9', { bg: C.ink, size: 10, d: 1.4 })}
        ${at(266, 170, key(C.sun), { s: 1.2, d: 1.6 })}${pill(290, 214, 'keys: the real fix', { bg: C.mint, size: 10, d: 1.7 })}
      `, { label: 'fail2ban reads repeated failed passwords from one address in auth.log and asks the firewall to ban it; keys remain the real fix' }),
    },
    {
      tag: 'Recap',
      title: 'Your hardening checklist',
      body: `<ul><li><b>SSH keys only</b>; passwords and root login off.</li><li><b>Firewall</b>: deny incoming, allow only what you serve.</li><li><b>Updates</b> daily, with planned reboots.</li><li><b>Least privilege</b> for people and services.</li><li><b>fail2ban</b> if you like, as an extra guard.</li></ul>`,
      scene: () => svg(`${list([
        { title: 'Keys only, no root login', lines: ['PasswordAuthentication no'], icon: key(C.sun), color: C.sun },
        { title: 'Firewall on', lines: ['allow 22 and 443, deny the rest'], icon: `<g transform="translate(-3 2) scale(.42)">${firewall()}</g>`, color: C.coral },
        { title: 'Updates every day', lines: ['and reboots when required'], icon: `<g transform="translate(3 0) scale(.65)">${shield(C.mint)}</g>`, color: C.mint },
        { title: 'Least privilege', lines: ['own accounts, sudo, service users'], icon: `<g transform="translate(-1 3) scale(.8)">${crown()}</g>`, color: C.lilac },
      ], { y: 14, h: 52, gap: 9 })}${[0, 1, 2, 3].map((i) => at(314, 29 + i * 61, check(), { d: .5 + i * .2 })).join('')}`, { label: 'Checklist: keys only, firewall on, daily updates, least privilege, each ticked' }),
    },
  ],
  quiz: [
    { q: 'You set <code>PasswordAuthentication no</code>, but passwords still work. What is a likely cause?', options: ['sshd ignores its config file until the next full reboot', 'An earlier line in sshd_config.d sets it to yes, and the first value wins', 'Password logins can never be turned off for normal users', 'The firewall is off, so sshd falls back to passwords'], answer: 1, why: 'sshd uses the first value it reads. <code>sudo sshd -T</code> shows what is really in force.' },
    { q: 'You are connected by SSH and run <code>sudo ufw enable</code> before allowing port 22. What happens?', options: ['Nothing changes until the server is rebooted', 'Only web traffic on ports 80 and 443 is blocked', 'New SSH connections are blocked, possibly including yours', 'The server reboots to load the new firewall rules'], answer: 2, why: 'The default denies incoming traffic. Allow 22 first, then enable the firewall.' },
    { q: 'unattended-upgrades installed a new kernel last night. Is the server running it now?', options: ['Not until the server is rebooted', 'Yes, the new kernel replaces the old one at once', 'Only if fail2ban allows the upgrade', 'Only if you also run sudo apt upgrade'], answer: 0, why: 'By default it does not reboot. A new kernel only runs after a reboot; Ubuntu flags it with <code>/var/run/reboot-required</code>.' },
    { q: 'Why is fail2ban not enough by itself?', options: ['It only reads logs once a day, so attacks get through', 'It replaces the firewall, so ufw must be turned off', 'It deletes auth.log, so you lose the evidence', 'It slows guessing but cannot fix a weak password'], answer: 3, why: 'It bans busy attackers, but a weak password can still be guessed slowly. Use keys.' },
  ],
  recap: '<b>Harden</b> in layers: <b>SSH keys only</b>, <b>no root login</b>, a <b>firewall</b> that denies incoming by default, <b>daily updates</b> and <b>least privilege</b>. fail2ban is an optional extra.',
  sources: [
    { label: 'OpenBSD manual: sshd_config(5)', url: 'https://man.openbsd.org/sshd_config' },
    { label: 'netfilter.org: the nftables project', url: 'https://www.netfilter.org/projects/nftables/index.html' },
    { label: 'Ubuntu manpage: ufw(8)', url: 'https://manpages.ubuntu.com/manpages/noble/en/man8/ufw.8.html' },
    { label: 'Ubuntu Server docs: Automatic updates', url: 'https://ubuntu.com/server/docs/how-to/software/automatic-updates/' },
    { label: 'fail2ban on GitHub (README)', url: 'https://github.com/fail2ban/fail2ban' },
  ],
};
