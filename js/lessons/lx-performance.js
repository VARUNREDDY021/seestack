import { svg, at, C, person, crowd, server, chip, check, cross, flow, pill, txt, nimbus, ground } from '../art.js';
import { terminal, gauge, queue, router, packet } from '../art2.js';
import { card, area, tx, code, widget, sortGame, good, bad, note } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';

/** Dark panel with a monospace table: rows of cells, right-aligned at xs. */
const table = (x, y, w, title, rows, xs, { size = 11.5, d = 0 } = {}) => {
  const h = 34 + rows.length * (size + 8) + 8;
  return `<g transform="translate(${x} ${y})"><g class="rise" style="--d:${d}s"><rect width="${w}" height="${h}" rx="14" fill="${C.ink}"/>
    <text x="14" y="22" font-size="${size}" font-weight="600" fill="#8F97C9" ${MONO}>${title}</text>
    ${rows.map(([cells, col], r) => cells.map((c, k) => `<text x="${xs[k]}" y="${44 + r * (size + 8)}" text-anchor="end" font-size="${size}" font-weight="700" fill="${col}" ${MONO}>${c}</text>`).join('')).join('')}</g></g>`;
};

/** Magnifying glass, ~40 x 40. */
const lens = (c = C.ink2) => `<circle cx="16" cy="16" r="13" fill="#fff" fill-opacity=".6" stroke="${c}" stroke-width="4"/><path d="M26 26 l11 11" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M9 11 a8 8 0 0 1 6 -4" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;

/** Disk drive, ~56 x 38. */
const disk = () => `<rect width="56" height="38" rx="8" fill="${C.steel2}"/><circle cx="20" cy="19" r="12" fill="#C9D1F7"/><circle cx="20" cy="19" r="3" fill="${C.steel}"/><path d="M20 19 L42 28" stroke="${C.sun}" stroke-width="3" stroke-linecap="round"/><circle cx="47" cy="8" r="2.4" fill="${C.coral}"/>`;

/** A CPU counter with a chef working, 44 x 58. busy = someone at it. */
const counter = (busy, c = C.sky) => `<rect y="26" width="44" height="32" rx="8" fill="${c}"/><rect x="4" y="30" width="36" height="6" rx="3" fill="#fff" opacity=".45"/>${busy ? `<circle cx="22" cy="12" r="9" fill="#F3C9A8"/><path d="M12 6 a10 6 0 0 1 20 0 v-4 h-20z" fill="#fff"/><path d="M10 26 a12 10 0 0 1 24 0z" fill="#fff"/>` : `<rect x="12" y="14" width="20" height="8" rx="4" fill="#D5DCF7"/>`}`;

export default {
  id: 'lx-performance',
  title: 'Finding slowness',
  steps: [
    {
      tag: 'Story',
      title: 'The slow restaurant',
      body: `<p>Food is arriving late. Is the chef overloaded? Is there no counter space? Is the store room slow? Is the delivery road jammed? Guessing wastes time. A good manager checks each one.</p>
             <p>A slow server has the same four suspects: <b>CPU</b>, <b>memory</b>, <b>disk</b> and <b>network</b>.</p>`,
      key: 'Check every suspect before you blame one.',
      scene: () => svg(`${ground(234)}
        ${[['CPU', .92], ['memory', .45], ['disk', .7], ['network', .3]].map(([l, v], i) => `<g transform="translate(${16 + i * 86} 70)"><g class="pop" style="--d:${(.2 + i * .15).toFixed(2)}s"><rect width="78" height="96" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/><g transform="translate(4 14)">${gauge(v)}</g>${tx(39, 82, l, { size: 12, weight: 800 })}</g></g>`).join('')}
        ${at(36, 18, lens(), { s: 1, anim: 'float', d: .9 })}${pill(196, 34, 'which one is the bottleneck?', { bg: C.ink, size: 10.5, d: 1 })}
        ${at(112, 180, `<g transform="scale(1.3)">${crowd(5)}</g>`, { d: .6 })}
      `, { label: 'Four gauges for CPU, memory, disk and network, with a magnifying glass asking which one is the bottleneck' }),
    },
    {
      tag: 'Big idea',
      title: 'The USE method',
      body: `<p>Brendan Gregg’s <b>[[USE method|use-method]]</b> is a checklist: <i>for every resource, check utilization, saturation and errors.</i></p>
             <ul><li><b>Utilization</b>: how busy it is (% of time).</li><li><b>Saturation</b>: extra work it can’t take yet, usually waiting in a queue.</li><li><b>Errors</b>: how many error events.</li></ul>`,
      key: 'Busy? Queueing? Failing? For every resource.',
      scene: () => svg(`
        ${[['U', 'Utilization', 'how busy', C.sky], ['S', 'Saturation', 'how much waits', C.sun], ['E', 'Errors', 'what fails', C.coral]].map(([L, t, s, c], i) => `<g transform="translate(${12 + i * 114} 18)"><g class="rise" style="--d:${(.1 + i * .2).toFixed(1)}s"><rect width="108" height="224" rx="18" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/><rect width="108" height="8" rx="4" fill="${c}"/>
          <circle cx="54" cy="52" r="28" fill="${c}"/>${tx(54, 63, L, { size: 30, color: '#fff', weight: 800 })}
          ${tx(54, 104, t, { size: 13, weight: 800 })}${tx(54, 121, s, { size: 10.5, color: C.muted })}</g></g>`).join('')}
        ${at(32, 160, gauge(.8), { s: .95, d: .6 })}
        ${at(141, 168, queue({ n: 4, k: 3, color: C.sun }), { s: .82, d: .8 })}
        ${at(246, 160, `<g transform="translate(14 0) scale(1.4)">${cross()}</g>`, { d: 1 })}
      `, { label: 'Three cards: U for utilization shown as a gauge, S for saturation shown as a queue, E for errors shown as a cross' }),
    },
    {
      tag: 'Big idea',
      title: 'Load average: the first clue',
      body: `<p><code>uptime</code> and <code>top</code> show three <b>[[load averages|load-average]]</b>: tasks running or waiting to run. On Linux they also count tasks stuck waiting for disk. The 1, 5 and 15 are constants in a formula, not exact windows.</p>
             <p>Compare with your CPU count (<code>nproc</code>). Higher than the CPU count <i>might</i> mean trouble. Reading them left to right tells you if load is rising or falling.</p>`,
      key: 'Load above CPU count is a hint, not a diagnosis.',
      scene: () => svg(`
        ${at(10, 14, terminal(['$ uptime', ['load average: 7.90, 4.10, 1.20', '#FFD98A'], '$ nproc', ['4', '#5BE3B5']], { w: 340, h: 104, size: 11, title: 'server' }))}
        ${[['7.90', '"1 min"', C.coral], ['4.10', '"5 min"', C.sun], ['1.20', '"15 min"', C.mint]].map(([v, l, c], i) => `<g transform="translate(${22 + i * 112} 134)"><g class="pop" style="--d:${(1.6 + i * .15).toFixed(2)}s"><rect width="96" height="70" rx="16" fill="#fff" stroke="${c}" stroke-width="2"/>${tx(48, 36, v, { size: 22, weight: 800, color: C.ink })}${tx(48, 56, l, { size: 10.5, color: C.muted })}</g></g>`).join('')}
        ${pill(180, 232, 'newest is highest: rising, and above 4 CPUs', { bg: C.coral, size: 10.5, d: 2.1 })}
      `, { label: 'uptime shows load averages 7.90, 4.10 and 1.20 on a 4-CPU server: load is rising and above the CPU count' }),
    },
    {
      tag: 'Try it',
      title: 'Chefs and orders',
      body: `<p>Each CPU is a chef. The load is roughly how many orders are being cooked or waiting. Change both and watch the queue.</p>`,
      key: 'More runnable tasks than CPUs means tasks wait in a queue.',
      mount(el) {
        let load = 6, cpus = 4;
        const paint = widget(el, {
          view: '0 0 360 200', label: 'CPUs as chefs, with running and waiting tasks for the chosen load',
          controls: `<div class="w-ctrl"><label for="ld">Load</label><input id="ld" type="range" min="1" max="12" value="6"/><b id="ldv">6</b></div>
            <div class="w-row"><button class="w-pill" data-c="2">2 CPUs</button><button class="w-pill" data-c="4">4 CPUs</button><button class="w-pill" data-c="8">8 CPUs</button></div>`,
        }, (sv, ro) => {
          const run = Math.min(load, cpus), wait = Math.max(0, load - cpus), cw = Math.min(54, 300 / cpus);
          const cy = Math.round(176 - 58 * cw / 44);
          const cs = Array.from({ length: cpus }, (_, i) => `<g transform="translate(${180 - (cpus * (cw + 4)) / 2 + i * (cw + 4)} ${cy}) scale(${cw / 44})">${counter(i < run, i < run ? C.sky : '#B7BEDF')}</g>`).join('');
          const ws = Array.from({ length: wait }, (_, i) => `<g transform="translate(${20 + (i % 10) * 32} ${28 + Math.floor(i / 10) * 30})"><rect width="26" height="20" rx="5" fill="${C.coral}"/><path d="M5 7 h16 M5 13 h10" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g>`).join('');
          sv.innerHTML = `${tx(20, 18, wait ? `${wait} waiting` : 'nothing waiting', { size: 11.5, anchor: 'start', weight: 800, color: wait ? '#B5321E' : '#0B7A60' })}${ws}
            ${wait ? flow(`M180 ${48 + Math.ceil(wait / 10) * 30} L 180 ${cy - 4}`, { color: C.coral, dur: .8, dots: 1 }) : ''}${cs}
            ${tx(180, 194, `load ${load} on ${cpus} CPUs = ${(load / cpus).toFixed(2)} per CPU`, { size: 13, weight: 800 })}`;
          ro.innerHTML = load / cpus <= 0.7 ? good('Plenty of room') : load / cpus <= 1 ? note('Busy, but no queue yet') : bad(`Tasks are queueing. Check vmstat: is it CPU (r) or disk (wa)?`);
          el.querySelectorAll('[data-c]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.c === cpus)));
        });
        const r = el.querySelector('#ld');
        r.oninput = () => { load = +r.value; el.querySelector('#ldv').textContent = load; paint(); };
        el.onclick = (e) => { const b = e.target.closest('[data-c]'); if (b) { cpus = +b.dataset.c; paint(); } };
      },
    },
    {
      tag: 'Fact',
      title: 'vmstat 1: CPU and memory at a glance',
      body: `<p><code>vmstat 1</code> prints a line every second. The first line is an average since boot, so read the later ones.</p>
             <ul><li><code>r</code>: tasks running or waiting for a CPU. More than your CPUs = CPU saturation.</li><li><code>si</code>/<code>so</code>: memory swapped in/out per second. Steady non-zero = memory saturation.</li><li><code>us</code>/<code>sy</code>/<code>wa</code>: CPU time in user code, kernel code, waiting for I/O.</li></ul>`,
      key: 'r for CPU, si/so for memory, wa for disk waits.',
      scene: () => svg(`
        ${table(12, 14, 336, '$ vmstat 1   (some columns)', [
          [['r', 'b', 'si', 'so', 'us', 'sy', 'id', 'wa'], '#A9B2E6'],
          [['9', '0', '0', '0', '91', '8', '1', '0'], '#FFD98A'],
          [['1', '5', '0', '0', '4', '3', '38', '55'], '#FF9C8A'],
        ], [40, 74, 118, 158, 210, 246, 282, 318])}
        ${card(12, 128, 106, 108, { title: 'r = 9', lines: ['on 4 CPUs:', 'CPU queue'], color: C.sun, d: .5, size: 14 })}
        ${card(127, 128, 106, 108, { title: 'si so = 0', lines: ['no swapping', 'right now'], color: C.mint, d: .7, size: 14 })}
        ${card(242, 128, 106, 108, { title: 'wa = 55', lines: ['CPUs idle,', 'waiting on disk'], color: C.coral, d: .9, size: 14 })}
      `, { label: 'vmstat output: one line shows nine runnable tasks on four CPUs, another shows 55 percent of time waiting for disk, and no swapping' }),
    },
    {
      tag: 'Big idea',
      title: 'Disks: iostat -xz 1',
      body: `<p><code>iostat -xz 1</code> shows each busy disk:</p>
             <ul><li><code>%util</code>: share of time the device was busy.</li><li><code>aqu-sz</code>: average queue length, a saturation sign.</li><li><code>r_await</code>/<code>w_await</code>: average ms per request, including the queue.</li></ul>
             <p><b>Careful:</b> for SSDs and RAID that serve many requests at once, 100% <code>%util</code> does not mean the device is at its limit. Watch the wait times.</p>`,
      key: 'Busy time, queue length, wait time. Trust waits on SSDs.',
      scene: () => svg(`
        ${at(36, 34, queue({ n: 6, k: 5, color: C.lilac }), { s: 1.2, d: .2 })}${pill(110, 96, 'aqu-sz: requests waiting', { bg: C.lilac, size: 10.5, d: .5 })}
        ${flow('M200 52 L 240 52', { color: C.lilac, dur: .8, dots: 2, delay: .7 })}${at(248, 26, disk(), { s: 1.6, d: .4 })}
        ${[['%util', '98%', C.coral], ['r_await', '42 ms', C.sun], ['w_await', '61 ms', C.sun]].map(([t, v, c], i) => `<g transform="translate(${12 + i * 114} 136)"><g class="rise" style="--d:${(.8 + i * .2).toFixed(1)}s"><rect width="108" height="100" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/><rect width="108" height="7" rx="3.5" fill="${c}"/><text x="54" y="40" text-anchor="middle" font-size="12" font-weight="700" fill="${C.ink2}" ${MONO}>${t}</text>${tx(54, 74, v, { size: 22, weight: 800 })}</g></g>`).join('')}
      `, { label: 'A queue of requests waits for a busy disk; iostat shows 98 percent util and read and write waits of 42 and 61 milliseconds' }),
    },
    {
      tag: 'Big idea',
      title: 'Network: ss and the drop counters',
      body: `<ul><li><code>ss -s</code>: a summary of all sockets. <code>ss -tlnp</code>: which programs listen on which TCP ports.</li>
             <li><code>ip -s link</code>: bytes, <b>errors</b> and <b>dropped</b> packets per interface. Counters that keep growing are a warning.</li>
             <li><code>sar -n DEV 1</code>: traffic per second, to compare with the link’s maximum speed.</li></ul>`,
      key: 'Traffic near the limit, or rising drops and errors, point to the network.',
      scene: () => svg(`${ground(236)}
        ${at(18, 84, server(), { s: 1.25, d: .1 })}${at(272, 100, router(), { s: 1.1, d: .2 })}
        ${flow('M78 120 L 268 120', { color: C.sky, dur: 1.1, dots: 4, delay: .5 })}
        ${[0, 1].map((i) => at(150 + i * 50, 150 + i * 14, `<g transform="rotate(${18 + i * 14} 15 11)">${packet({ color: C.coral, label: 'drop' })}</g>`, { d: 1 + i * .3, anim: 'rise' })).join('')}
        ${table(12, 12, 336, '$ ip -s link   (RX, some columns)', [[['bytes', 'packets', 'errors', 'dropped'], '#A9B2E6'], [['9876543210', '6123456', '0', '1834'], '#FF9C8A']], [104, 184, 254, 324], { size: 11 })}
        ${pill(240, 206, 'dropped keeps growing', { bg: C.coral, size: 10.5, d: 1.5 })}
      `, { label: 'A server sends packets to a router; ip -s link shows a dropped counter of 1834 and some packets fall off the link' }),
    },
    {
      tag: 'Try it',
      title: 'Which resource is it?',
      body: `<p>Each clue points at one resource. Sort them.</p>`,
      key: 'Match the clue to the resource, then dig deeper there.',
      mount: (el) => sortGame(el, {
        prompt: 'Which resource?',
        bins: [{ id: 'cpu', name: 'CPU', sub: 'the chef' }, { id: 'mem', name: 'Memory', sub: 'counter space' }, { id: 'disk', name: 'Disk', sub: 'store room' }, { id: 'net', name: 'Network', sub: 'delivery road' }],
        items: [
          ['vmstat shows r = 14 on a 4-CPU server', 'cpu', 'More runnable tasks than CPUs: they queue for CPU time.'],
          ['vmstat si and so are non-zero every second', 'mem', 'Steady swapping means memory is saturated.'],
          ['CPUs are mostly idle, but wa is 60%', 'disk', 'The CPUs are idle while tasks wait for I/O.'],
          ['ip -s link: the dropped count rises each minute', 'net', 'Rising drops on an interface are a network warning.'],
          ['The kernel log shows the OOM killer stopped a process', 'mem', 'Memory ran out, so the kernel killed a process to free some.'],
          ['iostat: r_await jumps from 2 ms to 80 ms', 'disk', 'Each disk request now waits far longer: disk saturation.'],
        ],
      }),
    },
    {
      tag: 'Recap',
      title: 'Your USE checklist',
      body: `<ul><li>Start with <b>load average</b> vs CPU count, then check each resource for <b>Utilization, Saturation, Errors</b>.</li><li><b>CPU</b>: <code>vmstat</code> us+sy, r. <b>Memory</b>: <code>free -m</code>, si/so, OOM kills in the log.</li><li><b>Disk</b>: <code>iostat -xz 1</code> %util, aqu-sz, await. <b>Network</b>: <code>sar -n DEV 1</code>, <code>ip -s link</code> drops.</li></ul>`,
      scene: () => svg(`
        <g class="rise"><rect x="10" y="14" width="340" height="232" rx="18" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/><path d="M10 32 a18 18 0 0 1 18 -18 h304 a18 18 0 0 1 18 18 v14 h-340z" fill="${C.ink2}"/></g>
        ${[['', 22], ['busy?', 140], ['waiting?', 216], ['errors?', 292]].map(([t, x]) => tx(x, 36, t, { size: 11, color: '#fff', anchor: x === 22 ? 'start' : 'middle', weight: 800 })).join('')}
        ${[['CPU', 'us+sy', 'r', 'perf', C.sky], ['memory', 'free -m', 'si/so, OOM', 'dmesg', C.mint], ['disk', '%util', 'aqu-sz', 'smartctl', C.lilac], ['network', 'sar -n DEV', 'dropped', 'ip -s link', C.coral]].map(([r, a, b, c, col], i) => {
          const y = 68 + i * 46;
          return `<g class="fadein" style="--d:${(.3 + i * .15).toFixed(2)}s"><circle cx="30" cy="${y - 4}" r="6" fill="${col}"/>${tx(44, y, r, { size: 12, anchor: 'start', weight: 800 })}
            ${[a, b, c].map((v, k) => `<text x="${[140, 216, 292][k]}" y="${y}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${C.ink2}" ${MONO}>${v}</text>`).join('')}${i < 3 ? `<path d="M22 ${y + 21} H338" stroke="#E2E5F6" stroke-width="1.4"/>` : ''}</g>`;
        }).join('')}
      `, { label: 'Recap table: for CPU, memory, disk and network, what to check for busy, waiting and errors' }),
    },
  ],
  quiz: [
    { q: 'A 4-CPU server shows load averages <code>9.8, 6.0, 2.1</code>. What is the best reading?', options: ['Load is rising and above the CPU count, so look closer', 'Everything is fine', 'The server has 9.8 CPUs', 'Load is falling'], answer: 0, why: 'Left to right is recent to older, so load is rising. Above the CPU count is a hint to check CPU and disk.' },
    { q: 'vmstat shows <code>wa</code> at 60% and <code>id</code> at 35%. Where do you look next?', options: ['CPU speed', 'Disk, with iostat', 'The firewall', 'Screen brightness'], answer: 1, why: 'The CPUs are waiting for I/O. <code>iostat -xz 1</code> shows which disk is busy and how long requests wait.' },
    { q: 'An SSD shows 100% <code>%util</code>, but await is low and steady. What does that tell you?', options: ['The SSD is broken', 'It must be replaced now', '%util alone can’t show an SSD is at its limit', 'Memory is full'], answer: 2, why: 'Devices that serve requests in parallel can be “busy” all the time without being saturated. Wait times tell you more.' },
    { q: 'What does the S in the USE method mean?', options: ['Speed', 'Storage', 'Swap', 'Saturation: extra work waiting in a queue'], answer: 3, why: 'For every resource, check Utilization, Saturation and Errors.' },
  ],
  recap: 'Find slowness by checking every resource with the <b>USE method</b>: <b>utilization</b>, <b>saturation</b>, <b>errors</b>. Use <b>load average</b>, <code>vmstat</code>, <code>iostat</code>, <code>ss</code> and <code>ip -s link</code> as your eyes.',
  sources: [
    { label: 'Brendan Gregg: The USE Method', url: 'https://www.brendangregg.com/usemethod.html' },
    { label: 'Brendan Gregg: USE Method Linux performance checklist', url: 'https://www.brendangregg.com/USEmethod/use-linux.html' },
    { label: 'Brendan Gregg: Linux Load Averages, solving the mystery', url: 'https://www.brendangregg.com/blog/2017-08-08/linux-load-averages.html' },
    { label: 'man7.org: vmstat(8)', url: 'https://man7.org/linux/man-pages/man8/vmstat.8.html' },
    { label: 'man7.org: iostat(1)', url: 'https://man7.org/linux/man-pages/man1/iostat.1.html' },
  ],
};
