import { svg, at, C, esc, server, flow, pill, txt, nimbus, ground, drawLine, clock, gear, check, cross, warn } from '../art.js';
import { terminal, doc, folder, robot, port } from '../art2.js';
import { tx, widget, good, bad, note, code, F } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
const mono = (x, y, s, { size = 10.5, color = '#DCE2FF', anchor = 'start', weight = 600 } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${color}" ${MONO}>${esc(s)}</text>`;

/** Clipboard, 44 x 56. */
const clipboard = (c = C.sun) => `<rect width="44" height="56" rx="7" fill="${c}"/><rect x="5" y="8" width="34" height="44" rx="4" fill="#fff"/><rect x="13" y="-3" width="18" height="9" rx="3" fill="${C.ink2}"/>
  ${[0, 1, 2, 3].map((k) => `<circle cx="12" cy="${18 + k * 9}" r="2.4" fill="${k === 2 ? C.coral : C.mint}"/><rect x="17" y="${16.5 + k * 9}" width="${16 - (k % 2) * 5}" height="3" rx="1.5" fill="#C6CDEA"/>`).join('')}`;

/** Power symbol in a tile, 40 x 40. */
const powerTile = (c = C.lilac) => `<rect width="40" height="40" rx="12" fill="${c}"/><path d="M20 10 v9" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/><path d="M13.6 14.4 a9 9 0 1 0 12.8 0" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;

/** Target symbol (rings), 36 x 36. */
const target = (c = C.coral) => `<circle cx="18" cy="18" r="17" fill="${c}"/><circle cx="18" cy="18" r="11" fill="#fff"/><circle cx="18" cy="18" r="5.5" fill="${c}"/>`;

/** Hard drive icon, 40 x 30. */
const drive = (c = C.steel2) => `<rect width="40" height="30" rx="6" fill="${c}"/><rect x="5" y="20" width="22" height="4" rx="2" fill="#171C40" opacity=".5"/><circle cx="32" cy="22" r="2.6" fill="${C.mint}"/>`;

export default {
  id: 'lx-systemd',
  title: 'systemd and services',
  steps: [
    {
      tag: 'Story',
      title: 'The hotel duty manager',
      body: `<p>A hotel has a <b>duty manager</b> with a clipboard. It lists every team: kitchen, laundry, reception. The manager opens them in the morning, checks on them, and restarts any that stop.</p>
             <p>On a Linux server that manager is <b>[[systemd|systemd]]</b>. The teams are <b>services</b>: programs that run in the background, like a web server or SSH.</p>`,
      key: 'systemd starts, watches and restarts background services.',
      scene: () => svg(`${ground(238)}
        ${at(36, 120, robot({ color: C.mint }), { s: 1.5 })}${at(104, 150, clipboard(), { s: .9, d: .3, anim: 'float' })}
        ${pill(72, 228, 'systemd', { bg: '#0B7A60', size: 11, d: .2 })}
        ${[['nginx', C.mint, false], ['sshd', C.mint, false], ['cron', C.coral, true]].map(([n, c, down], k) => {
          const y = 22 + k * 72;
          return `${at(250, y, server({ led: c }), { s: .9, d: .4 + k * .2 })}${pill(320, y + 28, n, { bg: C.ink, size: 10.5, d: .5 + k * .2 })}
            ${flow(`M150 ${168 - (1 - k) * 8} C 200 ${168 - (1 - k) * 8}, 200 ${y + 28}, 244 ${y + 28}`, { color: down ? C.coral : C.mint, dur: 1.4, dots: 1, delay: .7 + k * .2 })}`;
        }).join('')}
        ${bubble2(150, 18)}
      `, { label: 'A robot manager called systemd holds a clipboard and keeps three services running, restarting cron' }),
    },
    {
      tag: 'Big idea',
      title: 'Everything is a unit',
      body: `<p>systemd manages <b>[[units|systemd-unit]]</b>. A unit is one thing it looks after, described by a small text file. The ending of the name tells you the type:</p>
             <ul><li><code>.service</code> a program, <code>.timer</code> a schedule, <code>.mount</code> a disk mount</li><li><code>.target</code> a group of units, a goal to reach (like <code>multi-user.target</code>)</li><li><code>.socket</code> a network or local socket that starts a service when used</li></ul>`,
      key: 'Unit = one managed thing. The suffix says which kind.',
      scene: () => {
        const T = [['.service', gear(C.sky), C.sky, 'a program'], ['.timer', clock(C.ink), C.sun, 'a schedule'], ['.mount', drive(), C.lilac, 'a disk'], ['.target', target(), C.coral, 'a goal'], ['.socket', `<g transform="translate(7 3) scale(.95)">${port('', { color: C.mint })}</g>`, C.mint, 'a socket']];
        return svg(`
          ${at(116, 14, `<rect width="128" height="40" rx="14" fill="${C.ink}"/>${tx(64, 25, 'units', { size: 14, color: '#fff', weight: 800 })}`)}
          ${T.map(([n, icon, c], k) => drawLine(`M180 54 C 180 76, ${36 + k * 72} 70, ${36 + k * 72} 92`, { color: '#B9C4EE', width: 2.2, d: .2 + k * .08, len: 180 })).join('')}
          ${T.map(([n, icon, c, what], k) => {
            const x = 6 + k * 72;
            return at(x, 92, `<rect width="62" height="132" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><rect x="9" y="12" width="44" height="44" rx="13" fill="${c}" fill-opacity=".2"/>
              <g transform="translate(${n === '.mount' ? 11 : n === '.socket' ? 9 : 13} ${n === '.mount' ? 19 : n === '.socket' ? 13 : 17}) scale(${n === '.timer' ? 1.05 : n === '.target' ? .75 : n === '.mount' ? 1 : n === '.socket' ? .9 : .85})">${icon}</g>
              ${tx(31, 80, n, { size: 10.5, color: C.ink, weight: 800 })}${tx(31, 100, what, { size: 10, color: C.muted, weight: 600 })}`, { d: .4 + k * .12 });
          }).join('')}
        `, { label: 'Five kinds of unit: service, timer, mount, target and socket' });
      },
    },
    {
      tag: 'Big idea',
      title: 'Now, or at every boot?',
      body: `<p><code>systemctl</code> is how you give systemd orders. Two sets of words do different jobs:</p>
             <ul><li><b>Now:</b> <code>start</code>, <code>stop</code>, <code>restart</code> act on the running service.</li>
             <li><b>At boot:</b> <code>enable</code> and <code>disable</code> decide if it starts by itself next time. They do not start or stop it now.</li></ul>
             <p><code>sudo systemctl enable --now nginx</code> does both at once.</p>`,
      key: 'start = now. enable = every boot. enable --now = both.',
      scene: () => svg(`
        ${[[0, 'right now', C.sky, `<g transform="translate(6 4) scale(1.15)">${clock(C.ink)}</g>`, ['start', 'stop', 'restart']], [1, 'every boot', C.lilac, powerTile(), ['enable', 'disable', 'is-enabled']]].map(([i, t, c, icon, words]) => {
          const x = 14 + i * 172;
          return at(x, 16, `<rect width="160" height="172" rx="18" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><path d="M0 18 a18 18 0 0 1 18 -18 h124 a18 18 0 0 1 18 18 v22 h-160z" fill="${c}"/>
            ${tx(80, 26, t, { size: 13, color: '#fff', weight: 800 })}<g transform="translate(60 52)">${icon}</g>
            ${words.map((w, k) => `<rect x="24" y="${104 + k * 22}" width="112" height="18" rx="9" fill="${c}" fill-opacity=".14"/>${mono(80, 117 + k * 22, w, { anchor: 'middle', color: C.ink, size: 10.5, weight: 700 })}`).join('')}`, { d: .1 + i * .3, anim: 'rise' });
        }).join('')}
        ${pill(180, 222, 'systemctl enable --now nginx', { bg: C.ink, size: 11, d: 1 })}
        ${txt(180, 250, 'both at once', { size: 10, color: C.muted, d: 1.1 })}
      `, { label: 'start, stop and restart act now; enable and disable act at every boot; enable --now does both' }),
    },
    {
      tag: 'Try it',
      title: 'Drive a service',
      body: `<p>Here is a service called <b>hello</b>. Press the buttons, then press <b>Reboot</b>. Does it come back by itself?</p>`,
      key: 'Running now and starting at boot are two separate switches.',
      mount(el) {
        const st = { run: false, en: false, boots: 0 };
        let last = '';
        const paint = widget(el, {
          view: '0 0 360 214', label: 'A hello service with its status output, running state and boot state',
          controls: `<div class="w-row"><button class="w-pill" data-a="start">start</button><button class="w-pill" data-a="stop">stop</button><button class="w-pill" data-a="enable">enable</button><button class="w-pill" data-a="disable">disable</button><button class="w-pill" data-a="reboot">Reboot</button></div>`,
        }, (sv, ro) => {
          const on = st.run, en = st.en;
          sv.innerHTML = `<rect x="8" y="6" width="344" height="104" rx="14" fill="#161A36"/>
            ${mono(22, 28, `$ sudo systemctl ${last || 'status'} hello`, { color: '#F4F6FF', size: 10.5 })}
            ${mono(22, 50, '● hello.service - Hello demo service', { color: on ? '#5BE3B5' : '#A9B2E6', size: 10 })}
            ${mono(30, 70, `Loaded: loaded (…/hello.service; ${en ? 'enabled' : 'disabled'})`, { color: en ? '#CDBDFF' : '#DCE2FF', size: 10 })}
            ${mono(30, 90, `Active: ${on ? 'active (running)' : 'inactive (dead)'}`, { color: on ? '#5BE3B5' : '#FF9C8C', size: 10 })}
            <g transform="translate(20 124) scale(.95)">${server({ off: !on, led: C.mint })}</g>
            ${tx(42, 208, 'hello', { size: 10.5, color: C.ink2 })}
            ${[[0, 'Running now', on, C.mint], [1, 'Starts at boot', en, C.lilac]].map(([k, t, v, c]) => `<g transform="translate(${86 + k * 136} 128)"><rect width="126" height="70" rx="16" fill="#fff" stroke="${v ? c : '#D5DCF7'}" stroke-width="2"/>
              ${tx(63, 24, t, { size: 11, color: C.ink2 })}<rect x="33" y="36" width="60" height="22" rx="11" fill="${v ? c : '#E3E7F6'}"/>${tx(63, 51.5, v ? 'yes' : 'no', { size: 12, color: v ? '#fff' : C.muted, weight: 800 })}</g>`).join('')}
            ${st.boots ? tx(354, 208, `reboots: ${st.boots}`, { size: 10, color: C.muted, anchor: 'end' }) : ''}`;
          ro.innerHTML = last === 'reboot' ? (en ? good('Rebooted. It was enabled, so systemd started it again.') : bad('Rebooted. It was not enabled, so it stayed off.'))
            : last === 'enable' ? note(on ? 'Enabled: it will also start at every boot.' : 'Enabled for boot, but it is still not running now.')
            : last === 'start' ? note(en ? 'Running now, and enabled for boot.' : 'Running now. Try Reboot: will it come back?')
            : last === 'stop' ? note('Stopped now. The boot setting did not change.')
            : last === 'disable' ? note(on ? 'Disabled for boot, but still running now.' : 'Off now and off at boot.')
            : note('Off and disabled. Try <b>start</b>, then <b>Reboot</b>.');
        });
        el.onclick = (e) => {
          const b = e.target.closest('[data-a]'); if (!b) return;
          const a = b.dataset.a; last = a;
          if (a === 'start') st.run = true;
          if (a === 'stop') st.run = false;
          if (a === 'enable') st.en = true;
          if (a === 'disable') st.en = false;
          if (a === 'reboot') { st.run = st.en; st.boots++; }
          paint();
        };
      },
    },
    {
      tag: 'Big idea',
      title: 'Reading systemctl status',
      body: `<p><code>systemctl status hello</code> answers three questions at a glance:</p>
             <ul><li><b>Loaded:</b> where the unit file is, and whether it is enabled at boot.</li><li><b>Active:</b> is it running now, and since when? <code>failed</code> means it crashed.</li><li><b>Main PID:</b> the process ID.</li></ul>
             <p>Under that it prints the service’s last 10 log lines.</p>`,
      key: 'Loaded = the file and boot setting. Active = now.',
      scene: () => svg(`<g transform="translate(0 18)">
        ${at(8, 22, terminal(['$ systemctl status hello', ['● hello.service - Hello demo', '#5BE3B5'], '  Loaded: loaded (…; enabled)', ['  Active: active (running)', '#5BE3B5'], '  Main PID: 812 (hello.sh)', ['  hello.sh[812]: ready', '#A9B2E6']], { w: 236, h: 140, title: 'status', size: 10 }))}
        ${[['boot setting', C.lilac, 52, 62], ['running now?', C.mint, 108, 78], ['process ID', C.sky, 164, 94]].map(([t, c, py, ry], k) => `<circle cx="236" cy="${ry + 22}" r="3.5" fill="${c}" class="pop" style="--d:${.9 + k * .2}s"/>${drawLine(`M240 ${ry + 22} C 254 ${ry + 22}, 252 ${py}, 266 ${py}`, { color: c, width: 2, d: .9 + k * .2, len: 120 })}${pill(308, py, t, { bg: c, size: 10.5, d: 1 + k * .2 })}`).join('')}
        ${txt(126, 200, '+ its last 10 log lines', { size: 10.5, color: C.ink2, d: 1.6 })}</g>
      `, { label: 'systemctl status output with the Loaded, Active and Main PID lines pointed out' }),
    },
    {
      tag: 'Big idea',
      title: 'Write your own unit file',
      body: `<p>Save this as <code>/etc/systemd/system/hello.service</code>:</p>
             <ul><li><code>[Unit]</code> describes it.</li><li><code>[Service]</code> says what to run. <code>Restart=on-failure</code> restarts it if it crashes.</li><li><code>[Install]</code> says what <code>enable</code> hooks it into. <code>multi-user.target</code> means a normal boot.</li></ul>
             <p>Then: <code>sudo systemctl daemon-reload</code> and <code>sudo systemctl enable --now hello</code>.</p>`,
      key: 'Three sections: what it is, how to run it, when to start it.',
      scene: () => svg(`
        ${code(12, 14, 214, [['[Unit]', '#FFD98A'], 'Description=Hello demo service', '', ['[Service]', '#A9BEFF'], 'ExecStart=/usr/local/bin/hello.sh', 'Restart=on-failure', '', ['[Install]', '#CDBDFF'], 'WantedBy=multi-user.target'], { size: 9.5, d: 0 })}
        ${[['what it is', C.sun, 26], ['how to run it', C.sky, 92], ['when enabled', C.lilac, 160]].map(([t, c, y], k) => `${drawLine(`M232 ${y + 6} H246`, { color: c, width: 2.4, d: .6 + k * .2, len: 20 })}${pill(296, y + 6, t, { bg: c === C.sun ? '#C98A06' : c, size: 10.5, d: .6 + k * .2 })}`).join('')}
        ${at(272, 196, doc({ accent: C.sky }), { s: .8, d: 1.2 })}${txt(260, 246, '/etc/systemd/system/', { size: 10, color: C.ink2, d: 1.3 })}
      `, { label: 'A unit file with Unit, Service and Install sections, each labelled' }),
    },
    {
      tag: 'Fact',
      title: 'daemon-reload is not reload',
      body: `<p>Two commands sound alike but do different jobs:</p>
             <ul><li><code>sudo systemctl daemon-reload</code> makes systemd re-read its <b>unit files</b>. Run it after you change one.</li>
             <li><code>sudo systemctl reload nginx</code> asks the <b>service itself</b> to re-read <b>its own</b> config, without a full restart. Not every service supports it.</li></ul>`,
      key: 'Changed a unit file? daemon-reload. Changed the app’s config? reload or restart.',
      scene: () => svg(`
        ${[[0, 'hello.service', 'daemon-reload', C.lilac, robot({ color: C.mint }), 'systemd re-reads unit files'], [1, 'nginx.conf', 'reload nginx', C.sky, server(), 'the service re-reads its config']].map(([k, f, cmd, c, who, what]) => {
          const y = 18 + k * 118;
          return `${at(18, y + 8, doc({ accent: c }), { s: 1, d: .1 + k * .4 })}${txt(38, y + 76, f, { size: 10, color: C.ink2, d: .2 + k * .4 })}
            ${flow(`M70 ${y + 34} L 222 ${y + 34}`, { color: c, dur: 1.1, dots: 2, delay: .4 + k * .4 })}${pill(140, y + 16, cmd, { bg: c, size: 10.5, d: .3 + k * .4 })}
            ${at(232, y + (k ? 4 : 0), who, { s: 1.05, d: .5 + k * .4 })}${txt(132, y + 62, what, { size: 10, color: C.muted, d: .6 + k * .4 })}`;
        }).join('')}
        ${drawLine('M14 128 H346', { color: '#D5DCF7', width: 1.6, d: .3, len: 340 })}
      `, { label: 'daemon-reload makes systemd re-read unit files; reload makes a service re-read its own config' }),
    },
    {
      tag: 'Careful',
      title: 'Don’t edit the package’s file',
      body: `<p>Unit files that come with packages live in <code>/usr/lib/systemd/system</code>. Files in <code>/etc/systemd/system</code> are yours, and they <b>win</b> when names match.</p>
             <p>To change one setting, run <code>sudo systemctl edit nginx</code>. It saves a small <code>override.conf</code> under <code>/etc</code> and reloads systemd for you.</p>`,
      key: 'Your changes go in /etc. Use systemctl edit.',
      scene: () => svg(`
        ${at(26, 28, folder({ color: C.lilac }), { s: 1.6 })}${txt(64, 110, '/etc/systemd/system', { size: 10.5, color: C.ink, d: .2 })}${txt(64, 126, 'yours: wins', { size: 10, color: '#5638C9', d: .3 })}
        ${at(26, 148, folder({ color: '#B7BEDF' }), { s: 1.6 })}${txt(64, 230, '/usr/lib/systemd/system', { size: 10.5, color: C.ink, d: .4 })}${txt(64, 246, 'from packages', { size: 10, color: C.muted, d: .5 })}
        ${drawLine('M150 72 C 172 72, 172 190, 150 190', { color: C.lilac, width: 2.4, d: .6, len: 200 })}${pill(196, 131, 'overrides', { bg: C.lilac, size: 10, d: .7 })}
        ${at(232, 26, terminal(['$ sudo systemctl', '  edit nginx', ['→ override.conf', '#5BE3B5']], { w: 120, h: 86, title: 'edit', size: 9.5, d: .9 }), { d: .8 })}
        ${at(258, 148, warn(), { s: 1, d: 1.2 })}${txt(272, 196, 'don’t edit', { size: 10.5, color: '#B5321E', d: 1.3 })}${txt(272, 212, 'package files', { size: 10.5, color: '#B5321E', d: 1.3 })}
      `, { label: 'Your files in /etc/systemd/system override package files in /usr/lib/systemd/system; use systemctl edit' }),
    },
    {
      tag: 'Recap',
      title: 'The manager’s cheat sheet',
      body: `<ul><li><b>Units</b> are things systemd manages: services, timers, mounts, targets.</li><li><code>start</code>/<code>stop</code> act now. <code>enable</code>/<code>disable</code> act at boot.</li><li><code>status</code> shows Loaded and Active.</li><li>After editing a unit file: <code>daemon-reload</code>.</li></ul>`,
      scene: () => svg(`${ground()}
        ${at(40, 116, robot({ color: C.mint }), { s: 1.4 })}${at(102, 146, clipboard(), { s: .8, d: .3 })}
        ${['start', 'enable', 'status', 'daemon-reload'].map((w, k) => pill(250, 50 + k * 40, w, { bg: [C.sky, C.lilac, C.mint, C.ink][k], size: 11.5, d: .4 + k * .15 })).join('')}
        ${at(140, 20, nimbus({ mood: 'wink' }), { s: .9, anim: 'float', d: .8 })}
      `, { label: 'Recap: the systemd robot with start, enable, status and daemon-reload' }),
    },
  ],
  quiz: [
    { q: 'You run sudo systemctl enable hello. status still says inactive (dead). Why?', options: ['The unit file is broken', 'enable only sets it to start at boot', 'enable needs a reboot to save', 'You must use root’s password'], answer: 1, why: '<code>enable</code> hooks the unit into boot. Use <code>start</code>, or <code>enable --now</code>, to run it right away.' },
    { q: 'You changed ExecStart= in hello.service, restarted it, and the old command still runs. What did you skip?', options: ['sudo systemctl daemon-reload', 'sudo systemctl disable hello', 'Rebooting the router', 'Deleting the journal'], answer: 0, why: 'systemd keeps unit files in memory. <code>daemon-reload</code> makes it read your change.' },
    { q: 'hello.service has Restart=on-failure. The program crashes with an error. What happens?', options: ['The server reboots', 'Nothing until you log in', 'systemd starts it again', 'The unit file is deleted'], answer: 2, why: 'With <code>Restart=on-failure</code>, systemd restarts the service when it exits with an error or is killed by a signal.' },
    { q: 'Where should your own unit files and overrides go?', options: ['/usr/lib/systemd/system', '/tmp', '/var/log', '/etc/systemd/system'], answer: 3, why: 'Files in <code>/etc/systemd/system</code> take priority over package files in <code>/usr/lib/systemd/system</code>.' },
  ],
  recap: '<b>systemd</b> manages <b>units</b>. <code>start</code>/<code>stop</code> act now, <code>enable</code>/<code>disable</code> act at boot, <code>status</code> shows the state, and <code>daemon-reload</code> picks up edited unit files.',
  sources: [
    { label: 'systemd: systemctl(1)', url: 'https://www.freedesktop.org/software/systemd/man/latest/systemctl.html' },
    { label: 'systemd: systemd.unit(5), unit files and load paths', url: 'https://www.freedesktop.org/software/systemd/man/latest/systemd.unit.html' },
    { label: 'systemd: systemd.service(5), ExecStart= and Restart=', url: 'https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html' },
    { label: 'man7.org: systemd.special(7), standard targets', url: 'https://man7.org/linux/man-pages/man7/systemd.special.7.html' },
  ],
};

function bubble2(x, y) {
  return `<g transform="translate(${x} ${y})"><g class="pop" style="--d:1.2s"><rect width="84" height="30" rx="15" fill="#fff" stroke="#CDD7F6" stroke-width="1.2"/>
    <path d="M42 15 m-7 0 a7 7 0 1 1 3 5.7" stroke="${C.coral}" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M36 20 l2.5 1 l-.5 -3" stroke="${C.coral}" stroke-width="2" fill="none" stroke-linecap="round"/>
    <text x="54" y="19.5" font-size="10" font-weight="800" fill="${C.ink}" ${F}>restart</text></g></g>`;
}
