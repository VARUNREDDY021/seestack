import { svg, at, C, person, warn, cross, check, flow, pill, txt, nimbus, shadow, esc } from '../art.js';
import { terminal, folder, doc } from '../art2.js';
import { tx, widget, good, bad, note } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';

// Photocopier, ~64 x 54.
const copier = () => `${shadow(66, 32, 55)}<rect y="14" width="64" height="40" rx="8" fill="${C.steel3}"/><rect x="-2" y="6" width="68" height="12" rx="5" fill="${C.steel2}"/>
  <rect x="6" y="26" width="30" height="8" rx="3" fill="#0E1640" opacity=".55"/><rect x="8" y="28" width="12" height="4" rx="2" fill="${C.mint}"/>
  <circle cx="48" cy="30" r="4" fill="${C.sun}"/><rect x="8" y="42" width="48" height="6" rx="3" fill="#E9EDFB"/><path d="M6 10 h52" stroke="#fff" stroke-opacity=".35" stroke-width="1.2" stroke-linecap="round"/>`;
// Shredder, ~48 x 58, with falling strips.
const shredder = () => `${shadow(50, 24, 59)}<rect y="20" width="48" height="38" rx="7" fill="${C.ink2}"/><rect x="-3" y="12" width="54" height="12" rx="5" fill="${C.steel}"/><rect x="8" y="16" width="32" height="3" rx="1.5" fill="#0B0E26"/>
  ${[0, 1, 2, 3, 4].map((i) => `<rect x="${10 + i * 6.5}" y="26" width="3.6" height="${10 + (i % 3) * 5}" rx="1.4" fill="#fff" opacity=".85" class="rise" style="--d:${(0.4 + i * 0.12).toFixed(2)}s"/>`).join('')}
  <path d="M16 12 v-8 h16 v8" fill="#fff" stroke="#CDD5F2" stroke-width="1.2"/>`;
// Named file chip: a small page with its name under it, ~60 x 56, centred on x.
const fileTile = (x, y, name, { accent = C.sky, d = 0, ghost = false } = {}) => `<g transform="translate(${x - 30} ${y})"><g class="pop" style="--d:${d}s" ${ghost ? 'opacity=".35"' : ''}><g transform="translate(15 0) scale(.75)">${doc({ lines: 3, accent })}</g><text x="30" y="52" text-anchor="middle" font-size="9.5" font-weight="800" fill="${C.ink}" ${MONO}>${esc(name)}</text></g></g>`;

