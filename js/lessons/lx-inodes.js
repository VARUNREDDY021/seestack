import { svg, at, C, flow, pill, txt, nimbus, cross, check, esc } from '../art.js';
import { terminal, doc, folder, gauge } from '../art2.js';
import { tx, widget, good, bad, note, versus } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
/** Keep runs of spaces in terminal output (SVG would collapse them). */
const nb = (s) => s.replace(/ /g, '\u00A0');

/** An index card: the inode. rows: [label, value]. Top band shows the inode number. */
function icard(x, y, w, h, { num = '5021', rows = [], color = C.lilac, d = 0, size = 10, dim = false } = {}) {
  const rh = Math.min(22, (h - 34) / Math.max(1, rows.length));
  return `<g transform="translate(${x} ${y})"><g class="rise" style="--d:${d}s" ${dim ? 'opacity=".35"' : ''}>
    <rect x="3" y="5" width="${w}" height="${h}" rx="10" fill="${C.ink}" opacity=".08" data-flat=""/>
    <rect width="${w}" height="${h}" rx="10" fill="#FFFDF6" stroke="#E7DDBF" stroke-width="1.4"/>
    <path d="M0 10 a10 10 0 0 1 10 -10 h${w - 20} a10 10 0 0 1 10 10 v14 h-${w}z" fill="${color}"/>
    <circle cx="${w / 2}" cy="31" r="3" fill="#E7DDBF" data-flat=""/>
    <text x="10" y="16.5" font-size="10" font-weight="800" fill="#fff" ${MONO}>inode ${esc(num)}</text>
    ${rows.map(([k, v, c], i) => `<path d="M8 ${40 + (i + 1) * rh - 4} H${w - 8}" stroke="#EFE6CC" stroke-width="1"/>
      <text x="10" y="${40 + i * rh + rh * 0.55}" font-size="${size}" font-weight="700" fill="${C.muted}" font-family="DM Sans, sans-serif">${esc(k)}</text>
      <text x="${w - 10}" y="${40 + i * rh + rh * 0.55}" text-anchor="end" font-size="${size}" font-weight="800" fill="${c || C.ink}" ${MONO}>${esc(v)}</text>`).join('')}
  </g></g>`;
}

/** Data blocks on the disk: a small grid of coloured squares. */
function blocks(n = 4, { color = C.sky, cols = 2, size = 18, dim = false } = {}) {
  let s = '';
  for (let i = 0; i < n; i++) s += `<rect x="${(i % cols) * (size + 5)}" y="${Math.floor(i / cols) * (size + 5)}" width="${size}" height="${size}" rx="4.5" fill="${dim ? '#C9CFEA' : color}"/>`;
  return s;
}

/** A folder's name list: a small board with a folder tab and name → number rows. */
function nameList(x, y, w, title, rows, { d = 0, hi = -1 } = {}) {
  const h = 40 + rows.length * 24;
  return `<g transform="translate(${x} ${y})"><g class="rise" style="--d:${d}s">
    <path d="M0 8 a6 6 0 0 1 6 -6 h30 l6 6 h${w - 48} a6 6 0 0 1 6 6 v${h - 14} a8 8 0 0 1 -8 8 h-${w - 8} a8 8 0 0 1 -8 -8z" fill="${C.sun}"/>
    <rect x="4" y="16" width="${w - 8}" height="${h - 20}" rx="7" fill="#fff"/>
    <text x="10" y="13" font-size="9.5" font-weight="800" fill="#5A3E00" ${MONO}>${esc(title)}</text>
    ${rows.map(([n, num], i) => `${i === hi ? `<rect x="7" y="${21 + i * 24}" width="${w - 14}" height="20" rx="6" fill="${C.sky2}"/>` : ''}
      <text x="12" y="${35 + i * 24}" font-size="10.5" font-weight="700" fill="${C.ink}" ${MONO}>${esc(n)}</text>
      <text x="${w - 12}" y="${35 + i * 24}" text-anchor="end" font-size="10.5" font-weight="800" fill="${C.lilac}" ${MONO}>${esc(num)}</text>`).join('')}
  </g></g>`;
}

