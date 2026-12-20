import { svg, at, C, esc, person, crowd, check, cross, flow, pill, txt, nimbus, warn, panel } from '../art.js';
import { terminal, doc, folder, shield } from '../art2.js';
import { tx, widget, good, bad, note, versus } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
const WHO = [['owner', C.sky], ['group', C.mint], ['others', C.coral]];
const BITS = [['r', 'read', 4], ['w', 'write', 2], ['x', 'run', 1]];

/** A permission tile, 40 x 36: the letter when on, a dash when off. */
const bit = (letter, on, color) => `<rect width="40" height="36" rx="10" fill="${on ? color : '#E6E9F7'}"/>${on ? '<path d="M7 2 H33" stroke="#fff" stroke-opacity=".5" stroke-width="1.3" stroke-linecap="round"/>' : ''}
  <text x="20" y="24" text-anchor="middle" font-size="17" font-weight="800" fill="${on ? '#fff' : '#A3AAD0'}" ${MONO}>${on ? letter : '-'}</text>`;

/** Mono text with a chunk background. */
const chunk = (x, y, w, s, color, d) => `<g class="rise" style="--d:${d}s"><rect x="${x}" y="${y}" width="${w}" height="38" rx="11" fill="${color}"/><path d="M${x + 8} ${y + 2} H${x + w - 8}" stroke="#fff" stroke-opacity=".45" stroke-width="1.3" stroke-linecap="round"/>
  <text x="${x + w / 2}" y="${y + 26}" text-anchor="middle" font-size="18" font-weight="800" fill="#fff" ${MONO}>${esc(s)}</text></g>`;

const symbolic = (m) => m.map((on, i) => (on ? 'rwx'[i % 3] : '-')).join('');
const octal = (m) => [0, 1, 2].map((g) => m[g * 3] * 4 + m[g * 3 + 1] * 2 + m[g * 3 + 2]).join('');

