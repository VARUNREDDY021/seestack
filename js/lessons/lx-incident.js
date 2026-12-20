import { svg, at, C, server, person, check, cross, warn, clock, boxPkg, flow, pill, txt, bubble, nimbus, ground, esc } from '../art.js';
import { terminal, gauge, bell, doc, folder, robot, pipeline } from '../art2.js';
import { card, area, tx, code, versus, widget, good, bad, note, F } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
// SVG collapses runs of spaces, so keep column gaps with no-break spaces.
const pre = (l) => (Array.isArray(l) ? [pre(l[0]), l[1]] : l.replace(/ {2,}/g, (m) => '\u00A0'.repeat(m.length)));

// A storeroom shelf packed with boxes, ~124 x 150.
const shelf = () => `<rect x="0" y="0" width="8" height="150" rx="3" fill="${C.steel2}"/><rect x="116" y="0" width="8" height="150" rx="3" fill="${C.steel2}"/>
  ${[0, 1, 2].map((r) => `<rect x="0" y="${44 + r * 50}" width="124" height="7" rx="3" fill="${C.steel3}"/>${[0, 1, 2, 3].map((k) => `<g transform="translate(${10 + k * 26} ${15 + r * 50}) scale(.95)">${boxPkg(['#E8B77A', '#D9A066', '#EFC58F', '#DDAA70'][(r + k) % 4])}</g>`).join('')}`).join('')}`;

// A horizontal stacked bar of folders. parts: [[name, size, colour]]. Returns the x-range of the highlighted part.
function stack(x, y, w, parts, { d = 0, h = 30 } = {}) {
  const total = parts.reduce((a, p) => a + p[1], 0);
  let cx = x, o = '', hi = null;
  parts.forEach(([n, v, c], i) => {
    const pw = (v / total) * w;
    if (c === C.coral) hi = [cx, cx + pw];
    o += `<rect x="${cx.toFixed(1)}" y="${y}" width="${Math.max(2, pw - 2).toFixed(1)}" height="${h}" rx="7" fill="${c}"/>`;
    if (pw > 44) o += `<text x="${(cx + pw / 2).toFixed(1)}" y="${y + h / 2 + 4}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff" ${MONO}>${esc(n)}</text>`;
    cx += pw;
  });
  return { svg: `<g class="rise" style="--d:${d}s">${o}</g>`, hi };
}

