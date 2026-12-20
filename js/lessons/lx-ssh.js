import { svg, at, C, esc, server, laptop, person, flow, pill, txt, nimbus, ground, check, cross, lock, rack } from '../art.js';
import { terminal, key, doc, folder, port, shield } from '../art2.js';
import { tx, widget, good, note, versus, code } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
const HOST = '203.0.113.10';

/** An encrypted tunnel between two points: a soft glowing tube with a padlock in the middle. */
const tunnel = (d, { color = C.lilac, w = 26 } = {}) => `
  <path d="${d}" fill="none" stroke="${color}" stroke-opacity=".14" stroke-width="${w + 10}" stroke-linecap="round" data-flat=""/>
  <path d="${d}" fill="none" stroke="${color}" stroke-opacity=".22" stroke-width="${w}" stroke-linecap="round" data-flat=""/>
  <path d="${d}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2" stroke-linecap="round" stroke-dasharray="2 7" data-flat=""/>`;

/** Public key drawn as an open padlock-ish tag: lilac, with "pub" stamp. ~40 x 24. */
const pubKey = () => `<rect width="44" height="24" rx="8" fill="${C.lilac}"/><circle cx="12" cy="12" r="5" fill="#fff" opacity=".9"/><text x="29" y="16" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff" ${MONO}>pub</text>`;

