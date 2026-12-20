import { svg, at, C, esc, shadow, person, flow, pill, txt, bubble, nimbus, ground, check, cross, warn, clock } from '../art.js';
import { terminal, folder, doc } from '../art2.js';
import { card, code, area, tx, widget, sortGame, good, bad, note } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
const G = '#0F9D7E';

/** A file as a page with real text lines. hi: indexes to highlight. */
const page = (name, lines, { w = 70, c = C.sky, hi = [], lh = 13, size = 9.5 } = {}) => {
  const h = 26 + Math.max(1, lines.length) * lh;
  return `${shadow(w * 0.9, w / 2, h + 2)}<rect width="${w}" height="${h}" rx="9" fill="#fff" stroke="#CDD5F2" stroke-width="1.3"/>
  <path d="M0 9 a9 9 0 0 1 9 -9 h${w - 18} a9 9 0 0 1 9 9 v8 h-${w}z" fill="${c}"/>
  <text x="${w / 2}" y="12.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff" ${MONO}>${esc(name)}</text>
  ${lines.map((l, i) => `${hi.includes(i) ? `<rect x="4" y="${20 + i * lh}" width="${w - 8}" height="${lh}" rx="4" fill="${C.sun2}"/>` : ''}<text x="8" y="${20 + i * lh + lh * 0.75}" font-size="${size}" font-weight="700" fill="${hi.includes(i) ? C.ink : C.muted}" ${MONO}>${esc(l)}</text>`).join('')}`;
};

/** Magnifying glass, ~44 x 44. */
const lens = (c = C.sky) => `<circle cx="17" cy="17" r="14" fill="#fff" fill-opacity=".35" stroke="${c}" stroke-width="5"/><path d="M8 12 a10 10 0 0 1 8 -6" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M28 28 L42 42" stroke="${C.ink2}" stroke-width="7" stroke-linecap="round"/>`;

/** Bookshelf, ~130 x 150. */
const shelf = () => {
  const cols = [C.coral, C.sky, C.sun, C.mint, C.lilac, C.pink, C.sky, C.coral, C.mint];
  let books = '';
  [0, 1, 2].forEach((r) => {
    let x = 10;
    for (let k = 0; k < 7; k++) { const w = 10 + ((k * 7 + r * 3) % 6), h = 30 + ((k * 5 + r) % 10); books += `<rect x="${x}" y="${44 + r * 48 - h}" width="${w}" height="${h}" rx="2.5" fill="${cols[(k + r * 2) % cols.length]}"/>`; x += w + 2.5; }
  });
  return `${shadow(130, 65, 152)}<rect width="130" height="152" rx="10" fill="#B9835A"/><rect x="5" y="5" width="120" height="142" rx="6" fill="#F3E5D5"/>
  ${[0, 1, 2].map((r) => `<rect x="4" y="${44 + r * 48}" width="122" height="6" rx="3" fill="#A06F48"/>`).join('')}${books}`;
};

const cmdline = (x, y, s, { d = 0 } = {}) => {
  const w = Math.round(s.length * 6.3 + 34);
  return `<g transform="translate(${x - w / 2} ${y - 12})"><g class="pop" style="--d:${d}s"><rect width="${w}" height="24" rx="9" fill="${C.ink}"/>
  <text x="11" y="16" font-size="10.5" font-weight="800" fill="#5BE3B5" ${MONO}>$</text><text x="24" y="16" font-size="10.5" font-weight="700" fill="#F4F6FF" ${MONO}>${esc(s)}</text></g></g>`;
};

// Sample log for the grep Try it.
const LOG = ['Error: disk full', 'login ok', 'error: timeout', 'no errors today', 'backup ok', 'ERROR: network'];
const FLAGS = [['i', 'ignore case'], ['v', 'invert'], ['n', 'line numbers'], ['c', 'count'], ['w', 'whole word']];