// ----- the investigation game -----
const STAGES = [
  {
    ask: 'Pager: “/ is at 100%”. Your first move?',
    use: 100,
    opts: [
      ['df -h', 'ok', 'Confirmed: / is 40G, all used, 0 free.', 1],
      ['sudo reboot', 'bad', 'A reboot deletes no files. / stays full, and you lose the clues.'],
      ['sudo rm -rf /var/log', 'bad', 'Never delete blindly. Logs are evidence, and some services need those folders.'],
    ],
    out: ['$ df -h', 'Filesystem  Size Used Avail Use%', ['/dev/sda1    40G  40G     0 100%', '#FF8F7D'], '/dev/sdb1   200G  61G  139G  31%'],
  },
  {
    ask: 'Which top-level folder holds the space?',
    use: 100,
    opts: [
      ['sudo du -xh --max-depth=1 / | sort -h', 'ok', '/var holds 31G of the 40G. Look inside it.', 2],
      ['ls -lh /', 'bad', 'ls shows each folder’s own entry (about 4.0K), not what’s inside it.'],
      ['sudo find / -name "*.log" -delete', 'bad', 'That deletes every log on the machine, including ones you need.'],
    ],
    out: ['$ sudo du -xh --max-depth=1 / | sort -h', '2.0G  /home', '5.5G  /usr', ['31G   /var', '#FF8F7D'], '40G   /'],
  },
  {
    ask: '/var is 31G. Find the biggest things in it.',
    use: 100,
    opts: [
      ['sudo du -xah /var | sort -h | tail -4', 'ok', 'One file: app.log is 28G. Found it.', 3],
      ['cat /var/log/app/app.log', 'bad', 'Printing 28 GB to the screen takes ages and tells you nothing.'],
      ['sudo du -sh /home', 'bad', '/home is only 2.0G. Follow the biggest number.'],
    ],
    out: ['$ sudo du -xah /var | sort -h | tail -4', ['28G   /var/log/app/app.log', '#FF8F7D'], '28G   /var/log/app', '29G   /var/log', '31G   /var'],
  },
  {
    ask: 'app.log is 28G and the app is still writing to it. Now?',
    use: 100,
    opts: [
      ['sudo rm /var/log/app/app.log', 'trap', 'Deleted. Let’s check that the space came back…', 4],
      ['sudo truncate -s 0 /var/log/app/app.log', 'ok', 'Emptied in place. The app keeps writing to the same file, and the space is back.', 6],
      ['sudo gzip /var/log/app/app.log', 'bad', 'gzip writes a new .gz file first, and there is no free space to write it.'],
    ],
    out: ['$ ls -lh /var/log/app/', 'total 28G', ['-rw-r----- 1 app app 28G app.log', '#FF8F7D']],
  },
  {
    ask: 'The file is gone, but df still says 100%! Why?',
    use: 100,
    opts: [
      ['sudo lsof +L1', 'ok', 'Found it: java (PID 2211) still holds the deleted file open.', 5],
      ['sudo rm /var/log/app/app.log', 'bad', '“No such file”: its name is already gone.'],
      ['sudo du -xh --max-depth=1 /', 'bad', 'du only counts files that still have a name. This one has none.'],
    ],
    out: ['$ df -h /', 'Filesystem  Size Used Avail Use%', ['/dev/sda1    40G  40G     0 100%', '#FF8F7D'], ['  …the space did not come back', '#FFC23D']],
  },
  {
    ask: 'java (PID 2211) holds the deleted 28G file. Free it.',
    use: 100,
    opts: [
      ['sudo systemctl restart myapp', 'ok', 'The app closes the old file and opens a fresh one. Space is back.', 6],
      ['sudo kill -9 2211', 'bad', 'It frees the space, but kills the app in the middle of its work. Restart it cleanly.'],
      ['wait and hope', 'bad', 'The space stays taken until the app closes the file.'],
    ],
    out: ['$ sudo lsof +L1   (some columns hidden)', 'COMMAND  PID   FD  NLINK  SIZE', ['java     2211  3w  0      28G', '#FF8F7D'], ['/var/log/app/app.log (deleted)', '#FF8F7D']],
  },
  {
    ask: 'Fixed! Next: make sure it never happens again.',
    use: 30,
    opts: [],
    out: ['$ df -h /', 'Filesystem  Size Used Avail Use%', ['/dev/sda1    40G  12G   28G  30%', '#5BE3B5']],
  },
];

