import { svg, at, C, flow, pill, txt, nimbus, check, warn, esc } from '../art.js';
import { terminal, token, tokenW } from '../art2.js';
import { tx, code, widget, good, note } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
const nb = (s) => s.replace(/ /g, ' ');

// A small example access log (IP addresses from the documentation ranges).
const LOG = [
  ['203.0.113.7', 'GET', '/', 200], ['198.51.100.23', 'GET', '/login', 200], ['203.0.113.7', 'GET', '/cart', 200],
  ['192.0.2.44', 'GET', '/wp-admin', 404], ['203.0.113.7', 'POST', '/cart', 500], ['198.51.100.23', 'GET', '/shop', 200],
  ['192.0.2.44', 'GET', '/.env', 404], ['203.0.113.7', 'GET', '/shop', 200], ['192.0.2.44', 'GET', '/admin', 404], ['198.51.100.9', 'GET', '/', 200],
];
const STAGES = [
  ['cat access.log', 'the raw log, one request per line'],
  ["cut -d' ' -f1 access.log", 'cut keeps field 1: the IP address'],
  ['sort', 'sort puts equal IPs next to each other'],
  ['uniq -c', 'uniq -c counts each run of equal lines'],
  ['sort -rn', 'sort -rn: biggest number first'],
  ['head -3', 'head -3 keeps the top three'],
];
const run = (k) => {
  let out = LOG.map(([ip, m, p, st]) => `${ip} … "${m} ${p} HTTP/1.1" ${st} …`);
  if (k >= 1) out = LOG.map((l) => l[0]);
  if (k >= 2) out = [...out].sort();
  if (k >= 3) { const r = []; for (const l of out) { const last = r[r.length - 1]; if (last && last[1] === l) last[0]++; else r.push([1, l]); } out = r.map(([n, l]) => `${String(n).padStart(7)} ${l}`); }
  if (k >= 4) out = [...out].sort((a, b) => parseInt(b) - parseInt(a));
  if (k >= 5) out = out.slice(0, 3);
  return out;
};

/** Scissors, ~30 x 26. */
const scissors = (c = C.coral) => `<circle cx="7" cy="19" r="5.5" fill="none" stroke="${c}" stroke-width="3"/><circle cx="23" cy="19" r="5.5" fill="none" stroke="${c}" stroke-width="3"/><path d="M10 15 L24 0 M20 15 L6 0" stroke="${C.ink2}" stroke-width="3" stroke-linecap="round"/>`;
/** Podium with three steps, ~78 x 40. */
const podium = () => `<rect x="26" y="0" width="26" height="40" rx="4" fill="${C.sun}"/><rect x="0" y="12" width="26" height="28" rx="4" fill="${C.steel3}"/><rect x="52" y="20" width="26" height="20" rx="4" fill="${C.coral}"/>
  <text x="39" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#5A3E00" font-family="DM Sans, sans-serif">1</text><text x="13" y="28" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" font-family="DM Sans, sans-serif">2</text><text x="65" y="35" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" font-family="DM Sans, sans-serif">3</text>`;
/** A station on the conveyor: a tile with an icon and a label below. */
const station = (x, y, inner, label, c, d) => `<g transform="translate(${x} ${y})"><g class="pop" style="--d:${d}s"><rect width="64" height="56" rx="14" fill="#fff" stroke="${c}" stroke-width="2"/><g transform="translate(17 14)">${inner}</g></g></g>${pill(x + 32, y + 72, label, { bg: c, size: 10.5, d: d + .1 })}`;
/** A labelled chip with mono text. */
const chipT = (x, y, w, t, c, { d = 0, fg = C.ink } = {}) => `<g transform="translate(${x} ${y})"><g class="pop" style="--d:${d}s"><rect width="${w}" height="22" rx="7" fill="${c}" fill-opacity=".2" stroke="${c}" stroke-width="1.5"/><text x="${w / 2}" y="15" text-anchor="middle" font-size="10" font-weight="700" fill="${fg}" ${MONO}>${nb(esc(t))}</text></g></g>`;
const IPC = { '203.0.113.7': C.coral, '198.51.100.23': C.sky, '192.0.2.44': C.lilac, '198.51.100.9': C.mint };

