import { svg, at, C, person, pin, flow, pill, txt, nimbus, esc } from '../art.js';
import { terminal, folder, doc, robot } from '../art2.js';
import { tx, widget, good, bad, note } from '../kit.js';
import { eye } from '../icons.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';

// Tree node tag (folder icon), centred on x, y.
const nodeW = (name) => Math.round(name.length * 6.6 + 30);
function nd(x, y, name, { here = false, hi = false, d = 0, anim = 'pop' } = {}) {
  const w = nodeW(name), h = 22, bg = here ? C.ink : hi ? C.mint : C.sun2, fg = here || hi ? '#fff' : C.ink;
  return `<g transform="translate(${x - w / 2} ${y - h / 2})"><g class="${anim}" style="--d:${d}s">${here ? `<rect x="-4" y="-4" width="${w + 8}" height="${h + 8}" rx="13" fill="${C.sky}" opacity=".25" class="throb"/>` : ''}<rect width="${w}" height="${h}" rx="9" fill="${bg}" stroke="${here || hi ? 'none' : '#F2C766'}" stroke-width="1.3"/>
    <path d="M8 8 a1.5 1.5 0 0 1 1.5 -1.5 h3 l1.6 1.6 h4.4 a1.5 1.5 0 0 1 1.5 1.5 v6 a1.5 1.5 0 0 1 -1.5 1.5 h-9 a1.5 1.5 0 0 1 -1.5 -1.5z" fill="${here || hi ? '#fff' : C.sun}"/>
    <text x="24" y="15" font-size="11" font-weight="800" fill="${fg}" ${MONO}>${esc(name)}</text></g></g>`;
}
const slash = (r = 11) => `<circle r="${r}" fill="${C.lilac}"/><text y="${r * 0.42}" text-anchor="middle" font-size="${r * 1.25}" font-weight="800" fill="#fff" ${MONO}>/</text>`;

