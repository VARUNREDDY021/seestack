import { svg, at, C, esc, shadow, person, boxPkg, flow, pill, txt, bubble, nimbus, ground, check, cross, warn } from '../art.js';
import { terminal, folder, token, tokenW, stat } from '../art2.js';
import { card, code, area, tx, widget, good, bad, note } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
const IN = C.sky, OUT = C.mint, ERR = C.coral;

/** A command as a little machine, w x 48. */
const machine = (name, { c = C.sky, w = 78 } = {}) => `${shadow(w * 0.9, w / 2, 50)}
  <rect y="4" width="${w}" height="44" rx="13" fill="${C.steel}"/><rect x="6" y="9" width="${w - 12}" height="6" rx="3" fill="${c}"/>
  <text x="${w / 2}" y="37" text-anchor="middle" font-size="12" font-weight="800" fill="#fff" ${MONO}>${esc(name)}</text>`;

/** Port dot on a machine edge, with its stream number. */
const port = (x, y, n, c) => `<circle cx="${x}" cy="${y}" r="8" fill="${c}" stroke="#fff" stroke-width="1.6"/><text x="${x}" y="${y + 3.4}" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff" ${MONO}>${n}</text>`;

/** A file shown as a little page with real text lines. */
const page = (name, lines, { w = 70, c = C.sky, hi = [], tint = [] } = {}) => {
  const h = 26 + Math.max(1, lines.length) * 13;
  return `${shadow(w * 0.9, w / 2, h + 2)}<rect width="${w}" height="${h}" rx="9" fill="#fff" stroke="#CDD5F2" stroke-width="1.3"/>
  <path d="M0 9 a9 9 0 0 1 9 -9 h${w - 18} a9 9 0 0 1 9 9 v8 h-${w}z" fill="${c}"/>
  <text x="${w / 2}" y="12.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff" ${MONO}>${esc(name)}</text>
  ${lines.map((l, i) => `${hi.includes(i) ? `<rect x="4" y="${20 + i * 13}" width="${w - 8}" height="13" rx="4" fill="${C.mint2}"/>` : ''}<text x="8" y="${30 + i * 13}" font-size="9.5" font-weight="700" fill="${tint[i] || C.ink2}" ${MONO}>${esc(l)}</text>`).join('')}`;
};

/** A typed command line chip: green $ then the command. Centred on x. */
const cmdline = (x, y, s, { d = 0 } = {}) => {
  const w = Math.round(s.length * 6.3 + 34);
  return `<g transform="translate(${x - w / 2} ${y - 12})"><g class="pop" style="--d:${d}s"><rect width="${w}" height="24" rx="9" fill="${C.ink}"/>
  <text x="11" y="16" font-size="10.5" font-weight="800" fill="#5BE3B5" ${MONO}>$</text><text x="24" y="16" font-size="10.5" font-weight="700" fill="#F4F6FF" ${MONO}>${esc(s)}</text></g></g>`;
};

/** Glass tube between two machines. */
const tube = (x1, x2, y, c = OUT, delay = 0) => `<rect x="${x1}" y="${y - 7}" width="${x2 - x1}" height="14" rx="7" fill="#EAF0FF" stroke="#B9C6F3" stroke-width="1.4"/>${flow(`M${x1 + 4} ${y} L ${x2 - 4} ${y}`, { color: c, dur: 1.1, dots: 2, delay, r: 3.6 })}`;

const keyboard = () => `${shadow(54, 27, 36)}<rect width="56" height="34" rx="7" fill="#EEF1FC" stroke="#C9D1F0" stroke-width="1.4"/>
  ${[0, 1, 2].map((r) => [...Array(6 - (r === 2 ? 2 : 0))].map((_, k) => `<rect x="${(r === 2 ? 14 : 5) + k * 8}" y="${5 + r * 8.5}" width="6.4" height="6" rx="1.6" fill="#fff" stroke="#C9D1F0" stroke-width=".8"/>`).join('')).join('')}
  <rect x="14" y="27" width="28" height="4" rx="2" fill="#C9D1F0"/>`;