export default {
  id: 'lx-permissions',
  title: 'Read, write, run',
  steps: [
    {
      tag: 'Story',
      title: 'The club notebook',
      body: `<p>Picture a club’s notebook. Three kinds of people may come near it: the <b>owner</b>, the other <b>club members</b>, and <b>everyone else</b>.</p>
             <p>For each kind you decide: may they <b>read</b> it? <b>Write</b> in it? Linux asks the same questions about every file. Its answers are called <b>[[permissions|file-permissions]]</b>.</p>`,
      key: 'Who are you, and what may you do?',
      scene: () => svg(`
        ${at(150, 12, doc({ lines: 4, accent: C.lilac }), { s: 1.5 })}
        ${pill(268, 26, 'read?', { bg: C.sky, size: 11, d: .3 })}${pill(268, 56, 'write?', { bg: C.lilac, size: 11, d: .45 })}${pill(268, 86, 'run?', { bg: '#E0A21E', size: 11, d: .6 })}
        ${[0, 1, 2].map((i) => {
          const x = 14 + i * 114, [name, col] = WHO[i];
          const who = i === 0 ? at(x + 38, 132, person({ color: C.sky }), { s: 1, d: .5 })
            : at(x + (i === 1 ? 26 : 13), 150, crowd(i === 1 ? 3 : 5, i === 1 ? [C.mint, C.lilac, C.sun] : undefined), { s: 1.05, d: .6 + i * .1 });
          return `<g class="rise" style="--d:${(.3 + i * .15).toFixed(2)}s"><rect x="${x}" y="120" width="104" height="124" rx="18" fill="#FFFFFF" stroke="${col}" stroke-width="2" stroke-dasharray="6 5"/></g>
            ${who}${txt(x + 52, 210, name, { size: 12.5, color: col === C.mint ? '#0B7A60' : col === C.coral ? '#B5321E' : '#2448B8', d: .7 + i * .1 })}
            ${txt(x + 52, 228, ['one person', 'the club', 'everyone else'][i], { size: 10.5, color: C.muted, d: .8 + i * .1 })}
            ${flow(`M${x + 52} 118 C ${x + 52} 96, 180 104, 180 90`, { color: col, dur: 1.6, dots: 1, delay: .9 + i * .2, r: 3.4 })}`;
        }).join('')}
      `, { label: 'A notebook at the top; below it, three groups of people: the owner, the club and everyone else, each asking to read, write or run' }),
    },
    {
      tag: 'Big idea',
      title: 'Three people, three switches each',
      body: `<p>Every file has an <b>owner</b> (one user) and a <b>[[group|user-group]]</b>. Everyone else is <b>others</b>.</p>
             <p>Each of the three gets its own <b>r</b> (read), <b>w</b> (write) and <b>x</b> (execute, which means run). A dash <b>-</b> means “no”. Nine answers, written as one string like <code>rwxr-xr--</code>.</p>`,
      key: 'Nine switches: r, w and x for owner, group and others.',
      scene: () => {
        const m = [1, 1, 1, 1, 0, 1, 1, 0, 0];
        return svg(`
          ${BITS.map(([l, n], j) => txt(170 + j * 54, 30, n, { size: 11, color: C.ink2, d: .1 }) + txt(170 + j * 54, 46, l, { size: 11, color: C.muted, d: .1 })).join('')}
          ${WHO.map(([name, col], i) => {
            const y = 58 + i * 50;
            return `${txt(24, y + 23, name, { size: 12.5, anchor: 'start', color: C.ink, d: .2 + i * .15 })}
              <rect x="88" y="${y + 13}" width="10" height="10" rx="5" fill="${col}" class="pop" style="--d:${(.2 + i * .15).toFixed(2)}s"/>
              ${BITS.map(([l], j) => at(150 + j * 54, y, bit(l, m[i * 3 + j], col), { d: .3 + i * .15 + j * .08 })).join('')}`;
          }).join('')}
          ${panel(40, 210, 280, 40, { fill: C.ink, stroke: C.ink, r: 14, d: .9 })}
          ${['rwx', 'r-x', 'r--'].map((s, i) => `<text x="${118 + i * 62}" y="236" text-anchor="middle" font-size="18" font-weight="800" fill="${['#8FB0FF', '#5BE3B5', '#FF9C8A'][i]}" ${MONO} class="fadein" style="--d:${(1 + i * .15).toFixed(2)}s">${s}</text>`).join('')}
        `, { label: 'A three-by-three grid: owner has r, w and x; group has r and x; others have only r. Written together: rwxr-xr--' });
      },
    },
    {
      tag: 'Big idea',
      title: 'Reading ls -l',
      body: `<p><code>ls -l</code> shows the permissions at the start of each line. The very first character is the type: <b>-</b> for a file, <b>d</b> for a directory (folder).</p>
             <p>Then come three blocks of three: owner, group, others. Later on the line you see the owner’s name and the group’s name.</p>`,
      key: 'Type, then owner, group, others.',
      scene: () => svg(`
        ${at(10, 8, terminal(['$ ls -l backup.sh', '-rwxr-x--- 1 asha devs 220 Dec 13 09:41 backup.sh'], { w: 340, h: 74, size: 10, cursor: false }), { anim: 'rise' })}
        ${chunk(18, 102, 40, '-', C.steel3, .5)}${chunk(66, 102, 86, 'rwx', C.sky, .65)}${chunk(160, 102, 86, 'r-x', C.mint, .8)}${chunk(254, 102, 86, '---', C.coral, .95)}
        ${txt(38, 160, 'file', { size: 11, color: C.ink2, d: .6 })}${txt(109, 160, 'owner', { size: 11, color: '#2448B8', d: .75 })}${txt(203, 160, 'group', { size: 11, color: '#0B7A60', d: .9 })}${txt(297, 160, 'others', { size: 11, color: '#B5321E', d: 1.05 })}
        ${txt(297, 175, 'nothing', { size: 10, color: C.muted, d: 1.1 })}
        ${chunk(66, 190, 86, 'asha', C.sky, 1.2)}${chunk(160, 190, 86, 'devs', C.mint, 1.35)}
        ${txt(58, 214, 'owner', { size: 10.5, anchor: 'end', color: C.muted, d: 1.3 })}${txt(254, 214, 'group', { size: 10.5, anchor: 'start', color: C.muted, d: 1.4 })}
      `, { label: 'An ls -l line taken apart: dash for a file, rwx for the owner asha, r-x for the group devs, and three dashes for others' }),
    },
    {
      tag: 'Fact',
      title: 'Files and folders read it differently',
      body: `<p>On a <b>file</b>: r lets you read it, w lets you change it, x lets you run it as a program.</p>
             <p>On a <b>directory</b>: r lets you list what’s inside, w lets you create or delete files in it, x lets you go in and reach the files.</p>`,
      key: 'For folders, x means “may enter”.',
      scene: () => svg(versus(
        { title: 'On a file', color: C.sky, icon: `<g transform="translate(0 0) scale(1.1)">${doc({ lines: 4, accent: C.sky })}</g>`, lines: ['r  read it', 'w  change it', 'x  run it'] },
        { title: 'On a directory', color: '#E0A21E', icon: `<g transform="translate(-4 6)">${folder({ color: C.sun })}</g>`, lines: ['r  list what’s inside', 'w  add or delete files', 'x  go in (cd)'] },
        { y: 20, h: 214 }), { label: 'Comparison: on a file r, w and x mean read, change and run; on a directory they mean list, add or delete files, and enter' }),
    },
    {
      tag: 'Big idea',
      title: 'Permissions as numbers',
      body: `<p>Each letter has a value: <b>r = 4</b>, <b>w = 2</b>, <b>x = 1</b>. Add up each block to get one digit.</p>
             <p><code>rwx</code> = 4+2+1 = <b>7</b>. <code>r-x</code> = 4+1 = <b>5</b>. So <code>rwxr-xr-x</code> is <b>755</b>. Each digit is between 0 and 7.</p>`,
      key: 'r=4, w=2, x=1. Add them per block.',
      scene: () => svg(`
        ${BITS.map(([l, , v], j) => {
          const x = 70 + j * 110;
          return `${at(x - 22, 14, `<circle cx="22" cy="22" r="22" fill="${[C.sky, C.lilac, '#E0A21E'][j]}"/><text x="22" y="29" text-anchor="middle" font-size="20" font-weight="800" fill="#fff" ${MONO}>${l}</text>`, { d: .1 + j * .12 })}
            ${txt(x + 34, 42, `= ${v}`, { size: 18, anchor: 'start', color: C.ink, head: true, d: .2 + j * .12 })}`;
        }).join('')}
        ${[['owner', 'rwx', '4+2+1', '7', C.sky], ['group', 'r-x', '4+1', '5', C.mint], ['others', 'r-x', '4+1', '5', C.coral]].map(([w, s, sum, dgt, col], i) => {
          const x = 16 + i * 112;
          return `<g class="rise" style="--d:${(.5 + i * .18).toFixed(2)}s"><rect x="${x}" y="78" width="104" height="124" rx="18" fill="#FFFFFF" stroke="#D5DCF7" stroke-width="1.8"/><rect x="${x}" y="78" width="104" height="6" rx="3" fill="${col}"/>
            ${tx(x + 52, 102, w, { size: 11, color: C.muted })}
            <text x="${x + 52}" y="132" text-anchor="middle" font-size="17" font-weight="800" fill="${C.ink}" ${MONO}>${s}</text>
            ${tx(x + 52, 154, sum, { size: 11.5, color: C.ink2 })}
            <text x="${x + 52}" y="192" text-anchor="middle" font-size="30" font-weight="800" fill="${col === C.mint ? '#0B7A60' : col === C.coral ? '#C94431' : '#2448B8'}" font-family="Bricolage Grotesque, sans-serif">${dgt}</text></g>`;
        }).join('')}
        ${pill(180, 230, 'rwxr-xr-x  =  755', { bg: C.ink, size: 12.5, d: 1.2 })}
      `, { label: 'r equals 4, w equals 2, x equals 1. Owner rwx adds to 7, group r-x to 5, others r-x to 5, so rwxr-xr-x is 755' }),
    },
    {
      tag: 'Try it',
      title: 'Build a permission',
      body: `<p>Tap the tiles to switch each permission on or off, or pick a common one below. Watch the letters and the number change together.</p>`,
      key: 'The letters and the number say the same thing.',
      mount(el) {
        let m = [1, 1, 1, 1, 0, 1, 1, 0, 1];
        const PRESETS = ['644', '755', '600', '700', '777'];
        const paint = widget(el, {
          view: '0 0 360 230', label: 'Permission builder: nine tiles for read, write and run, with the matching number and letters',
          controls: `<div class="w-row">${PRESETS.map((p) => `<button class="w-pill" data-p="${p}">${p}</button>`).join('')}</div>`,
        }, (sv, ro) => {
          const oc = octal(m), sy = symbolic(m);
          sv.innerHTML = `${BITS.map(([l, n, v], j) => tx(130 + j * 50, 18, `${n} ${v}`, { size: 10.5, color: C.muted })).join('')}
            ${WHO.map(([name, col], i) => {
              const y = 28 + i * 46;
              return `${tx(14, y + 23, name, { size: 12, anchor: 'start' })}
                ${BITS.map(([l], j) => `<g transform="translate(${110 + j * 50} ${y})" data-c="${i * 3 + j}" style="cursor:pointer" role="button" aria-label="${name} ${BITS[j][1]}">${bit(l, m[i * 3 + j], col)}</g>`).join('')}
                ${tx(272, y + 23, '=', { size: 14, color: C.muted })}
                <text x="300" y="${y + 27}" text-anchor="middle" font-size="26" font-weight="800" fill="${col === C.mint ? '#0B7A60' : col === C.coral ? '#C94431' : '#2448B8'}" font-family="Bricolage Grotesque, sans-serif">${oc[i]}</text>`;
            }).join('')}
            <rect x="10" y="170" width="340" height="54" rx="14" fill="${C.ink}"/>
            <text x="22" y="194" font-size="20" font-weight="800" fill="#FFFFFF" ${MONO}>${oc}</text>
            ${tx(22, 213, 'number', { size: 10.5, anchor: 'start', color: '#A9B2E6' })}
            <text x="98" y="194" font-size="18" font-weight="800" ${MONO}>${[0, 1, 2].map((g) => `<tspan fill="${['#8FB0FF', '#5BE3B5', '#FF9C8A'][g]}">${sy.slice(g * 3, g * 3 + 3)}</tspan>`).join('')}</text>
            ${tx(98, 213, 'letters', { size: 10.5, anchor: 'start', color: '#A9B2E6' })}
            <text x="214" y="194" font-size="11.5" font-weight="700" fill="#DCE2FF" ${MONO}>chmod ${oc} file</text>
            ${tx(214, 213, 'the command', { size: 10.5, anchor: 'start', color: '#A9B2E6' })}`;
          const words = (g) => { const p = BITS.filter((_, j) => m[g * 3 + j]).map(([, n]) => n); return p.length ? p.join(', ') : 'nothing'; };
          const line = `Owner: ${words(0)}. Group: ${words(1)}. Others: ${words(2)}.`;
          ro.innerHTML = m[7] ? bad(`Anyone on the machine can change it. ${line}`)
            : m[4] ? note(`Group members can change it. ${line}`)
              : good(line);
          el.querySelectorAll('[data-p]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.p === oc)));
        });
        el.onclick = (e) => {
          const c = e.target.closest('[data-c]');
          const p = e.target.closest('[data-p]');
          if (c) { const k = +c.dataset.c; m[k] = m[k] ? 0 : 1; paint(); }
          else if (p) { m = p.dataset.p.split('').flatMap((d) => [4, 2, 1].map((v) => (+d & v ? 1 : 0))); paint(); }
        };
      },
    },
    {
      tag: 'Big idea',
      title: 'chmod with letters',
      body: `<p><code>chmod</code> changes permissions. Instead of a number you can use letters: <b>u</b> owner (user), <b>g</b> group, <b>o</b> others, <b>a</b> all, then <b>+</b> add, <b>-</b> remove or <b>=</b> set exactly.</p>
             <p><code>chmod u+x deploy.sh</code> lets the owner run it. <code>chmod go-w notes.txt</code> stops group and others from changing it.</p>`,
      key: 'Who, then + - or =, then which letters.',
      scene: () => svg(`
        ${at(10, 8, terminal(['$ ls -l deploy.sh', ['-rw-r--r-- 1 asha devs 90 Dec 13 09:41 deploy.sh', '#B9C1EE'], '$ chmod u+x deploy.sh', '$ ls -l deploy.sh', ['-rwxr--r-- 1 asha devs 90 Dec 13 09:41 deploy.sh', '#5BE3B5']], { w: 340, h: 128, size: 10 }), { anim: 'rise' })}
        ${pill(48, 152, 'x added', { bg: '#12997B', size: 10, d: 2 })}
        <path d="M30 141 L 30 128" stroke="#12997B" stroke-width="2" stroke-linecap="round" class="fadein" style="--d:2s"/>
        ${[['u', 'owner', C.sky], ['g', 'group', C.mint], ['o', 'others', C.coral], ['a', 'all', C.lilac]].map(([l, w, col], i) => `${at(30 + i * 80, 176, `<rect width="26" height="26" rx="8" fill="${col}"/><text x="13" y="18" text-anchor="middle" font-size="14" font-weight="800" fill="#fff" ${MONO}>${l}</text>`, { d: .6 + i * .1 })}${txt(62 + i * 80, 194, w, { size: 11, anchor: 'start', color: C.ink2, d: .7 + i * .1 })}`).join('')}
        ${[['+', 'add'], ['-', 'remove'], ['=', 'set exactly']].map(([l, w], i) => `${at(30 + i * 104, 216, `<rect width="26" height="26" rx="8" fill="${C.ink}"/><text x="13" y="18" text-anchor="middle" font-size="15" font-weight="800" fill="#fff" ${MONO}>${l}</text>`, { d: 1 + i * .1 })}${txt(62 + i * 104, 234, w, { size: 11, anchor: 'start', color: C.ink2, d: 1.1 + i * .1 })}`).join('')}
      `, { label: 'Terminal: chmod u+x deploy.sh turns -rw-r--r-- into -rwxr--r--. Below: u owner, g group, o others, a all; plus add, minus remove, equals set exactly' }),
    },
    {
      tag: 'Careful',
      title: 'Don’t reach for 777',
      body: `<p><code>chmod 777</code> gives read, write and run to <b>everyone</b> on the machine. Any user, or any program running as them, could change or wipe the file.</p>
             <p>Give only what’s needed. Common choices: <b>644</b> for normal files, <b>755</b> for programs and folders, <b>600</b> for private files.</p>`,
      key: 'Give the least access that still works.',
      scene: () => svg(`
        <g class="rise" style="--d:0s"><rect x="12" y="16" width="160" height="226" rx="18" fill="${C.coral2}" stroke="${C.coral}" stroke-width="1.8"/></g>
        <g class="rise" style="--d:.3s"><rect x="188" y="16" width="160" height="226" rx="18" fill="${C.mint2}" stroke="${C.mint}" stroke-width="1.8"/></g>
        ${pill(92, 40, '777', { bg: C.coral, size: 13, d: .3 })}${pill(268, 40, '644', { bg: '#12997B', size: 13, d: .5 })}
        ${at(70, 66, doc({ lines: 4, accent: C.coral }), { s: 1, d: .4 })}
        ${at(24, 150, crowd(5, [C.lilac, C.sky, C.sun, C.pink, C.mint]), { s: 1.05, d: .5 })}
        ${[0, 1, 2].map((i) => flow(`M${40 + i * 26} 150 C ${40 + i * 26} 130, 90 130, 90 120`, { color: C.coral, dur: 1.2, dots: 1, delay: .8 + i * .2, r: 3.2 })).join('')}
        ${at(118, 70, warn(), { d: 1 })}
        ${txt(92, 210, 'anyone can change it', { size: 11, color: '#B5321E', d: 1.1 })}
        ${at(246, 66, doc({ lines: 4, accent: C.mint }), { s: 1, d: .6 })}
        ${at(296, 74, shield(C.mint), { s: .8, d: .8 })}
        ${at(220, 150, person({ color: C.sky }), { s: .9, d: .7 })}${at(262, 160, crowd(3, [C.lilac, C.sun, C.pink]), { s: .9, d: .8 })}
        ${at(229, 128, check(), { s: .8, d: 1.1 })}
        ${txt(268, 210, 'only the owner writes', { size: 11, color: '#0B7A60', d: 1.2 })}
        ${txt(268, 226, 'others can read', { size: 10.5, color: C.muted, d: 1.3 })}
      `, { label: 'Left: a file set to 777 that a whole crowd can change, with a warning sign. Right: a file set to 644, where only the owner writes and others read' }),
    },
    {
      tag: 'Recap',
      title: 'Who may do what',
      body: `<ul><li>Three kinds of people: <b>owner</b>, <b>group</b>, <b>others</b>.</li><li>Three permissions: <b>r</b> read, <b>w</b> write, <b>x</b> run (or enter, for folders).</li><li><code>ls -l</code> shows them; <code>chmod</code> changes them.</li><li>r=4, w=2, x=1, so <code>755</code> = <code>rwxr-xr-x</code>.</li></ul>`,
      scene: () => svg(`
        ${panel(20, 56, 320, 82, { fill: C.ink, stroke: C.ink, r: 20 })}
        <text x="180" y="106" text-anchor="middle" font-size="30" font-weight="800" ${MONO} class="fadein" style="--d:.2s"><tspan fill="#8FB0FF">rwx</tspan><tspan fill="#5BE3B5">r-x</tspan><tspan fill="#FF9C8A">r-x</tspan></text>
        ${WHO.map(([n, col], i) => pill(92 + i * 88, 160, n, { bg: col === C.mint ? '#12997B' : col, size: 11, d: .4 + i * .15 })).join('')}
        ${txt(180, 30, '=  755', { size: 22, color: C.ink, head: true, d: .9 })}
        ${at(36, 186, nimbus({ mood: 'happy' }), { s: .9, anim: 'float', d: 1 })}
        ${at(130, 196, doc({ lines: 3, accent: C.sky }), { s: .9, d: 1.1 })}${at(184, 200, folder({ color: C.sun }), { s: .9, d: 1.2 })}${at(250, 196, shield(C.mint), { s: .9, d: 1.3 })}
      `, { label: 'Recap: rwxr-xr-x in three colours for owner, group and others, equal to 755' }),
    },
  ],
  quiz: [
    { q: 'A file shows <code>-rw-r-----</code>. Can a user in “others” read it?', options: ['Yes, everyone can read', 'Only on Mondays', 'No, the others block is ---', 'Only if it is a folder'], answer: 2, why: 'The last three characters are for others, and they are all dashes: no read, write or run.' },
    { q: 'What number matches <code>rw-r--r--</code>?', options: ['644', '755', '600', '466'], answer: 0, why: 'rw- = 4+2 = 6, r-- = 4, r-- = 4. So 644.' },
    { q: 'You wrote a script <code>backup.sh</code> but it won’t run. What is a sensible fix?', options: ['chmod 777 backup.sh', 'chmod u+x backup.sh', 'chmod a-r backup.sh', 'Rename it backup.txt'], answer: 1, why: '<code>u+x</code> adds run permission for the owner only. 777 would also let everyone change it.' },
    { q: 'A directory has no <b>x</b> for you. What happens when you try to <code>cd</code> into it?', options: ['It works normally', 'The folder is deleted', 'You become the owner', 'It is refused: x on a directory is what lets you go in'], answer: 3, why: 'For directories, x means you may enter and reach the files inside.' },
  ],
  recap: 'Every file has permissions for its <b>owner</b>, its <b>group</b> and <b>others</b>: <b>r</b> read, <b>w</b> write, <b>x</b> run. <b>ls -l</b> shows them and <b>chmod</b> changes them, with letters (<code>u+x</code>) or numbers (r=4, w=2, x=1, so <code>755</code>).',
  sources: [
    { label: 'GNU coreutils manual: Structure of file mode bits', url: 'https://www.gnu.org/software/coreutils/manual/html_node/Mode-Structure.html' },
    { label: 'GNU coreutils manual: Numeric modes', url: 'https://www.gnu.org/software/coreutils/manual/html_node/Numeric-Modes.html' },
    { label: 'GNU coreutils manual: What information is listed (ls -l)', url: 'https://www.gnu.org/software/coreutils/manual/html_node/What-information-is-listed.html' },
    { label: 'man7.org: chmod(1)', url: 'https://www.man7.org/linux/man-pages/man1/chmod.1.html' },
  ],
};