function game(el) {
  let s = 0, last = '', tries = 0, ticked = [];
  const paint = widget(el, {
    view: '0 0 360 168', label: 'A disk-full investigation: pick the next command and see its output',
    controls: '<div class="w-row" data-opts></div>',
  }, (sv, ro) => {
    const st = STAGES[s], done = s === STAGES.length - 1;
    const lines = st.out.map((l) => (Array.isArray(l) ? pre(l) : [pre(l), '#DCE2FF']));
    sv.innerHTML = `${tx(10, 16, done ? 'Solved' : `Step ${s + 1} of 6`, { size: 10.5, anchor: 'start', color: C.muted })}${tx(10, 34, st.ask, { size: 12.5, anchor: 'start', weight: 800 })}
      <rect x="10" y="44" width="262" height="${Math.max(78, 26 + lines.length * 17)}" rx="12" fill="#161A36"/>
      ${lines.map(([t, c], i) => `<text x="20" y="${64 + i * 17}" font-size="10.5" font-weight="600" fill="${t.startsWith('$ ') ? '#F4F6FF' : c}" ${MONO}>${t.startsWith('$ ') ? `<tspan fill="#5BE3B5" font-weight="800">$</tspan> ${esc(t.slice(2))}` : esc(t)}</text>`).join('')}
      <g transform="translate(283 52)">${gauge(st.use / 100, { label: `/ ${st.use}%` })}</g>
      ${tx(318, 136, done ? 'healthy' : 'full', { size: 11, color: done ? '#0B7A60' : '#B5321E', weight: 800 })}
      <g transform="translate(286 144)">${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${i * 12 + 4}" cy="6" r="4" fill="${i < Math.min(s, 6) ? C.mint : '#DCE2F5'}"/>`).join('')}</g>`;
    ro.innerHTML = last || note('Tap a command to run it.');
    const box = el.querySelector('[data-opts]');
    box.innerHTML = done ? `<button class="w-pill" data-again>↺ Play again (try the rm path?)</button>`
      : st.opts.map(([c], i) => `<button class="w-pill" data-o="${i}" aria-pressed="${ticked.includes(i)}" style="font-family:ui-monospace,Menlo,monospace;font-size:12px">${esc(c)}</button>`).join('');
  });
  el.onclick = (e) => {
    if (e.target.closest('[data-again]')) { s = 0; last = ''; tries = 0; ticked = []; paint(); return; }
    const b = e.target.closest('[data-o]'); if (!b) return;
    const [, kind, msg, next] = STAGES[s].opts[+b.dataset.o];
    if (kind === 'bad') { tries++; ticked = [...ticked, +b.dataset.o]; last = bad(msg); paint(); return; }
    last = kind === 'trap' ? note(msg) : good(msg);
    s = next; ticked = []; paint();
  };
  return () => { el.onclick = null; };
}

export default {
  id: 'lx-incident',
  title: 'Real incident: the disk is full',
  steps: [
    {
      tag: 'Story',
      title: '3 a.m.: the storeroom is full',
      body: `<p>A shop’s storeroom is packed to the ceiling. A delivery arrives and there is nowhere to put it, so the shop stops.</p>
             <p>Your server just did the same. The pager rings: <b>the root disk is 100% full</b>. Apps fail with <code>No space left on device</code>. You are [[on call|on-call]]. Let’s investigate calmly, one clue at a time.</p>`,
      key: 'A full disk stops apps that need to write. Investigate, don’t guess.',
      scene: () => svg(`${ground()}
        ${at(18, 76, shelf(), { anim: 'rise' })}
        ${at(40, 16, boxPkg(), { s: 1.1, d: .6, anim: 'float' })}${at(64, 12, cross(), { s: .8, d: .9 })}
        ${pill(124, 34, 'no room left', { bg: C.coral, size: 10, d: .7 })}
                ${at(276, 146, server({ led: C.coral }), { s: 1.25, d: .3 })}
        ${at(256, 74, gauge(1, { label: '/ at 100%' }), { s: 1.15, d: .5 })}
        ${at(204, 166, person({ color: C.sky }), { s: 1.05, d: .8 })}
        ${at(318, 24, bell({ color: C.sun }), { s: 1, d: 1.1 })}
        ${bubble(184, 16, ['No space left', 'on device'], { w: 112, d: 1.3, tail: 'br' })}
      `, { label: 'A storeroom shelf packed with boxes next to a server whose disk gauge reads 100 percent while a pager rings' }),
    },
    {
      tag: 'Big idea',
      title: 'Clue 1: df shows which disk',
      body: `<p><code>df -h</code> lists every mounted filesystem (a disk or part of one, formatted to hold files) with its size, used space, free space (<b>Avail</b>) and <b>Use%</b>. <code>-h</code> means human sizes like <code>40G</code>.</p>
             <p>Here <code>/</code> is full, but <code>/data</code> has plenty of room. If Use% looks fine but you still get the error, run <code>df -i</code>: you may be out of [[inodes|inode]].</p>`,
      key: '<code>df -h</code> answers: which filesystem is full?',
      scene: () => svg(`
        ${at(14, 22, terminal(['$ df -h', 'Filesystem  Size  Used Avail Use% Mounted', ['/dev/sda1    40G   40G     0 100% /', '#FF8F7D'], '/dev/sdb1   200G   61G  139G  31% /data', 'tmpfs       2.0G     0  2.0G   0% /dev/shm'].map(pre), { w: 332, h: 124, size: 10, title: 'web-01' }))}
        ${at(46, 172, gauge(1, { label: '/' }), { s: 1.05, d: 1.6 })}
        ${at(146, 172, gauge(.31, { label: '/data' }), { s: 1.05, d: 1.8 })}
        ${at(246, 172, gauge(0, { label: '/dev/shm' }), { s: 1.05, d: 2 })}
        ${pill(300, 160, 'the full one', { bg: C.coral, size: 10, d: 1.4 })}
      `, { label: 'df -h output: the root filesystem is 100 percent used, data is 31 percent and dev shm is empty, shown as three gauges' }),
    },
    {
      tag: 'Big idea',
      title: 'Clue 2: du finds where',
      body: `<p><code>du</code> adds up the space used by files in a folder. Start at the top and always follow the biggest number:</p>
             <p><code>sudo du -xh --max-depth=1 / | sort -h</code></p>
             <p><code>-x</code> stays on this one filesystem (so <code>/data</code> isn’t counted), <code>--max-depth=1</code> shows one level, and <code>sort -h</code> puts the biggest last.</p>`,
      key: 'Zoom in folder by folder until one thing stands out.',
      scene: () => {
        const a = stack(70, 34, 270, [['usr', 5.5, C.sky], ['var', 31, C.coral], ['home', 2, C.mint], ['', 1.5, C.lilac]], { d: .1 });
        const b = stack(70, 112, 270, [['log', 29, C.coral], ['lib', 1.6, C.sky], ['', .4, C.lilac]], { d: .6 });
        const c = stack(70, 190, 270, [['app.log', 28, C.coral], ['', .8, C.sky], ['', .2, C.mint]], { d: 1.1 });
        const funnel = (hi, y0, y1, d) => `<path d="M${hi[0].toFixed(1)} ${y0} L${(hi[1] - 2).toFixed(1)} ${y0} L338 ${y1} L70 ${y1}z" fill="${C.coral}" fill-opacity=".14" class="fadein" style="--d:${d}s"/>`;
        return svg(`
          ${funnel(a.hi, 64, 112, .4)}${funnel(b.hi, 142, 190, .9)}
          ${a.svg}${b.svg}${c.svg}
          ${txt(60, 54, '/', { size: 12, anchor: 'end', d: .1 })}${txt(60, 120, '/var', { size: 11, anchor: 'end', d: .6 })}${txt(60, 136, '31G', { size: 10, anchor: 'end', color: C.muted, d: .6 })}
          ${txt(60, 198, '/var/log', { size: 11, anchor: 'end', d: 1.1 })}${txt(60, 214, '29G', { size: 10, anchor: 'end', color: C.muted, d: 1.1 })}
          ${txt(340, 24, '/ is 40G, all used', { size: 10.5, anchor: 'end', color: C.muted, d: .1 })}
          ${pill(206, 238, 'one 28G file!', { bg: C.coral, size: 10.5, d: 1.5 })}
        `, { label: 'Three stacked bars zoom in: on root, var is the biggest; in var, log is biggest; in var log, one 28 gigabyte app.log fills it' });
      },
    },
    {
      tag: 'Try it',
      title: 'Run the investigation',
      body: `<p>You are on call. Pick the next command at each step and read what the server says back. Wrong moves don’t end the game, they explain why.</p>`,
      key: 'df → du → find the file → free it safely.',
      mount: game,
    },
    {
      tag: 'Big idea',
      title: 'The deleted file that still takes space',
      body: `<p>Back in the storeroom: you threw a box away, but a worker is still <b>holding</b> it. It can’t leave the room until they let go.</p>
             <p>When you <code>rm</code> a file, Linux removes its <b>name</b>. If a program still has it open, the data stays on disk until that program closes it. <code>sudo lsof +L1</code> lists these [[deleted but open files|deleted-open-file]].</p>`,
      key: 'rm removes the name. The space comes back when the last program lets go.',
      scene: () => svg(`
        ${area(14, 26, 128, 122, '/var/log/app/', { color: C.sky, d: 0 })}
        ${at(50, 58, doc({ lines: 4, accent: C.coral }), { s: 1.2, anim: 'fadein', d: .2, extra: 'opacity=".35"' })}
        ${txt(76, 136, 'app.log', { size: 11, color: C.muted, d: .3 })}<path d="M50 131 H102" stroke="${C.coral}" stroke-width="2.6" stroke-linecap="round" class="draw" style="--len:60;--d:.7s"/>
        ${pill(78, 170, 'name: gone', { bg: C.ink, size: 10.5, d: .8 })}
        <g class="rise" style="--d:.4s"><rect x="166" y="66" width="74" height="78" rx="14" fill="${C.coral}"/><path d="M178 84 h50 M178 98 h50 M178 112 h34" stroke="#fff" stroke-opacity=".55" stroke-width="5" stroke-linecap="round"/>${tx(203, 134, '28G data', { size: 10.5, color: '#fff', weight: 800 })}</g>
        ${pill(203, 170, 'data: still on disk', { bg: C.coral, size: 10.5, d: 1 })}
        ${flow('M290 104 C 270 104, 262 104, 244 104', { color: C.coral, dur: 1.1, dots: 2, delay: 1.1 })}
        ${at(284, 74, robot({ color: C.lilac, mood: 'think' }), { s: 1.05, d: .6 })}
        ${txt(309, 158, 'java, PID 2211', { size: 10.5, d: .9 })}${txt(309, 172, 'still has it open', { size: 10, color: C.muted, d: .9 })}
        ${card(40, 196, 280, 46, { title: 'sudo lsof +L1', lines: ['open files whose link count is below 1'], d: 1.3, size: 12 })}
      `, { label: 'The name app.log is crossed out in its folder, but its 28 gigabytes of data stay on disk because a java process still holds it open' }),
    },
    {
      tag: 'Careful',
      title: 'Empty the log, don’t delete it',
      body: `<p>When an app is still writing to a huge log, <b>empty it in place</b>:</p>
             <p><code>sudo truncate -s 0 /var/log/app/app.log</code></p>
             <p>The file keeps its name and the app keeps writing to it, but the space is free at once. The cleanest fix is still to restart the app so it closes the file. And keep a few lines first if you need them as evidence.</p>`,
      key: 'truncate frees space now; rm on an open file frees nothing until the app lets go.',
      scene: () => svg(versus(
        { title: 'rm app.log', color: C.coral, icon: `<g transform="translate(2 0)">${doc({ accent: C.coral })}</g><g transform="translate(26 30) scale(.8)">${cross()}</g>`, lines: ['name removed', 'app still holds it', 'df: still 100%'] },
        { title: 'truncate -s 0', color: C.mint, icon: `<g transform="translate(2 0)">${doc({ lines: 1, accent: C.mint })}</g><g transform="translate(26 30) scale(.8)">${check()}</g>`, lines: ['same file, 0 bytes', 'app keeps writing', 'df: space is back'] },
        { y: 22, h: 212 }), { label: 'Comparison: rm on an open log leaves the disk full, truncate empties it and frees the space' }),
    },
    {
      tag: 'Big idea',
      title: 'logrotate: a shelf that clears itself',
      body: `<p>[[Log rotation|log-rotation]] stops logs growing forever. <b>logrotate</b> usually runs once a day from cron or a systemd timer. Rules often live in <code>/etc/logrotate.d/</code>.</p>
             <p>This rule renames today’s log, compresses old ones, keeps <b>7</b> and deletes older. <code>maxsize</code> rotates early if a log passes 1G. <code>copytruncate</code> suits apps that keep their log open.</p>`,
      key: 'Rotate, compress, keep a few, delete the rest: automatically.',
      scene: () => svg(`
        ${code(14, 14, 168, ['/var/log/app/*.log {', '  daily', '  rotate 7', '  compress', '  maxsize 1G', '  missingok', '  copytruncate', '}'], { size: 10.5 })}
        ${at(232, 26, clock(C.ink), { s: 2.4, d: .3 })}${pill(264, 108, 'runs once a day', { bg: C.ink, size: 10.5, d: .5 })}${txt(264, 134, 'cron or a systemd timer', { size: 10, color: C.muted, d: .6 })}
        <path d="M22 214 H338" stroke="#C9D3F5" stroke-width="3" stroke-linecap="round" class="fadein" style="--d:.6s"/>
        ${[['app.log', C.sky], ['.1.gz', C.lilac], ['.2.gz', C.lilac], ['…', null], ['.7.gz', C.lilac]].map(([n, c], i) => {
          const x = 22 + i * 56;
          return n === '…' ? txt(x + 18, 202, '…', { size: 18, color: C.muted, d: .8 + i * .15 })
            : `${at(x + 3, 172, doc({ lines: 3, accent: c }), { s: .8, d: .8 + i * .15 })}${txt(x + 19, 236, n, { size: 10.5, d: .9 + i * .15 })}`;
        }).join('')}
        ${flow('M58 200 L 76 200', { color: C.lilac, dur: 1, dots: 1, delay: 1.4 })}
        ${at(300, 176, `<path d="M4 8 h28 l-3 26 a3 3 0 0 1 -3 3 h-16 a3 3 0 0 1 -3 -3z" fill="${C.ink2}"/><rect x="0" y="2" width="36" height="7" rx="3" fill="${C.steel3}"/><path d="M12 14 v16 M18 14 v16 M24 14 v16" stroke="#fff" stroke-opacity=".4" stroke-width="2" stroke-linecap="round"/>`, { d: 1.6 })}
        ${txt(318, 236, '8th: gone', { size: 10.5, color: '#B5321E', d: 1.7 })}
      `, { label: 'A logrotate rule next to a column of log files: today’s app.log, then compressed copies 1 to 7, and a bin for older ones' }),
    },
    {
      tag: 'Fact',
      title: 'Prevent the next 3 a.m. page',
      body: `<ul><li><b>Alert early</b>, for example at 80%, so you get days of warning instead of an outage.</li>
             <li><b>Rotate every log</b> an app writes.</li>
             <li><b>Cap the journal</b> with <code>SystemMaxUse=</code> in <code>journald.conf</code>.</li>
             <li>Put busy logs on <b>their own filesystem</b>, so a flood can’t fill <code>/</code>.</li></ul>`,
      key: 'Find out at 80% on a Tuesday, not 100% at 3 a.m.',
      scene: () => {
        const pts = [[0, 34], [1, 38], [2, 41], [3, 47], [4, 52], [5, 58], [6, 66], [7, 74], [8, 81], [9, 89], [10, 100]];
        const X = (i) => 40 + i * 29, Y = (v) => 214 - v * 1.7;
        const line = pts.map(([i, v], k) => `${k ? 'L' : 'M'}${X(i)} ${Y(v).toFixed(1)}`).join(' ');
        return svg(`
          <path d="M40 44 V214 H334" stroke="${C.ink2}" stroke-width="2" fill="none" stroke-linecap="round" class="fadein"/>
          ${txt(34, Y(100) + 4, '100%', { size: 10, anchor: 'end', color: C.muted })}${txt(34, Y(80) + 4, '80%', { size: 10, anchor: 'end', color: C.muted })}${txt(34, 218, '0', { size: 10, anchor: 'end', color: C.muted })}
          <path d="M40 ${Y(80)} H334" stroke="${C.sun}" stroke-width="2" stroke-dasharray="6 5" class="fadein" style="--d:.3s"/>
          <path d="M40 ${Y(100)} H334" stroke="${C.coral}" stroke-width="2" stroke-dasharray="6 5" class="fadein" style="--d:.3s"/>
          <path d="${line}" fill="none" stroke="${C.sky}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" class="draw" style="--len:420;--d:.4s"/>
          <circle cx="${X(8)}" cy="${Y(81)}" r="6" fill="${C.sun}" stroke="#fff" stroke-width="2" class="pop" style="--d:1.2s"/>
          ${at(X(8) - 14, Y(81) + 22, bell({ color: C.sun }), { s: 1, d: 1.3 })}${pill(X(8), Y(81) + 78, 'alert at 80%', { bg: C.ink, size: 10.5, d: 1.4 })}${txt(X(8), Y(81) + 100, 'days of warning', { size: 10, color: C.muted, d: 1.5 })}
          <circle cx="${X(10)}" cy="${Y(100)}" r="6" fill="${C.coral}" stroke="#fff" stroke-width="2" class="pop" style="--d:1.5s"/>
          ${pill(306, 26, 'outage', { bg: C.coral, size: 10, d: 1.6 })}
          ${txt(187, 236, 'days →', { size: 10.5, color: C.muted, d: .3 })}
          ${txt(52, 196, 'disk use', { size: 10.5, anchor: 'start', color: C.sky, d: .5 })}
        `, { label: 'A line chart of disk use climbing over days; an alert bell rings when it passes 80 percent, well before it reaches 100 percent' });
      },
    },
    {
      tag: 'Recap',
      title: 'Your disk-full playbook',
      body: `<ul><li><code>df -h</code>: which filesystem is full?</li><li><code>du -xh</code> + <code>sort -h</code>: which folder and file?</li><li><code>lsof +L1</code>: deleted files still held open.</li><li>Empty with <code>truncate</code>, or restart the app.</li><li><b>logrotate</b> and early alerts so it doesn’t come back.</li></ul>`,
      scene: () => svg(`${ground()}
        <g transform="translate(16 40)">${pipeline([{ label: 'df', state: 'ok' }, { label: 'du', state: 'ok' }, { label: 'lsof', state: 'ok' }, { label: 'free', state: 'ok' }, { label: 'rotate', state: 'run' }], { w: 328, d: .2 })}</g>
        ${at(76, 126, server({ led: C.mint }), { s: 1.2, d: 1.2 })}${at(146, 132, gauge(.3, { label: '/ at 30%' }), { s: 1.1, d: 1.3 })}
        ${at(250, 110, nimbus({ mood: 'happy' }), { s: 1.1, anim: 'float', d: 1.5 })}
      `, { label: 'Recap: five steps, df, du, lsof, free and rotate, above a healthy server at 30 percent' }),
    },
  ],
  quiz: [
    { q: 'df -h says / is 100% full, but du on every folder adds up to only 12G of 40G. What is the likely cause?', options: ['du skips files that are bigger than 10G', 'A deleted file is still held open by a program', 'The disk is faulty and reports the wrong size', 'df also counts the space used by /data'], answer: 1, why: 'du only counts files that still have a name. A [[deleted but open file|deleted-open-file]] still uses space until its program closes it. Find it with <code>lsof +L1</code>.' },
    { q: 'An app is writing to a 30G log and the disk is full. Which frees the space right now and keeps the app happy?', options: ['rm the log file', 'gzip the log file', 'truncate -s 0 the log', 'mv the log to old.log'], answer: 2, why: 'truncate empties the same file, so space is freed at once and the app keeps writing. rm and rename don’t free anything while the app holds it open; gzip needs free space to write.' },
    { q: 'Why add -x to du?', options: ['It makes du faster by skipping small files', 'It shows hidden files that du normally skips', 'It lists files in order, biggest first', 'It stays on one filesystem, so other disks aren’t counted'], answer: 3, why: 'With <code>-x</code>, a big <code>/data</code> disk mounted under <code>/</code> won’t confuse your search for what fills <code>/</code>.' },
    { q: 'A logrotate rule says daily and rotate 7. What happens on day 9?', options: ['Copies older than the 7 kept ones are deleted', 'The oldest copies are emailed to root', 'Nothing happens until the disk is full', 'All the old copies are deleted at once'], answer: 0, why: '[[Log rotation|log-rotation]] keeps a set number of old copies, here 7, and removes older ones, so logs can’t grow forever.' },
  ],
  recap: 'Work like a detective: <b>df</b> finds the full filesystem, <b>du</b> finds the folder, <b>lsof +L1</b> finds deleted files still open. Free space with <b>truncate</b> or a clean restart, then prevent it with <b>logrotate</b> and early alerts.',
  sources: [
    { label: 'man7.org: du(1)', url: 'https://man7.org/linux/man-pages/man1/du.1.html' },
    { label: 'man7.org: lsof(8) (the +L1 option)', url: 'https://man7.org/linux/man-pages/man8/lsof.8.html' },
    { label: 'man7.org: logrotate(8)', url: 'https://man7.org/linux/man-pages/man8/logrotate.8.html' },
    { label: 'Red Hat: Why is space not freed after deleting a file?', url: 'https://access.redhat.com/solutions/2316' },
    { label: 'man7.org: journald.conf(5) (SystemMaxUse=)', url: 'https://man7.org/linux/man-pages/man5/journald.conf.5.html' },
  ],
};