// The café's order log for the Try it.
const ORDERS = ['tea', 'coffee', 'tea', 'milk', 'juice', 'tea', 'coffee', 'juice'];
const DRINK = { tea: C.mint, coffee: C.coral, juice: C.sun, milk: C.sky };
const STAGES = [
  { k: 'grep', cmd: 'grep -v milk', short: 'grep -v', run: (a) => a.filter((l) => !l.includes('milk')) },
  { k: 'sort', cmd: 'sort', short: 'sort', run: (a) => [...a].sort() },
  { k: 'uniq', cmd: 'uniq -c', short: 'uniq -c', run: (a) => { const o = []; for (const l of a) { const t = o[o.length - 1]; if (t && t.l === l) t.n++; else o.push({ l, n: 1 }); } return o.map((x) => `${x.n} ${x.l}`); } },
  { k: 'rank', cmd: 'sort -rn', short: 'sort -rn', run: (a) => [...a].sort((x, y) => (parseFloat(y) || 0) - (parseFloat(x) || 0) || (y < x ? -1 : y > x ? 1 : 0)) },
  { k: 'head', cmd: 'head -2', short: 'head -2', run: (a) => a.slice(0, 2) },
];
const drinkOf = (l) => Object.keys(DRINK).find((k) => l.endsWith(k)) || 'tea';