export default {
  id: 'lx-file-cmds',
  title: 'Make, copy, move, delete',
  steps: [
    {
      tag: 'Story',
      title: 'The office desk',
      body: `<p>Think of a tidy office desk. You can grab a <b>new folder</b> or a <b>blank sheet</b>, run a page through the <b>photocopier</b>, <b>move</b> it into a folder, or feed it to the <b>shredder</b>.</p>
             <p>Five short commands do the same with files: <code>mkdir</code>, <code>touch</code>, <code>cp</code>, <code>mv</code> and <code>rm</code>.</p>`,
      key: 'New folder, new file, copy, move, shred.',
      scene: () => svg(`
        <rect x="8" y="178" width="344" height="18" rx="9" fill="#E2B88A" class="fadein"/><rect x="8" y="176" width="344" height="6" rx="3" fill="#F1CFA6"/>
        <rect x="30" y="194" width="12" height="54" rx="4" fill="#C99A68"/><rect x="318" y="194" width="12" height="54" rx="4" fill="#C99A68"/>
        ${at(20, 136, folder({ color: C.sun }), { d: .2 })}${at(84, 128, doc({ lines: 0 }), { d: .35 })}
        ${at(144, 122, copier(), { d: .5 })}${at(218, 132, doc({ lines: 4, accent: C.coral }), { s: .9, d: .7 })}${at(286, 118, shredder(), { d: .8 })}
        ${flow('M234 124 C 200 70, 90 70, 46 130', { color: C.coral, dur: 1.8, dots: 1, delay: 1.2 })}
        ${pill(44, 112, 'mkdir', { bg: C.sun, fg: C.ink, size: 10.5, d: 1 })}${pill(104, 104, 'touch', { bg: C.sky, size: 10.5, d: 1.1 })}${pill(176, 100, 'cp', { bg: C.mint, size: 10.5, d: 1.2 })}${pill(140, 54, 'mv', { bg: C.coral, size: 10.5, d: 1.3 })}${pill(310, 96, 'rm', { bg: C.ink, size: 10.5, d: 1.4 })}
        ${at(250, 14, nimbus({ mood: 'happy' }), { s: .8, anim: 'float', d: 1.5 })}
      `, { label: 'An office desk with a new folder (mkdir), a blank page (touch), a photocopier (cp), a page moving into the folder (mv) and a shredder (rm)' }),
    },
    {
      tag: 'Big idea',
      title: 'mkdir and touch: make new things',
      body: `<ul><li><code>mkdir projects</code> makes a new, empty [[directory|directory]].</li><li><code>mkdir -p projects/site/images</code> also makes any missing folders on the way.</li><li><code>touch notes.txt</code> makes an empty file if it doesn’t exist. If it does, it only updates the file’s time.</li></ul>`,
      key: 'mkdir makes folders; touch makes empty files.',
      scene: () => svg(`
        ${at(12, 18, terminal(['$ mkdir projects', '$ mkdir -p projects/site/images', '$ touch notes.txt', '$ ls', ['notes.txt  projects', '#9CF0D2']], { w: 224, h: 116, size: 9.6, title: 'asha@laptop: ~' }), { anim: 'rise' })}
        ${[['projects', 0, C.sun], ['site', 1, C.coral], ['images', 2, C.mint]].map(([n, i, c]) => `${at(36 + i * 64, 150 + i * 26, folder({ color: c }), { s: 1.05, d: .9 + i * .3 })}${txt(61 + i * 64, 148 + i * 26, n, { size: 10, d: 1 + i * .3, color: C.ink2 })}${i ? `<path d="M${30 + i * 64} ${150 + i * 26 + 18} h-12 v-24" fill="none" stroke="#9AA6D8" stroke-width="2" stroke-linecap="round" class="fadein" style="--d:${(1 + i * .3).toFixed(1)}s"/>` : ''}`).join('')}
        ${pill(282, 200, '-p: whole chain', { bg: C.ink, size: 10, d: 1.9 })}
        ${at(268, 40, doc({ lines: 0 }), { s: 1.5, d: 1.5 })}${txt(298, 134, 'notes.txt', { size: 11, d: 1.6 })}${txt(298, 150, 'empty file', { size: 10, color: C.muted, d: 1.6 })}
      `, { label: 'mkdir and mkdir -p make the folders projects, site and images inside each other; touch makes an empty notes.txt' }),
    },
    {
      tag: 'Big idea',
      title: 'cp: the photocopier',
      body: `<p><code>cp notes.txt notes-old.txt</code> makes a <b>copy</b>. The two files are now completely separate: change one and the other stays the same.</p>
             <p>Folders need <code>-r</code> (<b>[[recursive|recursive]]</b>), to copy everything inside: <code>cp -r projects projects-old</code>. Without it, cp skips the folder.</p>`,
      key: 'cp copies files; add -r for folders.',
      scene: () => svg(`
        ${fileTile(46, 24, 'notes.txt', { accent: C.sky })}${flow('M80 50 L 122 50', { color: C.sky, dur: .9, dots: 1, delay: .4 })}
        ${at(128, 22, copier(), { d: .2 })}${flow('M196 50 L 238 50', { color: C.sky, dur: .9, dots: 1, delay: .8 })}
        ${fileTile(256, 18, 'notes.txt', { accent: C.sky, d: .9 })}${fileTile(306, 30, 'notes-old.txt', { accent: C.sky, d: 1.1 })}
        <rect x="14" y="104" width="332" height="2" rx="1" fill="#D5DCF7"/>
        ${at(24, 128, folder({ color: C.sun }), { s: 1.25, d: 1.3 })}${txt(54, 124, 'projects', { size: 10.5, d: 1.3 })}
        ${at(228, 128, folder({ color: C.mint }), { s: 1.25, d: 2 })}${txt(258, 124, 'projects-old', { size: 10.5, d: 2 })}
        ${flow('M90 150 L 220 150', { color: C.mint, dur: 1.1, dots: 3, delay: 1.6 })}${pill(156, 136, 'cp -r', { bg: C.mint, size: 11, d: 1.6 })}
        ${[0, 1, 2].map((i) => at(234 + i * 18, 186, doc({ lines: 2, accent: C.mint }), { s: .4, d: 2.2 + i * .1 })).join('')}${[0, 1, 2].map((i) => at(30 + i * 18, 186, doc({ lines: 2, accent: C.sun }), { s: .4, d: 1.5 + i * .1 })).join('')}
        ${txt(180, 238, 'folder and everything inside', { size: 10.5, color: C.muted, d: 2.3 })}
      `, { label: 'cp copies notes.txt into notes-old.txt; cp -r copies the projects folder and all its files into projects-old' }),
    },
    {
      tag: 'Big idea',
      title: 'mv: move or rename',
      body: `<p><code>mv</code> moves a file. Give it a folder, and the file goes in there: <code>mv notes.txt projects/</code>.</p>
             <p>Give it a new name instead, and it <b>renames</b> the file: <code>mv draft.txt final.txt</code>. On the command line a rename is a move to a new name. No copy is left behind.</p>`,
      key: 'mv to a folder = move. mv to a new name = rename.',
      scene: () => svg(`
        <g transform="translate(12 16)"><g class="rise"><rect width="336" height="106" rx="18" fill="#fff" fill-opacity=".85" stroke="#D5DCF7" stroke-width="1.6"/></g></g>
        ${tx(28, 38, 'MOVE', { size: 9.5, color: C.coral, anchor: 'start', weight: 800 })}<text x="28" y="56" font-size="11" font-weight="800" fill="${C.ink}" ${MONO}>mv notes.txt projects/</text>
        ${fileTile(70, 62, 'notes.txt', { accent: C.coral, ghost: true, d: .2 })}${flow('M104 88 C 160 70, 220 70, 262 90', { color: C.coral, dur: 1.2, dots: 1, delay: .5 })}
        ${at(266, 66, folder({ label: 'projects' }), { s: 1.2, d: .4 })}${at(296, 54, doc({ lines: 2, accent: C.coral }), { s: .55, d: 1.2 })}
        <g transform="translate(12 136)"><g class="rise" style="--d:.6s"><rect width="336" height="106" rx="18" fill="#fff" fill-opacity=".85" stroke="#D5DCF7" stroke-width="1.6"/></g></g>
        ${tx(28, 158, 'RENAME', { size: 9.5, color: C.lilac, anchor: 'start', weight: 800 })}<text x="28" y="176" font-size="11" font-weight="800" fill="${C.ink}" ${MONO}>mv draft.txt final.txt</text>
        ${at(150, 184, doc({ lines: 3, accent: C.lilac }), { s: .9, d: .8 })}
        <g class="fadein" style="--d:1s"><rect x="40" y="196" width="88" height="24" rx="8" fill="#F1F3FB"/><text x="84" y="212" text-anchor="middle" font-size="11" font-weight="800" fill="${C.muted}" ${MONO}>draft.txt</text><path d="M48 208 h72" stroke="${C.coral}" stroke-width="2.4" stroke-linecap="round"/></g>
        ${flow('M196 208 L 222 208', { color: C.lilac, dur: .8, dots: 1, delay: 1.3, r: 3.6 })}
        <g class="pop" style="--d:1.5s"><rect x="226" y="194" width="104" height="28" rx="9" fill="${C.lilac}"/><text x="278" y="212" text-anchor="middle" font-size="12" font-weight="800" fill="#fff" ${MONO}>final.txt</text></g>
      `, { label: 'mv moves notes.txt into the projects folder, and mv renames draft.txt to final.txt' }),
    },
    {
      tag: 'Try it',
      title: 'Tidy the desk',
      body: `<p>This is Asha’s home folder. Tap commands and watch the files change. Try <code>rm backup</code> before <code>rm -r backup</code>, and see why folders need <code>-r</code>.</p>`,
      key: 'Folders need -r to be copied or removed.',
      mount(el) {
        let S, log, msg;
        const reset = () => { S = { files: ['draft.txt', 'notes.txt'], backup: null }; log = []; msg = note('Two files on the desk. Make a folder first.'); };
        reset();
        const cmds = () => [
          ...(S.backup ? [] : ['mkdir backup']),
          ...(S.files.includes('todo.txt') ? [] : ['touch todo.txt']),
          ...(S.backup && S.files.includes('notes.txt') && !S.backup.includes('notes.txt') ? ['cp notes.txt backup/'] : []),
          ...(S.files.includes('draft.txt') ? ['mv draft.txt final.txt'] : []),
          ...(S.files.includes('final.txt') ? ['rm final.txt'] : []),
          ...(S.backup ? ['rm backup', 'rm -r backup'] : []),
        ];
        const run = (c) => {
          const out = (t, col) => log.push([t, col]);
          out(`$ ${c}`);
          if (c === 'mkdir backup') { S.backup = []; msg = good('A new, empty folder: backup'); }
          else if (c === 'touch todo.txt') { S.files.push('todo.txt'); msg = good('touch made an empty file'); }
          else if (c === 'cp notes.txt backup/') { S.backup.push('notes.txt'); msg = good('Copied: two separate notes.txt files now'); }
          else if (c === 'mv draft.txt final.txt') { S.files[S.files.indexOf('draft.txt')] = 'final.txt'; msg = good('Renamed: same file, new name'); }
          else if (c === 'rm final.txt') { S.files = S.files.filter((f) => f !== 'final.txt'); msg = bad('final.txt is gone. There is no undo.'); }
          else if (c === 'rm backup') { out("rm: cannot remove 'backup': Is a directory", '#FF9E8F'); msg = note('rm leaves folders alone without -r'); }
          else if (c === 'rm -r backup') { const n = S.backup.length; S.backup = null; msg = bad(`backup${n ? ' and the file inside' : ''} deleted. No recycle bin.`); }
          S.files.sort(); log = log.slice(-4);
        };
        const paint = widget(el, { view: '0 0 360 250', label: 'Asha’s home folder with files and a backup folder, and a terminal showing the commands', controls: '<div class="w-row" data-r></div>' }, (sv, ro) => {
          const items = S.files.map((f, i) => fileTile(40 + i * 64, 38, f, { accent: f === 'final.txt' ? C.lilac : f === 'todo.txt' ? C.mint : C.sky, d: 0 })).join('');
          const bx = 40 + S.files.length * 64 - 26;
          const box = S.backup ? `<g transform="translate(${Math.min(bx, 262)} 34)"><g class="pop"><g transform="scale(1.45)">${folder({ color: C.sun })}</g><text x="35" y="70" text-anchor="middle" font-size="9.5" font-weight="800" fill="${C.ink}" ${MONO}>backup/</text>${S.backup.map((f, i) => `<g transform="translate(${22 + i * 12} 24) scale(.42)">${doc({ lines: 2, accent: C.sky })}</g>`).join('')}</g></g>` : '';
          sv.innerHTML = `<rect x="6" y="6" width="348" height="110" rx="16" fill="#fff" fill-opacity=".8" stroke="#D5DCF7" stroke-width="1.6"/>
            ${tx(18, 24, '/home/asha', { size: 10, color: C.muted, anchor: 'start', weight: 800 })}${items}${box}
            <g transform="translate(6 126)">${terminal(log, { w: 348, h: 118, size: 10, title: 'asha@laptop: ~', typing: false })}</g>`;
          ro.innerHTML = msg;
          el.querySelector('[data-r]').innerHTML = cmds().map((c) => `<button class="w-pill" data-c="${c}"><code>${c}</code></button>`).join('') + '<button class="w-pill" data-reset>↺ Start again</button>';
        });
        el.onclick = (e) => {
          if (e.target.closest('[data-reset]')) { reset(); paint(); return; }
          const b = e.target.closest('[data-c]'); if (b) { run(b.dataset.c); paint(); }
        };
      },
    },
    {
      tag: 'Careful',
      title: 'rm has no recycle bin',
      body: `<p><code>rm</code> does not move files to a bin. They are removed, and there is no undo command. <code>rm -r</code> removes a folder <b>and everything inside it</b>, usually without asking.</p>
             <ul><li>Run <code>ls</code> first and read the name twice.</li><li>Use <code>rm -i</code> to be asked about each file.</li><li>Keep backups of anything that matters.</li></ul>`,
      key: 'Deleted with rm means gone. Look before you remove.',
      scene: () => svg(`
        ${at(14, 18, terminal(['$ rm -r old-project', '$ ls old-project', ['ls: cannot access \'old-project\':', '#FF9E8F'], ['No such file or directory', '#FF9E8F']], { w: 216, h: 104, size: 9.5, title: 'asha@laptop: ~', cursor: false }), { anim: 'rise' })}
        ${at(254, 40, shredder(), { s: 1.6, d: .3 })}${at(268, 6, folder({ color: C.sun }), { s: .9, d: .2, anim: 'rise' })}
        ${at(320, 146, warn(), { s: 1.15, d: .9 })}
        <g transform="translate(14 148)"><g class="rise" style="--d:.8s"><rect width="160" height="92" rx="18" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/><g transform="translate(14 14) scale(1.4)">${cross()}</g>${tx(56, 32, 'no recycle bin', { size: 11.5, anchor: 'start', weight: 800 })}${tx(56, 48, 'and no undo', { size: 10.5, anchor: 'start', color: C.muted })}<text x="14" y="76" font-size="10.5" font-weight="800" fill="${C.ink2}" ${MONO}>rm -r = all inside</text></g></g>
        <g transform="translate(186 186)"><g class="rise" style="--d:1.1s"><rect width="160" height="54" rx="18" fill="#fff" stroke="${C.mint}" stroke-width="1.6"/><g transform="translate(12 16)">${check()}</g><text x="44" y="24" font-size="11.5" font-weight="800" fill="${C.ink}" ${MONO}>rm -i</text>${tx(44, 41, 'asks before each one', { size: 10, anchor: 'start', color: C.muted })}</g></g>
      `, { label: 'rm -r old-project deletes the folder silently, ls can no longer find it; a shredder with a warning sign; rm -i asks before each file' }),
    },
    {
      tag: 'Careful',
      title: 'cp and mv can overwrite',
      body: `<p>If the target name already exists, <code>cp</code> and <code>mv</code> usually <b>replace</b> it without asking. <code>mv draft.txt final.txt</code> wipes out the old <code>final.txt</code>.</p>
             <p>Add <code>-i</code> to be asked first, or <code>-n</code> to never overwrite: <code>mv -i draft.txt final.txt</code>.</p>`,
      key: 'Same name = silent replace. Use -i to be asked.',
      scene: () => svg(`
        ${fileTile(66, 34, 'draft.txt', { accent: C.sky })}${flow('M100 60 L 214 60', { color: C.sky, dur: 1.2, dots: 1, delay: .5 })}${pill(156, 42, 'mv draft.txt final.txt', { bg: C.ink, size: 10, d: .3 })}
        ${fileTile(260, 34, 'final.txt', { accent: C.lilac, d: .2 })}${at(276, 22, cross(), { d: 1.3 })}${txt(260, 108, 'old final.txt replaced', { size: 10.5, color: '#B5321E', d: 1.4 })}
        <g transform="translate(14 130)"><g class="rise" style="--d:1.5s"><rect width="332" height="112" rx="18" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>
          <text x="18" y="30" font-size="11" font-weight="800" fill="${C.ink}" ${MONO}><tspan fill="#0B7A60">$</tspan> mv -i draft.txt final.txt</text>
          <text x="18" y="52" font-size="11" font-weight="700" fill="${C.ink2}" ${MONO}>mv: overwrite 'final.txt'? <tspan fill="#B5321E" font-weight="800">n</tspan></text>
          <g transform="translate(18 66)">${check()}</g>${tx(48, 82, '-i asks first, and n keeps the old file', { size: 10.5, anchor: 'start', color: C.ink2 })}</g></g>
      `, { label: 'mv draft.txt final.txt replaces the old final.txt; with mv -i the shell asks before overwriting' }),
    },
    {
      tag: 'Recap',
      title: 'Your five tools',
      body: `<ul><li><code>mkdir</code> makes folders (<code>-p</code> for a whole chain); <code>touch</code> makes empty files.</li><li><code>cp</code> copies; folders need <code>-r</code>.</li><li><code>mv</code> moves or renames.</li><li><code>rm</code> deletes for good; <code>rm -r</code> takes a folder and everything in it. Look before you remove.</li></ul>`,
      scene: () => svg(`
        ${[['mkdir', C.sun, folder({ color: C.sun }), .8], ['touch', C.sky, doc({ lines: 0 }), .8], ['cp', C.mint, copier(), .62], ['mv', C.coral, doc({ lines: 3, accent: C.coral }), .8], ['rm', C.ink2, shredder(), .7]].map(([c, col, p, s], i) => `<g transform="translate(${10 + i * 69} 112)"><g class="rise" style="--d:${.1 + i * .15}s"><rect width="62" height="110" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/><g transform="translate(${c === 'cp' ? 11 : c === 'rm' ? 14 : c === 'mkdir' ? 12 : 15} 16) scale(${s})">${p}</g><rect x="6" y="76" width="50" height="24" rx="9" fill="${col}"/><text x="31" y="92" text-anchor="middle" font-size="11.5" font-weight="800" fill="${col === C.sun ? C.ink : '#fff'}" ${MONO}>${c}</text></g></g>`).join('')}
        ${at(138, 20, nimbus({ mood: 'wink' }), { s: 1.05, anim: 'float', d: .9 })}
      `, { label: 'Recap: mkdir, touch, cp, mv and rm, each with its picture' }),
    },
  ],
  quiz: [
    { q: 'You want a full copy of the folder photos, called photos-old. Which command?', options: ['cp photos photos-old', 'mv photos photos-old', 'cp -r photos photos-old', 'mkdir photos-old'], answer: 2, why: 'Folders need <code>-r</code> ([[recursive|recursive]]) so cp copies everything inside. Without it, cp skips the folder.' },
    { q: 'You run mv report.txt report-final.txt. What do you have afterwards?', options: ['One file, now called report-final.txt', 'Two files, the old and the new', 'An empty folder called report-final.txt', 'Nothing: mv deletes'], answer: 0, why: 'Moving to a new name is a rename. No copy is left with the old name.' },
    { q: 'You ran rm -r old-project by mistake. Where can you get it back from?', options: ['The recycle bin', 'Typing undo', 'A backup, if you made one', 'Running rm -r again'], answer: 2, why: '<code>rm</code> has no recycle bin and no undo command. Backups are the safety net.' },
    { q: 'notes.txt already exists. You run cp draft.txt notes.txt. What usually happens?', options: ['cp refuses', 'notes.txt is replaced without a question', 'You get notes(1).txt', 'The two files are merged'], answer: 1, why: 'cp and mv overwrite by default. Use <code>-i</code> to be asked or <code>-n</code> to never overwrite.' },
  ],
  recap: '<b>mkdir</b> and <b>touch</b> make folders and files, <b>cp</b> copies (<b>-r</b> for folders), <b>mv</b> moves or renames, and <b>rm</b> deletes for good, with no recycle bin.',
  sources: [
    { label: 'GNU Coreutils manual: rm invocation', url: 'https://www.gnu.org/software/coreutils/manual/html_node/rm-invocation.html' },
    { label: 'GNU Coreutils manual: cp invocation', url: 'https://www.gnu.org/software/coreutils/manual/html_node/cp-invocation.html' },
    { label: 'GNU Coreutils manual: mv invocation', url: 'https://www.gnu.org/software/coreutils/manual/html_node/mv-invocation.html' },
    { label: 'GNU Coreutils manual: mkdir and touch invocation', url: 'https://www.gnu.org/software/coreutils/manual/html_node/mkdir-invocation.html' },
    { label: 'Ubuntu tutorial: The Linux command line for beginners (rm has no trash)', url: 'https://ubuntu.com/tutorials/command-line-for-beginners' },
  ],
};
