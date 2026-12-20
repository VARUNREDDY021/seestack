import { svg, at, C, esc, person, server, flow, pill, txt, nimbus, warn, panel } from '../art.js';
import { terminal, doc } from '../art2.js';
import { tx, widget, good, note } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';

/** A keyboard key, w x 28. */
const keycap = (label, { w = 34, size = 11 } = {}) => `<rect y="3.5" width="${w}" height="28" rx="7" fill="#AEB8E2"/><rect width="${w}" height="28" rx="7" fill="#FFFFFF" stroke="#CBD3F1" stroke-width="1.2"/><path d="M6 2 H${w - 6}" stroke="#fff" stroke-opacity=".9" stroke-width="1.2" stroke-linecap="round"/><text x="${w / 2}" y="18.5" text-anchor="middle" font-size="${size}" font-weight="800" fill="${C.ink}" ${MONO}>${esc(label)}</text>`;

/** Mono label in a soft chip, left-aligned at x. */
const mono = (x, y, s, { size = 11, color = C.ink, anchor = 'start', d = 0 } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="800" fill="${color}" ${MONO} class="fadein" style="--d:${d}s">${esc(s)}</text>`;

const ITEMS = ['bread', 'cake', 'buns', 'pie', 'rolls', 'tart'];
const ORDERS = [...Array(30)].map((_, i) => `order ${String(i + 1).padStart(2, '0')}  ${ITEMS[(i * 7) % 6]}`);

export default {
  id: 'lx-read-files',
  title: 'Reading files',
  steps: [
    {
      tag: 'Story',
      title: 'Five ways to read a book',
      body: `<p>In a library you don’t read every book cover to cover. Sometimes you read a short note in one go. Sometimes you flip page by page, peek at the first page, or jump to the last one.</p>
             <p>Linux gives you one command for each of these. None of them change the file: they only show it.</p>`,
      key: 'Different ways to look, one command for each.',
      scene: () => svg(`
        ${at(18, 150, person({ color: C.sky }), { s: 1.3 })}
        ${at(66, 58, doc({ lines: 4, accent: C.lilac }), { s: 2.1, d: .15 })}
        ${[['cat', 'the whole file', C.sky], ['less', 'page by page', C.lilac], ['head', 'the start', C.mint], ['tail', 'the end', C.coral], ['tail -f', 'watch it grow', C.sun]].map(([c, w, col], i) => {
          const y = 34 + i * 44;
          return `${flow(`M156 ${110 + (i - 2) * 6} C 176 ${110 + (i - 2) * 6}, 176 ${y}, 196 ${y}`, { color: col, dur: 1.4, dots: 1, delay: .5 + i * .15, r: 3.4 })}
          ${pill(200, y, c, { bg: col === C.sun ? '#E0A21E' : col, size: 11, align: 'start', d: .4 + i * .15 })}
          ${txt(272, y + 4, w, { size: 11, anchor: 'start', color: C.ink2, d: .5 + i * .15 })}`;
        }).join('')}
      `, { label: 'A person next to a long document, with five ways to read it: cat, less, head, tail and tail -f' }),
    },
    {
      tag: 'Big idea',
      title: 'cat: print the whole file',
      body: `<p><code>cat shopping.txt</code> prints every line of the file into the terminal, then gives you the prompt back.</p>
             <p>It’s perfect for short files. Add <code>-n</code> to number the lines: <code>cat -n shopping.txt</code>.</p>`,
      key: 'cat shows the whole file at once.',
      scene: () => svg(`
        ${at(26, 92, doc({ lines: 4, accent: C.sky }), { s: 1.5 })}
        ${txt(56, 186, 'shopping.txt', { size: 10.5, color: C.ink2 })}
        ${flow('M94 128 L 118 128', { color: C.sky, dur: .8, dots: 2, delay: .4 })}
        ${at(122, 34, terminal(['$ cat shopping.txt', 'milk', 'bread', '6 eggs', 'tea', '$ cat -n shopping.txt', ['     1  milk', '#9FB2FF'], ['     2  bread', '#9FB2FF']], { w: 222, h: 176, d: .3 }), { anim: 'rise', d: .1 })}
      `, { label: 'A short file called shopping.txt flows into a terminal, where cat prints its four lines, and cat -n numbers them' }),
    },
    {
      tag: 'Careful',
      title: 'Big files flood the screen',
      body: `<p><code>cat</code> doesn’t stop at the end of the screen. Run it on a log with 12,000 lines and they all race past. You only see the last few.</p>
             <p>For anything longer than a screen, use <code>less</code>, <code>head</code> or <code>tail</code> instead.</p>`,
      key: 'Long file? Don’t cat it, page it.',
      scene: () => svg(`
        ${at(16, 26, terminal(['$ cat server.log', ['11995  GET /shop 200', '#7D86C2'], ['11996  GET /cart 200', '#9AA3DA'], ['11997  GET /shop 200', '#B9C1EE'], ['11998  POST /pay 200', '#DCE2FF'], ['11999  GET /home 200', '#DCE2FF'], ['12000  GET /shop 200', '#DCE2FF']], { w: 232, h: 150, typing: true }), { anim: 'rise' })}
        ${[0, 1, 2, 3].map((i) => `<path d="M${252 + i * 7} 160 V${58 - i * 8}" stroke="${C.coral}" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 7" class="dash" opacity="${0.75 - i * .15}"/>`).join('')}
        ${pill(298, 46, 'too fast!', { bg: C.coral, size: 11, d: .8 })}
        ${at(268, 90, nimbus({ mood: 'worried' }), { s: .95, d: .6, anim: 'float' })}
        ${at(26, 198, warn(), { d: 1 })}
        ${txt(60, 216, '11,994 lines flew past before you could read them', { size: 11, anchor: 'start', color: C.ink2, d: 1.1 })}
      `, { label: 'cat on a 12,000-line log: lines race up the screen and only the last six are visible' }),
    },
    {
      tag: 'Big idea',
      title: 'less: one page at a time',
      body: `<p><code>less server.log</code> opens the file one screen at a time. It is a <b>[[pager|pager]]</b>. Nothing scrolls away.</p>
             <ul><li><b>Space</b> next page, <b>b</b> back a page</li><li><b>/</b> then a word to search, <b>n</b> for the next match</li><li><b>q</b> to quit and get your prompt back</li></ul>`,
      key: 'less lets you move, search and quit.',
      scene: () => svg(`
        ${at(20, 12, terminal(['GET /home 200', 'GET /shop 200', 'POST /pay 500', 'GET /cart 200', 'GET /shop 200', [':', '#5BE3B5']], { w: 320, h: 134, title: 'less server.log', cursor: false }), { anim: 'rise' })}
        <g class="fadein" style="--d:1.6s"><rect x="27" y="67" width="306" height="18" rx="5" fill="none" stroke="${C.sun}" stroke-width="2" data-flat=""/></g>
        ${pill(290, 76, 'found it', { bg: '#E0A21E', size: 10, d: 1.7 })}
        ${[['Space', 'next page', 58], ['b', 'back', 34], ['/', 'search', 34], ['n', 'next match', 34], ['q', 'quit', 34]].map(([k, l, w], i) => {
          const cx = 46 + i * 67;
          return `${at(cx - w / 2, 168, keycap(k, { w }), { d: .5 + i * .14 })}${txt(cx, 220, l, { size: 10.5, color: C.ink2, d: .6 + i * .14 })}`;
        }).join('')}
      `, { label: 'less shows one screen of a log with a colon prompt at the bottom; keys Space, b, slash, n and q move, search and quit' }),
    },
    {
      tag: 'Big idea',
      title: 'head and tail: the start or the end',
      body: `<p><code>head file.txt</code> shows the <b>first 10 lines</b>. <code>tail file.txt</code> shows the <b>last 10</b>.</p>
             <p>Want a different number? Use <code>-n</code>: <code>head -n 3 file.txt</code> shows only the first 3 lines.</p>`,
      key: 'head = the top, tail = the bottom, 10 lines by default.',
      scene: () => {
        const bars = (y0, n, col, d) => [...Array(n)].map((_, i) => `<rect x="146" y="${y0 + i * 9}" width="${i % 3 === 2 ? 44 : 66}" height="4.4" rx="2.2" fill="${col}" class="fadein" style="--d:${(d + i * .05).toFixed(2)}s"/>`).join('');
        return svg(`
          <g class="rise" style="--d:0s"><path d="M132 14 H228 V112 L220 118 L212 112 L204 118 L196 112 L188 118 L180 112 L172 118 L164 112 L156 118 L148 112 L140 118 L132 112z" fill="#FFFFFF" stroke="#CDD5F2" stroke-width="1.4"/>
          <path d="M132 246 H228 V148 L220 142 L212 148 L204 142 L196 148 L188 142 L180 148 L172 142 L164 148 L156 142 L148 148 L140 142 L132 148z" fill="#FFFFFF" stroke="#CDD5F2" stroke-width="1.4"/></g>
          <g class="fadein" style="--d:.5s"><rect x="138" y="20" width="84" height="94" rx="6" fill="${C.mint}" opacity=".14" data-flat=""/></g>
          <g class="fadein" style="--d:.7s"><rect x="138" y="150" width="84" height="92" rx="6" fill="${C.coral}" opacity=".14" data-flat=""/></g>
          ${bars(26, 10, C.mint, .3)}${bars(154, 10, C.coral, .5)}
          ${[0, 1, 2].map((i) => `<circle cx="${172 + i * 10}" cy="130" r="2.6" fill="${C.muted}" class="fadein" style="--d:${.4 + i * .1}s"/>`).join('')}
          <path d="M120 22 H112 V110 H120" stroke="${C.mint}" stroke-width="2.6" fill="none" stroke-linecap="round" class="draw" style="--len:120;--d:.6s"/>
          <path d="M240 152 H248 V238 H240" stroke="${C.coral}" stroke-width="2.6" fill="none" stroke-linecap="round" class="draw" style="--len:120;--d:.8s"/>
          ${pill(64, 52, 'head', { bg: '#12997B', size: 12, d: .6 })}${txt(64, 82, 'first 10 lines', { size: 11, color: C.ink2, d: .7 })}
          ${pill(298, 182, 'tail', { bg: C.coral, size: 12, d: .8 })}${txt(298, 212, 'last 10 lines', { size: 11, color: C.ink2, d: .9 })}
          ${txt(300, 56, 'a long file', { size: 10.5, color: C.muted, d: .2 })}
        `, { label: 'A long file torn in the middle: head takes the first ten lines at the top, tail takes the last ten at the bottom' });
      },
    },
    {
      tag: 'Try it',
      title: 'Read the bakery’s order list',
      body: `<p><code>orders.txt</code> has <b>30 lines</b>. Tap a command and see which lines reach your screen.</p>`,
      key: 'The command decides which part of the file you see.',
      mount(el) {
        const CMDS = { cat: 'cat', head: 'head', tail: 'tail', h3: 'head -n 3', t3: 'tail -n 3' };
        let cmd = 'head';
        const paint = widget(el, {
          view: '0 0 360 230', label: 'A 30-line file on the left; the terminal on the right shows what the chosen command prints',
          controls: `<div class="w-row">${Object.entries(CMDS).map(([k, l]) => `<button class="w-pill" data-v="${k}">${l}</button>`).join('')}</div>`,
        }, (sv, ro) => {
          const range = { cat: [0, 30], head: [0, 10], tail: [20, 30], h3: [0, 3], t3: [27, 30] }[cmd];
          const strip = ORDERS.map((_, i) => {
            const on = i >= range[0] && i < range[1];
            return `<rect x="34" y="${14 + i * 6.6}" width="${i % 4 === 3 ? 34 : 48}" height="4.4" rx="2.2" fill="${on ? C.sky : '#C9D0EE'}"/>`;
          }).join('');
          let out = ORDERS.slice(range[0], range[1]);
          let lines = [`$ ${CMDS[cmd]} orders.txt`];
          if (cmd === 'cat') lines.push(['(21 lines scrolled away)', '#8F98CF'], ...out.slice(21));
          else lines.push(...out);
          sv.innerHTML = `<rect x="22" y="6" width="72" height="212" rx="10" fill="#FFFFFF" stroke="#CDD5F2" stroke-width="1.4"/>${strip}
            ${tx(13, 18, '1', { size: 10.5, color: C.muted })}${tx(13, 213, '30', { size: 10.5, color: C.muted })}
            <path d="M98 ${14 + range[0] * 6.6} L 112 ${20} M98 ${10 + range[1] * 6.6} L 112 ${212}" stroke="${C.sky}" stroke-opacity=".35" stroke-width="1.6"/>
            <g transform="translate(112 6)">${terminal(lines, { w: 240, h: 212, title: 'terminal', size: 10.5, cursor: false })}</g>`;
          const n = range[1] - range[0];
          ro.innerHTML = cmd === 'cat'
            ? note('cat printed all 30 lines, but only the last 9 still fit on this screen')
            : good(`${CMDS[cmd]} shows lines ${range[0] + 1} to ${range[1]}: ${n} of 30`);
          el.querySelectorAll('[data-v]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.v === cmd)));
        });
        el.onclick = (e) => { const b = e.target.closest('[data-v]'); if (b) { cmd = b.dataset.v; paint(); } };
      },
    },
    {
      tag: 'Fact',
      title: 'tail -f: watch a file grow',
      body: `<p>Programs often write a <b>[[log|log]]</b>: one new line each time something happens. <code>tail -f app.log</code> shows the end of the file, then keeps waiting and prints each new line as it is added.</p>
             <p>It runs until you stop it with <b>Ctrl+C</b>.</p>`,
      key: 'tail -f follows a file live.',
      scene: () => svg(`
        ${at(14, 78, server({ led: C.sun }), { s: 1.05 })}
        ${txt(37, 162, 'app', { size: 10.5, color: C.ink2, d: .2 })}
        ${flow('M64 108 L 92 108', { color: C.sun, dur: .9, dots: 2, delay: .3 })}
        ${at(94, 82, doc({ lines: 5, accent: C.sun }), { s: 1.1, d: .2 })}
        ${txt(116, 162, 'app.log', { size: 10.5, color: C.ink2, d: .3 })}
        ${flow('M144 108 L 166 108', { color: C.sun, dur: .9, dots: 2, delay: .6 })}
        ${at(168, 22, terminal(['$ tail -f app.log', '10:01 login asha', '10:02 order 17', '10:02 order 18', ['10:03 order 19', '#FFD36E'], ['10:03 order 20', '#FFD36E']], { w: 180, h: 140, d: .4 }), { anim: 'rise' })}
        ${pill(258, 186, 'new lines appear live', { bg: '#E0A21E', size: 10.5, d: 1.5 })}
        ${at(30, 196, keycap('Ctrl+C', { w: 64 }), { d: 1.2 })}${txt(104, 215, 'stops watching', { size: 11, anchor: 'start', color: C.ink2, d: 1.3 })}
      `, { label: 'An app writes lines into app.log; tail -f in a terminal shows each new line as it arrives; Ctrl+C stops it' }),
    },
    {
      tag: 'Recap',
      title: 'Your reading toolkit',
      body: `<ul><li><code>cat</code>: the whole file (short files)</li><li><code>less</code>: page by page, search with <b>/</b>, quit with <b>q</b></li><li><code>head</code> / <code>tail</code>: first or last 10 lines, <code>-n</code> to change</li><li><code>tail -f</code>: follow a growing file</li></ul>`,
      scene: () => svg(`
        ${panel(14, 20, 228, 214, { fill: '#FFFFFF', r: 18 })}
        ${[['cat notes.txt', 'whole file', C.sky], ['less big.log', 'page by page', C.lilac], ['head -n 5 a.txt', 'first 5', '#12997B'], ['tail -n 5 a.txt', 'last 5', C.coral], ['tail -f app.log', 'live', '#D08E10']].map(([c, w, col], i) => {
          const y = 52 + i * 40;
          return `<rect x="26" y="${y - 18}" width="6" height="26" rx="3" fill="${col}" class="fadein" style="--d:${(.2 + i * .15).toFixed(2)}s"/>
          ${mono(40, y - 2, c, { size: 11, d: .2 + i * .15 })}${txt(40, y + 12, w, { size: 10, anchor: 'start', color: C.muted, d: .25 + i * .15 })}`;
        }).join('')}
        ${at(258, 36, nimbus({ mood: 'wink' }), { s: 1.1, anim: 'float', d: .9 })}
        ${at(266, 120, doc({ lines: 5, accent: C.lilac }), { s: 1.5, d: 1 })}
      `, { label: 'Recap card listing cat, less, head, tail and tail -f, with Nimbus and a document' }),
    },
  ],
  quiz: [
    { q: 'You need to read a 5,000-line log and search it for the word “error”. Which command fits best?', options: ['cat', 'less', 'head', 'tail -f'], answer: 1, why: '<code>less</code> shows one page at a time and lets you search with <b>/</b>. <code>cat</code> would flood the screen.' },
    { q: 'What does <code>head notes.txt</code> show when you give no number?', options: ['The whole file', 'The first line', 'The last 10 lines', 'The first 10 lines'], answer: 3, why: 'With no <code>-n</code>, head prints the first 10 lines.' },
    { q: 'A web app keeps adding lines to <code>app.log</code>. You want to see each new line as it arrives. What do you run?', options: ['tail -f app.log', 'cat app.log', 'head -n 100 app.log', 'less -n app.log'], answer: 0, why: '<code>-f</code> means follow: tail keeps the file open and prints new lines until you press Ctrl+C.' },
    { q: 'You are inside <code>less</code> and want your prompt back. What do you press?', options: ['Space', 'n', 'q', 'b'], answer: 2, why: '<b>q</b> quits less. Space and b move between pages, n jumps to the next search match.' },
  ],
  recap: 'Use <b>cat</b> for short files, <b>less</b> to page and search long ones, <b>head</b> and <b>tail</b> for the start or end (10 lines unless you use <code>-n</code>), and <b>tail -f</b> to follow a growing log.',
  sources: [
    { label: 'man7.org: cat(1)', url: 'https://www.man7.org/linux/man-pages/man1/cat.1.html' },
    { label: 'man7.org: less(1)', url: 'https://www.man7.org/linux/man-pages/man1/less.1.html' },
    { label: 'man7.org: head(1)', url: 'https://www.man7.org/linux/man-pages/man1/head.1.html' },
    { label: 'man7.org: tail(1)', url: 'https://www.man7.org/linux/man-pages/man1/tail.1.html' },
  ],
};
