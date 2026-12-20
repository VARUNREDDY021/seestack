import { svg, at, C, person, gear, flow, pill, txt, nimbus, ground, esc, check, cross } from '../art.js';
import { terminal, robot, token, tokenW } from '../art2.js';
import { tx, widget, good, note } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';

// Mono text helper with a fixed character width, so we can point at parts of a line.
const mono = (x, y, s, { size = 20, color = C.ink, weight = 800, cls = 'fadein', d = 0 } = {}) =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${color}" ${MONO} class="${cls}" style="--d:${d}s">${esc(s)}</text>`;

// A keyboard key, ~w x 40.
const keycap = (label, w = 56, c = '#FFFFFF') => `<rect y="4" width="${w}" height="38" rx="9" fill="#AEB8E0"/><rect width="${w}" height="38" rx="9" fill="${c}" stroke="#CDD5F2" stroke-width="1.4"/><text x="${w / 2}" y="24" text-anchor="middle" font-size="13" font-weight="800" fill="${C.ink}" font-family="DM Sans, sans-serif">${esc(label)}</text>`;

// Command parts in their colours.
const PART = { cmd: C.sky, opt: C.coral, arg: C.mint };

export default {
  id: 'lx-terminal',
  title: 'Meet the terminal',
  steps: [
    {
      tag: 'Story',
      title: 'Ordering through a window',
      body: `<p>At a takeaway counter you speak through a small window. Behind it, a waiter listens, writes your order down and passes it to the kitchen. You never walk into the kitchen.</p>
             <p>Linux has the same set-up. The <b>[[terminal|terminal]]</b> is the window. The <b>[[shell|shell]]</b> is the waiter. The programs and the kernel are the kitchen.</p>`,
      key: 'You type into the window; the shell does the running.',
      scene: () => svg(`${ground(234)}
        ${at(16, 140, person({ color: C.coral }), { s: 1.55 })}
        ${at(78, 64, terminal(['$ ls', 'notes.txt'], { w: 128, h: 84, size: 10.5, title: 'terminal' }), { d: .2 })}
        ${flow('M210 106 L 238 106', { color: C.sky, dur: .9, dots: 1, delay: .7 })}
        ${at(242, 72, robot({ color: C.sky }), { s: 1.05, d: .4 })}
        ${flow('M296 106 C 312 106, 316 132, 316 150', { color: C.sun, dur: .9, dots: 1, delay: 1 })}
        ${at(300, 152, gear(C.ink2), { s: 1.05, d: .6 })}
        ${pill(142, 176, 'terminal = window', { bg: C.ink, size: 10.5, d: .8 })}${pill(267, 52, 'shell = waiter', { bg: C.sky, size: 10.5, d: .9 })}${pill(312, 206, 'kitchen', { bg: C.ink2, size: 10, d: 1 })}
      `, { label: 'A person types into a terminal window; the shell, drawn as a waiter, passes the order to the kitchen of programs' }),
    },
    {
      tag: 'Big idea',
      title: 'Terminal and shell: two programs',
      body: `<p>The <b>terminal</b> draws the window, shows text and sends your key presses on. On many Linux desktops <code>Ctrl</code>+<code>Alt</code>+<code>T</code> opens one.</p>
             <p>Inside it runs the <b>shell</b>. The shell reads each line you type, runs it and prints the answer. On most Linux systems the shell is <b>[[bash|bash]]</b>.</p>`,
      key: 'Terminal = the window. Shell = the program that understands you.',
      scene: () => svg(`
        ${at(30, 36, terminal(['$ echo hello', 'hello', '$ whoami', 'asha'], { w: 300, h: 128, size: 12, title: 'terminal window', cursor: false }), { anim: 'rise' })}
        <rect x="36" y="54" width="288" height="80" rx="12" fill="none" stroke="${C.sky}" stroke-width="2" stroke-dasharray="6 5" class="fadein" style="--d:1.2s"/>
        ${pill(98, 22, 'terminal: the window', { bg: C.ink, size: 10.5, d: .8 })}
        ${pill(250, 152, 'shell (bash): reads and runs', { bg: C.sky, size: 10.5, d: 1.3 })}
        ${at(30, 190, `<g transform="scale(.9)">${['Ctrl', 'Alt', 'T'].map((k, i) => `<g transform="translate(${i * 72} 0)">${keycap(k, 58)}</g>${i < 2 ? `<text x="${i * 72 + 65}" y="25" text-anchor="middle" font-size="15" font-weight="800" fill="${C.muted}" font-family="DM Sans, sans-serif">+</text>` : ''}`).join('')}</g>`, { d: 1.5 })}
        ${txt(292, 210, 'opens a terminal', { size: 10.5, color: C.muted, d: 1.7 })}${txt(292, 224, 'on many desktops', { size: 10.5, color: C.muted, d: 1.7 })}
      `, { label: 'A terminal window with the shell inside it, and the keys Ctrl, Alt and T that open one on many desktops' }),
    },
    {
      tag: 'Big idea',
      title: 'Reading the prompt',
      body: `<p>When the shell is ready it shows a <b>[[prompt|prompt]]</b>. A common one looks like this:</p>
             <ul><li><code>asha</code>: who you are</li><li><code>laptop</code>: which computer</li><li><code>~</code>: the folder you are in (~ means your home folder)</li><li><code>$</code>: ready, as a normal user. A <code>#</code> means you are <b>root</b>, the all-powerful user.</li></ul>
             <p>Each system can style its prompt differently.</p>`,
      key: '$ means “ready”. # means “careful, you are root”.',
      scene: () => {
        const sz = 22, cw = sz * 0.602, x0 = 180 - (14 * cw) / 2;
        const parts = [[0, 4, 'who', C.sky], [5, 6, 'computer', C.lilac], [12, 1, 'folder', C.mint], [13, 1, 'ready', C.sun]];
        return svg(`
          <rect x="18" y="34" width="324" height="64" rx="16" fill="#161A36" class="rise"/>
          <text x="${x0}" y="74" font-size="${sz}" font-weight="800" ${MONO}><tspan fill="#7FA5FF">asha</tspan><tspan fill="#DCE2FF">@</tspan><tspan fill="#B9A6FF">laptop</tspan><tspan fill="#DCE2FF">:</tspan><tspan fill="#5BE3B5">~</tspan><tspan fill="#FFD166">$</tspan></text>
          ${parts.map(([s, n, l, c], i) => { const a = x0 + s * cw, b = a + n * cw, m = (a + b) / 2, lx = [m, m, 262, 318][i]; return `<g class="fadein" style="--d:${(.5 + i * .2).toFixed(1)}s"><path d="M${a + 1} 106 v6 H${b - 1} v-6" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M${m} 112 V${118 + i * 3} H${lx} V134" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="round"/></g>${pill(lx, 144, l, { bg: c, size: 10, fg: i === 3 ? C.ink : '#fff', d: .6 + i * .2 })}`; }).join('')}
          <rect x="18" y="180" width="324" height="58" rx="16" fill="#fff" stroke="${C.coral}" stroke-width="1.8" class="rise" style="--d:1.4s"/>
          ${mono(36, 216, 'root@laptop:~#', { size: 16, color: C.ink, d: 1.5 })}${txt(270, 207, '# = root user', { size: 11, color: '#B5321E', d: 1.6 })}${txt(270, 223, 'can change anything', { size: 10, color: C.muted, d: 1.7 })}
        `, { label: 'The prompt asha@laptop:~$ split into who you are, which computer, the folder and the ready sign; below, a root prompt ending in #' });
      },
    },
    {
      tag: 'Big idea',
      title: 'Command, options, arguments',
      body: `<p>Most lines you type have up to three kinds of word, separated by spaces:</p>
             <ul><li><b>[[Command|command]]</b>: what to do. <code>ls</code> lists files.</li><li><b>[[Options|option]]</b>: how to do it. They usually start with <code>-</code>. <code>-l</code> means “long list”.</li><li><b>[[Arguments|argument]]</b>: what to do it to. <code>/etc</code> is a folder.</li></ul>`,
      key: 'Command, then options, then arguments.',
      scene: () => {
        const row = (y, words, d0) => {
          const ws = words.map(([w]) => tokenW(w, 15)), gap = 10, total = ws.reduce((a, b) => a + b, 0) + gap * (ws.length - 1);
          let x = 180 - total / 2;
          return words.map(([w, k, l], i) => { const o = token(x, y, w, { color: PART[k], size: 15, d: d0 + i * .2 }) + (l ? txt(x + ws[i] / 2, y + 44, l, { size: 10, color: PART[k], d: d0 + .3 + i * .2 }) : ''); x += ws[i] + gap; return o; }).join('');
        };
        return svg(`
          <rect x="14" y="16" width="332" height="104" rx="18" fill="#fff" fill-opacity=".8" stroke="#D5DCF7" stroke-width="1.6" class="fadein"/>
          ${txt(30, 36, 'list the /etc folder, long style', { size: 10.5, color: C.muted, anchor: 'start' })}
          ${row(50, [['ls', 'cmd', 'command'], ['-l', 'opt', 'option'], ['/etc', 'arg', 'argument']], .2)}
          <rect x="14" y="136" width="332" height="108" rx="18" fill="#fff" fill-opacity=".8" stroke="#D5DCF7" stroke-width="1.6" class="fadein" style="--d:.9s"/>
          ${txt(30, 156, 'copy the photos folder to backup', { size: 10.5, color: C.muted, anchor: 'start', d: .9 })}
          ${row(170, [['cp', 'cmd', 'command'], ['-r', 'opt', 'option'], ['photos', 'arg', 'argument 1'], ['backup', 'arg', 'argument 2']], 1)}
        `, { label: 'Two commands split into parts: ls -l /etc, and cp -r photos backup, with command, option and argument labels' });
      },
    },
    {
      tag: 'Try it',
      title: 'Build an ls command',
      body: `<p><code>ls</code> lists what is in a folder. Add options and pick a folder, and watch the output change. <code>-a</code> shows <b>all</b> files, even [[hidden ones|hidden-file]]. <code>-l</code> shows a <b>long</b> list with details.</p>`,
      key: 'Options change how; arguments change what.',
      mount(el) {
        let a = false, l = false, arg = '';
        const DIRS = {
          '': [['Documents', 'd', 'asha', 4096], ['Music', 'd', 'asha', 4096], ['notes.txt', 'f', 'asha', 220]],
          Documents: [['cv.pdf', 'f', 'asha', 48210], ['plan.txt', 'f', 'asha', 512]],
          '/etc': [['fstab', 'f', 'root', 657], ['hostname', 'f', 'root', 7], ['hosts', 'f', 'root', 221], ['passwd', 'f', 'root', 2918]],
        };
        const HIDDEN = { '': [['.bashrc', 'f', 'asha', 3771]] };
        const paint = widget(el, {
          view: '0 0 360 214', label: 'A terminal running ls with the options and folder you choose',
          controls: `<div class="w-row"><button class="w-pill" data-o="a"><code>-a</code> all</button><button class="w-pill" data-o="l"><code>-l</code> long</button></div>
            <div class="w-row"><button class="w-pill" data-g="">here (~)</button><button class="w-pill" data-g="Documents">Documents</button><button class="w-pill" data-g="/etc">/etc</button></div>`,
        }, (sv, ro) => {
          const own = arg === '/etc' ? 'root' : 'asha';
          let items = [...DIRS[arg]];
          if (a) items = [['.', 'd', own, 4096], ['..', 'd', arg === '/etc' ? 'root' : arg === 'Documents' ? 'asha' : 'root', 4096], ...(HIDDEN[arg] || []), ...items];
          const words = [['ls', 'cmd'], ...(a ? [['-a', 'opt']] : []), ...(l ? [['-l', 'opt']] : []), ...(arg ? [[arg, 'arg']] : [])];
          let x = 14;
          const chips = words.map(([w, k], i) => { const o = token(x, 6, w, { color: PART[k], size: 12, d: 0 }); x += tokenW(w, 12) + 8; return o; }).join('');
          const lines = [['$ ' + words.map(([w]) => w).join(' ')]];
          if (l) {
            lines.push(['total ' + (items.length * 4), '#8F9AD6']);
            items.forEach(([n, t, o, s]) => lines.push([`${t === 'd' ? 'drwxr-xr-x' : '-rw-r--r--'} ${t === 'd' ? 2 : 1} ${o} ${o} ${String(s).padStart(5)} Dec 20 09:41 ${n}`, t === 'd' ? '#7FA5FF' : '#DCE2FF']));
          } else {
            lines.push([items.map(([n]) => n).join('  '), '#DCE2FF']);
          }
          const keep = lines.map(([t, c]) => [t.startsWith('$ ') ? t : t.replace(/ /g, '\u00A0'), c]);
          sv.innerHTML = `${chips}<g transform="translate(6 40)">${terminal(keep, { w: 348, h: 170, size: 9.6, title: 'asha@laptop: ~', typing: false })}</g>`;
          ro.innerHTML = (l ? note('-l: one file per line, with owner and size') : note('Names only, side by side'))
            + (a ? good('-a: hidden files and . .. appear') : '');
          el.querySelectorAll('[data-o]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.o === 'a' ? a : l)));
          el.querySelectorAll('[data-g]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.g === arg)));
        });
        el.onclick = (e) => {
          const o = e.target.closest('[data-o]'), g = e.target.closest('[data-g]');
          if (o) { if (o.dataset.o === 'a') a = !a; else l = !l; paint(); }
          if (g) { arg = g.dataset.g; paint(); }
        };
      },
    },
    {
      tag: 'Careful',
      title: 'Spaces and capitals matter',
      body: `<p>The shell splits your line at every <b>space</b>. So <code>cd My Photos</code> looks like two arguments, and <code>cd</code> refuses. Put the name in quotes: <code>cd "My Photos"</code>.</p>
             <p>Linux also treats <b>capitals</b> as different letters. <code>documents</code> and <code>Documents</code> are two different names.</p>`,
      key: 'Quote names with spaces. Copy capitals exactly.',
      scene: () => svg(`
        ${at(14, 16, terminal([
          '$ cd My Photos',
          ['bash: cd: too many arguments', '#FF9E8F'],
          '$ cd "My Photos"',
          '$ ls documents',
          ['ls: cannot access \'documents\':', '#FF9E8F'],
          ['No such file or directory', '#FF9E8F'],
          '$ ls Documents',
          ['cv.pdf\u00A0\u00A0plan.txt', '#9CF0D2'],
        ], { w: 260, h: 172, size: 10.5, title: 'asha@laptop: ~', cursor: false }), { anim: 'rise' })}
        ${[[37, false, .6], [70, true, 1], [103, false, 1.6], [136, true, 2.4]].map(([y, ok, d]) => at(282, y, ok ? check() : cross(), { s: .75, d })).join('')}
        ${pill(180, 214, 'one name with a space? use quotes', { bg: C.ink, size: 10.5, d: 2.6 })}
        ${pill(180, 242, 'documents ≠ Documents', { bg: C.coral, size: 10.5, d: 2.8 })}
      `, { label: 'A terminal shows cd My Photos failing with too many arguments, working with quotes, and ls documents failing because of a lowercase letter' }),
    },
    {
      tag: 'Fact',
      title: 'Two keys that save typing',
      body: `<ul><li><b>Tab</b> finishes a name for you. Type <code>cd Doc</code>, press Tab, and bash fills in <code>Documents/</code>. Fewer typos.</li>
             <li><b>Up arrow</b> brings back your earlier commands, one by one, so you can run or fix them again.</li></ul>`,
      key: 'Tab completes names. Up arrow recalls history.',
      scene: () => svg(`
        ${at(16, 22, terminal([], { w: 328, h: 74, size: 13, title: 'terminal', cursor: false }), { anim: 'rise' })}
        <text x="30" y="66" font-size="15" font-weight="700" ${MONO}><tspan fill="#5BE3B5">$</tspan><tspan fill="#F4F6FF"> cd Doc</tspan><tspan fill="#FFD166" class="fadein" style="--d:1s">uments/</tspan></text>
        ${at(36, 128, keycap('Tab', 78, C.sun2), { d: .4 })}${flow('M120 148 L 150 148', { color: C.sun, dur: .8, dots: 1, delay: .7 })}${txt(156, 146, 'fills in the rest', { size: 11.5, anchor: 'start', d: .8 })}${txt(156, 162, 'of the name', { size: 10.5, color: C.muted, anchor: 'start', d: .8 })}
        ${at(48, 192, keycap('↑', 54, C.sky2), { d: 1.2 })}${flow('M120 212 L 150 212', { color: C.sky, dur: .8, dots: 1, delay: 1.4 })}${txt(156, 210, 'brings back the', { size: 11.5, anchor: 'start', d: 1.5 })}${txt(156, 226, 'last command', { size: 10.5, color: C.muted, anchor: 'start', d: 1.5 })}
        ${at(276, 150, nimbus({ mood: 'wink' }), { s: .9, anim: 'float', d: 1.7 })}
      `, { label: 'Typing cd Doc and pressing Tab completes it to Documents; the up arrow key brings back the last command' }),
    },
    {
      tag: 'Recap',
      title: 'Your new window',
      body: `<ul><li>The <b>terminal</b> is the window; the <b>shell</b> (usually bash) reads and runs what you type.</li><li>The <b>prompt</b> says who and where you are. <code>$</code> = ready, <code>#</code> = root.</li><li>A line is a <b>command</b>, then <b>options</b>, then <b>arguments</b>.</li><li>Spaces and capitals matter. Tab and ↑ save typing.</li></ul>`,
      scene: () => svg(`${ground(236)}
        ${at(26, 50, terminal(['$ ls -a Documents', ['.  ..  cv.pdf  plan.txt', '#DCE2FF']], { w: 236, h: 100, size: 9.8, title: 'asha@laptop: ~' }), { anim: 'rise' })}
        ${at(270, 120, robot({ color: C.sky }), { s: 1.1, d: .6 })}${at(22, 172, person({ color: C.lilac }), { s: 1.2, d: .4 })}
        ${pill(160, 176, 'command · options · arguments', { bg: C.ink, size: 10.5, d: 1 })}
      `, { label: 'Recap: a person, a terminal running ls -a Documents and the shell robot' }),
    },
  ],
  quiz: [
    { q: 'Which program reads your typed line and runs it?', options: ['The terminal window', 'The shell', 'The keyboard', 'The desktop wallpaper'], answer: 1, why: 'The [[terminal|terminal]] only shows the window. The [[shell|shell]] (often bash) understands and runs the command.' },
    { q: 'In “cp -r photos backup”, what is -r?', options: ['An option', 'The command', 'A folder name', 'The prompt'], answer: 0, why: 'It starts with - and changes how cp works ([[recursive|recursive]] copy). <code>photos</code> and <code>backup</code> are the [[arguments|argument]].' },
    { q: 'Your prompt suddenly ends in # instead of $. What does it mean?', options: ['The shell crashed', 'You are in a new folder', 'Nothing important', 'You are root, so every command can change anything'], answer: 3, why: 'In bash, # in the [[prompt|prompt]] means you are the root user. Slow down and double-check each command.' },
    { q: 'You type cd My Photos and get “too many arguments”. What fixes it?', options: ['CD My Photos', 'cd My-Photos', 'cd "My Photos"', 'Restart the terminal'], answer: 2, why: 'Quotes keep the two words together as one name, so cd gets one argument.' },
  ],
  recap: 'The <b>terminal</b> is the window and the <b>shell</b> runs your commands. Each line is a <b>command</b>, then <b>options</b> (how), then <b>arguments</b> (what), and the <b>prompt</b> tells you who and where you are.',
  sources: [
    { label: 'GNU Bash manual: What is a shell?', url: 'https://www.gnu.org/software/bash/manual/html_node/What-is-a-shell_003f.html' },
    { label: 'GNU Bash manual: Controlling the prompt ($ and #)', url: 'https://www.gnu.org/software/bash/manual/html_node/Controlling-the-Prompt.html' },
    { label: 'Ubuntu tutorial: The Linux command line for beginners', url: 'https://ubuntu.com/tutorials/command-line-for-beginners' },
    { label: 'GNU Coreutils manual: ls invocation', url: 'https://www.gnu.org/software/coreutils/manual/html_node/ls-invocation.html' },
    { label: 'GNU Bash manual: Commands for completion (Tab)', url: 'https://www.gnu.org/software/bash/manual/html_node/Commands-For-Completion.html' },
  ],
};