export default {
  id: 'lx-navigate',
  title: 'Moving around: pwd, ls, cd',
  steps: [
    {
      tag: 'Story',
      title: '“You are here”',
      body: `<p>Lost in a big shopping mall? You find the map with a red dot: <b>You are here</b>. You look around the shop you are in. Then you walk through a door to the next one.</p>
             <p>The shell gives you the same three moves: <code>pwd</code> shows where you are, <code>ls</code> looks around, and <code>cd</code> walks through a door.</p>`,
      key: 'pwd = where am I? ls = what is here? cd = go there.',
      scene: () => svg(`
        <rect x="14" y="14" width="332" height="170" rx="20" fill="#fff" stroke="#D5DCF7" stroke-width="1.8" class="rise"/>
        ${tx(30, 34, 'MALL MAP', { size: 9.5, color: C.muted, anchor: 'start', weight: 800 })}
        <rect x="28" y="44" width="170" height="126" rx="14" fill="${C.sun2}" stroke="#F2C766" stroke-width="1.6" class="fadein" style="--d:.2s"/>${tx(42, 62, 'home', { size: 11, anchor: 'start', weight: 800 })}
        <rect x="40" y="72" width="70" height="86" rx="10" fill="${C.coral2}" stroke="${C.coral}" stroke-width="1.6" class="fadein" style="--d:.3s"/>${tx(75, 92, 'asha', { size: 11 })}
        <rect x="118" y="72" width="70" height="86" rx="10" fill="#fff" stroke="#F2C766" stroke-width="1.6" class="fadein" style="--d:.35s"/>${tx(153, 92, 'sam', { size: 11 })}
        <rect x="208" y="44" width="124" height="56" rx="14" fill="${C.lilac2}" stroke="${C.lilac}" stroke-width="1.6" class="fadein" style="--d:.4s"/>${tx(270, 77, 'etc', { size: 11 })}
        <rect x="208" y="110" width="124" height="60" rx="14" fill="${C.mint2}" stroke="${C.mint}" stroke-width="1.6" class="fadein" style="--d:.45s"/>${tx(270, 145, 'var', { size: 11 })}
        <path d="M110 128 h8 M198 74 h10 M198 140 h10" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
        ${at(75, 128, pin(C.coral), { d: .7 })}${pill(75, 104, 'you are here', { bg: C.coral, size: 9.5, d: .8 })}
        ${flow('M90 130 C 130 130, 170 200, 230 142', { color: C.sky, dur: 1.6, dots: 1, delay: 1.2, r: 3.6 })}
        ${[['pwd', 'where am I?', C.coral], ['ls', 'what is here?', C.mint], ['cd', 'go there', C.sky]].map(([c, l, col], i) => `<g transform="translate(${14 + i * 113} 196)"><g class="rise" style="--d:${1 + i * .2}s"><rect width="106" height="50" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/><text x="53" y="22" text-anchor="middle" font-size="14" font-weight="800" fill="${col}" ${MONO}>${c}</text>${tx(53, 39, l, { size: 10, color: C.muted })}</g></g>`).join('')}
      `, { label: 'A mall map with home, etc and var areas and a red you-are-here pin in asha; below, pwd, ls and cd as where am I, what is here and go there' }),
    },
    {
      tag: 'Big idea',
      title: 'pwd: where am I?',
      body: `<p><code>pwd</code> stands for <b>print [[working directory|working-directory]]</b>. It prints the full, absolute path of the folder you are standing in.</p>
             <p>A new terminal usually starts in your home folder, so the first answer is often <code>/home/</code> plus your name.</p>`,
      key: 'pwd prints your current folder as a full path.',
      scene: () => svg(`
        ${at(18, 22, terminal(['$ pwd', ['/home/asha', '#FFD166']], { w: 324, h: 84, size: 14, title: 'asha@laptop: ~' }), { anim: 'rise' })}
        ${flow('M70 136 L 130 136', { color: C.lilac, dur: 1, dots: 1, delay: .9, r: 3.6 })}${flow('M190 136 L 238 136', { color: C.sun, dur: 1, dots: 1, delay: 1.1, r: 3.6 })}
        ${at(46, 136, slash(18), { d: .6 })}${at(134, 116, folder({ label: 'home' }), { s: 1.05, d: .7 })}
        ${at(244, 112, `<rect x="-6" y="-6" width="64" height="54" rx="14" fill="${C.coral}" opacity=".18"/>${folder({ label: 'asha', color: C.coral })}`, { s: 1.05, d: .8 })}
        ${at(322, 134, pin(C.coral), { d: 1.2 })}
        ${pill(180, 206, '/   →   home   →   asha', { bg: C.ink, size: 11, d: 1.3 })}${txt(180, 238, 'the whole way from the root to you', { size: 10.5, color: C.muted, d: 1.4 })}
      `, { label: 'The pwd command prints /home/asha, the path from the root through home to asha, where a pin marks you' }),
    },
    {
      tag: 'Big idea',
      title: 'ls: what is here?',
      body: `<p><code>ls</code> lists what is in the current folder. <code>ls Music</code> lists another folder without moving.</p>
             <p>Names that start with a dot are <b>[[hidden|hidden-file]]</b>, often settings. <code>ls -a</code> shows them, plus two special names in every folder: <code>.</code> (this folder) and <code>..</code> (the folder above).</p>`,
      key: 'ls looks around; -a also shows hidden files.',
      scene: () => svg(`
        ${at(14, 18, terminal(['$ ls', ['Documents  Music  notes.txt', '#DCE2FF'], '$ ls -a', ['.\u00A0\u00A0..\u00A0\u00A0.bashrc\u00A0\u00A0Documents', '#9CF0D2'], ['Music\u00A0\u00A0notes.txt', '#9CF0D2']], { w: 210, h: 128, size: 10, title: 'asha@laptop: ~', cursor: false }), { anim: 'rise' })}
        ${at(244, 30, folder({ label: '~', color: C.coral }), { s: 1.6, d: .3 })}
        ${flow('M284 96 C 284 120, 250 130, 240 160', { color: C.sun, dur: 1.2, dots: 1, delay: .8, r: 3.6 })}
        ${flow('M290 96 L 300 160', { color: C.sun, dur: 1.2, dots: 1, delay: 1, r: 3.6 })}
        ${at(208, 166, folder({ label: 'Docs' }), { s: .8, d: .9 })}${at(262, 166, folder({ label: 'Music' }), { s: .8, d: 1 })}${at(316, 160, doc({ lines: 3, accent: C.sky }), { s: .7, d: 1.1 })}
        <g transform="translate(36 166)"><g class="pop" style="--d:1.4s"><rect width="132" height="70" rx="16" fill="#fff" stroke="${C.mint}" stroke-width="1.8" stroke-dasharray="6 4"/><g transform="translate(10 12) scale(.9)">${doc({ lines: 3, accent: C.mint })}</g><g transform="translate(56 16)">${eye(C.mint)}</g>${tx(98, 52, '.bashrc', { size: 10.5, color: '#0B7A60', weight: 800 })}${tx(98, 64, 'hidden', { size: 9.5, color: C.muted })}</g></g>
      `, { label: 'ls lists Documents, Music and notes.txt; ls -a also shows ., .. and the hidden file .bashrc' }),
    },
    {
      tag: 'Try it',
      title: 'Walk the tree',
      body: `<p>Tap commands and watch the glowing folder: that is where you are. Try <code>cd</code> into a folder, then <code>pwd</code>, <code>ls</code> and <code>cd ..</code>.</p>`,
      key: 'cd moves you; pwd and ls only look.',
      mount(el) {
        const T = {
          '/': [180, 18, null], home: [80, 56, '/'], etc: [184, 56, '/'], var: [286, 56, '/'],
          asha: [80, 94, 'home'], log: [286, 94, 'var'], Documents: [50, 132, 'asha'], Music: [140, 132, 'asha'],
        };
        const FILES = { '/': ['bin', 'boot', 'dev', 'etc', 'home', 'lib', 'proc', 'root', 'tmp', 'usr', 'var'], home: ['asha'], asha: ['Documents', 'Music', 'notes.txt'], Documents: ['plan.txt'], Music: ['song.mp3'], etc: ['hostname', 'hosts', 'passwd'], var: ['log', 'tmp'], log: ['wtmp'] };
        const kids = (n) => Object.keys(T).filter((k) => T[k][2] === n);
        const chain = (n) => { const a = []; while (n) { a.unshift(n); n = T[n][2]; } return a; };
        const abs = (n) => (n === '/' ? '/' : '/' + chain(n).slice(1).join('/'));
        const short = (n) => { const p = abs(n); return p === '/home/asha' ? '~' : p.startsWith('/home/asha/') ? '~' + p.slice(10) : p; };
        let cur = 'asha', log = [], msg = note('Start by tapping pwd'), lit = [];
        const run = (cmd) => {
          lit = [];
          const line = (t, c) => log.push([t, c]);
          line(`$ ${cmd}`);
          if (cmd === 'pwd') { line(abs(cur), '#FFD166'); msg = good(`You are in ${abs(cur)}`); }
          else if (cmd === 'ls') { line(FILES[cur].join('  '), '#9CF0D2'); lit = kids(cur); msg = note('ls lists folders and files here'); }
          else if (cmd === 'cd ..') { if (cur === '/') msg = bad('Already at the top: /.. is still /'); else { cur = T[cur][2]; msg = good(`Up one, to ${abs(cur)}`); } }
          else if (cmd === 'cd ~') { cur = 'asha'; msg = good('Home again: /home/asha'); }
          else if (cmd === 'cd /') { cur = '/'; msg = good('Jumped to the root, /'); }
          else { cur = cmd.slice(3); msg = good(`Moved into ${abs(cur)}`); }
          log = log.slice(-4);
        };
        const paint = widget(el, { view: '0 0 360 262', label: 'A folder tree with your position, and a terminal showing the commands you run', controls: '<div class="w-row" data-r1></div><div class="w-row" data-r2></div>' }, (sv, ro) => {
          const edges = Object.entries(T).filter(([, v]) => v[2]).map(([, [x, y, p]]) => { const [px, py] = T[p]; return `<path d="M${px} ${py + 11} C ${px} ${(py + y) / 2}, ${x} ${(py + y) / 2}, ${x} ${y - 11}" fill="none" stroke="#B7C0E4" stroke-width="2"/>`; }).join('');
          const nodes = Object.entries(T).map(([n, [x, y]]) => (n === '/' ? `<g transform="translate(${x} ${y})">${cur === '/' ? `<circle r="17" fill="${C.sky}" opacity=".3" class="throb"/>` : ''}${slash(11)}</g>` : nd(x, y, n, { here: n === cur, hi: lit.includes(n), anim: '' }))).join('');
          sv.innerHTML = `${edges}${nodes}
            ${tx(262, 136, `you are in ${abs(cur)}`, { size: 10.5, color: C.ink2, anchor: 'middle', weight: 800 })}
            <g transform="translate(6 150)">${terminal(log, { w: 348, h: 110, size: 9.8, title: `asha@laptop: ${short(cur)}`, typing: false })}</g>`;
          ro.innerHTML = msg;
          const r1 = ['pwd', 'ls', 'cd ..', 'cd ~', 'cd /'], r2 = kids(cur).map((k) => `cd ${k}`);
          el.querySelector('[data-r1]').innerHTML = r1.map((c) => `<button class="w-pill" data-c="${c}"><code>${c}</code></button>`).join('');
          el.querySelector('[data-r2]').innerHTML = r2.length ? r2.map((c) => `<button class="w-pill" data-c="${c}"><code>${c}</code></button>`).join('') : '<span style="font-size:13px;font-weight:700;color:#73779A;padding:10px">no folders inside this one</span>';
        });
        el.onclick = (e) => { const b = e.target.closest('[data-c]'); if (b) { run(b.dataset.c); paint(); } };
      },
    },
    {
      tag: 'Big idea',
      title: 'Four handy shortcuts',
      body: `<ul><li><code>cd ..</code>: up one folder.</li><li><code>cd</code> or <code>cd ~</code>: straight home.</li><li><code>cd /</code>: the very top of the tree.</li><li><code>cd -</code>: back to the folder you were in before, like a “back” button.</li></ul>
             <p>Here Asha stands in <code>/var/log</code> and has just come from <code>/etc</code>.</p>`,
      key: '.. up, ~ home, / top, - back.',
      scene: () => {
        const D = [['cd ..', '/var', 180, 30, C.mint], ['cd ~', '/home/asha', 60, 130, C.coral], ['cd /', '/', 316, 130, C.lilac], ['cd -', '/etc', 180, 230, C.sky]];
        return svg(`
          ${D.map(([c, dst, x, y, col], i) => `${flow(`M180 130 L ${x} ${y}`, { color: col, dur: 1.1, dots: 1, delay: .5 + i * .2, dashed: false, width: 3 })}`).join('')}
          <g transform="translate(124 108)"><g class="pop"><rect x="-6" y="-6" width="124" height="56" rx="22" fill="${C.sky}" opacity=".2" class="throb"/><rect width="112" height="44" rx="18" fill="${C.ink}"/>${tx(56, 19, 'you are in', { size: 9.5, color: '#A9B2E6' })}<text x="56" y="35" text-anchor="middle" font-size="13" font-weight="800" fill="#fff" ${MONO}>/var/log</text></g></g>
          ${D.map(([c, dst, x, y, col], i) => { const w = Math.max(70, dst.length * 7.6 + 22); return `<g transform="translate(${Math.min(352 - w, Math.max(8, x - w / 2))} ${y - 16})"><g class="pop" style="--d:${.3 + i * .15}s"><rect width="${w}" height="32" rx="12" fill="#fff" stroke="${col}" stroke-width="2"/><text x="${w / 2}" y="21" text-anchor="middle" font-size="12" font-weight="800" fill="${C.ink}" ${MONO}>${esc(dst)}</text></g></g>`; }).join('')}
          ${[['cd ..', 180, 76], ['cd ~', 90, 96], ['cd /', 276, 96], ['cd -', 180, 186]].map(([c, x, y], i) => pill(x, y, c, { bg: D[i][4], size: 10.5, d: .7 + i * .15 })).join('')}
        `, { label: 'From /var/log: cd .. goes to /var, cd ~ to /home/asha, cd / to the root, and cd - back to /etc' });
      },
    },
    {
      tag: 'Fact',
      title: 'cd lives inside the shell',
      body: `<p><code>ls</code> is a separate program, usually stored in <code>/usr/bin</code>. The shell starts it, it prints, it ends.</p>
             <p><code>cd</code> is different: it is <b>built into the shell</b>. A separate program can’t change the shell’s own position, so the shell must move itself. That is why the working folder belongs to your shell.</p>`,
      key: 'ls is a program; cd is part of the shell.',
      scene: () => svg(`
        <rect x="14" y="30" width="170" height="196" rx="22" fill="${C.sky2}" stroke="${C.sky}" stroke-width="2" stroke-dasharray="7 5" class="fadein"/>
        ${tx(99, 52, 'THE SHELL (bash)', { size: 10, color: '#2448B8', weight: 800 })}
        ${at(68, 64, robot({ color: C.sky }), { s: 1.3, d: .2 })}
        ${[['cd', 64], ['pwd', 134]].map(([c, x], i) => `<g transform="translate(${x - 30} 158)"><g class="pop" style="--d:${.5 + i * .15}s"><rect width="60" height="30" rx="10" fill="#fff" stroke="${C.sky}" stroke-width="1.8"/><text x="30" y="20" text-anchor="middle" font-size="13" font-weight="800" fill="${C.ink}" ${MONO}>${c}</text></g></g>`).join('')}
        ${tx(99, 210, 'built in', { size: 10.5, color: '#2448B8' })}
        ${at(232, 42, folder({ label: '/usr/bin', color: C.sun }), { s: 1.6, d: .4 })}
        <g transform="translate(240 142)"><g class="pop" style="--d:.8s"><rect width="80" height="36" rx="12" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><text x="40" y="23" text-anchor="middle" font-size="14" font-weight="800" fill="${C.ink}" ${MONO}>ls</text></g></g>
        ${tx(280, 200, 'a separate program', { size: 10.5, color: C.muted })}
        ${flow('M184 160 C 205 160, 215 160, 238 160', { color: C.sun, dur: 1, dots: 1, delay: 1 })}${txt(212, 150, 'runs', { size: 9.5, color: C.muted, d: 1.1 })}
      `, { label: 'cd and pwd are built into the shell; ls is a separate program in /usr/bin that the shell runs' }),
    },
    {
      tag: 'Careful',
      title: '“No such file or directory”',
      body: `<p>This message usually means one of three things:</p>
             <ul><li>a typo, or the wrong <b>capitals</b> (<code>documents</code> is not <code>Documents</code>);</li><li>you are not where you think: a relative name starts from the current folder;</li><li>the folder really isn’t there.</li></ul>
             <p>Run <code>pwd</code>, then use Tab to complete names, or a full path like <code>~/Documents</code>.</p>`,
      key: 'Lost? pwd first, then Tab or a full path.',
      scene: () => svg(`
        ${at(14, 18, terminal([
          '$ cd documents',
          ['bash: cd: documents: No such file or directory', '#FF9E8F'],
          '$ pwd',
          ['/etc', '#FFD166'],
          '$ cd Documents',
          ['bash: cd: Documents: No such file or directory', '#FF9E8F'],
          '$ cd ~/Documents',
          '$ pwd',
          ['/home/asha/Documents', '#9CF0D2'],
        ], { w: 332, h: 190, size: 9.8, title: 'asha@laptop: /etc', cursor: false }), { anim: 'rise' })}
        ${pill(96, 230, 'wrong capitals', { bg: C.coral, size: 10, d: .9 })}${pill(196, 230, 'wrong folder', { bg: C.sun, fg: C.ink, size: 10, d: 1.8 })}${pill(296, 230, 'full path works', { bg: C.mint, size: 10, d: 2.8 })}
      `, { label: 'cd documents fails because of capitals; cd Documents fails because you are in /etc; cd ~/Documents works' }),
    },
    {
      tag: 'Recap',
      title: 'Find, look, move',
      body: `<ul><li><code>pwd</code> prints where you are, as a full path.</li><li><code>ls</code> lists what is here; <code>ls -a</code> adds hidden files.</li><li><code>cd name</code> goes in, <code>cd ..</code> goes up, <code>cd ~</code> goes home, <code>cd -</code> goes back.</li><li>Lost? Run <code>pwd</code>.</li></ul>`,
      scene: () => svg(`
        ${[['pwd', C.coral, 'where am I?'], ['ls', C.mint, 'what is here?'], ['cd', C.sky, 'go there']].map(([c, col, l], i) => `<g transform="translate(${20 + i * 112} 120)"><g class="rise" style="--d:${.2 + i * .2}s"><rect width="96" height="96" rx="22" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><rect x="18" y="16" width="60" height="38" rx="12" fill="${col}"/><text x="48" y="41" text-anchor="middle" font-size="17" font-weight="800" fill="#fff" ${MONO}>${c}</text>${tx(48, 76, l, { size: 10.5, color: C.ink2 })}</g></g>`).join('')}
        ${at(36, 30, person({ color: C.coral }), { s: 1.3, d: .1 })}${at(78, 52, pin(C.coral), { d: .8 })}
        ${at(232, 20, nimbus({ mood: 'happy' }), { s: 1, anim: 'float', d: 1 })}
      `, { label: 'Recap: pwd for where am I, ls for what is here, cd for go there' }),
    },
  ],
  quiz: [
    { q: 'You ran cd three times and lost track. Which command tells you where you are?', options: ['ls', 'pwd', 'cd', 'cd -'], answer: 1, why: '<code>pwd</code> prints the [[working directory|working-directory]] as a full path.' },
    { q: 'You are in /home/asha/Documents. Where does cd .. take you?', options: ['/', '/home', '/home/asha', 'It stays put'], answer: 2, why: '<code>..</code> always means the folder one level above.' },
    { q: 'ls shows nothing, but you know there is a settings file called .bashrc here. Why?', options: ['It was deleted', 'ls is broken', 'Its name starts with a dot, so it is hidden', 'You need to be root'], answer: 2, why: 'Names starting with a dot are [[hidden|hidden-file]]. Use <code>ls -a</code> to see them.' },
    { q: 'You are in /etc and type cd Documents. You get “No such file or directory”, but ~/Documents exists. What went wrong?', options: ['Documents is a relative name, so the shell looked for /etc/Documents', 'cd cannot open folders', 'Your Documents folder is hidden', 'You must type it in capitals'], answer: 0, why: 'A [[relative path|relative-path]] starts from where you are. Use <code>cd ~/Documents</code>.' },
  ],
  recap: '<b>pwd</b> tells you where you are, <b>ls</b> shows what is there, and <b>cd</b> moves you: <b>..</b> goes up, <b>~</b> goes home and <b>-</b> goes back.',
  sources: [
    { label: 'GNU Bash manual: Bourne shell builtins (cd)', url: 'https://www.gnu.org/software/bash/manual/html_node/Bourne-Shell-Builtins.html' },
    { label: 'GNU Bash manual: What is a shell? (why cd is a builtin)', url: 'https://www.gnu.org/software/bash/manual/html_node/What-is-a-shell_003f.html' },
    { label: 'GNU Coreutils manual: pwd invocation', url: 'https://www.gnu.org/software/coreutils/manual/html_node/pwd-invocation.html' },
    { label: 'GNU Coreutils manual: ls invocation', url: 'https://www.gnu.org/software/coreutils/manual/html_node/ls-invocation.html' },
    { label: 'Ubuntu tutorial: The Linux command line for beginners', url: 'https://ubuntu.com/tutorials/command-line-for-beginners' },
  ],
};