export default {
  id: 'lx-pipes',
  title: 'Pipes and redirection',
  steps: [
    {
      tag: 'Story',
      title: 'A kitchen line',
      body: `<p>In a busy kitchen, one cook peels, the next one chops, the last one plates. Each does one small job and hands the food on.</p>
             <p>Linux commands can work the same way. Small tools each do one job, and you join them into a line called a <b>[[pipeline|pipe]]</b>.</p>`,
      key: 'Small commands, each doing one job, joined into a line.',
      scene: () => svg(`${ground(232)}
        ${at(14, 18, nimbus(), { s: .78, anim: 'float', d: .9 })}${bubble(84, 22, ['one job each,', 'then pass it on'], { w: 128, tail: 'l', d: 1.1 })}
        ${[46, 164, 282].map((x, i) => at(x, 108, person({ color: [C.coral, C.sun, C.mint][i] }), { s: 1.05, d: .2 + i * .15 })).join('')}
        <g class="fadein" style="--d:.1s"><rect x="12" y="164" width="336" height="20" rx="10" fill="${C.steel2}"/>${[...Array(13)].map((_, i) => `<circle cx="${26 + i * 26}" cy="174" r="4.2" fill="${C.steel3}"/>`).join('')}</g>
        ${flow('M18 160 L 124 160', { color: C.coral, dur: 1.2, dots: 2, delay: .5, r: 4 })}${flow('M136 160 L 242 160', { color: C.sun, dur: 1.2, dots: 2, delay: .8, r: 4 })}${flow('M254 160 L 344 160', { color: C.mint, dur: 1.2, dots: 2, delay: 1.1, r: 4 })}
        ${at(14, 126, boxPkg(), { d: .3 })}
        ${pill(62, 204, '1 · peel', { bg: C.coral, d: .6 })}${pill(180, 204, '2 · chop', { bg: '#D99A0B', d: .75 })}${pill(298, 204, '3 · plate', { bg: '#0F9D7E', d: .9 })}
      `, { label: 'Three cooks stand along a moving belt; food passes from the peeler to the chopper to the plater' }),
    },
    {
      tag: 'Big idea',
      title: 'One way in, two ways out',
      body: `<p>Every command starts with three <b>streams</b>, each with a number:</p>
             <ul><li><b>[[stdin]]</b> (0): input, usually your keyboard.</li><li><b>[[stdout]]</b> (1): the normal output.</li><li><b>[[stderr]]</b> (2): error messages.</li></ul>
             <p>Unless you say otherwise, both outputs go to your terminal screen.</p>`,
      key: 'Input on 0, results on 1, errors on 2.',
      scene: () => svg(`
        ${at(16, 108, keyboard(), { s: 1.05, d: .1 })}${txt(46, 164, 'keyboard', { size: 10, color: C.muted, d: .3 })}
        ${flow('M80 126 L 118 126', { color: IN, dur: 1, dots: 2, delay: .5 })}
        ${at(124, 100, `${machine('command', { w: 112, c: C.lilac })}${port(0, 26, 0, IN)}${port(112, 16, 1, OUT)}${port(112, 38, 2, ERR)}`, { d: .2 })}
        ${flow('M246 116 L 264 116', { color: OUT, dur: .9, dots: 1, delay: .8 })}${flow('M246 138 L 264 138', { color: ERR, dur: .9, dots: 1, delay: 1 })}
        ${at(266, 84, terminal([['results', '#5BE3B5'], ['oops: error', '#FF9C8A']], { w: 84, h: 80, size: 9.5, title: '', d: .6 }), { d: .5 })}
        ${pill(46, 88, '0 · stdin', { bg: IN, d: .4 })}${pill(196, 74, '1 · stdout', { bg: '#0F9D7E', d: .7 })}${pill(196, 184, '2 · stderr', { bg: ERR, d: .9 })}
        ${txt(308, 184, 'both outputs', { size: 10, color: C.muted, d: 1.1 })}${txt(308, 198, 'land here', { size: 10, color: C.muted, d: 1.1 })}
      `, { label: 'A command with input stream 0 from the keyboard, and output streams 1 and 2 both going to the screen' }),
    },
    {
      tag: 'Big idea',
      title: 'One arrow replaces, two arrows add',
      body: `<p><b>[[Redirection|redirection]]</b> points a stream somewhere else.</p>
             <ul><li><code>&gt;</code> sends stdout into a file. If the file already exists, it is <b>emptied first</b>.</li>
             <li><code>&gt;&gt;</code> <b>adds</b> to the end of the file instead.</li></ul>
             <p>Both create the file if it does not exist yet.</p>`,
      key: '> replaces the file. >> adds to the end.',
      scene: () => svg(`
        ${area(12, 12, 164, 236, '>   replace', { color: ERR, fill: C.coral2, size: 11, d: 0 })}${area(184, 12, 164, 236, '>>   append', { color: '#0F9D7E', fill: C.mint2, size: 11, d: .1 })}
        ${code(22, 38, 144, ['echo new > notes.txt'], { size: 9.5, d: .2 })}${code(194, 38, 144, ['echo new >> notes.txt'], { size: 9.5, d: .3 })}
        ${[0, 172].map((dx, k) => `
          ${at(20 + dx, 88, page('before', ['old 1', 'old 2', 'old 3'], { w: 58, c: C.muted }), { s: 1.08, d: .4 + k * .2 })}
          ${flow(`M${87 + dx} 124 L ${104 + dx} 124`, { color: k ? '#0F9D7E' : ERR, dur: .9, dots: 1, delay: .7 + k * .2 })}
          ${at(108 + dx, 88, k ? page('after', ['old 1', 'old 2', 'old 3', 'new'], { w: 58, c: '#0F9D7E', hi: [3] }) : page('after', ['new'], { w: 58, c: ERR, hi: [0] }), { s: 1.08, d: .8 + k * .2 })}`).join('')}
        ${pill(94, 222, 'old lines gone', { bg: ERR, d: 1.2 })}${pill(266, 222, 'added at the end', { bg: '#0F9D7E', d: 1.3 })}
      `, { label: 'With one arrow the file holds only the new line; with two arrows the new line is added after the old ones' }),
    },
    {
      tag: 'Big idea',
      title: 'Feed a file in, catch the errors',
      body: `<p><code>&lt;</code> feeds a file into a command’s stdin: <code>sort &lt; names.txt</code> sorts the names in the file.</p>
             <p><code>2&gt;</code> sends only <b>stderr</b> to a file, so errors stop mixing with your results. Sending errors to <code>[[/dev/null|dev-null]]</code> throws them away.</p>`,
      key: '< feeds input in. 2> catches the errors.',
      scene: () => svg(`
        ${cmdline(180, 16, 'sort < names.txt')}
        ${at(16, 40, page('names.txt', ['Ravi', 'Asha', 'Meera'], { w: 72 }), { d: .2 })}
        ${flow('M92 72 L 122 72', { color: IN, dur: .9, dots: 2, delay: .5 })}${pill(107, 98, '<', { bg: IN, d: .5 })}
        ${at(126, 48, `${machine('sort', { w: 80 })}${port(0, 26, 0, IN)}${port(80, 26, 1, OUT)}`, { d: .3 })}
        ${flow('M216 74 L 248 74', { color: OUT, dur: .9, dots: 1, delay: .8 })}
        ${at(252, 38, terminal(['Asha', 'Meera', 'Ravi'], { w: 96, h: 76, size: 10, title: '', cursor: false, d: .8 }), { d: .6 })}
        <path d="M24 128 H336" stroke="#CDD5F2" stroke-width="1.4" stroke-dasharray="4 5"/>
        ${cmdline(180, 148, 'ls nope 2> err.txt', { d: .9 })}
        ${at(26, 170, `${machine('ls', { w: 64, c: ERR })}${port(64, 26, 2, ERR)}`, { d: 1 })}
        ${flow('M100 196 L 134 196', { color: ERR, dur: .9, dots: 2, delay: 1.2 })}${pill(117, 224, '2>', { bg: ERR, d: 1.2 })}
        ${at(138, 172, page('err.txt', ['ls: cannot access', '\'nope\': No such file…'], { w: 140, c: ERR, tint: ['#B5321E', '#B5321E'] }), { d: 1.1 })}
        ${at(290, 174, terminal([], { w: 58, h: 48, title: '', d: 1.3 }), { d: 1.3 })}${txt(319, 240, 'stays clean', { size: 9.5, color: C.muted, d: 1.4 })}
      `, { label: 'Top: a names file is fed into sort, which prints the sorted names. Bottom: the ls error goes into err.txt, not the screen' }),
    },
    {
      tag: 'Big idea',
      title: 'The pipe: |',
      body: `<p>The <b>|</b> symbol is a <b>[[pipe]]</b>. It connects one command’s stdout straight to the next command’s stdin, with no file in between.</p>
             <p><code>ls | wc -l</code>: <code>ls</code> prints the file names, and <code>wc -l</code> counts the lines it receives. Five files, so the answer is 5.</p>`,
      key: '| joins stdout of one command to stdin of the next.',
      scene: () => svg(`
        ${cmdline(180, 22, 'ls | wc -l')}
        ${at(22, 56, folder({ label: '5 files' }), { s: 1.1, d: .1 })}
        ${(() => { const names = ['a.txt', 'b.txt', 'c.jpg', 'd.jpg', 'e.pdf']; let o = ''; names.forEach((n, i) => { const r = i < 3 ? 0 : 1, k = i < 3 ? i : i - 3, w = tokenW(n, 9.5); o += token(r ? 120 + k * 50 : 95 + k * 50, 56 + r * 26, n, { color: OUT, size: 9.5, d: .5 + i * .1 }); void w; }); return o; })()}
        ${at(20, 114, `${machine('ls', { w: 64 })}${port(64, 26, 1, OUT)}`, { d: .3 })}
        ${tube(94, 196, 140, OUT, .6)}${pill(145, 164, '|  pipe', { bg: C.ink, d: .7 })}
        ${at(204, 114, `${machine('wc -l', { w: 82, c: C.lilac })}${port(0, 26, 0, IN)}`, { d: .4 })}
        ${flow('M245 166 L 245 180', { color: C.lilac, dur: .7, dots: 1, delay: 1 })}
        ${stat(205, 182, '5', 'lines counted', { color: C.lilac, w: 82, d: 1.1 })}
        ${at(300, 120, check(), { s: 1.2, d: 1.3 })}
      `, { label: 'ls sends five file names through a pipe into wc -l, which prints 5' }),
    },
    {
      tag: 'Try it',
      title: 'Build a pipeline',
      body: `<p>A café logs every drink sold in <code>orders.txt</code>, one per line. Which drinks sell most?</p>
             <p>Tap commands to add or remove them, and watch the lines change at each step. Then try turning <code>sort</code> off while <code>uniq -c</code> is on.</p>`,
      key: 'uniq -c only merges neighbours, so sort first.',
      mount(el) {
        const on = { grep: true, sort: true, uniq: true, rank: false, head: false };
        const paint = widget(el, {
          view: '0 0 360 222', label: 'Lines of the order file after each command in the pipeline',
          controls: `<div class="w-row">${STAGES.map((s) => `<button class="w-pill" data-k="${s.k}">${s.cmd}</button>`).join('')}</div>
            <div data-cmd style="font:700 12.5px ui-monospace,Menlo,Consolas,monospace;color:#1B1F3B;text-align:center;padding:10px 6px 0;overflow-wrap:anywhere"></div>`,
        }, (sv, ro) => {
          const cols = [{ short: 'cat', lines: ORDERS }];
          let cur = ORDERS;
          for (const s of STAGES) if (on[s.k]) { cur = s.run(cur); cols.push({ short: s.short, lines: cur }); }
          const n = cols.length, cw = 344 / n;
          let o = '';
          cols.forEach((c, i) => {
            const cx = 8 + cw * i + cw / 2, hw = Math.min(cw - 6, c.short.length * 6.6 + 14);
            o += `<rect x="${cx - hw / 2}" y="10" width="${hw}" height="26" rx="9" fill="${i ? C.steel : C.ink}"/>${tx(cx, 27.5, c.short, { size: 10.5, color: '#fff', weight: 800 })}`;
            if (i < n - 1) o += flow(`M${cx + hw / 2 + 1} 23 L ${cx + cw - hw / 2 - 1} 23`, { color: OUT, dur: .8, dots: 1, r: 3 });
            c.lines.forEach((l, j) => { const w = tokenW(l, 10.5); o += token(cx - w / 2, 46 + j * 21, l, { color: DRINK[drinkOf(l)], size: 10.5, d: j * .03 }); });
          });
          sv.innerHTML = o;
          const out = cols[n - 1].lines.length;
          const msgs = [note(`${ORDERS.length} lines in → ${out} out`)];
          if (on.uniq && !on.sort) msgs.push(bad('Counts are wrong: same drinks are not next to each other'));
          else if (on.uniq && on.rank && on.head) msgs.push(good('Top 2 drinks found'));
          else if (on.uniq) msgs.push(good('Each drink counted once'));
          ro.innerHTML = msgs.join('');
          el.querySelectorAll('[data-k]').forEach((b) => b.setAttribute('aria-pressed', String(on[b.dataset.k])));
          el.querySelector('[data-cmd]').textContent = ['cat orders.txt', ...STAGES.filter((s) => on[s.k]).map((s) => s.cmd)].join(' | ');
        });
        el.onclick = (e) => { const b = e.target.closest('[data-k]'); if (b) { on[b.dataset.k] = !on[b.dataset.k]; paint(); } };
      },
    },
    {
      tag: 'Careful',
      title: 'Never read and write the same file',
      body: `<p><code>sort names.txt &gt; names.txt</code> looks sensible, but it wipes the file.</p>
             <p>The shell sets up <code>&gt;</code> <b>before</b> the command runs, so <code>names.txt</code> is already empty when <code>sort</code> opens it. Write to a new file instead: <code>sort names.txt &gt; sorted.txt</code>.</p>`,
      key: '> empties its file before the command even starts.',
      scene: () => svg(`
        ${at(14, 14, terminal(['$ sort names.txt > names.txt', '$ cat names.txt', ['# (nothing: it is empty)', '#8C93C8']], { w: 236, h: 92, size: 10 }), { d: 0 })}
        ${at(278, 26, warn(), { s: 2, d: .9 })}${pill(304, 92, 'file wiped', { bg: ERR, d: 1 })}
        ${txt(81, 134, 'before', { size: 10.5, color: C.muted, d: .3 })}${txt(281, 134, 'after', { size: 10.5, color: C.muted, d: .9 })}
        ${at(44, 142, page('names.txt', ['Ravi', 'Asha', 'Meera'], { w: 74 }), { d: .3 })}
        ${flow('M126 172 L 236 172', { color: ERR, dur: 1.1, dots: 2, delay: .7 })}${at(166, 160, cross(), { d: 1 })}
        ${at(244, 142, page('names.txt', [], { w: 74, c: ERR }), { d: .9 })}
        ${pill(180, 228, 'emptied before sort even starts', { bg: C.ink, size: 10.5, d: 1.2 })}
      `, { label: 'Sorting a file into itself leaves it empty, because the shell empties it before sort runs' }),
    },
    {
      tag: 'Fact',
      title: 'Errors and output in one file',
      body: `<p><code>2&gt;&amp;1</code> means “send stderr to wherever stdout points <b>right now</b>”. The shell reads redirections left to right, so order matters:</p>
             <ul><li><code>&gt; out.txt 2&gt;&amp;1</code>: both go into the file.</li><li><code>2&gt;&amp;1 &gt; out.txt</code>: errors still go to the screen.</li></ul>
             <p>Bash also has a short form: <code>&amp;&gt; out.txt</code>.</p>`,
      key: 'Point stdout first, then 2>&1 copies it.',
      scene: () => svg(`
        ${cmdline(180, 20, 'ls /etc/hostname /nope > out.txt 2>&1')}
        ${at(18, 94, `${machine('ls', { w: 64 })}${port(64, 16, 1, OUT)}${port(64, 38, 2, ERR)}`, { d: .2 })}
        ${flow('M92 110 C 150 110, 176 118, 222 120', { color: OUT, dur: 1.2, dots: 2, delay: .5 })}
        ${flow('M92 132 C 150 132, 176 128, 222 126', { color: ERR, dur: 1.2, dots: 2, delay: .7 })}
        ${pill(150, 82, '1 · stdout', { bg: '#0F9D7E', size: 10, d: .5 })}${pill(150, 158, '2 · stderr', { bg: ERR, size: 10, d: .7 })}
        ${at(226, 90, page('out.txt', ['ls: cannot access', '\'/nope\': No such…', '/etc/hostname'], { w: 122, c: C.lilac, tint: ['#B5321E', '#B5321E', '#0B6B54'] }), { d: .9 })}
        ${card(12, 194, 164, 48, { title: '> out.txt 2>&1', lines: ['both in the file'], icon: check(), color: C.mint, d: 1.1, size: 11.5 })}
        ${card(184, 194, 164, 48, { title: '2>&1 > out.txt', lines: ['errors miss it'], icon: cross(), color: C.coral, d: 1.25, size: 11.5 })}
      `, { label: 'Normal output and errors from ls both flow into out.txt; the order of the redirections decides this' }),
    },
    {
      tag: 'Recap',
      title: 'Plumbing for text',
      body: `<ul><li>Streams: <b>stdin</b> (0), <b>stdout</b> (1), <b>stderr</b> (2).</li><li><code>&gt;</code> replaces a file, <code>&gt;&gt;</code> adds to it, <code>&lt;</code> reads from it.</li><li><code>2&gt;</code> catches errors.</li><li><code>|</code> joins commands into a pipeline.</li></ul>`,
      scene: () => svg(`${ground(232)}
        ${at(144, 14, nimbus({ mood: 'wink' }), { s: .95, anim: 'float', d: 1 })}
        ${at(10, 120, machine('cat', { w: 58 }), { d: .1 })}${tube(70, 94, 148, OUT, .5)}
        ${at(96, 120, machine('sort', { w: 62 }), { d: .25 })}${tube(160, 184, 148, OUT, .7)}
        ${at(186, 120, machine('uniq -c', { w: 76, c: C.lilac }), { d: .4 })}${tube(264, 284, 148, C.lilac, .9)}
        ${at(286, 104, page('top.txt', ['2 coffee', '2 juice', '1 milk', '3 tea'], { w: 64, c: C.lilac }), { d: .6 })}
        ${pill(82, 104, '|', { bg: C.ink, d: .6 })}${pill(172, 104, '|', { bg: C.ink, d: .8 })}${pill(274, 104, '>', { bg: C.lilac, d: 1 })}
      `, { label: 'Recap: cat, sort and uniq joined by pipes, with the result redirected into a file' }),
    },
  ],
  quiz: [
    { q: 'notes.txt already has 10 lines. You run: echo hi > notes.txt. What is in the file now?', options: ['11 lines: the old ones plus hi', 'Only the line hi', 'Nothing: the command fails', 'The 10 old lines, unchanged'], answer: 1, why: 'One <code>&gt;</code> empties the file first. To keep the old lines and add one, use <code>&gt;&gt;</code>.' },
    { q: 'Why does sort come before uniq -c in: cat orders.txt | sort | uniq -c ?', options: ['It makes the command faster', 'uniq can only read files, not pipes', 'uniq only merges matching lines that sit next to each other', 'It does not matter'], answer: 2, why: '<code>uniq</code> filters <b>adjacent</b> matching lines. Sorting puts the same lines together, so each one is counted once.' },
    { q: 'You want the results on screen but the error messages in a file. Which do you add?', options: ['2> errors.txt', '> errors.txt', '< errors.txt', '| errors.txt'], answer: 0, why: '<code>2&gt;</code> redirects only [[stderr]], stream 2. Plain <code>&gt;</code> would catch the results instead.' },
    { q: 'You run: ls /etc /nope 2>&1 > out.txt. Where does the error about /nope go?', options: ['Into out.txt', 'Nowhere', 'Into a file called 2', 'To the screen'], answer: 3, why: 'Redirections run left to right. <code>2&gt;&amp;1</code> copied stdout’s target (the screen) <b>before</b> stdout moved to the file.' },
  ],
  recap: 'Every command has <b>stdin</b>, <b>stdout</b> and <b>stderr</b>. <b>Redirection</b> (<code>&gt;</code>, <code>&gt;&gt;</code>, <code>&lt;</code>, <code>2&gt;</code>) points them at files, and a <b>pipe</b> (<code>|</code>) joins one command’s output to the next one’s input.',
  sources: [
    { label: 'GNU Bash manual page (man7.org): Pipelines and REDIRECTION', url: 'https://man7.org/linux/man-pages/man1/bash.1.html' },
    { label: 'man7.org: stdin(3), the standard streams 0, 1 and 2', url: 'https://man7.org/linux/man-pages/man3/stdin.3.html' },
    { label: 'man7.org: null(4), /dev/null', url: 'https://man7.org/linux/man-pages/man4/null.4.html' },
    { label: 'man7.org: uniq(1), filters adjacent matching lines', url: 'https://man7.org/linux/man-pages/man1/uniq.1.html' },
  ],
};
