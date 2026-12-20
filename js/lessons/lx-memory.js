import { svg, at, C, flow, pill, txt, nimbus, cross, chip, person, esc } from '../art.js';
import { terminal, robot, stopwatch, stat, gauge } from '../art2.js';
import { tx, widget, good, bad, note } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
/** Keep runs of spaces in terminal output (SVG would collapse them). */
const nb = (s) => s.replace(/ /g, ' ');

/** Kitchen worktop, w wide, ~ 26 tall, origin top-left of the top surface. */
const worktop = (w) => `<rect x="0" y="0" width="${w}" height="12" rx="4" fill="#E9D3B0"/><rect x="6" y="12" width="${w - 12}" height="70" rx="6" fill="${C.steel2}"/>
  ${[0, 1, 2].map((i) => `<rect x="${14 + i * ((w - 28) / 3)}" y="20" width="${(w - 28) / 3 - 8}" height="54" rx="5" fill="${C.steel}"/><rect x="${14 + i * ((w - 28) / 3) + ((w - 28) / 3 - 8) / 2 - 10}" y="28" width="20" height="5" rx="2.5" fill="#9FB2FF"/>`).join('')}`;
/** A cooking pot (a running program), ~40 x 30. */
const pot = (c = C.coral) => `<rect x="2" y="8" width="36" height="22" rx="7" fill="${c}"/><rect x="0" y="5" width="40" height="6" rx="3" fill="${c}"/><rect x="-6" y="12" width="8" height="4" rx="2" fill="${C.ink2}"/><rect x="38" y="12" width="8" height="4" rx="2" fill="${C.ink2}"/><path d="M12 0 q3 -6 0 -10 M20 0 q3 -6 0 -10 M28 0 q3 -6 0 -10" stroke="#C9D3F5" stroke-width="2" fill="none" stroke-linecap="round" class="blink"/>`;
/** A jar (a cached file), ~18 x 26. */
const jar = (c = C.lilac) => `<rect x="3" y="0" width="12" height="5" rx="2" fill="${C.ink2}"/><rect x="0" y="4" width="18" height="22" rx="5" fill="${c}"/><rect x="4" y="10" width="10" height="8" rx="2" fill="#fff" opacity=".8"/>`;
/** A disk drive, ~64 x 44. */
const disk = (c = C.steel2) => `<rect width="64" height="44" rx="9" fill="${c}"/><circle cx="24" cy="22" r="14" fill="${C.steel3}"/><circle cx="24" cy="22" r="4" fill="#C9D3F5"/><path d="M24 22 L44 34" stroke="#C9D3F5" stroke-width="2.4" stroke-linecap="round"/><circle cx="54" cy="10" r="3" fill="${C.mint}" class="blink"/>`;

