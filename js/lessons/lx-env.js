import { svg, at, C, esc, shadow, person, flow, pill, txt, bubble, nimbus, ground, check, cross } from '../art.js';
import { terminal, doc, folder } from '../art2.js';
import { card, versus, code, tx, widget, good, bad, note } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
const G = '#0F9D7E';

/** A name tag holding NAME=value, w x 30. */
const tag = (name, value, { c = C.sky, w = 150, dim = false } = {}) => `${shadow(w * 0.9, w / 2, 32)}
  <rect width="${w}" height="30" rx="9" fill="${dim ? '#F1F3FB' : '#fff'}" stroke="${dim ? '#C9D0EA' : c}" stroke-width="1.6" ${dim ? 'stroke-dasharray="4 3"' : ''}/>
  <rect x="5" y="5" width="${Math.round(name.length * 6.6 + 12)}" height="20" rx="6" fill="${dim ? '#C9D0EA' : c}"/>
  <text x="11" y="19" font-size="10.5" font-weight="800" fill="#fff" ${MONO}>${esc(name)}</text>
  <text x="${Math.round(name.length * 6.6 + 22)}" y="19" font-size="10.5" font-weight="700" fill="${dim ? C.muted : C.ink}" ${MONO}>${esc(value)}</text>`;

/** Small trip card held by a person. */
const tripCard = (lines, c = C.sun) => `${shadow(50, 26, 40)}<rect width="54" height="38" rx="7" fill="#fff" stroke="${c}" stroke-width="1.6"/><rect width="54" height="9" rx="4" fill="${c}"/>
  ${lines.map((l, i) => `<text x="27" y="${21 + i * 11}" text-anchor="middle" font-size="9.5" font-weight="800" fill="${C.ink}" ${MONO}>${esc(l)}</text>`).join('')}`;

/** A PATH folder as a numbered drawer, w x 34. */
const drawer = (n, name, c = C.sky, w = 190) => `${shadow(w * 0.9, w / 2, 36)}<rect width="${w}" height="34" rx="11" fill="#fff" stroke="#CDD5F2" stroke-width="1.5"/>
  <circle cx="18" cy="17" r="10" fill="${c}"/><text x="18" y="21" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" ${MONO}>${n}</text>
  <g transform="translate(34 8) scale(.4)">${folder({ color: C.sun })}</g>
  <text x="60" y="21.5" font-size="11" font-weight="800" fill="${C.ink}" ${MONO}>${esc(name)}</text>`;

// For the Try it: what lives where.
const BUILTINS = ['cd', 'echo', 'export', 'pwd'];
const DIRS = { '/home/asha/bin': ['mytool'], '/usr/local/bin': ['python3'], '/usr/bin': ['ls', 'grep', 'nano', 'python3'] };

