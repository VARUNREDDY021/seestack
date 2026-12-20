import { svg, at, C, esc, server, person, flow, pill, txt, nimbus, ground, drawLine, clock, warn, db } from '../art.js';
import { terminal, doc, folder, core, gauge } from '../art2.js';
import { tx, widget, good, bad, note, pills, press, F } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
const mono = (x, y, s, { size = 10.5, color = '#DCE2FF', anchor = 'start', weight = 600 } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${color}" ${MONO}>${esc(s)}</text>`;

/** Open logbook, 200 x 120. */
const book = () => `<path d="M100 10 C 70 0, 30 0, 4 8 V116 C 30 108, 70 108, 100 118z" fill="#fff" stroke="#CDD5F2" stroke-width="1.4"/>
  <path d="M100 10 C 130 0, 170 0, 196 8 V116 C 170 108, 130 108, 100 118z" fill="#FBFCFF" stroke="#CDD5F2" stroke-width="1.4"/>
  <path d="M100 10 V118" stroke="#B8C2EA" stroke-width="1.6"/><rect x="-4" y="112" width="208" height="10" rx="5" fill="${C.lilac}"/>`;

const LEVELS = [
  ['0', 'emerg', 'system is unusable', C.coral],
  ['1', 'alert', 'act immediately', C.coral],
  ['2', 'crit', 'critical', C.coral],
  ['3', 'err', 'error', '#F08A3E'],
  ['4', 'warning', 'warning', C.sun],
  ['5', 'notice', 'normal but important', C.sky],
  ['6', 'info', 'information', C.sky],
  ['7', 'debug', 'debugging detail', C.muted],
];

// Example journal for the filter game (made-up entries for an example server).
const LOG = [
  ['08:40', 'hello', 6, 'ready'],
  ['08:41', 'nginx', 6, 'Started nginx'],
  ['09:05', 'hello', 4, 'disk 85% full'],
  ['09:12', 'nginx', 3, 'upstream timed out'],
  ['09:20', 'hello', 6, 'backup done'],
  ['09:41', 'nginx', 3, 'connect() failed'],
  ['09:50', 'hello', 3, 'database unreachable'],
  ['09:55', 'nginx', 6, 'reloaded'],
];
const LV = { 3: ['err', '#F08A3E'], 4: ['warning', C.sun], 6: ['info', C.sky] };

export default {
  id: 'lx-logs',
  title: 'Logs and journalctl',
  steps: [
    {
      tag: 'Story',
      title: 'The ship’s logbook',
      body: `<p>A ship keeps a <b>logbook</b>. Every entry has a time, who wrote it and what happened: “06:00 engine started”, “09:30 storm warning”. When something goes wrong, the captain reads back through it.</p>
             <p>A Linux server keeps <b>[[logs|log]]</b> the same way. When a service misbehaves, the log is the first place you look.</p>`,
      key: 'Logs are the server’s diary: time, who, what.',
      scene: () => svg(`${ground(240)}
        ${at(110, 60, book(), { s: 1.12 })}
        ${[['06:00', 'engine started', C.mint], ['07:45', 'course set', C.sky], ['09:30', 'storm warning', C.sun]].map(([t, m, c], k) => `${at(124, 78 + k * 28, `<rect width="78" height="20" rx="6" fill="${c}" fill-opacity=".16"/><text x="6" y="14" font-size="10" font-weight="800" fill="${C.ink}" ${MONO}>${t}</text><circle cx="46" cy="10" r="3.4" fill="${c}"/>`, { d: .4 + k * .25 })}
          ${txt(236 + 46, 92 + k * 28, m, { size: 10.5, color: C.ink2, d: .5 + k * .25 })}`).join('')}
        ${at(36, 128, person({ color: C.sky }), { s: 1.3, d: .2 })}${pill(56, 210, 'captain', { bg: C.ink, size: 10, d: .3 })}
        ${at(310, 16, clock(C.ink), { s: 1.2, d: .2 })}
        ${pill(180, 34, 'time · who · what', { bg: C.lilac, size: 11, d: 1.2 })}
      `, { label: 'An open logbook with timed entries, read by the captain' }),
    },
    {
      tag: 'Big idea',
      title: 'One journal for everything',
      body: `<p>On systemd machines, a service called <b>[[journald|journald]]</b> collects messages from the kernel and from every service into one store: the <b>journal</b>.</p>
             <p>You read it with <code>journalctl</code>. On its own it shows everything, oldest first, in a scrollable pager. Without <code>sudo</code> (or a special group) you may only see your own messages.</p>`,
      key: 'journald collects; journalctl reads.',
      scene: () => svg(`
        ${at(16, 16, core(C.lilac), { s: .8 })}${txt(40, 76, 'kernel', { size: 10.5, color: C.ink2, d: .1 })}
        ${at(26, 98, server({ led: C.mint }), { s: .7 })}${txt(42, 154, 'nginx', { size: 10.5, color: C.ink2, d: .2 })}
        ${at(26, 172, server({ led: C.sky }), { s: .7 })}${txt(42, 228, 'hello', { size: 10.5, color: C.ink2, d: .3 })}
        ${flow('M70 40 C 110 40, 110 110, 140 118', { color: C.lilac, dur: 1.4, dots: 2, delay: .3 })}
        ${flow('M62 120 C 100 120, 110 126, 140 126', { color: C.mint, dur: 1.4, dots: 2, delay: .5 })}
        ${flow('M62 196 C 100 196, 110 136, 140 134', { color: C.sky, dur: 1.4, dots: 2, delay: .7 })}
        ${at(144, 92, db(C.lilac), { s: 1.3, d: .4 })}${pill(167, 172, 'journald', { bg: C.lilac, size: 10.5, d: .5 })}${txt(167, 194, 'the journal', { size: 10, color: C.muted, d: .6 })}
        ${flow('M196 126 L 226 126', { color: C.ink2, dur: .8, dots: 1, delay: 1 })}
        ${at(228, 82, terminal(['$ journalctl', ['… all messages', '#A9B2E6']], { w: 122, h: 86, title: '', size: 10, d: 1.1 }), { d: 1 })}
      `, { label: 'The kernel and services send messages to journald; journalctl reads the journal' }),
    },
    {
      tag: 'Big idea',
      title: 'The four filters you’ll use most',
      body: `<ul><li><code>-u nginx</code> only this unit (service).</li><li><code>-f</code> follow: keep printing new lines live. Stop with Ctrl+C.</li><li><code>-n 50</code> only the last 50 lines.</li><li><code>--since "1 hour ago"</code> only recent entries. <code>--since today</code> and <code>--since "2026-12-20 09:00"</code> work too.</li></ul>`,
      key: 'journalctl -u nginx -f is the one you’ll type most.',
      scene: () => svg(`
        ${at(12, 12, terminal(['$ journalctl -u nginx -f', ['09:41 nginx[812]: connect() failed', '#FFB48A'], ['09:55 systemd[1]: Reloaded nginx', '#DCE2FF'], ['… waiting for new lines', '#A9B2E6']], { w: 336, h: 96, title: 'follow mode', size: 10 }))}
        ${[['-u nginx', 'one unit', C.sky], ['-f', 'follow live', C.mint], ['-n 50', 'last 50 lines', C.lilac], ['--since', 'recent only', C.coral]].map(([f, w, c], k) => {
          const x = 12 + (k % 2) * 172, y = 124 + Math.floor(k / 2) * 62;
          return at(x, y, `<rect width="164" height="52" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><rect x="10" y="12" width="${f.length * 7 + 16}" height="26" rx="9" fill="${c}"/>
            <text x="${18 + f.length * 3.5}" y="29.5" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff" ${MONO}>${esc(f)}</text>${tx(f.length * 7 + 34, 30, w, { size: 11, color: C.ink2, anchor: 'start' })}`, { d: .9 + k * .15, anim: 'rise' });
        }).join('')}
      `, { label: 'journalctl -u nginx -f following new lines, with four common filters: -u, -f, -n and --since' }),
    },
    {
      tag: 'Try it',
      title: 'Filter the journal',
      body: `<p>It is 10:00 and the site is slow. Combine filters to find the cause. Lines that don’t match fade out. Watch the command build itself.</p>`,
      key: 'Combine -u, -p and --since to cut the noise.',
      mount(el) {
        let unit = 'all', lv = 'any', hour = false;
        const paint = widget(el, {
          view: '0 0 360 222', label: 'A small journal that fades out lines not matching the chosen filters',
          controls: `<div class="w-row"><button class="w-pill" data-u="all">all units</button><button class="w-pill" data-u="nginx">-u nginx</button><button class="w-pill" data-u="hello">-u hello</button></div>
            <div class="w-row"><button class="w-pill" data-p="any">any level</button><button class="w-pill" data-p="warning">-p warning</button><button class="w-pill" data-p="err">-p err</button><button class="w-pill" data-h>last hour</button></div>`,
        }, (sv, ro) => {
          const max = lv === 'err' ? 3 : lv === 'warning' ? 4 : 7;
          const ok = (e) => (unit === 'all' || e[1] === unit) && e[2] <= max && (!hour || e[0] >= '09:00');
          const cmd = `$ journalctl${unit !== 'all' ? ` -u ${unit}` : ''}${lv !== 'any' ? ` -p ${lv}` : ''}${hour ? ' --since "1 hour ago"' : ''}`;
          const n = LOG.filter(ok).length;
          sv.innerHTML = `<rect x="6" y="4" width="348" height="30" rx="10" fill="#161A36"/>${mono(18, 23.5, cmd, { size: cmd.length > 46 ? 9.5 : 10.5, color: '#F4F6FF' })}
            ${LOG.map((e, k) => {
              const y = 44 + k * 22, m = ok(e), [ln, lc] = LV[e[2]];
              return `<g opacity="${m ? 1 : .22}"><rect x="6" y="${y}" width="348" height="19" rx="6" fill="${m ? '#fff' : '#F1F3FB'}" stroke="${m ? '#D5DCF7' : 'none'}"/>
                ${mono(14, y + 13.5, e[0], { color: C.ink2, size: 10.5, weight: 700 })}<rect x="56" y="${y + 3}" width="44" height="13" rx="6.5" fill="${e[1] === 'nginx' ? C.mint : C.lilac}" fill-opacity=".2"/>${mono(78, y + 13, e[1], { color: e[1] === 'nginx' ? '#0B6B54' : '#5638C9', size: 10, anchor: 'middle', weight: 700 })}
                <rect x="106" y="${y + 3}" width="52" height="13" rx="6.5" fill="${lc}"/>${tx(132, y + 13, ln, { size: 10, color: '#fff', weight: 800 })}
                ${mono(166, y + 13.5, e[3], { color: C.ink, size: 10.5 })}</g>`;
            }).join('')}`;
          ro.innerHTML = n === 0 ? bad('No lines match. Loosen a filter.')
            : unit === 'nginx' && lv === 'err' ? good(`${n} nginx errors: the back end isn’t answering.`)
            : unit === 'hello' && lv === 'err' ? good(`${n} hello error: its database is unreachable.`)
            : note(`${n} of ${LOG.length} lines shown. Try <b>-p err</b>.`);
          press(el, unit, 'data-u'); press(el, lv, 'data-p'); el.querySelector('[data-h]').setAttribute('aria-pressed', String(hour));
        });
        el.onclick = (e) => {
          const b = e.target.closest('button'); if (!b) return;
          if (b.dataset.u) unit = b.dataset.u;
          if (b.dataset.p) lv = b.dataset.p;
          if (b.hasAttribute('data-h')) hour = !hour;
          paint();
        };
      },
    },
    {
      tag: 'Big idea',
      title: 'How serious is it? Log levels',
      body: `<p>Every message has a <b>[[priority|log-level]]</b> from 0 to 7. Lower numbers are more serious.</p>
             <p><code>journalctl -p err</code> shows <b>err and everything more serious</b> (crit, alert, emerg). You can use the name or the number: <code>-p 3</code> means the same.</p>`,
      key: '-p err = level 3 and below. 0 is the worst.',
      scene: () => svg(`
        ${LEVELS.map(([n, name, what, c], k) => {
          const y = 12 + k * 29, hi = k <= 3;
          return at(14, y, `<rect width="236" height="24" rx="8" fill="${hi ? c : '#fff'}" fill-opacity="${hi ? 1 : 1}" stroke="${hi ? 'none' : '#D5DCF7'}" stroke-width="1.6"/>
            <circle cx="14" cy="12" r="8.5" fill="${hi ? '#fff' : c}" fill-opacity="${hi ? .3 : .2}"/>${tx(14, 16, n, { size: 10.5, color: hi ? '#fff' : C.ink, weight: 800 })}
            <text x="30" y="16.5" font-size="10.5" font-weight="800" fill="${hi ? '#fff' : C.ink}" ${MONO}>${name}</text>${tx(98, 16, what, { size: 10, color: hi ? '#FFF4EE' : C.muted, anchor: 'start', weight: 600 })}`, { d: .1 + k * .1, anim: 'rise' });
        }).join('')}
        ${drawLine('M262 14 H272 V126 H262', { color: C.coral, width: 2.4, d: 1, len: 140 })}
        ${pill(310, 70, '-p err', { bg: C.coral, size: 11.5, d: 1.1 })}${txt(310, 98, 'shows these', { size: 10.5, color: '#B5321E', d: 1.2 })}
        ${txt(304, 222, 'less serious', { size: 10, color: C.muted, d: 1.3 })}${drawLine('M304 160 V206', { color: C.muted, width: 2, d: 1.3, len: 50 })}<path d="M299 200 l5 7 l5 -7" stroke="${C.muted}" stroke-width="2" fill="none" stroke-linecap="round" class="fadein" style="--d:1.4s"/>
      `, { label: 'Eight log levels from 0 emerg to 7 debug; -p err shows levels 0 to 3' }),
    },
    {
      tag: 'Fact',
      title: 'Where the files live: /var/log',
      body: `<p><code>/var/log</code> is the standard folder for log files. The journal itself is usually stored in <code>/var/log/journal</code>. It is a binary format, so read it with <code>journalctl</code>, not a text editor.</p>
             <p>Some programs also write their own <b>plain-text</b> logs in <code>/var/log</code>. Read those with <code>less</code>, or watch them grow with <code>tail -f</code>.</p>`,
      key: 'Journal: use journalctl. Text logs: less or tail -f.',
      scene: () => svg(`
        ${at(20, 22, folder({ color: C.sun, label: '/var/log' }), { s: 1.5 })}
        ${drawLine('M56 84 V 196', { color: '#C6CDEA', width: 2.4, d: .3, len: 120 })}
        ${drawLine('M56 120 H 92', { color: '#C6CDEA', width: 2.4, d: .4, len: 40 })}${drawLine('M56 196 H 92', { color: '#C6CDEA', width: 2.4, d: .5, len: 40 })}
        ${at(96, 96, folder({ color: C.lilac }), { s: 1.15, d: .5 })}${txt(124, 160, 'journal/', { size: 10, color: C.ink2, d: .6 })}
        ${at(164, 96, `<rect width="180" height="48" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/>${tx(12, 20, 'binary journal', { size: 11.5, anchor: 'start', weight: 800 })}<text x="12" y="37" font-size="10.5" font-weight="700" fill="${C.lilac}" ${MONO}>journalctl</text>`, { d: .7, anim: 'rise' })}
        ${at(104, 170, doc({ accent: C.mint }), { s: .9, d: .7 })}${txt(120, 230, 'app.log', { size: 10, color: C.ink2, d: .8 })}
        ${at(164, 172, `<rect width="180" height="48" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/>${tx(12, 20, 'plain-text logs', { size: 11.5, anchor: 'start', weight: 800 })}<text x="12" y="37" font-size="10.5" font-weight="700" fill="#0B7A60" ${MONO}>less · tail -f</text>`, { d: .9, anim: 'rise' })}
      `, { label: '/var/log holds the binary journal, read with journalctl, and plain-text logs, read with less or tail -f' }),
    },
    {
      tag: 'Big idea',
      title: 'What happened before the reboot?',
      body: `<p>The journal remembers boots. <code>-b</code> shows only this boot. <code>-b -1</code> shows the boot before it, so you can see what happened just before a crash.</p>
             <p><code>journalctl -b -1 -p err</code> lists the errors from last time. <code>journalctl -k</code> shows only kernel messages. This needs a journal stored on disk, not only in memory.</p>`,
      key: '-b -1 = the previous boot.',
      scene: () => svg(`
        ${txt(180, 30, 'boots, oldest to newest', { size: 10.5, color: C.ink2 })}
        ${drawLine('M20 110 H340', { color: '#C6CDEA', width: 3, d: .1, len: 330 })}
        ${[['-2', C.muted, false], ['-1', C.coral, true], ['0', C.mint, false]].map(([b, c, sel], k) => {
          const x = 26 + k * 110;
          return `${at(x, 70, `<rect width="96" height="80" rx="16" fill="#fff" stroke="${sel ? c : '#D5DCF7'}" stroke-width="${sel ? 2.6 : 1.8}"/><rect width="96" height="26" rx="13" fill="${c}"/><rect y="13" width="96" height="13" fill="${c}"/>
            ${tx(48, 18, b === '0' ? '-b 0 (now)' : `-b ${b}`, { size: 11, color: '#fff', weight: 800 })}${[0, 1, 2].map((r) => `<rect x="12" y="${38 + r * 12}" width="${[70, 52, 62][r]}" height="5" rx="2.5" fill="${sel && r === 1 ? C.coral : '#D3D9F0'}"/>`).join('')}`, { d: .2 + k * .2 })}`;
        }).join('')}
        ${at(166, 120, `<circle cx="18" cy="18" r="16" fill="#fff" fill-opacity=".5" stroke="${C.ink}" stroke-width="4"/><path d="M30 30 L44 44" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>`, { d: .9 })}
        ${at(246, 178, warn(), { s: .9, d: 1.1 })}${txt(272, 194, 'crash', { size: 10.5, color: '#B5321E', anchor: 'start', d: 1.2 })}
        ${pill(110, 200, 'journalctl -b -1 -p err', { bg: C.ink, size: 11, d: 1.3 })}
      `, { label: 'Three boots on a timeline; -b -1 looks at the boot before the current one, where the error was' }),
    },
    {
      tag: 'Careful',
      title: 'Logs can fill the disk',
      body: `<p>Logs grow every day. journald limits itself: by default it uses at most 10% of its filesystem, capped at 4 GB. A busy app writing its own text files can still fill a disk.</p>
             <p>Check with <code>journalctl --disk-usage</code>. Shrink old journal files with <code>sudo journalctl --vacuum-size=500M</code>. It deletes the <b>oldest</b> archived files, so save what you need first.</p>`,
      key: 'Check --disk-usage; trim with --vacuum-size.',
      scene: () => svg(`
        ${at(12, 14, terminal(['$ journalctl --disk-usage', ['Archived and active journals take', '#DCE2FF'], ['up 1.2G in the file system.', '#FFD98A'], '$ sudo journalctl --vacuum-size=500M'], { w: 336, h: 104, title: 'example', size: 10 }))}
        ${at(38, 146, gauge(.82, { label: '' }), { s: 1.35 })}${txt(85, 232, 'disk filling up', { size: 10.5, color: '#B5321E', d: .8 })}
        ${flow('M150 190 L 206 190', { color: C.mint, dur: 1, dots: 2, delay: 1 })}
        ${at(222, 146, gauge(.35, { label: '' }), { s: 1.35 })}${txt(269, 232, 'after vacuum', { size: 10.5, color: '#0B7A60', d: 1.2 })}
      `, { label: 'journalctl --disk-usage shows the journal size; vacuum-size trims it, and the disk gauge drops' }),
    },
    {
      tag: 'Recap',
      title: 'Read the logbook',
      body: `<ul><li><b>journald</b> collects logs; <code>journalctl</code> reads them.</li><li><code>-u</code> one service, <code>-f</code> live, <code>--since</code> recent, <code>-b -1</code> last boot.</li><li><code>-p err</code> shows errors and worse.</li><li>Watch disk use with <code>--disk-usage</code>.</li></ul>`,
      scene: () => svg(`${ground()}
        ${at(16, 120, book(), { s: .8 })}
        ${['-u', '-f', '--since', '-p err'].map((f, k) => pill(270, 54 + k * 38, `journalctl ${f}`, { bg: [C.sky, C.mint, C.lilac, C.coral][k], size: 11, d: .3 + k * .15 })).join('')}
        ${at(60, 36, nimbus(), { s: 1, anim: 'float', d: .8 })}
      `, { label: 'Recap: the logbook with journalctl -u, -f, --since and -p err' }),
    },
  ],
  quiz: [
    { q: 'You want to watch nginx’s messages appear live while you reload a page. Which command?', options: ['journalctl -u nginx -f', 'journalctl -k', 'journalctl --vacuum-size=1M', 'journalctl -b -1'], answer: 0, why: '<code>-u</code> picks the unit and <code>-f</code> keeps printing new lines until you press Ctrl+C.' },
    { q: 'You run journalctl -p warning. Which messages do you see?', options: ['Only warnings', 'Warnings and anything more serious', 'Only info and debug', 'Everything'], answer: 1, why: 'A single level shows that level and every more serious one: warning, err, crit, alert and emerg.' },
    { q: 'A server rebooted by itself at 3 a.m. Where do you look first?', options: ['journalctl -f', 'journalctl --since tomorrow', 'journalctl -b -1', 'cat /var/log/journal'], answer: 2, why: '<code>-b -1</code> shows the previous boot, the one that ended in the reboot (if the journal is kept on disk).' },
    { q: 'journalctl --disk-usage says 3.8G and the disk is nearly full. What helps safely?', options: ['Delete /var/log entirely', 'Turn off journald', 'Reboot', 'sudo journalctl --vacuum-size=500M'], answer: 3, why: '<code>--vacuum-size</code> removes the oldest archived journal files until they fit the size you give.' },
  ],
  recap: '<b>journald</b> collects every message; <code>journalctl</code> reads them. Filter with <b>-u</b>, <b>-f</b>, <b>--since</b>, <b>-b</b> and <b>-p</b>, and keep an eye on disk use.',
  sources: [
    { label: 'man7.org: journalctl(1)', url: 'https://man7.org/linux/man-pages/man1/journalctl.1.html' },
    { label: 'systemd: journald.conf(5), Storage= and SystemMaxUse=', url: 'https://www.freedesktop.org/software/systemd/man/latest/journald.conf.html' },
    { label: 'man7.org: syslog(3), the log levels', url: 'https://man7.org/linux/man-pages/man3/syslog.3.html' },
    { label: 'man7.org: hier(7), /var/log', url: 'https://man7.org/linux/man-pages/man7/hier.7.html' },
    { label: 'man7.org: systemd.time(7), time formats for --since', url: 'https://man7.org/linux/man-pages/man7/systemd.time.7.html' },
  ],
};