export default {
  id: 'lx-grep-find',
  title: 'Finding things: grep and find',
  steps: [
    {
      tag: 'Story',
      title: 'Two questions in a library',
      body: `<p>In a library you might ask two different things:</p>
             <ul><li>“Which pages <b>mention</b> dragons?” You must read <b>inside</b> the books.</li>
             <li>“Where is the book <b>called</b> Atlas?” You walk the shelves and check the labels.</li></ul>
             <p>Linux has a tool for each: <code>grep</code> reads inside files, <code>find</code> checks names and details.</p>`,
      key: 'grep looks inside files. find looks at the files themselves.',
      scene: () => svg(`${ground(234)}
        ${at(12, 64, page('story.txt', ['the castle', 'a dragon flew', 'over the hill'], { w: 96, hi: [1], c: C.coral }), { d: .1 })}
        ${at(100, 92, lens(C.coral), { s: 1, d: .4 })}
        ${pill(72, 182, 'read inside → grep', { bg: C.coral, size: 10, d: .6 })}
        ${at(146, 70, `<g transform="scale(.9)">${shelf()}</g>`, { d: .2 })}
        <g class="blink" style="--d:1s"><rect x="217" y="159" width="20" height="40" rx="5" fill="none" stroke="${C.sun}" stroke-width="3"/></g>
        ${at(292, 156, person({ color: C.sky }), { s: 1.05, d: .5 })}${bubble(262, 62, ['where is', 'atlas.pdf?'], { w: 88, tail: 'br', d: .8 })}
        ${pill(282, 228, 'check labels → find', { bg: C.sky, size: 10, d: 1 })}
      `, { label: 'A magnifying glass reads a line inside a page, while a person scans the labels on a bookshelf' }),
    },
    {
      tag: 'Big idea',
      title: 'grep prints the matching lines',
      body: `<p><code>grep error app.log</code> reads <code>app.log</code> line by line and prints every line that contains <b>error</b>. Lines without it are skipped.</p>
             <p>The word you search for is a <b>pattern</b>. It can be plain text or a <b>[[regular expression|regular-expression]]</b>. With no file name, grep reads its [[stdin]], so it works at the end of a [[pipe]] too.</p>`,
      key: 'grep pattern file: only matching lines come out.',
      scene: () => svg(`
        ${cmdline(180, 20, 'grep error app.log')}
        ${at(12, 48, page('app.log', ['10:01 start', '10:02 error: disk', '10:05 login', '10:07 error: slow', '10:09 done'], { w: 126, hi: [1, 3], lh: 16, size: 10 }), { d: .1 })}
        ${flow('M142 92 L 176 108', { color: C.sun, dur: 1, dots: 2, delay: .5 })}
        ${at(176, 92, lens(C.sun), { s: 1.1, d: .3 })}
        ${flow('M228 132 L 236 132', { color: C.mint, dur: .8, dots: 1, delay: .8 })}
        ${at(14, 166, page('skipped', ['10:01 start', '10:05 login'], { w: 112, c: C.muted }), { s: .9, d: .9 })}
        ${at(206, 154, terminal([['10:02 error: disk', '#FFD98A'], ['10:07 error: slow', '#FFD98A']], { w: 144, h: 74, size: 10, title: '', d: .9 }), { d: .7 })}
        ${pill(278, 242, '2 lines printed', { bg: G, size: 10.5, d: 1.2 })}
      `, { label: 'grep reads app.log and prints only the two lines that contain the word error' }),
    },
    {
      tag: 'Try it',
      title: 'Flip the switches',
      body: `<p>Search a small log for <code>error</code>. Turn options on and off and compare the output:</p>
             <ul><li><code>-i</code> ignore upper and lower case</li><li><code>-v</code> show lines that do <b>not</b> match</li><li><code>-n</code> add line numbers · <code>-c</code> only count</li><li><code>-w</code> whole words only</li></ul>`,
      key: 'Options change which lines match and how they are shown.',
      mount(el) {
        const f = { i: false, v: false, n: false, c: false, w: false };
        const paint = widget(el, {
          view: '0 0 360 196', label: 'A six line log file with the lines grep selects highlighted, and grep output beside it',
          controls: `<div class="w-row">${FLAGS.map(([k, l]) => `<button class="w-pill" data-f="${k}" title="${l}">-${k}</button>`).join('')}</div>
            <div data-cmd style="font:700 12.5px ui-monospace,Menlo,Consolas,monospace;color:#1B1F3B;text-align:center;padding:10px 6px 0"></div>`,
        }, (sv, ro) => {
          const re = new RegExp(f.w ? '(?<![A-Za-z0-9_])error(?![A-Za-z0-9_])' : 'error', f.i ? 'i' : '');
          const sel = LOG.map((l) => re.test(l) !== f.v);
          const outLines = f.c ? [String(sel.filter(Boolean).length)] : LOG.flatMap((l, i) => (sel[i] ? [`${f.n ? `${i + 1}:` : ''}${l}`] : []));
          let o = `<rect x="6" y="6" width="166" height="184" rx="12" fill="#fff" stroke="#CDD5F2" stroke-width="1.4"/>
            <path d="M6 18 a12 12 0 0 1 12 -12 h142 a12 12 0 0 1 12 12 v8 h-166z" fill="${C.sky}"/>${tx(89, 21, 'log.txt', { size: 10.5, color: '#fff', weight: 800 })}`;
          LOG.forEach((l, i) => {
            const y = 34 + i * 25;
            o += `<rect x="12" y="${y}" width="154" height="21" rx="6" fill="${sel[i] ? C.sun2 : '#F4F6FD'}" stroke="${sel[i] ? C.sun : 'none'}" stroke-width="1.2"/>
              <text x="20" y="${y + 14.5}" font-size="10.5" font-weight="800" fill="${C.muted}" ${MONO}>${i + 1}</text>
              <text x="34" y="${y + 14.5}" font-size="10.5" font-weight="700" fill="${sel[i] ? C.ink : C.muted}" ${MONO}>${esc(l)}</text>`;
          });
          o += flow('M174 98 L 184 98', { color: C.sun, dur: .7, dots: 1, r: 3 });
          o += `<g transform="translate(186 6)">${terminal(outLines.length ? outLines.map((l) => [l, '#FFD98A']) : [['(no output)', '#8C93C8']], { w: 168, h: 184, size: 10.5, title: 'output', typing: false })}</g>`;
          sv.innerHTML = o;
          const n = sel.filter(Boolean).length;
          ro.innerHTML = f.c ? note(`-c prints only how many lines were selected: ${n}`) : n ? good(`${n} line${n > 1 ? 's' : ''} printed`) + (f.w && !f.v ? note('“errors” is not the whole word') : '') : bad('No line matches');
          el.querySelectorAll('[data-f]').forEach((b) => b.setAttribute('aria-pressed', String(f[b.dataset.f])));
          const opts = FLAGS.filter(([k]) => f[k]).map(([k]) => `-${k}`).join(' ');
          el.querySelector('[data-cmd]').textContent = `grep ${opts ? `${opts} ` : ''}error log.txt`;
        });
        el.onclick = (e) => { const b = e.target.closest('[data-f]'); if (b) { f[b.dataset.f] = !f[b.dataset.f]; paint(); } };
      },
    },
    {
      tag: 'Big idea',
      title: 'Search a whole folder',
      body: `<p>Add <code>-r</code> (recursive) and grep searches every file in a folder and the folders inside it: <code>grep -r "TODO" .</code></p>
             <p>Each result starts with the file it came from. Add <code>-l</code> to list only the file names. Put the pattern in quotes, so the shell passes it to grep unchanged.</p>`,
      key: 'grep -r searches every file under a folder.',
      scene: () => svg(`
        ${cmdline(180, 20, 'grep -r "TODO" .')}
        ${at(22, 52, folder({ label: '.' }), { s: 1.2, d: .1 })}
        <path d="M50 102 V210 M50 132 H76 M50 172 H76 M50 210 H76" stroke="#BCC6EC" stroke-width="2.2" fill="none" stroke-linecap="round" class="fadein" style="--d:.2s"/>
        ${at(80, 116, doc({ lines: 3, accent: C.coral }), { s: .62, d: .3 })}${tx(110, 136, 'notes.txt', { size: 10, anchor: 'start', color: C.ink2 })}
        ${at(80, 156, doc({ lines: 3, accent: C.muted }), { s: .62, d: .4 })}${tx(110, 176, 'list.txt', { size: 10, anchor: 'start', color: C.muted })}
        ${at(78, 196, folder({ color: C.sky }), { s: .62, d: .5 })}${tx(110, 214, 'site/app.js', { size: 10, anchor: 'start', color: C.ink2 })}
        ${at(170, 118, check(), { s: .8, d: 1 })}${at(170, 198, check(), { s: .8, d: 1.1 })}${at(170, 158, cross(C.muted), { s: .8, d: 1.05 })}
        ${flow('M50 104 V 210', { color: C.sun, dur: 1.6, dots: 1, delay: .4 })}
        ${at(198, 62, terminal([['./notes.txt:', '#A9B2E6'], ['TODO call Ravi', '#FFD98A'], ['./site/app.js:', '#A9B2E6'], ['// TODO fix menu', '#FFD98A']], { w: 150, h: 104, size: 10, title: '', cursor: false, d: .6 }), { d: .5 })}
        ${pill(273, 186, 'file name, then the line', { bg: C.ink, size: 10, d: 1.2 })}
        ${pill(273, 216, '-l : names only', { bg: C.lilac, size: 10, d: 1.3 })}
      `, { label: 'grep -r walks a folder, finds TODO in two of three files and prints each file name with its matching line' }),
    },
    {
      tag: 'Big idea',
      title: 'find walks the folder tree',
      body: `<p><code>find</code> starts at a folder and visits <b>everything</b> under it. For each file it runs your tests, and prints the ones that pass.</p>
             <p><code>find . -name "*.jpg"</code> lists every file whose name ends in <code>.jpg</code>. The <code>.</code> means “start here”. Keep the quotes so the shell does not expand the <code>*</code> first.</p>`,
      key: 'find starting-folder tests: it checks names, not contents.',
      scene: () => {
        const rows = [['.', 0, 'f'], ['photos', 1, 'f'], ['cat.jpg', 2, 'm'], ['dog.png', 2, 'x'], ['docs', 1, 'f'], ['plan.txt', 2, 'x'], ['map.jpg', 2, 'm']];
        let tree = '';
        rows.forEach(([n, lv, k], i) => {
          const x = 18 + lv * 26, y = 32 + i * 29;
          if (k === 'm') tree += `<rect x="${x - 4}" y="${y - 3}" width="${n.length * 6.6 + 34}" height="24" rx="8" fill="${C.mint2}" stroke="${C.mint}" stroke-width="1.4" class="pop" style="--d:${(0.9 + i * 0.12).toFixed(2)}s"/>`;
          tree += at(x, y, k === 'f' ? `<g transform="scale(.42)">${folder()}</g>` : `<g transform="scale(.34)">${doc({ lines: 3, accent: k === 'm' ? C.mint : C.muted })}</g>`, { d: .1 + i * .08 });
          tree += `<text x="${x + 24}" y="${y + 13}" font-size="10.5" font-weight="700" fill="${k === 'x' ? C.muted : C.ink}" ${MONO}>${esc(n)}</text>`;
        });
        return svg(`
          <path d="M27 50 V157 M27 70 H41 M27 157 H41 M53 79 V128 M53 99 H67 M53 128 H67 M53 166 V215 M53 186 H67 M53 215 H67" stroke="#BCC6EC" stroke-width="2" fill="none" stroke-linecap="round"/>
          ${flow('M27 50 V 70 H 53 V 128', { color: C.sky, dur: 1.6, dots: 1, delay: .3 })}${flow('M27 70 V 157 H 53 V 215', { color: C.sky, dur: 1.8, dots: 1, delay: .9 })}
          ${tree}
          ${at(188, 40, terminal(['$ find . -name "*.jpg"', ['./photos/cat.jpg', '#5BE3B5'], ['./docs/map.jpg', '#5BE3B5']], { w: 162, h: 92, size: 9.5, title: '' }), { d: .4 })}
          ${pill(269, 158, 'visits every folder', { bg: C.sky, size: 10.5, d: 1.2 })}
          ${pill(269, 188, 'prints what passes the test', { bg: G, size: 10.5, d: 1.4 })}
        `, { label: 'find walks a folder tree and prints the two files whose names end in .jpg' });
      },
    },
    {
      tag: 'Fact',
      title: 'More tests for find',
      body: `<ul><li><code>-type f</code> files only (<code>-type d</code>: folders only).</li>
             <li><code>-iname</code> like <code>-name</code>, but ignores case.</li>
             <li><code>-size +100M</code> bigger than 100 MiB.</li>
             <li><code>-mtime -7</code> changed less than 7 days ago.</li></ul>
             <p>Tests placed side by side must <b>all</b> pass.</p>`,
      key: 'Stack tests to narrow the search.',
      scene: () => svg(`
        ${card(14, 14, 162, 62, { title: '-type f', lines: ['only files'], icon: `<g transform="translate(3 0) scale(.5)">${doc({ lines: 3 })}</g>`, color: C.sky, d: .1, size: 13 })}
        ${card(184, 14, 162, 62, { title: '-iname', lines: ['Cat.JPG = cat.jpg'], icon: `<text x="13" y="19" text-anchor="middle" font-size="15" font-weight="800" fill="${C.lilac}" font-family="DM Sans, sans-serif">Aa</text>`, color: C.lilac, d: .25, size: 13 })}
        ${card(14, 86, 162, 62, { title: '-size +100M', lines: ['over 100 MiB'], icon: `<rect x="2" y="16" width="6" height="10" rx="2" fill="${C.sun}"/><rect x="10" y="9" width="6" height="17" rx="2" fill="${C.sun}"/><rect x="18" y="2" width="6" height="24" rx="2" fill="${C.coral}"/>`, color: C.sun, d: .4, size: 13 })}
        ${card(184, 86, 162, 62, { title: '-mtime -7', lines: ['in the last 7 days'], icon: clock(C.mint), color: C.mint, d: .55, size: 13 })}
        ${txt(180, 176, 'all tests together', { size: 10.5, color: C.muted, d: .8 })}
        ${code(26, 186, 308, ['find ~ -type f -size +100M -mtime -7'], { size: 10.5, d: .9 })}
      `, { label: 'Four find tests: type, iname, size and mtime, then all of them combined in one command' }),
    },
    {
      tag: 'Try it',
      title: 'grep or find?',
      body: `<p>For each job, pick the right tool. Ask yourself: do I need to look <b>inside</b> files, or at their <b>names and details</b>?</p>`,
      key: 'Inside the file: grep. The file itself: find.',
      mount: (el) => sortGame(el, {
        prompt: 'Which tool fits?',
        bins: [{ id: 'grep', name: 'grep', sub: 'reads inside files' }, { id: 'find', name: 'find', sub: 'checks names and details' }],
        items: [
          ['Where is the file called report.pdf?', 'find', 'You know the <b>name</b>, not the contents: <code>find ~ -name report.pdf</code>.'],
          ['Which lines of app.log mention “timeout”?', 'grep', 'You need lines <b>inside</b> a file: <code>grep timeout app.log</code>.'],
          ['Files over 1 GiB in my home folder', 'find', 'Size is a detail of the file: <code>find ~ -size +1G</code>.'],
          ['Does config.txt contain the word “port”?', 'grep', 'That is about the contents: <code>grep port config.txt</code>.'],
          ['Every folder named node_modules', 'find', 'Folders by name: <code>find . -type d -name node_modules</code>.'],
          ['How many lines of access.log contain 404?', 'grep', '<code>grep -c 404 access.log</code> counts matching lines.'],
        ],
      }),
    },
    {
      tag: 'Careful',
      title: 'Look before you delete',
      body: `<p><code>find</code> can delete what it finds with <code>-delete</code>. There is no bin to restore from.</p>
             <p>Run the command <b>without</b> <code>-delete</code> first and read the list. Then add <code>-delete</code> at the <b>end</b>. find reads its tests left to right, so <code>-delete</code> written first would delete everything under the start folder.</p>`,
      key: 'Print first, delete second, and put -delete last.',
      scene: () => svg(`
        ${pill(30, 22, '1', { bg: C.sky, d: 0 })}${at(46, 10, terminal(['$ find . -name "*.tmp"', ['./a.tmp', '#5BE3B5'], ['./cache/b.tmp', '#5BE3B5']], { w: 200, h: 78, size: 10, title: 'look first', cursor: false }), { d: .1 })}${pill(300, 48, 'read the list', { bg: C.sky, size: 10, d: .5 })}
        ${pill(30, 112, '2', { bg: G, d: .6 })}${at(46, 100, terminal(['$ find . -name "*.tmp" -delete'], { w: 230, h: 50, size: 10, title: 'then delete', d: .6 }), { d: .6 })}
        ${at(286, 108, check(), { s: 1.3, d: 1 })}
        ${at(14, 168, `<rect width="332" height="70" rx="16" fill="${C.coral2}" stroke="${C.coral}" stroke-width="1.6"/>`, { anim: 'rise', d: 1.1 })}
        ${at(28, 186, warn(), { s: 1.2, d: 1.2 })}
        ${code(72, 178, 262, ['find . -delete -name "*.tmp"'], { size: 10, d: 1.2 })}
        ${txt(203, 228, '-delete first: everything under . is gone', { size: 10.5, color: '#B5321E', d: 1.3 })}
      `, { label: 'Step one lists the .tmp files, step two deletes them; putting -delete first would delete everything' }),
    },
    {
      tag: 'Recap',
      title: 'Two ways to search',
      body: `<ul><li><code>grep pattern file</code> prints lines that match. <code>-i -v -n -c -w -r</code> adjust it.</li>
             <li><code>find folder tests</code> lists files by name, type, size or age.</li>
             <li>Quote patterns. Look before you <code>-delete</code>.</li></ul>`,
      scene: () => svg(`${ground(232)}
        ${at(142, 14, nimbus({ mood: 'happy' }), { s: .9, anim: 'float', d: 1 })}
        ${at(30, 86, page('app.log', ['ok', 'error: disk', 'ok'], { w: 96, hi: [1], c: C.coral }), { d: .1 })}${at(110, 100, lens(C.coral), { s: .9, d: .4 })}
        ${pill(78, 190, 'grep: inside', { bg: C.coral, d: .6 })}
        ${at(226, 96, folder(), { s: 1.3, d: .3 })}${at(272, 116, `<g transform="scale(.6)">${doc({ lines: 3, accent: C.mint })}</g>`, { d: .5 })}${at(300, 140, check(), { s: .9, d: .8 })}
        ${pill(270, 190, 'find: the files', { bg: C.sky, d: .7 })}
      `, { label: 'Recap: a magnifier on a highlighted log line for grep, and a folder with a found file for find' }),
    },
  ],
  quiz: [
    { q: 'What does grep -v ok log.txt print?', options: ['Only the lines containing ok', 'The number of lines with ok', 'Every line that does not contain ok', 'The file names that contain ok'], answer: 2, why: '<code>-v</code> inverts the match: it selects the lines that do <b>not</b> match.' },
    { q: 'You want every .log file anywhere under /var/log. Which command?', options: ['grep -r ".log" /var/log', 'find /var/log -name "*.log"', 'ls | grep log', 'find .log /var/log'], answer: 1, why: 'You are looking for files by <b>name</b>, so use <code>find</code> with a <code>-name</code> test. <code>grep -r</code> would search the contents.' },
    { q: 'Why write find . -name "*.jpg" with quotes?', options: ['So the shell hands the pattern to find instead of expanding * itself', 'Quotes make find faster', 'find needs quotes around every word', 'They make the match ignore case'], answer: 0, why: 'Without quotes, the shell may replace <code>*.jpg</code> with matching names in the current folder before find even starts.' },
    { q: 'grep -c error app.log prints 3. What does that tell you?', options: ['The word error appears exactly 3 times', 'grep found 3 files', 'There were 3 errors in grep itself', '3 lines contain error'], answer: 3, why: '<code>-c</code> counts matching <b>lines</b>. A line with error twice still counts once.' },
  ],
  recap: '<b>grep</b> prints the lines inside files that match a pattern; <b>find</b> walks a folder tree and lists files by name, type, size or age. Quote your patterns, and check the list before using <b>-delete</b>.',
  sources: [
    { label: 'GNU grep manual', url: 'https://www.gnu.org/software/grep/manual/grep.html' },
    { label: 'man7.org: grep(1)', url: 'https://man7.org/linux/man-pages/man1/grep.1.html' },
    { label: 'man7.org: find(1), GNU findutils', url: 'https://man7.org/linux/man-pages/man1/find.1.html' },
  ],
};