export default {
  id: 'lx-env',
  title: 'Environment variables and PATH',
  steps: [
    {
      tag: 'Story',
      title: 'A trip card for everyone',
      body: `<p>Before a school trip, the teacher gives every student a <b>copy</b> of her trip card: bus number, meeting point. Each student carries their own copy.</p>
             <p>Programs work the same way. Every [[process]] carries a set of named values called <b>[[environment variables|environment-variable]]</b>, and each program it starts gets a copy.</p>`,
      key: 'Each program gets a copy of its parent’s environment.',
      scene: () => svg(`${ground(232)}
        ${at(36, 112, person({ color: C.lilac }), { s: 1.4, d: .1 })}${at(86, 120, tripCard(['BUS=12', 'GATE=B']), { s: 1.15, d: .3 })}
        ${[0, 1, 2].map((i) => `${flow(`M152 ${140} C 190 ${140}, 200 ${70 + i * 62}, 234 ${70 + i * 62}`, { color: C.sun, dur: 1.2, dots: 1, delay: .6 + i * .2 })}
          ${at(298, 44 + i * 62, person({ color: [C.coral, C.sky, C.mint][i] }), { s: .9, d: .5 + i * .15 })}
          ${at(238, 52 + i * 62, tripCard(['BUS=12', 'GATE=B']), { s: .95, d: .9 + i * .15 })}`).join('')}
        ${pill(70, 92, 'parent', { bg: C.lilac, d: .4 })}${pill(176, 222, 'each child gets a copy', { bg: C.ink, size: 10, d: 1.4 })}
      `, { label: 'A teacher hands a copy of her trip card to each of three students' }),
    },
    {
      tag: 'Big idea',
      title: 'Setting and reading a variable',
      body: `<p>Set a variable with <code>NAME=value</code>. No spaces around the <code>=</code>.</p>
             <p>Read it with a dollar sign: <code>echo $NAME</code>. Some are already set for you, such as <code>$HOME</code> (your home folder) and <code>$USER</code> (your user name). <code>printenv</code> lists the environment variables.</p>`,
      key: 'NAME=value sets it. $NAME reads it.',
      scene: () => svg(`
        ${at(14, 18, tag('HOME', '/home/asha', { c: C.sky, w: 160 }), { d: .1 })}
        ${at(186, 18, tag('USER', 'asha', { c: C.mint, w: 160 }), { d: .2 })}
        ${at(14, 58, tag('LANG', 'en_US.UTF-8', { c: C.lilac, w: 160 }), { d: .3 })}
        ${at(186, 58, tag('city', 'Pune', { c: C.coral, w: 160 }), { d: .4 })}
        ${at(14, 104, terminal(['$ echo $HOME', ['/home/asha', '#5BE3B5'], '$ city=Pune', '$ echo "I live in $city"', ['I live in Pune', '#5BE3B5']], { w: 236, h: 132, size: 10.5, title: '', d: .5 }), { d: .5 })}
        ${pill(298, 128, 'no spaces', { bg: C.coral, size: 10, d: 1.3 })}${tx(280, 156, 'city=Pune', { size: 11, anchor: 'start', color: G })}${tx(280, 178, 'city = Pune', { size: 11, anchor: 'start', color: '#B5321E' })}
        ${at(262, 145, check(), { s: .6, d: 1.4 })}${at(262, 167, cross(), { s: .6, d: 1.5 })}
        ${pill(298, 206, '$ reads it', { bg: C.sky, size: 10, d: 1.6 })}
      `, { label: 'Name tags for HOME, USER, LANG and city, and a terminal that sets city and prints it with echo' }),
    },
    {
      tag: 'Big idea',
      title: 'export: pass it on',
      body: `<p>A plain <code>city=Pune</code> stays inside your shell. Programs you start do <b>not</b> see it.</p>
             <p><code>export city</code> (or <code>export city=Pune</code>) marks it for the environment, so every program you start from now on gets a copy. Try it: <code>bash -c 'echo $city'</code> prints a blank line before the export, and <code>Pune</code> after.</p>`,
      key: 'Only exported variables reach child programs.',
      scene: () => svg(`
        ${at(12, 22, `<rect width="176" height="214" rx="18" fill="${C.sky2}" fill-opacity=".7" stroke="${C.sky}" stroke-width="1.8"/>`, { anim: 'fadein' })}${tx(26, 44, 'your shell', { size: 11, anchor: 'start', color: '#2448B8', weight: 800 })}
        ${at(24, 62, tag('city', 'Pune', { c: C.muted, w: 152, dim: true }), { d: .2 })}${tx(100, 110, 'shell only', { size: 10, color: C.muted })}
        ${at(24, 134, tag('TEAM', 'blue', { c: C.mint, w: 152 }), { d: .4 })}${pill(100, 184, 'exported', { bg: G, size: 10, d: .6 })}
        ${flow('M178 149 C 214 149, 214 120, 244 120', { color: C.mint, dur: 1.1, dots: 2, delay: .8 })}
        ${at(212, 54, `<rect width="136" height="128" rx="18" fill="#fff" stroke="#CDD5F2" stroke-width="1.8"/>`, { anim: 'rise', d: .5 })}${tx(280, 76, 'child program', { size: 11, color: C.ink2, weight: 800 })}
        ${at(224, 106, tag('TEAM', 'blue', { c: C.mint, w: 112 }), { d: 1 })}
        ${tx(280, 160, 'no city here', { size: 10.5, color: '#B5321E' })}${at(222, 196, cross(), { s: .7, d: 1.2 })}${tx(244, 208, 'city is not passed', { size: 10, anchor: 'start', color: C.muted })}
      `, { label: 'In the shell, city is not exported and TEAM is; the child program receives only TEAM' }),
    },
    {
      tag: 'Big idea',
      title: 'PATH: where commands live',
      body: `<p>When you type <code>ls</code>, the shell first checks its own <b>[[builtins|shell-builtin]]</b> (like <code>cd</code>). If it is not one, it searches the folders listed in <b>[[PATH|path-variable]]</b>, separated by colons, <b>in order</b>. The first matching program wins.</p>
             <p>If no folder has it, you see <code>command not found</code>.</p>`,
      key: 'PATH is the list of folders the shell searches, left to right.',
      scene: () => svg(`
        ${code(14, 14, 332, ['$ echo $PATH', ['/usr/local/bin:/usr/bin:/bin', '#5BE3B5']], { size: 11, d: 0 })}
        ${[['1', '/usr/local/bin', C.sky], ['2', '/usr/bin', C.lilac], ['3', '/bin', C.muted]].map(([n, d, c], i) => at(14, 84 + i * 46, drawer(n, d, c), { d: .3 + i * .15 })).join('')}
        ${flow('M228 101 C 236 101, 236 147, 228 147', { color: C.sun, dur: 1.1, dots: 1, delay: .9 })}
        ${at(212, 90, cross(C.muted), { d: 1 })}${tx(246, 106, 'no ls here', { size: 10.5, anchor: 'start', color: C.muted })}
        ${at(212, 136, check(), { d: 1.3 })}${tx(246, 152, 'found ls: stop', { size: 10.5, anchor: 'start', color: G, weight: 800 })}
        ${tx(246, 198, 'never searched', { size: 10.5, anchor: 'start', color: C.muted, d: 1.4 })}
        ${pill(180, 238, 'the shell runs /usr/bin/ls', { bg: G, size: 10.5, d: 1.5 })}
      `, { label: 'PATH lists three folders; the shell looks in the first, misses, finds ls in the second and stops' }),
    },
    {
      tag: 'Try it',
      title: 'Where does each command come from?',
      body: `<p>Pick a command and see how the shell finds it. Then add <code>/home/asha/bin</code> to the front of PATH and try <code>mytool</code> again.</p>`,
      key: 'Builtins first, then PATH from left to right. First match wins.',
      mount(el) {
        let cmd = 'python3', mine = false;
        const paint = widget(el, {
          view: '0 0 360 216', label: 'The shell checks builtins, then each PATH folder in order, and stops at the first match',
          controls: `<div class="w-row">${['cd', 'ls', 'python3', 'mytool', 'hello'].map((c) => `<button class="w-pill" data-c="${c}">${c}</button>`).join('')}</div>
            <div class="w-row"><button class="w-pill" data-p="0">Standard PATH</button><button class="w-pill" data-p="1">+ ~/bin at the front</button></div>
            <div data-path style="font:700 11.5px ui-monospace,Menlo,Consolas,monospace;color:#3A3F63;text-align:center;padding:10px 6px 0;overflow-wrap:anywhere"></div>`,
        }, (sv, ro) => {
          const path = (mine ? ['/home/asha/bin'] : []).concat(['/usr/local/bin', '/usr/bin']);
          const isB = BUILTINS.includes(cmd);
          let hit = isB ? -1 : path.findIndex((d) => DIRS[d].includes(cmd));
          const found = isB || hit >= 0;
          let o = `<rect x="8" y="6" width="344" height="30" rx="10" fill="${isB ? C.mint2 : '#fff'}" stroke="${isB ? C.mint : '#CDD5F2'}" stroke-width="1.5"/>
            ${tx(18, 26, 'builtins', { size: 10.5, anchor: 'start', color: C.muted, weight: 800 })}`;
          let bx = 84;
          BUILTINS.forEach((b) => { const w = b.length * 6.6 + 14, on = isB && b === cmd; o += `<rect x="${bx}" y="11" width="${w}" height="20" rx="6" fill="${on ? C.mint : '#F1F3FB'}"/><text x="${bx + w / 2}" y="25" text-anchor="middle" font-size="10.5" font-weight="800" fill="${on ? '#fff' : C.ink2}" ${MONO}>${b}</text>`; bx += w + 6; });
          const n = path.length, cw = (344 - (n - 1) * 8) / n;
          path.forEach((d, i) => {
            const x = 8 + i * (cw + 8), searched = !isB && (hit < 0 || i <= hit), isHit = i === hit;
            o += `<rect x="${x}" y="44" width="${cw}" height="104" rx="12" fill="${isHit ? C.mint2 : '#fff'}" fill-opacity="${searched || isB ? 1 : .55}" stroke="${isHit ? C.mint : '#CDD5F2'}" stroke-width="1.5"/>
              <circle cx="${x + 16}" cy="136" r="9" fill="${isHit ? C.mint : searched ? C.sky : '#C9D0EA'}"/>${tx(x + 16, 140, String(i + 1), { size: 10.5, color: '#fff', weight: 800 })}
              <text x="${x + 8}" y="62" font-size="10.5" font-weight="800" fill="${C.ink}" ${MONO}>${d.replace('/home/asha', '~')}</text>`;
            DIRS[d].forEach((f, k) => {
              const on = isHit && f === cmd, fy = 68 + k * 15;
              o += `<rect x="${x + 8}" y="${fy}" width="${cw - 16}" height="13.5" rx="5" fill="${on ? C.mint : '#F4F6FD'}"/><text x="${x + 14}" y="${fy + 10.5}" font-size="10.5" font-weight="700" fill="${on ? '#fff' : C.ink2}" ${MONO}>${f}</text>`;
            });
            if (!isB && searched && !isHit) o += `<g transform="translate(${x + cw - 30} 124)">${cross(C.muted)}</g>`;
            if (isHit) o += `<g transform="translate(${x + cw - 30} 124)">${check()}</g>`;
          });
          const where = isB ? cmd : found ? `${path[hit]}/${cmd}` : '';
          const out = found ? [`$ command -v ${cmd}`, [where, '#5BE3B5']] : [`$ ${cmd}`, [`bash: ${cmd}: command not found`, '#FF9C8A']];
          o += `<g transform="translate(8 154)">${terminal(out, { w: 344, h: 60, size: 10.5, title: '', typing: false, cursor: false })}</g>`;
          sv.innerHTML = o;
          ro.innerHTML = isB ? good(`${cmd} is built into the shell: PATH is not searched`)
            : found ? good(`Found in folder ${hit + 1}: the search stops there`) + (cmd === 'python3' ? note('The copy in /usr/bin is never used') : '')
              : bad('Not in any PATH folder: command not found');
          el.querySelectorAll('[data-c]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.c === cmd)));
          el.querySelectorAll('[data-p]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.p === (mine ? '1' : '0'))));
          el.querySelector('[data-path]').textContent = `PATH=${path.join(':')}`;
        });
        el.onclick = (e) => {
          const c = e.target.closest('[data-c]'), p = e.target.closest('[data-p]');
          if (c) cmd = c.dataset.c; else if (p) mine = p.dataset.p === '1'; else return;
          paint();
        };
      },
    },
    {
      tag: 'Fact',
      title: 'Ask the shell: which one?',
      body: `<ul><li><code>command -v ls</code> prints the path the shell would run. It is built into bash.</li>
             <li><code>which python3</code> does the same search through PATH. It is a separate program, not part of bash.</li>
             <li><code>type cd</code> also tells you when a name is a builtin.</li></ul>`,
      key: 'command -v, which and type reveal what will run.',
      scene: () => svg(`
        ${at(14, 16, terminal(['$ command -v ls', ['/usr/bin/ls', '#5BE3B5'], '$ which python3', ['/usr/bin/python3', '#5BE3B5'], '$ type cd', ['cd is a shell builtin', '#FFD98A']], { w: 210, h: 140, size: 10.5, title: '' }), { d: 0 })}
        ${card(236, 18, 112, 44, { title: 'command -v', lines: ['in bash'], d: .6, size: 11.5 })}
        ${card(236, 70, 112, 44, { title: 'which', lines: ['own program'], d: .8, size: 11.5 })}
        ${card(236, 122, 112, 44, { title: 'type', lines: ['names builtins'], d: 1, size: 11.5 })}
        ${at(56, 182, folder({ color: C.sky, label: 'bin' }), { s: 1.1, d: 1.1 })}${at(118, 182, `<g transform="scale(.9)">${doc({ lines: 3, accent: C.lilac, label: 'ls' })}</g>`, { d: 1.2 })}
        ${flow('M168 206 L 226 206', { color: C.mint, dur: 1, dots: 1, delay: 1.3 })}${pill(282, 206, 'this one runs', { bg: G, size: 10.5, d: 1.4 })}
      `, { label: 'command -v, which and type show which program or builtin a command name will run' }),
    },
    {
      tag: 'Careful',
      title: 'Add to PATH, don’t replace it',
      body: `<p><code>PATH=/home/asha/bin</code> throws away the old list, and suddenly even <code>ls</code> is “not found”. Keep the old list by adding <code>$PATH</code>:</p>
             <p><code>export PATH="$HOME/bin:$PATH"</code></p>
             <p>Changes last only until you close that terminal. To keep one, put the line in <code>~/.bashrc</code>. Bash usually reads that file each time you open a terminal.</p>`,
      key: 'Always include $PATH when you change PATH.',
      scene: () => svg(`
        ${at(12, 14, terminal(['$ PATH=/home/asha/bin', '$ ls', ['bash: ls: command not found', '#FF9C8A']], { w: 336, h: 76, size: 10.5, title: 'replaced', cursor: false }), { d: 0 })}${at(316, 50, cross(), { d: .8 })}
        ${at(12, 102, terminal(['$ export PATH="$HOME/bin:$PATH"', '$ ls', ['notes.txt  photos', '#5BE3B5']], { w: 336, h: 76, size: 10.5, title: 'added', cursor: false, d: .6 }), { d: .6 })}${at(316, 138, check(), { d: 1.2 })}
        ${at(28, 192, `<g transform="scale(.9)">${doc({ lines: 3, accent: C.sun, label: '.bashrc' })}</g>`, { d: 1.3 })}
        ${code(82, 194, 266, ['export PATH="$HOME/bin:$PATH"'], { size: 10.5, d: 1.4 })}
        ${tx(215, 246, 'save it in ~/.bashrc to keep it', { size: 10.5, color: C.muted })}
      `, { label: 'Replacing PATH breaks ls; adding to it keeps ls working; the line can be saved in .bashrc' }),
    },
    {
      tag: 'Recap',
      title: 'Copies and search lists',
      body: `<ul><li><code>NAME=value</code> sets, <code>$NAME</code> reads.</li><li><code>export</code> passes a variable on to programs you start.</li>
             <li><b>PATH</b> is the folder list the shell searches, in order.</li><li><code>command -v</code>, <code>which</code>, <code>type</code> show what runs.</li></ul>`,
      scene: () => svg(`${ground(232)}
        ${at(26, 24, tag('PATH', '~/bin:/usr/local/bin:/usr/bin', { c: C.lilac, w: 308 }), { d: .1 })}
        ${[['1', '~/bin', C.sky], ['2', '/usr/local/bin', C.lilac], ['3', '/usr/bin', C.mint]].map(([n, d, c], i) => at(26, 72 + i * 46, drawer(n, d, c, 200), { d: .3 + i * .15 })).join('')}
        ${flow('M18 89 V 181', { color: C.sun, dur: 1.4, dots: 1, delay: .8 })}
        ${at(250, 104, nimbus({ mood: 'happy' }), { s: 1.05, anim: 'float', d: 1 })}
      `, { label: 'Recap: the PATH tag above three numbered folders searched from left to right' }),
    },
  ],
  quiz: [
    { q: 'You run city=Pune and then bash -c \'echo $city\'. It prints an empty line. Why?', options: ['echo cannot print a variable that was set on an earlier line', 'city was not exported, so the new bash did not get a copy', 'Variable names must be written in capitals to be read', 'Only root can read variables in a new bash'], answer: 1, why: 'Only <b>exported</b> variables are copied into the environment of programs you start. <code>export city</code> fixes it.' },
    { q: 'PATH is /usr/local/bin:/usr/bin and python3 exists in both. Which one runs?', options: ['/usr/local/bin/python3, because that folder comes first', '/usr/bin/python3, because the system copy always wins', 'Both run, one after the other, in PATH order', 'Neither: the shell stops and reports a conflict'], answer: 0, why: 'The shell searches PATH from left to right and runs the <b>first</b> match it finds.' },
    { q: 'After typing PATH=/home/asha/bin, why does ls say “command not found”?', options: ['Setting PATH deleted the ls program from /usr/bin', 'The terminal crashed and must be opened again', 'ls only works inside your home folder, not in ~/bin', 'PATH now holds only one folder, so /usr/bin is not searched'], answer: 3, why: 'You replaced the whole list. Use <code>export PATH="$HOME/bin:$PATH"</code> to <b>add</b> a folder and keep the rest.' },
    { q: 'Your export PATH=… line works, but it is gone the next day. What should you do?', options: ['Run the same line again with sudo', 'Use >> instead of = in the line', 'Put the line in your ~/.bashrc file', 'Reinstall bash so it remembers PATH'], answer: 2, why: 'A variable lives only in that shell session. Bash reads <code>~/.bashrc</code> when it starts an interactive shell (a normal terminal window), so the line runs every time.' },
  ],
  recap: '<b>Environment variables</b> are named values (<code>NAME=value</code>, read with <code>$NAME</code>) that <b>export</b> copies to programs you start. <b>PATH</b> is the list of folders the shell searches, in order, to find a command; <b>command -v</b> shows which one it found.',
  sources: [
    { label: 'man7.org: environ(7), the environment and PATH', url: 'https://man7.org/linux/man-pages/man7/environ.7.html' },
    { label: 'GNU Bash manual page (man7.org): ENVIRONMENT, COMMAND EXECUTION, export, command, type', url: 'https://man7.org/linux/man-pages/man1/bash.1.html' },
    { label: 'Debian manpages: which(1)', url: 'https://manpages.debian.org/trixie/gnu-which/which.1.en.html' },
  ],
};
