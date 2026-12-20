import { svg, at, C, esc, office, person, flow, pill, txt, nimbus, ground, drawLine, clock } from '../art.js';
import { terminal, robot, bell } from '../art2.js';
import { tx, widget, good, note, code } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
const mono = (x, y, s, { size = 10.5, color = '#DCE2FF', anchor = 'start', weight = 600 } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${color}" ${MONO}>${esc(s)}</text>`;

const FIELDS = [
  { k: 'min', name: 'minute', range: '0–59', color: C.sky, opts: ['*', '0', '30', '*/15'] },
  { k: 'hour', name: 'hour', range: '0–23', color: C.lilac, opts: ['*', '2', '9', '9-17'] },
  { k: 'dom', name: 'day', range: '1–31', color: C.mint, opts: ['*', '1', '15'] },
  { k: 'mon', name: 'month', range: '1–12', color: C.sun, opts: ['*', '1', '6-8'] },
  { k: 'dow', name: 'weekday', range: '0–7', color: C.coral, opts: ['*', '1', '1-5', '0'] },
];
const DARK = { [C.sky]: '#2448B8', [C.lilac]: '#5638C9', [C.mint]: '#0B6B54', [C.sun]: '#8A5A00', [C.coral]: '#B5321E' };

/** Five coloured field tiles and a command, as one crontab line. */
function cronLine(v, { x = 10, y = 0, cmd = '/opt/backup.sh', active = -1, d = 0, anim = true, click = false } = {}) {
  const tw = 42, gap = 5;
  const tiles = FIELDS.map((f, i) => {
    const tx0 = x + i * (tw + gap), on = active === i;
    const g = `<rect x="${tx0}" y="${y}" width="${tw}" height="46" rx="12" fill="${on ? f.color : '#fff'}" stroke="${f.color}" stroke-width="${on ? 0 : 2}"/>
      ${mono(tx0 + tw / 2, y + 29, v[i], { anchor: 'middle', color: on ? '#fff' : DARK[f.color], size: v[i].length > 3 ? 12 : 15, weight: 800 })}
      ${tx(tx0 + tw / 2, y + 62, f.name, { size: 10, color: DARK[f.color] })}${tx(tx0 + tw / 2, y + 76, f.range, { size: 9.5, color: C.muted, weight: 600 })}`;
    const gg = click ? `<g data-f="${i}" role="button" tabindex="0" aria-label="${f.name} field" style="cursor:pointer">${g}</g>` : g;
    return anim ? `<g class="pop" style="--d:${(d + i * 0.12).toFixed(2)}s">${gg}</g>` : gg;
  }).join('');
  const cx = x + 5 * (tw + gap);
  const c = `<rect x="${cx}" y="${y}" width="${350 - cx}" height="46" rx="12" fill="${C.ink}"/>${mono(cx + (350 - cx) / 2, y + 27, cmd, { anchor: 'middle', color: '#F4F6FF', size: 9.5 })}${tx(cx + (350 - cx) / 2, y + 62, 'command', { size: 10, color: C.ink2 })}`;
  return tiles + (anim ? `<g class="pop" style="--d:${(d + 0.7).toFixed(2)}s">${c}</g>` : c);
}

const DAYS = { 0: 'Sunday', 1: 'Monday', '1-5': 'weekday (Mon–Fri)' };
const MONTHS = { 1: 'in January', '6-8': 'from June to August' };
const ord = (n) => `${n}${n === '1' ? 'st' : 'th'}`;
const hh = (h, m = '00') => `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;

/** Say a cron schedule in plain words. v = [min, hour, dom, mon, dow]. */
function words([m, h, dom, mon, dow]) {
  let t;
  const range = h === '9-17' ? ['9', '17'] : null;
  if (m === '*' && h === '*') t = 'Every minute';
  else if (m === '*/15' && h === '*') t = 'Every 15 minutes';
  else if (m === '*') t = range ? 'Every minute from 09:00 to 17:59' : `Every minute from ${hh(h)} to ${hh(h, 59)}`;
  else if (m === '*/15') t = range ? 'Every 15 minutes from 09:00 to 17:45' : `Every 15 minutes from ${hh(h)} to ${hh(h, 45)}`;
  else if (h === '*') t = `At ${m === '0' ? 'the start' : `${m} minutes past`} of every hour`;
  else if (range) t = `Every hour at :${m.padStart(2, '0')}, from ${hh(9, m)} to ${hh(17, m)}`;
  else t = `At ${hh(h, m)}`;
  let day;
  const domS = dom !== '*', dowS = dow !== '*';
  if (!domS && !dowS) day = 'every day';
  else if (domS && !dowS) day = `on the ${ord(dom)} of the month`;
  else if (!domS && dowS) day = `every ${DAYS[dow]}`;
  else day = `on the ${ord(dom)} of the month OR any ${DAYS[dow]}`;
  return `${t}, ${day}${mon !== '*' ? `, ${MONTHS[mon]}` : ''}.`;
}

/** Wrap text into lines of at most n characters. */
const wrap = (s, n) => s.split(' ').reduce((a, w) => { const l = a[a.length - 1]; if ((l + ' ' + w).trim().length > n) a.push(w); else a[a.length - 1] = (l + ' ' + w).trim(); return a; }, ['']);

export default {
  id: 'lx-cron',
  title: 'Scheduling jobs: cron and timers',
  steps: [
    {
      tag: 'Story',
      title: 'The school bell',
      body: `<p>Nobody at school presses the bell by hand. A <b>timetable</b> says “08:00 first bell, 12:30 lunch, 15:00 home”, and the bell rings on time every day.</p>
             <p>Linux has the same idea. <b>[[cron|cron]]</b> reads a timetable called a <b>[[crontab|crontab]]</b> and runs your commands on time: backups at night, reports every Monday.</p>`,
      key: 'cron runs commands on a timetable.',
      scene: () => svg(`${ground(238)}
        ${at(18, 112, office({ color: '#FFE9C7', accent: C.coral }), { s: 1.3 })}
        ${at(64, 50, bell({ color: C.sun }), { s: 1.4, d: .3 })}
        ${at(170, 22, `<rect width="176" height="150" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><rect width="176" height="32" rx="16" fill="${C.ink}"/><rect y="16" width="176" height="16" fill="${C.ink}"/>
          ${tx(88, 21, 'timetable', { size: 12, color: '#fff', weight: 800 })}
          ${[['08:00', 'first bell', C.sky], ['12:30', 'lunch', C.mint], ['15:00', 'home time', C.coral]].map(([t, w, c], k) => `<rect x="12" y="${44 + k * 34}" width="152" height="26" rx="9" fill="${c}" fill-opacity=".14"/><text x="22" y="${61 + k * 34}" font-size="11" font-weight="800" fill="${C.ink}" ${MONO}>${t}</text>${tx(74, 61 + k * 34, w, { size: 11, color: C.ink2, anchor: 'start' })}`).join('')}`, { d: .4, anim: 'rise' })}
        ${flow('M168 98 C 140 98, 130 70, 112 70', { color: C.sun, dur: 1.2, dots: 2, delay: 1 })}
        ${at(298, 186, clock(C.ink), { s: 1.3, d: 1 })}${pill(232, 204, 'on time, every day', { bg: C.lilac, size: 10.5, d: 1.2 })}
      `, { label: 'A school with a ringing bell, driven by a timetable of times' }),
    },
    {
      tag: 'Big idea',
      title: 'Five fields, then a command',
      body: `<p>Each crontab line has <b>five time fields</b>, then the command:</p>
             <p><b>minute</b>, <b>hour</b>, <b>day of month</b>, <b>month</b>, <b>day of week</b> (0 and 7 both mean Sunday).</p>
             <p>A <code>*</code> means “every”. So <code>30 2 * * 1</code> means 02:30 every Monday. <code>9-17</code> is a range, <code>1,15</code> a list and <code>*/15</code> “every 15th”.</p>`,
      key: 'minute hour day month weekday command',
      scene: () => svg(`
        ${cronLine(['30', '2', '*', '*', '1'], { y: 34, d: .1 })}
        ${drawLine('M12 120 V128 H242 V120', { color: C.ink2, width: 2, d: 1, len: 260 })}${drawLine('M127 128 V160', { color: C.ink2, width: 2, d: 1.1, len: 40 })}
        ${at(60, 166, `<rect width="240" height="48" rx="16" fill="${C.ink}"/>${tx(120, 30, '02:30 every Monday', { size: 15, color: '#fff', weight: 800 })}`, { d: 1.2 })}
        ${txt(180, 238, '* = every value of that field', { size: 10.5, color: C.ink2, d: 1.5 })}
      `, { label: 'The crontab line 30 2 * * 1 split into five fields, meaning 02:30 every Monday' }),
    },
    {
      tag: 'Try it',
      title: 'Build a schedule',
      body: `<p>Tap a field in the line, then pick its value. The sentence below says your schedule in plain words. Try setting <b>both</b> day and weekday and see what cron does.</p>`,
      key: 'Read each field left to right: minute, hour, day, month, weekday.',
      mount(el) {
        const v = ['30', '2', '*', '*', '*'];
        let act = 0;
        const paint = widget(el, {
          view: '0 0 360 190', label: 'A crontab line with five fields and its meaning in words',
          controls: `<div class="w-row" data-vals></div>`,
        }, (sv, ro) => {
          const say = words(v), lines = wrap(say, 40);
          sv.innerHTML = `${cronLine(v, { y: 8, active: act, anim: false, click: true })}
            <rect x="10" y="104" width="340" height="${lines.length * 20 + 24}" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/>
            ${lines.map((l, k) => tx(180, 128 + k * 20, l, { size: 13.5, color: C.ink, weight: 800 })).join('')}`;
          const both = v[2] !== '*' && v[4] !== '*';
          ro.innerHTML = both ? note('Both day fields are set, so cron runs when <b>either</b> one matches.') : good(`<code>${v.join(' ')} /opt/backup.sh</code>`);
          el.querySelectorAll('[data-f]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.f === act)));
          el.querySelector('[data-vals]').innerHTML = `<span style="align-self:center;font-size:13px;font-weight:800">${FIELDS[act].name}:</span>` + FIELDS[act].opts.map((o) => `<button class="w-pill" data-o="${o}" aria-pressed="${o === v[act]}">${o}</button>`).join('');
        });
        el.onkeydown = (e) => { const f = e.target.closest('[data-f]'); if (f && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); act = +f.dataset.f; paint(); el.querySelector(`[data-f="${act}"]`)?.focus(); } };
        el.onclick = (e) => {
          const f = e.target.closest('[data-f]'), o = e.target.closest('[data-o]');
          if (f) act = +f.dataset.f;
          if (o) v[act] = o.dataset.o;
          if (f || o) paint();
        };
      },
    },
    {
      tag: 'Big idea',
      title: 'Your own crontab',
      body: `<p>Every user has their own crontab. <code>crontab -e</code> opens it in your editor and installs it when you save. <code>crontab -l</code> prints it.</p>
             <p>The system-wide file <code>/etc/crontab</code> and files in <code>/etc/cron.d/</code> have one extra field after the five times: the <b>user</b> to run as.</p>`,
      key: 'crontab -e to edit, crontab -l to list.',
      scene: () => svg(`
        ${at(12, 12, terminal(['$ crontab -l', ['# m h dom mon dow command', '#A9B2E6'], ['30 2 * * 1 /opt/backup.sh', '#5BE3B5'], ['*/15 * * * * /opt/check.sh', '#5BE3B5']], { w: 336, h: 108, title: 'your crontab', size: 10.5 }))}
        ${at(12, 140, `<rect width="336" height="96" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/>
          ${tx(16, 26, '/etc/crontab adds a user column', { size: 12, anchor: 'start', weight: 800 })}
          <rect x="16" y="40" width="304" height="40" rx="10" fill="#F4F6FF"/>${mono(28, 65, '0 3 * * *', { color: C.ink2, size: 11 })}
          <rect x="102" y="48" width="44" height="24" rx="8" fill="${C.lilac}"/>${mono(124, 65, 'root', { anchor: 'middle', color: '#fff', size: 11, weight: 800 })}${mono(156, 65, '/opt/rotate.sh', { color: C.ink2, size: 11 })}`, { d: .9, anim: 'rise' })}
      `, { label: 'crontab -l lists two jobs; /etc/crontab lines include a user field such as root' }),
    },
    {
      tag: 'Fact',
      title: 'Handy shortcuts',
      body: `<p>Instead of five fields you can write a nickname:</p>
             <ul><li><code>@reboot</code> runs once after the machine starts.</li><li><code>@hourly</code>, <code>@daily</code>, <code>@weekly</code>, <code>@monthly</code>, <code>@yearly</code> run at the start of each period (midnight for days).</li></ul>`,
      key: '@daily = 0 0 * * *',
      scene: () => svg(`
        ${[['@reboot', 'after each start', C.coral], ['@hourly', '0 * * * *', C.sky], ['@daily', '0 0 * * *', C.mint], ['@weekly', '0 0 * * 0', C.lilac], ['@monthly', '0 0 1 * *', C.sun], ['@yearly', '0 0 1 1 *', C.pink]].map(([n, eq, c], k) => {
          const x = 12 + (k % 2) * 172, y = 14 + Math.floor(k / 2) * 80;
          return at(x, y, `<rect width="164" height="70" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><rect x="12" y="12" width="${n.length * 8 + 14}" height="24" rx="8" fill="${c === C.sun ? '#E0A21A' : c}"/>
            ${mono(19 + n.length * 4, 28.5, n, { anchor: 'middle', color: '#fff', size: 11.5, weight: 800 })}${mono(14, 56, `= ${eq}`, { color: C.ink2, size: 10.5 })}`, { d: .1 + k * .12, anim: 'rise' });
        }).join('')}
      `, { label: 'Six crontab nicknames and the five-field schedule each one stands for' }),
    },
    {
      tag: 'Careful',
      title: 'cron travels light',
      body: `<p>A job that works in your terminal can fail in cron. cron runs it with <code>/bin/sh</code> and only a few variables, such as <code>HOME</code>. Your terminal’s own settings are not loaded.</p>
             <ul><li>Use <b>full paths</b>: <code>/opt/backup.sh</code>, not <code>backup.sh</code>.</li><li>Save the output: <code>&gt;&gt; /tmp/backup.log 2&gt;&amp;1</code>. Otherwise cron tries to mail it to you.</li><li>A <code>%</code> in the command means a new line to cron. Write <code>\\%</code>.</li></ul>`,
      key: 'Full paths, save the output, escape %.',
      scene: () => svg(`${ground(238)}
        ${at(40, 128, person({ color: C.sky }), { s: 1.4 })}${pill(61, 220, 'your terminal', { bg: C.sky, size: 10, d: .2 })}
        ${at(14, 28, `<rect width="112" height="88" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/>${['PATH (long)', 'aliases', 'your settings', 'bash'].map((w, k) => `${tx(14, 22 + k * 19, '•', { size: 12, color: C.sky, anchor: 'start' })}${tx(26, 22 + k * 19, w, { size: 10.5, color: C.ink2, anchor: 'start' })}`).join('')}`, { d: .3, anim: 'rise' })}
        ${at(230, 140, robot({ color: C.sun }), { s: 1.3 })}${pill(261, 230, 'cron', { bg: '#C98A06', size: 10.5, d: .5 })}
        ${at(220, 58, `<rect width="96" height="52" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/>${tx(14, 22, '• /bin/sh', { size: 10.5, color: C.ink2, anchor: 'start' })}${tx(14, 41, '• HOME, …', { size: 10.5, color: C.ink2, anchor: 'start' })}`, { d: .6, anim: 'rise' })}
        ${pill(172, 140, 'use full paths', { bg: C.ink, size: 11, d: 1 })}
      `, { label: 'Your terminal carries many settings; cron carries only /bin/sh and a few variables, so use full paths' }),
    },
    {
      tag: 'Big idea',
      title: 'The systemd way: timers',
      body: `<p>A <b>[[timer|systemd-timer]]</b> is a <code>.timer</code> unit that starts a <code>.service</code> with the same name. <code>OnCalendar=</code> sets when, for example <code>Mon..Fri 09:00</code> or <code>daily</code>.</p>
             <p><code>Persistent=true</code> means: if the machine was off at that time, run the job as soon as it is back. Turn it on with <code>sudo systemctl enable --now backup.timer</code>.</p>`,
      key: 'backup.timer says when; backup.service says what.',
      scene: () => svg(`
        ${code(8, 14, 186, [['[Timer]', '#FFD98A'], 'OnCalendar=*-*-* 02:30', 'Persistent=true', '', ['[Install]', '#CDBDFF'], 'WantedBy=timers.target'], { size: 9.5, d: 0 })}
        ${txt(101, 150, 'backup.timer', { size: 11, color: C.ink, d: .2 })}
        ${flow('M198 70 C 214 70, 214 70, 228 70', { color: C.sun, dur: 1, dots: 1, delay: .7 })}
        ${code(230, 30, 122, [['[Service]', '#A9BEFF'], 'Type=oneshot', 'ExecStart=', '/opt/backup.sh'], { size: 9.5, d: .5 })}
        ${txt(291, 128, 'backup.service', { size: 11, color: C.ink, d: .7 })}
        ${at(24, 176, clock(C.ink), { s: 1.2, d: 1 })}${txt(64, 194, 'when', { size: 11, color: C.ink2, anchor: 'start', d: 1 })}
        ${at(232, 172, `<circle cx="16" cy="16" r="16" fill="${C.sky}"/><path d="M10 9 l12 7 l-12 7z" fill="#fff"/>`, { d: 1.1 })}${txt(272, 194, 'what', { size: 11, color: C.ink2, anchor: 'start', d: 1.1 })}
        ${pill(180, 238, 'systemctl enable --now backup.timer', { bg: C.ink, size: 10.5, d: 1.3 })}
      `, { label: 'backup.timer with OnCalendar and Persistent starts backup.service, which runs the backup script' }),
    },
    {
      tag: 'Fact',
      title: 'Check before you trust it',
      body: `<p><code>systemctl list-timers</code> shows every timer, when it runs next and when it ran last.</p>
             <p><code>systemd-analyze calendar "Mon..Fri 09:00"</code> checks a schedule and prints the next time it fires. Timer jobs log to the journal, so <code>journalctl -u backup</code> shows how they went.</p>`,
      key: 'list-timers shows the next run. Test a schedule before you trust it.',
      scene: () => svg(`
        ${at(8, 12, terminal(['$ systemd-analyze calendar "Mon..Fri 09:00"', ['Normalized form: Mon..Fri *-*-* 09:00:00', '#DCE2FF'], ['    Next elapse: Mon 2026-12-21 09:00:00', '#5BE3B5']], { w: 344, h: 90, title: 'test a schedule', size: 9.5 }))}
        ${at(8, 118, `<rect width="344" height="90" rx="12" fill="#161A36"/><path d="M0 12 a12 12 0 0 1 12 -12 h320 a12 12 0 0 1 12 12 v8 h-344z" fill="${C.steel}"/>
          <circle cx="13" cy="10.5" r="3.6" fill="#FF6F59"/><circle cx="25" cy="10.5" r="3.6" fill="#FFC23D"/><circle cx="37" cy="10.5" r="3.6" fill="#1FBF9A"/>${mono(172, 14, 'what runs next', { anchor: 'middle', color: '#A9B2E6', size: 9.5, weight: 700 })}
          ${mono(12, 38, '$', { color: '#5BE3B5', weight: 800, size: 9.5 })}${mono(24, 38, 'systemctl list-timers', { color: '#F4F6FF', size: 9.5 })}
          ${[['NEXT', 12], ['LEFT', 128], ['LAST', 180], ['UNIT', 252]].map(([h, x]) => mono(x, 58, h, { color: '#A9B2E6', size: 9.5, weight: 800 })).join('')}
          ${[['Mon 02:30', 12], ['16h', 128], ['Sun 02:30', 180], ['backup.timer', 252]].map(([h, x]) => mono(x, 76, h, { color: '#DCE2FF', size: 9.5 })).join('')}`, { d: .7, anim: 'rise' })}
        ${pill(180, 234, 'journalctl -u backup', { bg: C.lilac, size: 10.5, d: 1.5 })}
      `, { label: 'systemd-analyze calendar shows the next run of a schedule; systemctl list-timers lists upcoming timers' }),
    },
    {
      tag: 'Recap',
      title: 'Jobs on a timetable',
      body: `<ul><li>A crontab line: <b>minute hour day month weekday</b>, then the command.</li><li><code>crontab -e</code> edits, <code>crontab -l</code> lists.</li><li>Use full paths and save the output.</li><li><b>systemd timers</b>: logs in the journal, and <code>Persistent=true</code> catches up missed runs.</li></ul>`,
      scene: () => svg(`${ground()}
        ${cronLine(['0', '9', '*', '*', '1-5'], { y: 96, cmd: '/opt/report.sh', d: .2 })}
        ${at(140, 18, nimbus(), { s: 1, anim: 'float', d: 1 })}
      `, { label: 'Recap: a crontab line 0 9 * * 1-5 for a weekday report' }),
    },
  ],
  quiz: [
    { q: 'What does */15 * * * * mean?', options: ['At minute 15 of every hour', 'Every 15 minutes', 'Every 15 hours', 'On the 15th of each month'], answer: 1, why: '<code>*/15</code> in the minute field means every 15th minute: 0, 15, 30 and 45 of every hour.' },
    { q: 'Which line runs a report at 09:00 on weekdays only?', options: ['9 0 * * 1-5 /opt/report.sh', '0 9 1-5 * * /opt/report.sh', '0 9 * * 1-5 /opt/report.sh', '0 9 * 1-5 * /opt/report.sh'], answer: 2, why: 'Minute 0, hour 9, any day, any month, weekdays 1–5. The others put the numbers in the wrong fields.' },
    { q: 'Your script runs fine in the terminal but does nothing from cron. What is the most likely cause?', options: ['cron uses a different, smaller environment, so a short name or path isn’t found', 'cron only runs on Sundays', 'cron needs a reboot after every edit', 'Scripts can’t run from cron'], answer: 0, why: 'cron runs <code>/bin/sh</code> with few variables. Use full paths and save the output to a file to see errors.' },
    { q: 'A laptop is off at 02:30, when the backup should run. Which setup runs the backup once it is back on?', options: ['A crontab line 30 2 * * *', '@hourly in crontab', 'A timer with no options', 'A timer with Persistent=true'], answer: 3, why: 'With <code>Persistent=true</code>, a timer that missed its time while the machine was off runs as soon as it is active again.' },
  ],
  recap: 'A <b>crontab</b> line is five time fields (<b>minute hour day month weekday</b>) and a command. <b>systemd timers</b> do the same job with logs in the journal and catch-up runs via <b>Persistent=true</b>.',
  sources: [
    { label: 'man7.org: crontab(5), the crontab format (cronie)', url: 'https://man7.org/linux/man-pages/man5/crontab.5.html' },
    { label: 'man7.org: crontab(1), crontab -e and -l', url: 'https://man7.org/linux/man-pages/man1/crontab.1.html' },
    { label: 'Debian manpages: crontab(5), cron’s environment', url: 'https://manpages.debian.org/bookworm/cron/crontab.5.en.html' },
    { label: 'man7.org: systemd.timer(5)', url: 'https://man7.org/linux/man-pages/man5/systemd.timer.5.html' },
    { label: 'man7.org: systemd.time(7), calendar events', url: 'https://man7.org/linux/man-pages/man7/systemd.time.7.html' },
  ],
};