/** Two name chips meeting at one inode card (hard link icon, ~68 x 62). */
const hardIcon = () => `<rect x="0" y="4" width="26" height="12" rx="4" fill="${C.sky}"/><rect x="0" y="44" width="26" height="12" rx="4" fill="${C.mint}"/>
  <path d="M27 10 C 36 10, 34 28, 42 28 M27 50 C 36 50, 34 32, 42 32" stroke="${C.ink2}" stroke-width="2" fill="none" stroke-linecap="round"/>
  <rect x="42" y="12" width="26" height="36" rx="5" fill="#FFFDF6" stroke="#E7DDBF" stroke-width="1.2"/><rect x="42" y="12" width="26" height="9" rx="4" fill="${C.mint}"/>`;
/** A chip holding a path that points at another file (symlink icon, ~68 x 62). */
const symIcon = () => `<rect x="0" y="22" width="34" height="18" rx="5" fill="${C.lilac}"/><text x="17" y="34.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff" ${MONO}>path</text>
  <path d="M36 31 H48" stroke="${C.lilac}" stroke-width="2.2" stroke-dasharray="3 3" stroke-linecap="round"/><path d="M45 27 l4 4 l-4 4" stroke="${C.lilac}" stroke-width="2" fill="none" stroke-linecap="round"/>
  <g transform="translate(50 12) scale(.45)">${doc({ accent: C.lilac, lines: 3 })}</g>`;

/** Name tag used in the widget. */
const tag = (x, y, name, { color = C.sky, w = 96, gone = false, sub = '' } = {}) => `<g transform="translate(${x} ${y})" ${gone ? 'opacity=".35"' : ''}>
  <rect width="${w}" height="${sub ? 38 : 26}" rx="9" fill="#fff" stroke="${gone ? '#C9CFEA' : color}" stroke-width="1.8" ${gone ? 'stroke-dasharray="4 3"' : ''}/>
  <rect x="7" y="7" width="12" height="12" rx="3.5" fill="${gone ? '#C9CFEA' : color}"/>
  <text x="25" y="17.5" font-size="11" font-weight="800" fill="${C.ink}" ${MONO}>${esc(name)}</text>
  ${sub ? `<text x="25" y="31" font-size="10.5" font-weight="700" fill="${C.muted}" font-family="DM Sans, sans-serif">${esc(sub)}</text>` : ''}</g>`;