/** One horizontal stacked bar. segs: [value, colour, label]. */
function stack(x, y, w, h, total, segs, { d = 0, size = 10.5 } = {}) {
  let cx = x, s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>`;
  segs.forEach(([v, c, l], i) => {
    const sw = (v / total) * w;
    if (sw < 0.5) return;
    s += `<rect x="${cx.toFixed(1)}" y="${y}" width="${sw.toFixed(1)}" height="${h}" rx="${Math.min(10, sw / 2).toFixed(1)}" fill="${c}" class="grow-x" style="--d:${(d + i * 0.2).toFixed(2)}s"/>`;
    if (l && sw > l.length * size * 0.58 + 8) s += tx(cx + sw / 2, y + h / 2 + size * 0.36, l, { size, color: '#fff', weight: 800 });
    cx += sw;
  });
  return s;
}

// Example machine for the widget: 8 GiB RAM, 2 GiB swap.
const RAM = 8, SWAP = 2, CACHE_WANT = 5;
const PROGS = [['web', 1.2], ['db', 2.4], ['cron', 0.8], ['queue', 1.6], ['report', 2.2], ['backup', 1.4]];

export default {
  id: 'lx-memory',
  title: 'Memory, swap and the OOM killer',
  steps: [
    {
      tag: 'Story',
      title: 'A busy kitchen counter',
      body: `<p>Think of <b>[[RAM|ram]]</b> as a kitchen counter. Every dish being cooked (every running program) needs counter space. Spare space holds jars of ingredients used recently, so they are close at hand: that is the <b>[[cache|page-cache]]</b>.</p>
             <p>When the counter is full, things go down to the storeroom: <b>[[swap|swap]]</b>, on the disk. If even that is full, someone’s dish gets thrown out.</p>`,
      key: 'RAM = counter, cache = handy jars, swap = slow storeroom.',
      scene: () => svg(`
        ${at(20, 128, worktop(320), { anim: 'rise' })}
        ${[[34, C.coral], [92, C.sky], [150, C.mint]].map(([x, c], i) => at(x, 98, pot(c), { d: .3 + i * .15 })).join('')}
        ${[0, 1, 2, 3].map((i) => at(206 + i * 24, 102, jar([C.lilac, C.pink, C.sun, C.lilac][i]), { d: .8 + i * .08 })).join('')}
        ${at(314, 72, person({ color: C.sky }), { s: .85, d: .2 })}
        ${pill(96, 62, 'programs cooking', { bg: C.coral, size: 10, d: .6 })}${pill(248, 62, 'cache: handy jars', { bg: C.lilac, size: 10, d: 1 })}
        ${pill(180, 30, 'the counter = RAM', { bg: C.ink, size: 11, d: .1 })}
        ${at(24, 222, disk(), { s: .62, d: 1.2 })}${pill(150, 236, 'storeroom = swap (disk)', { bg: C.steel3, size: 10, d: 1.3 })}
      `, { label: 'A kitchen counter is RAM: pots are running programs, jars are cached files, and a storeroom disk below is swap' }),
    },
    {
      tag: 'Big idea',
      title: 'Reading free -h',
      body: `<p><code>free -h</code> shows memory in friendly units (<code>Gi</code> = gibibytes).</p>
             <ul><li><b>used</b>: taken by programs and the kernel.</li><li><b>free</b>: not used for anything at all.</li><li><b>buff/cache</b>: file data kept in RAM for speed.</li><li><b>available</b>: an estimate of how much new programs can get without swapping.</li></ul>`,
      key: 'Read “available”, not “free”.',
      scene: () => svg(`
        ${at(80, 12, terminal(['$ free -h'], { w: 200, h: 46, title: 'example', size: 11, cursor: false }))}
        ${stat(14, 74, '7.7Gi', 'total', { color: C.steel3, d: .3, w: 106 })}${stat(127, 74, '2.1Gi', 'used', { color: C.coral, d: .4, w: 106 })}${stat(240, 74, '0.4Gi', 'free', { color: C.muted, d: .5, w: 106 })}
        ${stat(40, 150, '5.2Gi', 'buff/cache', { color: C.lilac, d: .7, w: 130 })}
        <rect x="186" y="146" width="138" height="70" rx="19" fill="none" stroke="${C.mint}" stroke-width="3" class="throb" data-flat=""/>
        ${stat(190, 150, '5.4Gi', 'available', { color: C.mint, d: .8, w: 130 })}
        ${pill(255, 238, 'look here first', { bg: C.mint, size: 10.5, d: 1.1 })}
        ${pill(105, 238, 'only 0.4Gi free? that’s fine', { bg: C.ink, size: 10, d: 1.2 })}
      `, { label: 'Example free -h numbers: total 7.7 Gi, used 2.1 Gi, free 0.4 Gi, buff/cache 5.2 Gi, available 5.4 Gi, with available highlighted' }),
    },
    {
      tag: 'Fact',
      title: 'Cache is borrowed, not lost',
      body: `<p>Linux keeps recently read files in spare RAM (the <b>page cache</b>), so reading them again is fast. Empty RAM would be wasted.</p>
             <p>When a program needs memory, the kernel can drop clean cache and hand the space over. That is why <b>available</b> is much bigger than <b>free</b>.</p>`,
      key: 'Low “free” is normal. Low “available” is the warning sign.',
      scene: () => svg(`
        ${at(20, 26, chip(), { s: 1.1, d: .1 })}${txt(70, 52, 'RAM', { size: 15, head: true, anchor: 'start', d: .2 })}
        ${stack(20, 76, 320, 40, 8, [[2.4, C.coral, 'programs'], [5.2, C.lilac, 'page cache'], [0.4, C.mint, '']], { d: .3 })}
        <path d="M132 128 v8 H336 v-8" stroke="${C.mint}" stroke-width="2.4" fill="none" stroke-linecap="round" class="fadein" style="--d:1s"/>
        ${pill(234, 150, 'available ≈ free + cache it can drop', { bg: C.mint, size: 10, d: 1.1 })}
        ${pill(331, 62, 'free', { bg: C.mint, size: 9.5, d: .9 })}
        ${stack(20, 186, 320, 40, 8, [[4.6, C.coral, 'programs grow'], [3.0, C.lilac, 'cache shrinks'], [0.4, C.mint, '']], { d: 1.4 })}
        ${flow('M90 176 L 170 176', { color: C.coral, dur: 1, dots: 2, delay: 1.6 })}
        ${pill(64, 240, 'later', { bg: C.ink, size: 10, d: 1.6 })}
      `, { label: 'A RAM bar mostly filled with page cache; later, programs grow and the cache shrinks to make room' }),
    },
    {
      tag: 'Try it',
      title: 'Fill the counter',
      body: `<p>An example server with <b>8 GiB RAM</b> and <b>2 GiB swap</b>. Start more programs and watch the cache give way, then swap fill up, then the OOM killer step in.</p>`,
      key: 'Cache shrinks first, then swap fills, then a process is killed.',
      mount(el) {
        let n = 2;
        const paint = widget(el, {
          view: '0 0 360 206', label: 'RAM and swap bars change as more programs start on an 8 GiB server',
          controls: `<div class="w-ctrl"><label for="mm-n" style="white-space:nowrap">Programs</label><input id="mm-n" type="range" min="0" max="6" step="1" value="2"/><b id="mm-v">2</b></div>`,
        }, (sv, ro) => {
          const run = PROGS.slice(0, n).map(([name, gb]) => ({ name, gb, dead: false }));
          let apps = run.reduce((a, p) => a + p.gb, 0);
          let swap = Math.max(0, apps - (RAM - 0.5));
          let victim = null;
          if (swap > SWAP) { victim = run.reduce((m, p) => (p.gb > m.gb ? p : m)); victim.dead = true; apps -= victim.gb; swap = Math.max(0, apps - (RAM - 0.5)); }
          const inRam = Math.min(apps, RAM - 0.5);
          const cache = Math.max(0.3, Math.min(CACHE_WANT, RAM - inRam - 0.2));
          const free = Math.max(0, RAM - inRam - cache);
          const avail = free + cache - 0.2;
          let s = `${tx(20, 22, 'RAM · 8 GiB', { size: 12, anchor: 'start', weight: 800 })}${tx(340, 22, 'example server', { size: 10.5, anchor: 'end', color: C.muted })}`;
          s += stack(20, 32, 320, 36, RAM, [[inRam, C.coral, 'programs'], [cache, C.lilac, 'cache'], [free, C.mint, 'free']]).replace(/class="grow-x"/g, '');
          s += `${tx(20, 92, 'swap · 2 GiB on disk', { size: 11.5, anchor: 'start', weight: 800 })}`;
          s += stack(20, 100, 80, 26, SWAP, [[Math.min(swap, SWAP), C.sun, '']]).replace(/class="grow-x"/g, '');
          s += `<g transform="translate(112 96) scale(.62)">${disk()}</g>`;
          s += tx(160, 118, swap > 0.01 ? `${swap.toFixed(1)} GiB swapped out: slower` : 'not in use', { size: 11, anchor: 'start', color: swap > 0.01 ? '#9A6700' : C.muted });
          PROGS.forEach(([name, gb], i) => {
            const p = run[i]; const x = 20 + i * 54;
            if (!p) { s += `<rect x="${x}" y="146" width="48" height="44" rx="10" fill="none" stroke="#C9CFEA" stroke-width="1.5" stroke-dasharray="4 3"/>`; return; }
            s += `<g ${p.dead ? 'opacity=".55"' : ''}><rect x="${x}" y="146" width="48" height="44" rx="10" fill="${p.dead ? C.coral2 : '#fff'}" stroke="${p.dead ? C.coral : C.sky}" stroke-width="1.8"/>
              <text x="${x + 24}" y="164" text-anchor="middle" font-size="10.5" font-weight="800" fill="${C.ink}" ${MONO}>${esc(name)}</text>
              ${tx(x + 24, 181, `${gb} GiB`, { size: 10.5, color: C.muted })}</g>`;
            if (p.dead) s += `<g transform="translate(${x + 32} 136)">${cross()}</g>`;
          });
          sv.innerHTML = s;
          el.querySelector('#mm-v').textContent = n;
          ro.innerHTML = victim ? bad(`Out of memory: OOM killer sent SIGKILL to “${victim.name}” (the biggest)`)
            : swap > 0.01 ? bad(`RAM full: ${swap.toFixed(1)} GiB moved to swap, things slow down`)
            : cache < CACHE_WANT - 0.05 ? good(`available ≈ ${avail.toFixed(1)} GiB`) + note('cache gave way to programs')
            : good(`available ≈ ${avail.toFixed(1)} GiB`) + note('plenty of room for cache');
        });
        el.querySelector('#mm-n').oninput = (e) => { n = +e.target.value; paint(); };
      },
    },
    {
      tag: 'Big idea',
      title: 'Swap: the storeroom',
      body: `<p><b>Swap</b> is disk space (a partition or a file) where the kernel can park memory pages that haven’t been used lately, to free RAM for active work.</p>
             <p>Disk is far slower than RAM, so a server that swaps a lot feels sluggish. <code>swapon --show</code> lists swap areas. The <code>vm.swappiness</code> setting (0–200, default 60) tunes how readily Linux swaps.</p>`,
      key: 'Swap buys time, not speed.',
      scene: () => svg(`
        ${at(26, 40, chip(), { s: 1.6, d: .1 })}${pill(55, 116, 'RAM: fast', { bg: C.sky, size: 10.5, d: .3 })}
        ${at(262, 44, disk(), { s: 1.15, d: .2 })}${pill(298, 116, 'swap: slow', { bg: C.steel3, size: 10.5, d: .4 })}
        ${flow('M90 58 C 150 30, 210 30, 258 58', { color: C.sun, dur: 2.6, dots: 2, delay: .6 })}${txt(174, 28, 'idle pages out', { size: 10.5, color: C.muted, d: .7 })}
        ${flow('M258 82 C 210 108, 150 108, 90 82', { color: C.lilac, dur: 2.6, dots: 1, delay: 1 })}${txt(174, 118, 'needed again: back in', { size: 10.5, color: C.muted, d: 1.1 })}
        ${at(160, 50, stopwatch(), { s: .85, d: .9 })}
        ${at(20, 150, terminal(['$ swapon --show', [nb('NAME      TYPE SIZE USED PRIO'), '#A9B2E6'], [nb('/swap.img file   2G 256M   -2'), '#FFD98A']], { w: 320, h: 86, title: 'example', size: 10.5, cursor: false }), { d: 1.2, anim: 'rise' })}
      `, { label: 'Idle memory pages move from fast RAM to a slow disk swap file and back when needed; swapon --show lists a 2G swap file' }),
    },
    {
      tag: 'Big idea',
      title: 'The OOM killer',
      body: `<p>If RAM and swap are both full and the kernel can’t free anything, it is <b>out of memory</b> (OOM). The <b>[[OOM killer|oom-killer]]</b> scores each process, mostly by how much memory it uses, and kills the top one with <code>SIGKILL</code>.</p>
             <p>The machine survives. That one program is gone, with no chance to clean up.</p>`,
      key: 'Out of memory → the kernel kills the biggest offender.',
      scene: () => svg(`
        ${at(20, 50, robot({ color: C.lilac, mood: 'think' }), { s: 1.1, d: .1 })}${pill(46, 132, 'kernel', { bg: C.lilac, size: 10.5, d: .3 })}
        ${[['web', 140, C.sky], ['db', 640, C.coral], ['cron', 60, C.mint], ['queue', 260, C.sun]].map(([n, sc, c], i) => `
          ${tx(112, 64 + i * 32, n, { size: 11, anchor: 'start', weight: 800 })}
          <rect x="160" y="${52 + i * 32}" width="160" height="16" rx="8" fill="#fff" stroke="#DCE2F5"/>
          <rect x="160" y="${52 + i * 32}" width="${(sc / 700) * 160}" height="16" rx="8" fill="${c}" class="grow-x" style="--d:${(.3 + i * .15).toFixed(2)}s"/>
          ${tx(326, 65 + i * 32, String(sc), { size: 10.5, anchor: 'start', color: C.ink2 })}`).join('')}
        ${at(290, 73, cross(), { d: 1.2 })}
        ${txt(240, 34, 'badness score (example)', { size: 10.5, color: C.muted, d: .2 })}
        ${at(10, 190, terminal([['Out of memory: Killed process 4121 (db) …', '#FF9C8A']], { w: 340, h: 46, title: 'kernel log', size: 10.5, cursor: false }), { d: 1.4, anim: 'rise' })}
      `, { label: 'The kernel compares example badness scores; db has the highest and is killed, and the kernel log says Out of memory: Killed process' }),
    },
    {
      tag: 'Careful',
      title: 'A process vanished? Check the kernel log',
      body: `<p>An OOM kill leaves no error in the app’s own log. The shell just prints <code>Killed</code>. Look in the kernel’s log: <code>journalctl -k | grep -i 'killed process'</code>. The [[exit code|exit-code]] is <b>137</b> (128 + 9, the number of <code>SIGKILL</code>).</p>
             <p>Fix the cause: a memory leak, too many workers, or too little RAM. Setting <code>oom_score_adj</code> to −1000 protects a process, but then something else gets killed.</p>`,
      key: 'Exit 137 + “Killed process” in the kernel log = OOM kill.',
      scene: () => svg(`
        ${at(12, 10, terminal(['$ python3 report.py', ['Killed', '#FF9C8A'], '$ echo $?', ['137', '#FFD98A'], "$ journalctl -k | grep -i 'killed process'", ['… Out of memory: Killed process 5310 (python3)', '#FF9C8A']], { w: 336, h: 136, title: 'investigating', size: 10, cursor: false }))}
        ${stat(22, 162, '137', 'exit code', { color: C.coral, d: .9, w: 96 })}
        ${txt(134, 200, '=', { size: 20, color: C.ink2, d: 1 })}
        ${stat(150, 162, '128', 'killed by signal', { color: C.steel3, d: 1.1, w: 96 })}
        ${txt(262, 200, '+', { size: 20, color: C.ink2, d: 1.2 })}
        ${stat(276, 162, '9', 'SIGKILL', { color: C.lilac, d: 1.3, w: 70 })}
      `, { label: 'A script is Killed with exit code 137 and the kernel log shows Killed process python3; the exit code 137 equals 128 plus signal 9, SIGKILL' }),
    },
    {
      tag: 'Recap',
      title: 'Counter, jars, storeroom',
      body: `<ul><li><code>free -h</code>: trust <b>available</b>.</li><li>The <b>page cache</b> uses spare RAM and gives it back.</li><li><b>Swap</b> is slow overflow on disk.</li><li>Out of both → the <b>OOM killer</b> sends <code>SIGKILL</code>.</li></ul>`,
      scene: () => svg(`
        ${at(30, 60, gauge(0.3, { label: 'RAM used' }), { s: 1.3, d: .1 })}
        ${at(144, 60, gauge(0.05, { label: 'swap used' }), { s: 1.3, d: .3 })}
        ${at(266, 56, nimbus(), { s: .9, anim: 'float', d: .5 })}
        ${stack(20, 160, 320, 34, 8, [[2.4, C.coral, 'programs'], [5.2, C.lilac, 'page cache'], [0.4, C.mint, '']], { d: .6 })}
        ${pill(180, 222, 'healthy: lots available, swap quiet', { bg: C.mint, size: 10.5, d: 1.2 })}
      `, { label: 'Recap: a healthy server with low RAM pressure, quiet swap and plenty of page cache' }),
    },
  ],
  quiz: [
    { q: 'free -h shows free 0.3Gi but available 5.1Gi. Is the server short of memory?', options: ['Yes, add RAM now', 'No: most of the RAM is cache that can be given back', 'Yes, swap is broken', 'It can’t be told from free'], answer: 1, why: 'Low free is normal. available counts the [[page cache|page-cache]] the kernel can drop.' },
    { q: 'Why does Linux fill spare RAM with file data?', options: ['To hide memory from users', 'Because of a memory leak', 'So reading those files again is fast', 'To make swap bigger'], answer: 2, why: 'Unused RAM does nothing. Cached files load quickly and the space is handed back when needed.' },
    { q: 'A server starts using a lot of swap. What will you notice first?', options: ['Things get slower', 'Disk space grows', 'The CPU gets faster', 'Nothing at all'], answer: 0, why: '[[Swap|swap]] lives on disk, which is far slower than RAM.' },
    { q: 'A database disappeared at 3 a.m. The kernel log says “Out of memory: Killed process … (db)”. What happened?', options: ['Someone ran rm on it', 'Cron stopped it', 'It finished normally', 'The OOM killer sent it SIGKILL'], answer: 3, why: 'With RAM and swap exhausted, the [[OOM killer|oom-killer]] picked the process with the highest score.' },
  ],
  recap: 'Read <b>available</b> in <code>free -h</code>: the <b>page cache</b> borrows spare RAM and gives it back. <b>Swap</b> is slow overflow on disk, and when both run out the <b>OOM killer</b> ends the biggest process with <code>SIGKILL</code>.',
  sources: [
    { label: 'man7.org: free(1), what each column means', url: 'https://man7.org/linux/man-pages/man1/free.1.html' },
    { label: 'man7.org: proc_meminfo(5), MemAvailable, Cached, Swap', url: 'https://man7.org/linux/man-pages/man5/proc_meminfo.5.html' },
    { label: 'man7.org: proc_pid_oom_score_adj(5), how the OOM killer scores tasks', url: 'https://man7.org/linux/man-pages/man5/proc_pid_oom_score_adj.5.html' },
    { label: 'kernel.org: sysctl vm settings (swappiness)', url: 'https://www.kernel.org/doc/html/latest/admin-guide/sysctl/vm.html' },
    { label: 'Linux kernel source: mm/oom_kill.c (SIGKILL and the log line)', url: 'https://git.kernel.org/pub/scm/linux/kernel/git/torvalds/linux.git/tree/mm/oom_kill.c' },
  ],
};