export default {
  id: 'lx-ssh',
  title: 'SSH: remote control',
  steps: [
    {
      tag: 'Story',
      title: 'A private tunnel to a faraway computer',
      body: `<p>Your website runs on a server in a data centre hundreds of kilometres away. You can’t walk up to its keyboard.</p>
             <p><b>[[SSH|ssh]]</b> (Secure Shell) gives you that keyboard from home. You type in your own terminal, the commands run on the server, and everything travels through an <b>[[encrypted|encryption]]</b> tunnel that nobody in between can read.</p>`,
      key: 'SSH: your terminal, their computer, a locked tunnel between.',
      scene: () => svg(`${ground()}
        ${tunnel('M96 170 C 150 120, 220 120, 270 150')}
        ${flow('M96 170 C 150 120, 220 120, 270 150', { color: C.lilac, dur: 1.6, dots: 3, delay: .6 })}
        ${at(170, 112, lock(), { s: 1.05, d: .9 })}${pill(184, 98, 'encrypted', { bg: C.lilac, size: 10, d: 1 })}
        ${at(8, 142, person({ color: C.coral }), { s: 1.2 })}${at(40, 158, laptop(), { s: .9, d: .2 })}
        ${at(276, 126, rack(), { s: .82, d: .3 })}
        ${txt(60, 226, 'you, at home', { size: 10.5, color: C.ink2, d: .4 })}${txt(302, 222, 'server, far away', { size: 10.5, color: C.ink2, d: .5 })}
        ${at(12, 12, terminal([`$ ssh asha@${HOST}`, ['asha@web1:~$', '#8FF0C8']], { w: 210, h: 66, size: 10.5, title: '' }), { anim: 'rise', d: .1 })}
      `, { label: 'A person at a laptop at home types ssh; commands travel through an encrypted tunnel to a server rack far away' }),
    },
    {
      tag: 'Big idea',
      title: 'Client asks, server listens',
      body: `<p>Two programs make SSH work:</p>
             <ul><li>The <b>client</b>, <code>ssh</code>, on your laptop.</li><li>The <b>server</b>, <code>sshd</code>, on the far machine. It waits at <b>[[port]] 22</b> by default.</li></ul>
             <p>You connect with <code>ssh user@address</code>. The prompt changes to the server’s name: from now on, every command runs <b>there</b>. Type <code>exit</code> to come home.</p>`,
      key: 'ssh (client) talks to sshd (server) on port 22.',
      scene: () => svg(`
        ${at(24, 92, laptop(), { s: 1.15 })}${pill(68, 76, 'ssh  · client', { bg: C.sky, size: 10.5, d: .3 })}
        ${flow('M118 112 C 160 100, 200 100, 238 112', { color: C.sky, dur: 1.3, dots: 2, delay: .5 })}
        ${flow('M238 136 C 200 148, 160 148, 118 136', { color: C.mint, dur: 1.3, dots: 2, delay: 1.1 })}
        ${txt(178, 92, 'your commands', { size: 10.5, color: '#2448B8', d: .6 })}${txt(178, 166, 'the results', { size: 10.5, color: '#0B6B54', d: 1.1 })}
        ${at(258, 86, server(), { s: 1.15, d: .2 })}${at(316, 116, port(22, { color: C.lilac }), { s: 1, d: .5 })}
        ${pill(294, 76, 'sshd  · server', { bg: C.lilac, size: 10.5, d: .4 })}
        ${code(24, 192, 312, [['asha@laptop:~$ ssh asha@203.0.113.10', '#DCE2FF'], ['asha@web1:~$   ← now on the server', '#8FF0C8']], { size: 10, d: .8 })}
      `, { label: 'The ssh client on a laptop sends commands to the sshd server listening on port 22; the prompt changes to the server name' }),
    },
    {
      tag: 'Big idea',
      title: 'Password or key pair?',
      body: `<p>The server must check it’s really you.</p>
             <ul><li><b>Password:</b> you type a secret. It can be guessed, and you send it to whoever answers.</li>
             <li><b>Key pair:</b> two matching files. The <b>[[private key|private-key]]</b> never leaves your laptop. The <b>[[public key|public-key]]</b> sits on the server. Nothing secret is ever sent.</li></ul>
             <p>Keys are the usual choice for servers.</p>`,
      key: 'Keys beat passwords: the secret half never leaves home.',
      scene: () => svg(versus(
        { title: 'Password', color: C.coral, icon: `<g transform="translate(6 -2) scale(1.2)">${lock(C.ink)}</g>`, lines: ['typed at every login', 'can be guessed', 'sent to the server'] },
        { title: 'Key pair', color: C.mint, icon: `<g transform="translate(-2 8)">${key(C.sun)}</g>`, lines: ['private key stays home', 'public key on server', 'nothing secret sent'] },
        { y: 22, h: 196 }), { label: 'Comparison: passwords are typed, guessable and sent; with a key pair the private key stays home' }),
    },
    {
      tag: 'Try it',
      title: 'Log in with a key, step by step',
      body: `<p>Tap through the three steps. You do steps 1 and 2 once per laptop. After that, step 3 is your everyday login.</p>`,
      key: 'Make the pair, copy the public half, log in.',
      mount(el) {
        const steps = [
          { cmd: 'ssh-keygen -t ed25519', msg: 'Two files: a private key and a public key (.pub)', ok: true },
          { cmd: `ssh-copy-id asha@${HOST}`, msg: 'Public key added to authorized_keys on the server', ok: true },
          { cmd: `ssh asha@${HOST}`, msg: 'Laptop proves it has the private key: you’re in', ok: true },
        ];
        let k = 0;
        const paint = widget(el, {
          view: '0 0 360 220', label: 'Three steps of key login: make a key pair, copy the public key to the server, log in',
          controls: `<div class="w-row">${steps.map((_, i) => `<button class="w-pill" data-i="${i}">${['1 · Make keys', '2 · Copy', '3 · Log in'][i]}</button>`).join('')}</div>`,
        }, (sv, ro) => {
          const s = steps[k];
          const pubOnServer = k >= 1;
          sv.innerHTML = `<rect x="8" y="6" width="344" height="34" rx="11" fill="${C.ink}"/>
            <text x="20" y="28" font-size="12" font-weight="800" fill="#5BE3B5" ${MONO}>$</text><text x="34" y="28" font-size="12" font-weight="700" fill="#F4F6FF" ${MONO}>${esc(s.cmd)}</text>
            <rect x="8" y="52" width="150" height="160" rx="16" fill="#fff" stroke="${C.sky}" stroke-width="1.8" stroke-dasharray="6 5"/>
            ${tx(20, 70, 'your laptop', { size: 11, color: '#2448B8', anchor: 'start', weight: 800 })}
            <g transform="translate(46 80)">${laptop()}</g>
            <g transform="translate(20 146)"><g class="pop">${key(C.sun)}</g></g>${tx(42, 182, 'private', { size: 10.5, color: C.ink2 })}
            ${pubOnServer ? `<g transform="translate(100 144)" opacity=".45">${pubKey()}</g>` : `<g transform="translate(100 144)"><g class="pop" style="--d:.15s">${pubKey()}</g></g>`}${tx(122, 182, 'public', { size: 10.5, color: C.ink2 })}
            ${tx(83, 202, '~/.ssh/', { size: 10.5, color: C.muted })}
            <rect x="202" y="52" width="150" height="160" rx="16" fill="#fff" stroke="${C.lilac}" stroke-width="1.8" stroke-dasharray="6 5"/>
            ${tx(214, 70, 'server', { size: 11, color: '#5638C9', anchor: 'start', weight: 800 })}
            <g transform="translate(262 78) scale(.9)">${server()}</g>
            <g transform="translate(222 146)"><rect width="108" height="40" rx="10" fill="${C.lilac2}" stroke="${C.lilac}" stroke-width="1.4"/>
              <text x="54" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#5638C9" ${MONO}>authorized_keys</text>
              ${pubOnServer ? `<g transform="translate(32 15) scale(.85)"><g class="pop" style="--d:.5s">${pubKey()}</g></g>` : tx(54, 32, '(empty)', { size: 10.5, color: C.muted, weight: 600 })}</g>
            ${k === 1 ? flow('M146 156 C 180 120, 200 130, 250 160', { color: C.lilac, dur: 1.2, dots: 1 }) : ''}
            ${k === 2 ? `${flow('M220 110 C 196 100, 170 100, 140 110', { color: C.sun, dur: 1.4, dots: 1 })}${flow('M140 128 C 170 138, 196 138, 220 128', { color: C.mint, dur: 1.4, dots: 1, delay: .7 })}
              ${tx(180, 96, 'prove it', { size: 10.5, color: '#8A5A00' })}${tx(180, 152, 'proof', { size: 10.5, color: '#0B6B54' })}<g transform="translate(318 60)"><g class="pop" style="--d:.8s">${check()}</g></g>` : ''}`;
          ro.innerHTML = good(s.msg) + (k === 0 ? note('Keep the private key secret') : k === 1 ? note('This step still uses your password, once') : '');
          el.querySelectorAll('[data-i]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.i === k)));
        });
        el.onclick = (e) => { const b = e.target.closest('[data-i]'); if (b) { k = +b.dataset.i; paint(); } };
      },
    },
    {
      tag: 'Fact',
      title: 'ssh-keygen makes the pair',
      body: `<p><code>ssh-keygen -t ed25519</code> makes a key pair of the modern Ed25519 type. It saves two files in <code>~/.ssh</code>:</p>
             <ul><li><code>id_ed25519</code>: the private key. Never share it.</li><li><code>id_ed25519.pub</code>: the public key. Safe to give out.</li></ul>
             <p>It asks for a <b>[[passphrase]]</b>, which locks the private key if your laptop is stolen. A lost passphrase can’t be recovered.</p>`,
      key: 'No .pub = secret. .pub = share it.',
      scene: () => svg(`
        ${at(12, 12, terminal(['$ ssh-keygen -t ed25519', 'Generating public/private ed25519 key pair.', 'Enter file in which to save the key (…):', 'Enter passphrase for "…/id_ed25519"', '(empty for no passphrase):'], { w: 336, h: 104, size: 9.5, title: '' }), { anim: 'rise' })}
        ${at(150, 120, folder({ color: C.sun, label: '.ssh' }), { s: 1.25, d: 1.2 })}
        ${flow('M168 172 C 150 186, 120 188, 100 196', { color: C.coral, dur: 1, dots: 1, delay: 1.5 })}
        ${flow('M196 172 C 214 186, 244 188, 262 196', { color: C.mint, dur: 1, dots: 1, delay: 1.7 })}
        ${at(30, 178, `<rect width="80" height="62" rx="14" fill="#fff" stroke="${C.coral}" stroke-width="1.8"/><g transform="translate(20 12)">${key(C.sun)}</g>${tx(40, 46, 'id_ed25519', { size: 10, color: C.ink })}`, { d: 1.6 })}
        ${pill(70, 172, 'secret', { bg: C.coral, size: 10, d: 1.8 })}
        ${at(250, 178, `<rect width="96" height="62" rx="14" fill="#fff" stroke="${C.mint}" stroke-width="1.8"/><g transform="translate(26 10)">${pubKey()}</g>${tx(48, 48, 'id_ed25519.pub', { size: 10, color: C.ink })}`, { d: 1.8 })}
        ${pill(298, 172, 'share', { bg: C.mint, size: 10, d: 2 })}
      `, { label: 'ssh-keygen creates a .ssh folder with id_ed25519, the secret private key, and id_ed25519.pub, the public key to share' }),
    },
    {
      tag: 'Careful',
      title: 'The fingerprint question',
      body: `<p>The first time you connect, <code>ssh</code> shows the server’s <b>[[fingerprint|host-fingerprint]]</b> and asks if you trust it. Check it against one the server’s owner gave you, then type <code>yes</code>. It’s saved in <code>~/.ssh/[[known_hosts|known-hosts]]</code>.</p>
             <p>If the fingerprint ever <b>changes</b>, ssh shows a loud warning. The server may have been rebuilt, or someone may be pretending to be it. Ask before going on.</p>`,
      key: 'Check the fingerprint once. A changed one means: stop and ask.',
      scene: () => svg(`
        ${at(10, 10, terminal([`$ ssh asha@${HOST}`, 'The authenticity of host', `'${HOST} (${HOST})' can't be established.`, ['ED25519 key fingerprint is SHA256:Jv3q…', '#FFD98A'], 'This key is not known by any other names.', 'Are you sure you want to continue', 'connecting (yes/no/[fingerprint])?'], { w: 340, h: 150, size: 9.5, title: '' }), { anim: 'rise' })}
        <g class="rise" style="--d:1.9s"><rect x="14" y="172" width="140" height="62" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>
          ${tx(84, 191, 'ssh shows', { size: 10, color: C.muted })}<text x="84" y="216" text-anchor="middle" font-size="12" font-weight="800" fill="${C.ink}" ${MONO}>SHA256:Jv3q…</text></g>
        <g class="rise" style="--d:2.2s"><rect x="206" y="172" width="140" height="62" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>
          ${tx(276, 191, 'the owner says', { size: 10, color: C.muted })}<text x="276" y="216" text-anchor="middle" font-size="12" font-weight="800" fill="${C.ink}" ${MONO}>SHA256:Jv3q…</text></g>
        ${at(169, 191, check(), { d: 2.5 })}
      `, { label: 'ssh asks whether to trust the server fingerprint; the fingerprint shown matches the one the owner gave, so it is safe to say yes' }),
    },
    {
      tag: 'Big idea',
      title: 'scp: copy files through the tunnel',
      body: `<p><code>scp</code> copies files over the same safe SSH connection. Write the far side as <code>user@host:path</code>:</p>
             <ul><li>Upload: <code>scp notes.txt asha@${HOST}:~/</code></li><li>Download: <code>scp asha@${HOST}:~/log.txt .</code> (the <code>.</code> means “here”)</li></ul>
             <p>Add <code>-r</code> to copy a whole folder.</p>`,
      key: 'scp from to. The far side looks like user@host:path.',
      scene: () => svg(`
        ${tunnel('M92 74 C 150 40, 210 40, 268 74', { color: C.sky, w: 18 })}
        ${tunnel('M92 112 C 150 146, 210 146, 268 112', { color: C.mint, w: 18 })}
        ${at(14, 62, laptop(), { s: 1.05 })}${at(280, 54, server(), { s: 1.05, d: .2 })}
        ${flow('M92 74 C 150 40, 210 40, 268 74', { color: C.sky, dur: 1.5, dots: 1, delay: .6, r: 3.5 })}
        ${flow('M268 112 C 210 146, 150 146, 92 112', { color: C.mint, dur: 1.5, dots: 1, delay: 1.2, r: 3.5 })}
        ${at(162, 30, doc({ accent: C.sky }), { s: .62, d: .7 })}${pill(180, 22, 'upload', { bg: C.sky, size: 10, d: .8 })}
        ${at(162, 116, doc({ accent: C.mint }), { s: .62, d: 1.2 })}${pill(180, 162, 'download', { bg: C.mint, size: 10, d: 1.3 })}
        ${code(14, 182, 332, [[`scp notes.txt asha@${HOST}:~/`, '#A9C3FF'], [`scp asha@${HOST}:~/log.txt .`, '#8FF0C8']], { size: 10.5, d: 1 })}
      `, { label: 'scp uploads notes.txt from a laptop to a server and downloads log.txt back, both through the SSH tunnel' }),
    },
    {
      tag: 'Recap',
      title: 'Your remote keyboard',
      body: `<ul><li><code>ssh user@host</code> runs commands on a faraway machine through an encrypted tunnel.</li><li>Use a <b>key pair</b>: private stays home, public goes to the server.</li><li>Check the <b>fingerprint</b> the first time; a change means stop.</li><li><code>scp</code> copies files the same safe way.</li></ul>`,
      scene: () => svg(`${ground()}
        ${tunnel('M110 150 C 160 120, 210 120, 252 146', { color: C.mint })}
        ${flow('M110 150 C 160 120, 210 120, 252 146', { color: C.mint, dur: 1.4, dots: 2, delay: .5 })}
        ${at(30, 130, laptop(), { s: 1.05 })}${at(60, 110, key(C.sun), { s: .9, d: .4 })}
        ${at(262, 112, server(), { s: 1.15, d: .2 })}${at(312, 96, shield(C.mint), { s: .8, d: .6 })}
        ${at(144, 20, nimbus({ mood: 'happy' }), { s: 1, anim: 'float', d: .8 })}
      `, { label: 'Recap: a laptop with a key connected to a protected server through a secure tunnel' }),
    },
  ],
  quiz: [
    { q: 'You send your friend your SSH key so they can add you to their server. Which file do you send?', options: ['id_ed25519', 'id_ed25519.pub', 'known_hosts', 'Both key files'], answer: 1, why: 'Only the <b>public</b> key (<code>.pub</code>) is shared. The private key must never leave your laptop.' },
    { q: 'You’ve connected to a server for months. Today ssh warns that its host key has changed. What should you do?', options: ['Type yes quickly', 'Delete your private key', 'Stop and ask the server’s owner why', 'Switch to a password'], answer: 2, why: 'It may be a rebuilt server, or someone pretending to be it. Find out before you connect.' },
    { q: 'Why are key pairs safer than passwords for SSH?', options: ['The private key is never sent to the server', 'Keys are shorter', 'Keys don’t need encryption', 'Passwords only work on Windows'], answer: 0, why: 'Your laptop proves it holds the private key without sending it, so there’s nothing to steal on the way or to guess.' },
    { q: 'Which command copies report.pdf from your laptop to your home folder on server 203.0.113.10?', options: ['ssh report.pdf 203.0.113.10', 'scp asha@203.0.113.10:~/ report.pdf', 'cp report.pdf 203.0.113.10', 'scp report.pdf asha@203.0.113.10:~/'], answer: 3, why: '<code>scp</code> goes <i>from</i> then <i>to</i>, and the far side is written <code>user@host:path</code>.' },
  ],
  recap: '<b>SSH</b> gives you a terminal on a faraway server through an encrypted tunnel. Log in with a <b>key pair</b> (keep the private key secret), check the <b>fingerprint</b> the first time, and copy files with <b>scp</b>.',
  sources: [
    { label: 'OpenSSH manual: ssh(1)', url: 'https://man.openbsd.org/ssh' },
    { label: 'OpenSSH manual: ssh-keygen(1)', url: 'https://man.openbsd.org/ssh-keygen' },
    { label: 'OpenSSH manual: sshd_config(5) (Port 22, authentication options)', url: 'https://man.openbsd.org/sshd_config' },
    { label: 'OpenSSH manual: scp(1)', url: 'https://man.openbsd.org/scp' },
    { label: 'ssh-copy-id(1) manual (Debian)', url: 'https://manpages.debian.org/bookworm/openssh-client/ssh-copy-id.1.en.html' },
  ],
};