export default {
  id: 'lx-text-tools',
  title: 'Text tools: sed, awk, sort, cut',
  steps: [
    {
      tag: 'Story',
      title: 'The sorting room',
      body: `<p>In a post office sorting room, letters ride a conveyor belt past stations: one clerk snips off the address, one sorts, one counts, one picks the top piles.</p>
             <p>Linux text tools are those stations. Each reads lines, does <b>one job</b>, and passes the result on through a pipe <code>|</code>. Together they answer questions about huge log files in seconds.</p>`,
      key: 'Small tools, one job each, joined with pipes.',
      scene: () => svg(`
        <rect x="10" y="150" width="340" height="18" rx="9" fill="${C.steel2}"/>${[...Array(11)].map((_, i) => `<circle cx="${22 + i * 32}" cy="159" r="5" fill="${C.steel3}"/>`).join('')}
        ${flow('M18 142 H346', { color: C.sky, dur: 3, dots: 4, delay: .8 })}
        ${station(14, 50, scissors(), 'cut', C.coral, .2)}${station(104, 50, `<g transform="translate(2 2)">${[0, 1, 2, 3].map((i) => `<rect x="0" y="${i * 7}" width="${10 + i * 8}" height="5" rx="2.5" fill="${C.sky}"/>`).join('')}</g>`, 'sort', C.sky, .4)}
        ${station(194, 50, `<text x="15" y="22" text-anchor="middle" font-size="19" font-weight="800" fill="${C.lilac}" font-family="Bricolage Grotesque, sans-serif">×4</text>`, 'uniq -c', C.lilac, .6)}
        ${station(284, 50, `<g transform="translate(-9 -6) scale(.62)">${podium()}</g>`, 'head', C.sun, .8)}
        ${pill(190, 226, 'access.log → cut → sort → uniq -c → head', { bg: C.ink, size: 10.5, d: 1.3 })}
        ${at(160, 178, nimbus(), { s: .5, anim: 'float', d: 1.4 })}
      `, { label: 'A conveyor belt carries log lines past four stations: cut, sort, uniq -c and head' }),
    },
    {
      tag: 'Big idea',
      title: 'Anatomy of a log line',
      body: `<p>A web server’s <b>[[access log|access-log]]</b> writes one line per request. In the common “combined” format, fields are separated by spaces:</p>
             <p><b>field 1</b> = the visitor’s IP address, <b>field 7</b> = the page asked for, <b>field 9</b> = the status code (200 OK, 404 not found, 500 server error).</p>`,
      key: 'Count the spaces: $1 is the IP, $7 the path, $9 the status.',
      scene: () => {
        const parts = [['203.0.113.7', 1, C.coral], ['-', 2], ['-', 3], ['[20/Dec/2026:10:01:02', 4], ['+0000]', 5], ['"POST', 6], ['/cart', 7, C.sky], ['HTTP/1.1"', 8], ['500', 9, C.mint], ['512', 10]];
        const rows = [[0, 1, 2, 3], [4, 5, 6, 7], [8, 9]];
        return svg(`${rows.map((r, ri) => {
          const ws = r.map((i) => tokenW(parts[i][0], 11)); const total = ws.reduce((a, b) => a + b, 0) + (r.length - 1) * 10; let x = 180 - total / 2;
          return r.map((i, j) => { const [t, n, c] = parts[i]; const w = ws[j]; const o = `${token(x, 30 + ri * 70, t, { color: c || C.steel3, size: 11, d: .1 + i * .1 })}${tx(x + w / 2, 30 + ri * 70 + 40, `$${n}`, { size: 11, color: c ? (c === C.coral ? '#B5321E' : c === C.sky ? '#2448B8' : '#0B6B54') : C.muted, weight: 800 })}`; x += w + 10; return o; }).join('');
        }).join('')}
        ${pill(180, 236, 'one request = one line = fields split by spaces', { bg: C.ink, size: 10.5, d: 1.3 })}`, { label: 'A combined-format log line split into ten fields: field 1 is the IP, field 7 the path /cart, field 9 the status 500' });
      },
    },
    {
      tag: 'Big idea',
      title: 'cut: snip out a column',
      body: `<p><code>cut -d' ' -f1 access.log</code> splits each line at every space (<code>-d' '</code>) and keeps field 1 (<code>-f1</code>): a list of IP addresses.</p>
             <p><code>cut</code> treats each single space as a separator. For columns lined up with several spaces, use <code>awk</code> instead.</p>`,
      key: 'cut -d (separator) -f (which fields).',
      scene: () => svg(`
        <g class="rise" style="--d:.1s"><rect x="12" y="30" width="196" height="160" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/></g>
        ${LOG.slice(0, 5).map(([ip], i) => `<g class="fadein" style="--d:${(.2 + i * .1).toFixed(2)}s"><rect x="22" y="${42 + i * 29}" width="86" height="22" rx="6" fill="${IPC[ip]}" fill-opacity=".2" stroke="${IPC[ip]}" stroke-width="1.4"/><text x="65" y="${57 + i * 29}" text-anchor="middle" font-size="9.5" font-weight="700" fill="${C.ink}" ${MONO}>${ip}</text>
          ${[0, 1, 2].map((k) => `<rect x="${116 + k * 30}" y="${49 + i * 29}" width="${[24, 22, 16][k]}" height="8" rx="4" fill="#C9D0EE"/>`).join('')}</g>`).join('')}
        <path d="M112 22 V184" stroke="${C.coral}" stroke-width="2" stroke-dasharray="5 4" class="fadein" style="--d:.8s"/>
        ${at(98, 186, scissors(), { d: .9 })}
        ${flow('M210 110 L 246 110', { color: C.coral, dur: .9, dots: 1, delay: 1 })}
        ${at(250, 36, terminal([['203.0.113.7', '#FF9C8A'], ['198.51.100.23', '#A9BEFF'], ['203.0.113.7', '#FF9C8A'], ['192.0.2.44', '#C9B8FF'], ['203.0.113.7', '#FF9C8A']], { w: 104, h: 124, title: '-f1', size: 9.5, cursor: false, d: 1 }), { d: 1.1 })}
        ${pill(180, 236, "cut -d' ' -f1 access.log", { bg: C.ink, size: 11, d: 1.3 })}
      `, { label: 'Scissors cut the first column, the IP addresses, out of five log lines into a list' }),
    },
    {
      tag: 'Big idea',
      title: 'sort, then uniq -c',
      body: `<p><code>uniq -c</code> counts <b>neighbouring</b> lines that are the same. It never looks further back, so <b>sort</b> first to bring equal lines together.</p>
             <p><code>sort -rn</code> then orders by number (<code>-n</code>), largest first (<code>-r</code>).</p>`,
      key: 'Always sort before uniq.',
      scene: () => {
        const mixed = ['203.0.113.7', '198.51.100.23', '203.0.113.7', '192.0.2.44', '203.0.113.7', '192.0.2.44'];
        const sorted = [...mixed].sort();
        const counted = [[3, '203.0.113.7'], [2, '192.0.2.44'], [1, '198.51.100.23']];
        return svg(`
          ${txt(60, 26, 'after cut', { size: 11, color: C.muted })}${txt(180, 26, 'sort', { size: 11, color: C.muted, d: .6 })}${txt(300, 26, 'uniq -c | sort -rn', { size: 11, color: C.muted, d: 1.2 })}
          ${mixed.map((ip, i) => chipT(10, 38 + i * 30, 100, ip, IPC[ip], { d: .1 + i * .05 })).join('')}
          ${flow('M112 118 L 128 118', { color: C.ink2, dur: .8, dots: 1, delay: .6 })}
          ${sorted.map((ip, i) => chipT(130, 38 + i * 30, 100, ip, IPC[ip], { d: .7 + i * .05 })).join('')}
          ${flow('M232 118 L 248 118', { color: C.ink2, dur: .8, dots: 1, delay: 1.2 })}
          ${counted.map(([n, ip], i) => `<g class="pop" style="--d:${(1.3 + i * .12).toFixed(2)}s"><rect x="246" y="${38 + i * 44}" width="110" height="36" rx="10" fill="#fff" stroke="${IPC[ip]}" stroke-width="2"/><circle cx="260" cy="${56 + i * 44}" r="10" fill="${IPC[ip]}"/><text x="260" y="${60.5 + i * 44}" text-anchor="middle" font-size="12" font-weight="800" fill="#fff" font-family="DM Sans, sans-serif">${n}</text><text x="274" y="${60 + i * 44}" font-size="9.5" font-weight="700" fill="${C.ink}" ${MONO}>${ip}</text></g>`).join('')}
          ${pill(300, 186, 'top visitor first', { bg: C.coral, size: 10.5, d: 1.7 })}
          ${pill(180, 236, 'sort | uniq -c | sort -rn', { bg: C.ink, size: 11, d: 1.8 })}
        `, { label: 'Six mixed IP addresses are sorted so equal ones sit together, then uniq -c and sort -rn count them: 203.0.113.7 three times, 192.0.2.44 twice' });
      },
    },
    {
      tag: 'Try it',
      title: 'Build the “top IPs” pipeline',
      body: `<p>Add one tool at a time to a 10-line example log and watch the output change. The last step answers a real question: <b>which IP addresses hit the site most?</b></p>`,
      key: "cut -d' ' -f1 access.log | sort | uniq -c | sort -rn | head -3",
      mount(el) {
        let k = 0;
        const paint = widget(el, {
          view: '0 0 360 244', label: 'A pipeline of text tools built step by step, with its output on a 10-line example access log',
          controls: `<div class="w-row">${STAGES.map(([c], i) => `<button class="w-pill" data-k="${i}" aria-pressed="${i === 0}">${i ? '| ' : ''}${esc(c.split(' ')[0] === 'cut' ? 'cut' : c.split(' ').slice(0, 2).join(' ').replace(' access.log', ''))}</button>`).join('')}</div>`,
        }, (sv, ro) => {
          // The command as chips on up to two rows.
          const chips = k === 0 ? [STAGES[0][0]] : STAGES.slice(1, k + 1).map((s) => s[0]);
          let s = '', x = 8, y = 6;
          chips.forEach((c, i) => {
            const w = tokenW(c, 10.5);
            if (x + w > 352) { x = 8; y += 28; }
            s += token(x, y, c, { color: [C.steel3, C.coral, C.sky, C.lilac, C.sky, C.sun][k === 0 ? 0 : i + 1], size: 10.5 }).replace('class="pop"', '');
            x += w + 4;
            if (i < chips.length - 1) { s += `<text x="${x + 2}" y="${y + 16}" font-size="12" font-weight="800" fill="${C.ink2}" ${MONO}>|</text>`; x += 14; }
          });
          const top = y + 30, out = run(k);
          s += `<rect x="8" y="${top}" width="344" height="${244 - top - 4}" rx="12" fill="#161A36"/>`;
          s += `<text x="344" y="${top + 15}" text-anchor="end" font-size="10" font-weight="700" fill="#8C95C9" font-family="DM Sans, sans-serif">${k === 0 ? 'example log, lines shortened' : `${out.length} lines`}</text>`;
          out.forEach((l, i) => {
            const ip = l.trim().split(' ').find((w) => IPC[w]) || l.split(' ')[0];
            s += `<text x="18" y="${top + 34 + i * 14.4}" font-size="10.5" font-weight="700" fill="${IPC[ip] ? ({ [C.coral]: '#FF9C8A', [C.sky]: '#A9BEFF', [C.lilac]: '#C9B8FF', [C.mint]: '#5BE3B5' })[IPC[ip]] : '#DCE2FF'}" ${MONO}>${nb(esc(l))}</text>`;
          });
          sv.innerHTML = s;
          ro.innerHTML = k === 5 ? good('203.0.113.7 is the busiest: 4 requests') : note(STAGES[k][1]);
        });
        el.onclick = (e) => { const b = e.target.closest('[data-k]'); if (!b) return; k = +b.dataset.k; el.querySelectorAll('[data-k]').forEach((q) => q.setAttribute('aria-pressed', String(+q.dataset.k === k))); paint(); };
      },
    },
    {
      tag: 'Big idea',
      title: 'awk: a clerk who reads columns',
      body: `<p><code>awk</code> splits each line into fields <code>$1</code>, <code>$2</code>… (by runs of spaces) and runs a small program on it.</p>
             <ul><li><code>awk '{print $9}' access.log | sort | uniq -c</code>: count status codes.</li><li><code>awk '$9 == 500 {print $1, $7}' access.log</code>: who hit an error, on which page.</li></ul>`,
      key: "awk 'pattern {action}': filter rows, pick columns.",
      scene: () => svg(`
        ${code(12, 12, 336, ["awk '{print $9}' access.log | sort | uniq -c", ['      6 200', '#5BE3B5'], ['      3 404', '#FFD98A'], ['      1 500', '#FF9C8A']], { size: 10.5 })}
        ${[[200, 6, C.mint], [404, 3, C.sun], [500, 1, C.coral]].map(([c, n, col], i) => `
          ${tx(40, 125 + i * 28, String(c), { size: 13, weight: 800, color: C.ink })}
          <rect x="66" y="${111 + i * 28}" width="${n * 30}" height="20" rx="7" fill="${col}" class="grow-x" style="--d:${(.6 + i * .15).toFixed(2)}s"/>
          ${tx(74 + n * 30, 126 + i * 28, `×${n}`, { size: 11.5, anchor: 'start', color: C.ink2, weight: 800 })}`).join('')}
        ${at(286, 112, nimbus({ mood: 'happy' }), { s: .55, anim: 'float', d: 1 })}
        ${at(10, 192, terminal(["$ awk '$9 == 500 {print $1, $7}' access.log", ['203.0.113.7 /cart', '#FF9C8A']], { w: 340, h: 60, title: 'who got a 500?', size: 10, cursor: false }), { d: 1.1, anim: 'rise' })}
      `, { label: 'awk prints field 9 of each line; counted, the example log has six 200s, three 404s and one 500, which came from 203.0.113.7 on /cart' }),
    },
    {
      tag: 'Careful',
      title: 'sed: find and replace, carefully',
      body: `<p><code>sed 's/old/new/g' file</code> prints a changed copy; the file stays as it was. Example: hide IP addresses before sharing a log: <code>sed -E 's/[0-9]+(\\.[0-9]+){3}/x.x.x.x/' access.log</code>.</p>
             <p><code>sed -i</code> changes the file itself, with no undo. Run it without <code>-i</code> first, or use <code>-i.bak</code> to keep a backup.</p>`,
      key: 'Preview sed first; -i rewrites the file.',
      scene: () => svg(`
        ${at(10, 10, terminal(["$ sed -E 's/[0-9]+(\\.[0-9]+){3}/x.x.x.x/' access.log"], { w: 340, h: 44, title: '', size: 10, cursor: false }))}
        ${tx(20, 82, 'before', { size: 11, anchor: 'start', color: C.muted })}
        <g class="rise" style="--d:.4s"><rect x="14" y="88" width="332" height="30" rx="9" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/><rect x="20" y="93" width="86" height="20" rx="6" fill="${C.coral}" fill-opacity=".22"/>
        <text x="26" y="107.5" font-size="10.5" font-weight="700" fill="${C.ink}" ${MONO}>${nb('203.0.113.7 - - [20/Dec/2026:10:01:02')}</text></g>
        ${flow('M180 122 L 180 146', { color: C.mint, dur: .8, dots: 1, delay: .8 })}
        ${tx(20, 146, 'after (on screen only)', { size: 11, anchor: 'start', color: C.muted })}
        <g class="rise" style="--d:.9s"><rect x="14" y="152" width="332" height="30" rx="9" fill="#fff" stroke="${C.mint}" stroke-width="1.8"/><rect x="20" y="157" width="56" height="20" rx="6" fill="${C.mint}" fill-opacity=".22"/>
        <text x="26" y="171.5" font-size="10.5" font-weight="700" fill="${C.ink}" ${MONO}>${nb('x.x.x.x - - [20/Dec/2026:10:01:02')}</text></g>
        <g class="pop" style="--d:1.2s"><rect x="14" y="198" width="332" height="50" rx="12" fill="${C.sun2}" stroke="${C.sun}" stroke-width="1.8"/></g>
        ${at(26, 210, warn(), { d: 1.3 })}
        ${tx(62, 220, 'sed -i rewrites the file itself', { size: 12, anchor: 'start', weight: 800 })}${tx(62, 237, 'preview first, or use -i.bak for a backup', { size: 10.5, anchor: 'start', color: C.ink2 })}
      `, { label: 'sed replaces the IP address with x.x.x.x in the output only; a warning says sed -i rewrites the file, so preview first or use -i.bak' }),
    },
    {
      tag: 'Recap',
      title: 'Your text toolbox',
      body: `<ul><li><code>cut</code>: snip out columns.</li><li><code>sort</code> / <code>uniq -c</code>: group and count (sort first!).</li><li><code>awk</code>: filter rows and pick fields.</li><li><code>sed</code>: find and replace (preview before <code>-i</code>).</li><li><code>head</code>: keep the top lines.</li></ul>`,
      scene: () => svg(`
        ${at(132, 26, podium(), { s: 1.25, d: .2 })}
        ${pill(180, 92, '203.0.113.7 · 4 requests', { bg: C.sun, fg: C.ink, size: 10.5, d: .6 })}
        ${at(40, 30, scissors(), { s: 1.2, d: .3 })}${at(290, 34, check(), { s: 1.1, d: .5 })}
        ${code(12, 112, 336, ["cut -d' ' -f1 access.log |", '  sort | uniq -c |', '  sort -rn | head -3'], { size: 11.5, d: .8 })}
        ${pill(180, 222, 'one question, five small tools', { bg: C.ink, size: 10.5, d: 1.2 })}
      `, { label: 'Recap: a podium for the busiest IP address above the full cut, sort, uniq, sort, head pipeline' }),
    },
  ],
  quiz: [
    { q: 'You run cut -d\' \' -f1 access.log | uniq -c without sort. What goes wrong?', options: ['Nothing', 'The same IP can be counted in several separate groups', 'cut fails', 'The file is deleted'], answer: 1, why: 'uniq only merges neighbouring equal lines. Sort first so equal IPs sit together.' },
    { q: 'Counts 9 and 10 come out as “10” before “9”. Which option fixes the order?', options: ['sort -n', 'uniq -d', 'cut -f2', 'head -1'], answer: 0, why: 'Plain sort compares text, character by character. -n compares numbers.' },
    { q: 'Which command prints the IP of every request that got a 404, from a combined-format log?', options: ["sed 's/404//' access.log", "cut -f404 access.log", "awk '$9 == 404 {print $1}' access.log", 'sort -404 access.log'], answer: 2, why: 'In the [[access log|access-log]], field 9 is the status and field 1 the IP. awk filters on one and prints the other.' },
    { q: 'You want to replace a word in config.txt itself, safely. What do you run?', options: ["sed 's/a/b/g' config.txt (and you’re done)", "sed -i.bak 's/a/b/g' config.txt, after previewing", 'cut -i config.txt', 'uniq config.txt'], answer: 1, why: 'Without -i, sed only prints. -i changes the file; .bak keeps a copy of the original.' },
  ],
  recap: '<b>cut</b> snips columns, <b>sort</b> + <b>uniq -c</b> count (sort first), <b>awk</b> filters rows and prints fields, <b>sed</b> finds and replaces, and <b>head</b> keeps the top. Joined by pipes, they turn a huge <b>access log</b> into an answer.',
  sources: [
    { label: 'Apache HTTP Server docs: log files (Common and Combined formats)', url: 'https://httpd.apache.org/docs/2.4/logs.html' },
    { label: 'man7.org: cut(1)', url: 'https://man7.org/linux/man-pages/man1/cut.1.html' },
    { label: 'man7.org: uniq(1), filters adjacent matching lines', url: 'https://man7.org/linux/man-pages/man1/uniq.1.html' },
    { label: 'man7.org: gawk(1), fields and patterns', url: 'https://man7.org/linux/man-pages/man1/gawk.1.html' },
    { label: 'man7.org: sed(1), s command and -i', url: 'https://man7.org/linux/man-pages/man1/sed.1.html' },
  ],
};