export default {
  id: 'lx-inodes',
  title: 'Filesystems and inodes',
  steps: [
    {
      tag: 'Story',
      title: 'A library card for every file',
      body: `<p>A library keeps three things apart: the <b>books</b> on the shelves, an <b>index card</b> for each book (what it is, who owns it, which shelf), and <b>room lists</b> that say “Cookery → card 5021”.</p>
             <p>A Linux <b>filesystem</b> (the way a disk is organised) works the same way. The file’s bytes sit in <b>blocks</b> on the disk. Its info card is the <b>[[inode|inode]]</b>. A folder is a list of names that point to card numbers.</p>`,
      key: 'Name → inode (info card) → data blocks.',
      scene: () => svg(`
        ${txt(70, 36, 'the folder', { size: 11, color: C.muted, d: .1 })}${txt(196, 36, 'the inode', { size: 11, color: C.muted, d: .5 })}${txt(307, 36, 'the data', { size: 11, color: C.muted, d: .9 })}
        ${nameList(8, 52, 124, '/home/asha', [['notes.txt', '5021'], ['photo.jpg', '5022'], ['todo.txt', '5023']], { d: .1, hi: 0 })}
        ${flow('M132 80 C 140 80, 140 92, 148 92', { color: C.lilac, dur: .9, dots: 1, delay: .5 })}
        ${icard(150, 52, 92, 128, { num: '5021', d: .4, rows: [['owner', 'asha'], ['size', '2 KB'], ['links', '1'], ['data', '→']] })}
        ${flow('M244 116 C 256 116, 258 108, 270 108', { color: C.sky, dur: .9, dots: 1, delay: 1 })}
        ${at(272, 72, blocks(6, { color: C.sky, cols: 3, size: 20 }), { d: .9 })}
        ${pill(307, 136, 'blocks on disk', { bg: C.sky, size: 10, d: 1.1 })}
        ${at(284, 156, nimbus(), { s: .55, anim: 'float', d: 1.2 })}
        ${pill(188, 220, 'a name points to a card, the card points to the data', { bg: C.ink, size: 10, d: 1.3 })}
      `, { label: 'A folder lists names with card numbers; card 5021 is the inode for notes.txt and points to data blocks on the disk' }),
    },
    {
      tag: 'Big idea',
      title: 'What is on the info card',
      body: `<p>An inode holds the file’s <b>metadata</b>: its type and permissions, owner and group, size, timestamps, how many names point to it (the <b>link count</b>), and where its data blocks are.</p>
             <p>One thing is <b>not</b> on the card: the file’s name. Names live in folders. <code>stat notes.txt</code> prints the card.</p>`,
      key: 'The inode knows everything about a file except its name.',
      scene: () => svg(`
        ${icard(22, 22, 196, 210, { num: '5021', d: .1, size: 10.5, rows: [['type + mode', '-rw-r--r--'], ['owner, group', 'asha asha'], ['size', '2048 bytes'], ['modified', '20 Dec 10:14'], ['link count', '1', C.coral], ['data blocks', '88–89', C.sky], ['file name', '—', C.muted]] })}
        <path d="M32 203 H208" stroke="${C.coral}" stroke-width="2.4" stroke-linecap="round" class="draw" style="--len:180;--d:1.2s"/>
        ${at(252, 44, folder({ color: C.sun }), { s: 1.6, d: .5 })}
        ${pill(290, 86, 'notes.txt', { bg: '#fff', fg: C.ink, size: 11, d: .8 })}
        ${flow('M210 203 C 250 203, 262 150, 286 106', { color: C.coral, dur: 1.2, dots: 1, delay: 1.4 })}
        ${pill(290, 200, 'the name lives', { bg: C.ink, size: 10, d: 1 })}${pill(290, 222, 'in the folder', { bg: C.ink, size: 10, d: 1.1 })}
      `, { label: 'An inode card lists type, owner, size, time, link count and data blocks, but the file name row is crossed out: names live in folders' }),
    },
    {
      tag: 'Big idea',
      title: 'A folder is a list of names',
      body: `<p>A folder (directory) is a small file of its own. Each entry holds a <b>name</b> and an <b>inode number</b>, nothing more.</p>
             <p><code>ls -i</code> shows the numbers. <code>stat -c '%i %h %n' notes.txt</code> prints the inode number, the link count and the name. Inode numbers are only unique inside one filesystem.</p>`,
      key: 'Each folder entry is a name plus an inode number.',
      scene: () => svg(`
        ${at(14, 24, terminal(['$ ls -i', ['5021 notes.txt', '#C9B8FF'], ['5022 photo.jpg', '#C9B8FF'], ['5023 todo.txt', '#C9B8FF'], "$ stat -c '%i %h %n' notes.txt", ['5021 1 notes.txt', '#5BE3B5']], { w: 236, h: 138, title: 'asha@server: ~', size: 10.5 }))}
        ${at(276, 40, folder({ color: C.sun, label: 'home' }), { s: 1.4, d: .4 })}
        ${pill(310, 112, 'a list of', { bg: C.ink, size: 10, d: .6 })}${pill(310, 134, 'name + number', { bg: C.ink, size: 10, d: .7 })}
        ${[0, 1, 2].map((i) => `<g class="rise" style="--d:${1 + i * .15}s"><rect x="${30 + i * 104}" y="190" width="94" height="44" rx="12" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>
          ${tx(77 + i * 104, 208, ['5021', '1', 'notes.txt'][i], { size: 12, color: [C.lilac, C.coral, C.ink][i], weight: 800 })}
          ${tx(77 + i * 104, 225, ['inode number', 'link count', 'name'][i], { size: 10, color: C.muted })}</g>`).join('')}
      `, { label: 'A terminal shows ls -i listing inode numbers next to names, and stat printing inode 5021, link count 1, name notes.txt' }),
    },
    {
      tag: 'Try it',
      title: 'Add names, remove names',
      body: `<p>Tap the commands. A <b>[[hard link|hard-link]]</b> is a second name for the same inode. A <b>[[symbolic link|symlink]]</b> is a tiny file of its own that stores a <i>path</i>. Watch the link count, then remove <code>notes.txt</code>.</p>`,
      key: 'Data is freed only when the last hard link is gone.',
      mount(el) {
        const st = { notes: true, copy: false, short: false, last: '$ ls -li' };
        const btn = (k, l) => `<button class="w-pill" data-k="${k}">${l}</button>`;
        const paint = widget(el, {
          view: '0 0 360 206', label: 'Names pointing to an inode; the link count changes as hard links and symbolic links are added or removed',
          controls: `<div class="w-row">${btn('hard', '+ hard link')}${btn('sym', '+ symlink')}${btn('rmn', 'rm notes.txt')}${btn('rmc', 'rm copy.txt')}${btn('reset', '↺')}</div>`,
        }, (sv, ro) => {
          const links = (st.notes ? 1 : 0) + (st.copy ? 1 : 0);
          const freed = links === 0;
          const broken = st.short && !st.notes;
          let s = `<rect x="8" y="4" width="344" height="24" rx="8" fill="#161A36"/><text x="20" y="20.5" font-size="11.5" font-weight="700" fill="#DCE2FF" ${MONO}><tspan fill="#5BE3B5">$</tspan> ${esc(st.last.slice(2))}</text>`;
          s += tx(316, 46, 'data blocks', { size: 10.5, color: C.muted });
          s += tag(40, 40, 'notes.txt', { gone: !st.notes, w: 110 });
          s += tag(40, 84, 'copy.txt', { gone: !st.copy, w: 110, color: C.mint });
          if (st.notes) s += flow('M150 53 C 160 53, 158 82, 170 82', { color: C.sky, dur: 1, dots: 1 });
          if (st.copy) s += flow('M150 97 C 160 97, 158 92, 170 92', { color: C.mint, dur: 1, dots: 1 });
          s += `<g ${freed ? 'opacity=".35"' : ''}>${icard(172, 36, 92, 112, { num: '5021', rows: [['owner', 'asha'], ['size', '2 KB'], ['links', String(links), links ? C.coral : C.muted]], size: 11, d: 0 }).replace('class="rise"', '')}</g>`;
          if (!freed) s += flow('M266 92 C 276 92, 278 84, 288 84', { color: C.sky, dur: 1, dots: 1 });
          s += `<g transform="translate(292 58)">${blocks(4, { cols: 2, size: 22, dim: freed })}</g>`;
          s += freed ? tx(316, 132, 'freed', { size: 11.5, color: '#B5321E', weight: 800 }) : tx(316, 132, 'kept', { size: 11.5, color: '#0B7A60', weight: 800 });
          if (st.short) {
            s += tag(40, 160, 'short.txt', { w: 270, color: C.lilac, sub: 'its own inode, holding the path “notes.txt”' });
            s += `<path d="M40 179 C 14 179, 14 53, 34 53" fill="none" stroke="${broken ? C.coral : C.lilac}" stroke-width="2.2" stroke-dasharray="5 4" stroke-linecap="round"/><path d="M29 48 l7 5 l-7 5" fill="none" stroke="${broken ? C.coral : C.lilac}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;
            if (broken) s += `<g transform="translate(4 105)">${cross()}</g>`;
          } else s += `<rect x="40" y="164" width="270" height="30" rx="9" fill="none" stroke="#C9CFEA" stroke-width="1.6" stroke-dasharray="4 3"/>${tx(175, 183, 'no symbolic link yet', { size: 11, color: C.muted, weight: 600 })}`;
          sv.innerHTML = s;
          const parts = [];
          parts.push(freed ? bad('Link count 0: inode and data freed') : good(`Link count ${links}${links === 2 ? ': two names, one file' : ''}`));
          if (st.short) parts.push(broken ? bad('short.txt is dangling') : note('short.txt → notes.txt works'));
          ro.innerHTML = parts.join('');
          const dis = { hard: st.copy || !st.notes, sym: st.short || !st.notes, rmn: !st.notes, rmc: !st.copy, reset: false };
          el.querySelectorAll('[data-k]').forEach((b) => { b.disabled = dis[b.dataset.k]; b.style.opacity = dis[b.dataset.k] ? '.45' : ''; });
        });
        const cmd = { hard: '$ ln notes.txt copy.txt', sym: '$ ln -s notes.txt short.txt', rmn: '$ rm notes.txt', rmc: '$ rm copy.txt', reset: '$ ls -li' };
        el.onclick = (e) => {
          const b = e.target.closest('[data-k]'); if (!b || b.disabled) return;
          const k = b.dataset.k;
          if (k === 'hard') st.copy = true;
          if (k === 'sym') st.short = true;
          if (k === 'rmn') st.notes = false;
          if (k === 'rmc') st.copy = false;
          if (k === 'reset') Object.assign(st, { notes: true, copy: false, short: false });
          st.last = cmd[k];
          paint();
        };
      },
    },
    {
      tag: 'Big idea',
      title: 'Hard link or symbolic link?',
      body: `<ul><li><b>Hard link</b> (<code>ln a b</code>): another name for the same inode. Both names are equal. It cannot point to a folder or to another filesystem.</li>
             <li><b>Symbolic link</b> (<code>ln -s a b</code>): its own small file holding a path. It can point to folders and across disks, but it breaks (“dangling”) if the target goes away.</li></ul>`,
      key: 'Hard link = same card. Symbolic link = a note saying where to look.',
      scene: () => svg(versus(
        { title: 'Hard link', color: C.mint, icon: `<g transform="translate(-19 -10) scale(1.12)">${hardIcon()}</g>`, lines: ['same inode, new name', 'same filesystem only', 'no folders', 'survives rm of the other'] },
        { title: 'Symbolic link', color: C.lilac, icon: `<g transform="translate(-19 -10) scale(1.12)">${symIcon()}</g>`, lines: ['own inode, holds a path', 'can cross filesystems', 'can point to folders', 'dangles if target goes'] },
        { y: 20, h: 220 }), { label: 'Comparison: a hard link shares the inode and stays on one filesystem; a symbolic link holds a path, can cross filesystems and can dangle' }),
    },
    {
      tag: 'Fact',
      title: 'Counting cards with df -i',
      body: `<p>A filesystem has room for <b>data</b> and room for <b>inodes</b>. <code>df -h</code> shows space. <code>df -i</code> shows inodes: <code>IUsed</code>, <code>IFree</code> and <code>IUse%</code>.</p>
             <p>On ext4, the number of inodes is fixed when the disk is formatted (one per so many bytes). Every file and folder uses one.</p>`,
      key: 'Check both: df -h for space, df -i for inodes.',
      scene: () => svg(`
        ${at(10, 14, terminal(['$ df -h /var', [nb('Filesystem  Size  Used Avail Use% Mounted on'), '#A9B2E6'], [nb('/dev/sda2    20G  8.1G   11G  43% /var'), '#5BE3B5'], '$ df -hi /var', [nb('Filesystem Inodes IUsed IFree IUse% Mounted on'), '#A9B2E6'], [nb('/dev/sda2    1.3M  1.3M     0  100% /var'), '#FF9C8A']], { w: 340, h: 124, title: 'example output', size: 10, cursor: false }))}
        ${at(46, 168, gauge(0.43, { color: C.mint }), { s: 1.05, d: .9 })}${pill(83, 236, 'space 43%', { bg: C.mint, size: 10.5, d: 1 })}
        ${at(240, 168, gauge(1, { color: C.coral }), { s: 1.05, d: 1.1 })}${pill(277, 236, 'inodes 100%', { bg: C.coral, size: 10.5, d: 1.2 })}
        ${pill(180, 200, 'room for data,', { bg: C.ink, size: 10, d: 1.3 })}${pill(180, 222, 'no cards left', { bg: C.ink, size: 10, d: 1.4 })}
      `, { label: 'Example df output: the disk is 43 percent full of data but 100 percent of its inodes are used' }),
    },
    {
      tag: 'Careful',
      title: '“No space left” with space left',
      body: `<p>Millions of tiny files (old sessions, cache files, a mail queue) can use every inode while the disk still has gigabytes free. New files then fail with <code>No space left on device</code>.</p>
             <p>Find the crowded folder with <code>sudo du --inodes -x / | sort -n | tail</code>, then delete or archive the small files you don’t need.</p>`,
      key: 'Out of inodes looks like a full disk. Check df -i.',
      scene: () => svg(`
        <g class="rise" style="--d:.1s"><rect x="20" y="58" width="132" height="132" rx="14" fill="${C.steel2}"/>
        ${[0, 1].map((r) => `<rect x="30" y="${110 + r * 38}" width="112" height="30" rx="8" fill="${C.steel}"/><rect x="74" y="${120 + r * 38}" width="26" height="7" rx="3.5" fill="#9FB2FF"/>`).join('')}
        <path d="M10 66 H162 L152 100 H20z" fill="${C.steel3}"/><rect x="10" y="94" width="152" height="12" rx="4" fill="${C.steel}"/><rect x="72" y="97" width="28" height="6" rx="3" fill="#9FB2FF"/></g>
        ${[...Array(14)].map((_, i) => `<rect x="${16 + i * 10}" y="${28 + (i % 4) * 3}" width="12" height="${44 - (i % 4) * 3}" rx="2.5" fill="${['#FFFDF6', C.sun2, '#FFFDF6', C.coral2][i % 4]}" stroke="#D9CBA0" stroke-width="1" transform="rotate(${(i % 5) - 2} ${22 + i * 10} 70)" class="rise" style="--d:${(.3 + i * .04).toFixed(2)}s"/>`).join('')}
        ${[[24, 186, -24], [140, 190, 18], [56, 194, 8]].map(([x, y, r], i) => `<rect x="${x}" y="${y}" width="12" height="17" rx="2.5" fill="#FFFDF6" stroke="#D9CBA0" stroke-width="1" transform="rotate(${r} ${x + 6} ${y + 8})" class="pop" style="--d:${(.9 + i * .1).toFixed(2)}s"/>`).join('')}
        ${pill(86, 26, 'inodes: 100% used', { bg: C.coral, size: 10.5, d: .8 })}
        <g class="rise" style="--d:.4s"><rect x="196" y="52" width="148" height="140" rx="10" fill="#E9D3B0"/><rect x="204" y="60" width="132" height="124" rx="6" fill="#FFF6E8"/>
        ${[0, 1, 2].map((r) => `<rect x="200" y="${98 + r * 42}" width="140" height="6" rx="3" fill="#D3B488"/>`).join('')}
        ${[[0, 26, C.sky], [13, 22, C.coral], [26, 28, C.mint], [39, 24, C.lilac], [52, 20, C.sun]].map(([x, h, c]) => `<rect x="${212 + x}" y="${98 - h}" width="11" height="${h}" rx="2" fill="${c}"/>`).join('')}
        ${[[0, 24, C.lilac], [13, 28, C.sky]].map(([x, h, c]) => `<rect x="${212 + x}" y="${140 - h}" width="11" height="${h}" rx="2" fill="${c}"/>`).join('')}</g>
        ${pill(270, 26, 'disk space: 43% used', { bg: C.mint, size: 10.5, d: .9 })}
        ${at(10, 214, terminal([["touch: cannot touch 'x': No space left on device", '#FF9C8A']], { w: 340, h: 40, title: '', size: 10, cursor: false, d: 1 }), { d: 1.1, anim: 'rise' })}
      `, { label: 'The inode card drawer is overflowing while the data shelves are mostly empty, so creating a file fails with No space left on device' }),
    },
    {
      tag: 'Recap',
      title: 'Names, cards and blocks',
      body: `<ul><li>An <b>inode</b> is a file’s info card: everything but its name.</li><li>A folder maps <b>names → inode numbers</b>.</li><li><b>Hard link</b> = another name; <b>symbolic link</b> = a stored path.</li><li><code>df -i</code> shows if you are out of inodes.</li></ul>`,
      scene: () => svg(`
        ${nameList(10, 70, 124, 'folder', [['notes.txt', '5021'], ['copy.txt', '5021']], { d: .1 })}
        ${flow('M134 102 C 144 102, 146 112, 156 112', { color: C.sky, dur: .9, dots: 1, delay: .4 })}${flow('M134 126 C 144 126, 146 118, 156 118', { color: C.mint, dur: .9, dots: 1, delay: .5 })}
        ${icard(158, 62, 84, 112, { num: '5021', d: .3, rows: [['links', '2', C.coral], ['size', '2 KB']] })}
        ${flow('M244 118 L 270 118', { color: C.sky, dur: .8, dots: 1, delay: .7 })}
        ${at(276, 94, blocks(4, { cols: 2, size: 20 }), { d: .6 })}
        ${at(150, 4, nimbus(), { s: .78, anim: 'float', d: .9 })}
        ${pill(180, 210, 'two names · one inode · one copy of the data', { bg: C.ink, size: 10.5, d: 1 })}
      `, { label: 'Recap: two names in a folder point to the same inode, which points to the data blocks' }),
    },
  ],
  quiz: [
    { q: 'Which of these is NOT stored in a file’s inode?', options: ['Its owner', 'Its size', 'Its name', 'Its permissions'], answer: 2, why: 'Names live in folder entries. The [[inode|inode]] holds everything else about the file.' },
    { q: 'notes.txt has a hard link called copy.txt. You run rm notes.txt. What happens?', options: ['copy.txt still opens the same data', 'copy.txt becomes empty', 'copy.txt is deleted too', 'The disk is checked for errors'], answer: 0, why: 'rm removes one name. The data stays until the link count reaches 0 (and no program has it open).' },
    { q: 'short.txt is a symbolic link to notes.txt. notes.txt is deleted. Now short.txt…', options: ['still shows the old text', 'becomes a hard link', 'turns into a folder', 'is dangling: it points to nothing'], answer: 3, why: 'A [[symbolic link|symlink]] only stores a path. With the target gone, the path leads nowhere.' },
    { q: 'df -h says 40% used, but creating a file fails with “No space left on device”. What do you check next?', options: ['free -h', 'df -i, for inode use', 'The CPU temperature', 'Your internet speed'], answer: 1, why: 'If every inode is used, no new file can be made, even with free space.' },
  ],
  recap: 'An <b>inode</b> is a file’s info card; folders map <b>names to inode numbers</b>. A <b>hard link</b> is another name for the same inode, a <b>symbolic link</b> stores a path, and <code>df -i</code> shows whether inodes are running out.',
  sources: [
    { label: 'man7.org: inode(7), file inode information', url: 'https://man7.org/linux/man-pages/man7/inode.7.html' },
    { label: 'man7.org: symlink(7), symbolic links vs hard links', url: 'https://man7.org/linux/man-pages/man7/symlink.7.html' },
    { label: 'man7.org: unlink(2), when a file’s space is freed', url: 'https://man7.org/linux/man-pages/man2/unlink.2.html' },
    { label: 'kernel.org: ext4 directory entries (name → inode number)', url: 'https://www.kernel.org/doc/html/latest/filesystems/ext4/directory.html' },
    { label: 'man7.org: mke2fs(8), bytes-per-inode fixed at format time', url: 'https://man7.org/linux/man-pages/man8/mke2fs.8.html' },
  ],
};
