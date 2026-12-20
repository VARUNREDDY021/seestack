import { svg, at, C, laptop, server, phone, person, flow, pill, txt, nimbus, drawLine, esc } from '../art.js';
import { folder, doc } from '../art2.js';
import { tx, grid, versus, widget, good, note, pills, press } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';

// A tree node: a rounded tag with a tiny folder or page icon, centred on x, y.
const nodeW = (name) => Math.round(name.length * 6.6 + 30);
function nd(x, y, name, { file = false, hi = false, here = false, d = 0, anim = 'pop' } = {}) {
  const w = nodeW(name), h = 22, bg = here ? C.ink : hi ? C.coral : file ? '#FFFFFF' : C.sun2, fg = here || hi ? '#fff' : C.ink;
  const icon = file
    ? `<path d="M9 5 h6 l3 3 v9 h-9z" fill="#fff" stroke="${hi || here ? '#fff' : C.sky}" stroke-width="1.4" stroke-linejoin="round"/>`
    : `<path d="M8 8 a1.5 1.5 0 0 1 1.5 -1.5 h3 l1.6 1.6 h4.4 a1.5 1.5 0 0 1 1.5 1.5 v6 a1.5 1.5 0 0 1 -1.5 1.5 h-9 a1.5 1.5 0 0 1 -1.5 -1.5z" fill="${hi || here ? '#fff' : C.sun}"/>`;
  return `<g transform="translate(${x - w / 2} ${y - h / 2})"><g class="${anim}" style="--d:${d}s"><rect width="${w}" height="${h}" rx="9" fill="${bg}" stroke="${here || hi ? 'none' : file ? '#CDD5F2' : '#F2C766'}" stroke-width="1.3"/>${icon}<text x="24" y="15" font-size="11" font-weight="800" fill="${fg}" ${MONO}>${esc(name)}</text></g></g>`;
}
// The root "/" as a glowing disc.
const rootDot = (r = 17) => `<circle r="${r * 1.7}" fill="${C.lilac}" opacity=".16" class="throb"/><circle r="${r}" fill="${C.lilac}"/><text y="${r * 0.42}" text-anchor="middle" font-size="${r * 1.25}" font-weight="800" fill="#fff" ${MONO}>/</text>`;

export default {
  id: 'lx-file-tree',
  title: 'Everything is in one tree',
  steps: [
    {
      tag: 'Story',
      title: 'An upside-down tree',
      body: `<p>Picture a tree turned upside down. One <b>root</b> at the top. Branches split into smaller branches, and leaves hang at the ends.</p>
             <p>Linux keeps <b>every</b> file this way. The top is called the <b>[[root directory|root-directory]]</b>, written <code>/</code>. Folders (Linux says <b>[[directories|directory]]</b>) are the branches. Files are the leaves. Even a USB stick shows up as a branch somewhere in this one tree.</p>`,
      key: 'One tree, one root: / .',
      scene: () => {
        const E = [[180, 36, 52, 92], [180, 36, 136, 92], [180, 36, 224, 92], [180, 36, 308, 92], [52, 92, 52, 150], [224, 92, 224, 150], [308, 92, 308, 150], [52, 150, 28, 214], [52, 150, 86, 214], [224, 150, 224, 214]];
        return svg(`
          ${E.map(([a, b, c, d], i) => drawLine(`M${a} ${b + 8} C ${a} ${(b + d) / 2 + 6}, ${c} ${(b + d) / 2 - 6}, ${c} ${d - 16}`, { color: '#9AA6D8', width: 2.6, d: .2 + i * .08, len: 200 })).join('')}
          ${at(180, 36, rootDot(), { d: 0 })}${pill(232, 30, 'the root', { bg: C.lilac, size: 10, d: .3 })}
          ${[['home', 52], ['etc', 136], ['var', 224], ['usr', 308]].map(([n, x], i) => at(x - 24, 74, folder({ label: n }), { d: .3 + i * .1 })).join('')}
          ${[['asha', 52], ['log', 224], ['bin', 308]].map(([n, x], i) => at(x - 24, 132, folder({ label: n, color: C.sun }), { d: .7 + i * .1 })).join('')}
          ${[[28, C.sky], [86, C.coral], [224, C.mint]].map(([x, c], i) => at(x - 14, 200, doc({ lines: 3, accent: c }), { s: .7, d: 1 + i * .12 })).join('')}
          ${txt(300, 222, 'files are the leaves', { size: 10.5, color: C.muted, d: 1.4 })}
        `, { label: 'An upside-down tree: the root / at the top, folders home, etc, var and usr below, and files as leaves at the bottom' });
      },
    },
    {
      tag: 'Big idea',
      title: 'The main branches',
      body: `<p>Near the top of every Linux tree you will meet the same folders:</p>
             <ul><li><code>/home</code>: each person’s own files</li><li><code>/etc</code>: settings for this machine</li><li><code>/var</code>: data that changes, like [[logs|log]]</li><li><code>/usr/bin</code>: most programs</li><li><code>/tmp</code>: temporary files that may vanish</li><li><code>/root</code>: the root user’s home</li></ul>`,
      key: 'Settings in /etc, people in /home, changing data in /var.',
      scene: () => svg(grid([
        ['/home', 'people’s files', C.sun], ['/etc', 'machine settings', C.lilac], ['/var', 'logs, changing data', C.mint],
        ['/usr/bin', 'programs', C.sky], ['/tmp', 'temporary files', C.coral], ['/root', 'root user’s home', C.pink],
      ].map(([t, l, c]) => ({ title: t, lines: [l], icon: folder({ color: c }), color: c, is: .55 })), { x: 12, y: 18, w: 164, h: 68, gap: 8, step: .12 }), { label: 'Six main folders: /home for people, /etc for settings, /var for changing data, /usr/bin for programs, /tmp for temporary files and /root for the root user' }),
    },
    {
      tag: 'Fact',
      title: 'Why every Linux looks alike',
      body: `<p>The <b>[[Filesystem Hierarchy Standard|fhs]]</b> (FHS) says which kinds of files belong in which folders. It is published by the Linux Foundation; the current version, 3.0, came out in <b>March 2015</b>.</p>
             <p>Distributions follow it closely, so <code>/etc</code> holds settings on almost any Linux you meet. Newer systems tidy up a little: there, <code>/bin</code> is often only a link to <code>/usr/bin</code>.</p>`,
      key: 'One shared map, so skills move between distributions.',
      scene: () => svg(`
        ${at(150, 14, doc({ lines: 5, accent: C.lilac }), { s: 1.4 })}${pill(178, 96, 'FHS 3.0 · 2015', { bg: C.lilac, size: 10.5, d: .3 })}
        ${[[60, laptop(), 'laptop', C.sky, 'M150 64 C 100 70, 66 100, 66 132'], [180, server(), 'server', C.coral, 'M180 110 L 180 132'], [300, phone(), 'phone', C.mint, 'M210 64 C 260 70, 294 100, 296 132']].map(([x, p, n, c, path], i) => `${flow(path, { color: c, dur: 1.2, dots: 1, delay: .6 + i * .2 })}
          <g transform="translate(${x - 54} 138)"><g class="rise" style="--d:${.4 + i * .2}s"><rect width="108" height="108" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/></g></g>
          ${at(x - (i === 2 ? 12 : i === 1 ? 17 : 30), 146, p, { s: i === 2 ? .7 : i === 1 ? .62 : .8, d: .5 + i * .2 })}
          ${['/etc', '/home', '/var'].map((f, k) => `${tx(x, 204 + k * 14, f, { size: 10.5, color: c, weight: 800 })}`).join('')}`).join('')}
      `, { label: 'One FHS standard document points to a laptop, a server and a phone-size device, each with the same /etc, /home and /var folders' }),
    },
    {
      tag: 'Big idea',
      title: 'Your home folder, ~',
      body: `<p>Each person gets a <b>[[home directory|home-directory]]</b>, usually <code>/home/</code> plus their user name. Asha’s is <code>/home/asha</code>. Her own files live there.</p>
             <p>Because you use it so often, the shell gives it a short name: <code>~</code> (a tilde). <code>~/photos</code> means <code>/home/asha/photos</code> when Asha types it.</p>`,
      key: '~ is a shortcut for your home folder.',
      scene: () => svg(`
        ${at(40, 44, rootDot(14), { d: 0 })}${flow('M62 48 L 96 48', { color: C.lilac, dur: .8, dots: 1, delay: .3, r: 3.6 })}
        ${at(100, 28, folder({ label: 'home' }), { d: .2 })}${flow('M154 48 L 192 48', { color: C.sun, dur: .8, dots: 1, delay: .5, r: 3.6 })}
        ${at(196, 22, `<rect x="-6" y="-4" width="60" height="50" rx="14" fill="${C.coral}" opacity=".18"/>${folder({ label: 'asha', color: C.coral })}`, { d: .4 })}${at(266, 20, person({ color: C.coral }), { s: .95, d: .6 })}
        <rect x="24" y="96" width="312" height="66" rx="18" fill="#161A36" class="rise" style="--d:.7s"/>
        <text x="180" y="138" text-anchor="middle" font-size="24" font-weight="800" ${MONO} class="fadein" style="--d:.9s"><tspan fill="#5BE3B5">~</tspan><tspan fill="#DCE2FF">  =  </tspan><tspan fill="#FFD166">/home/asha</tspan></text>
        <rect x="24" y="176" width="312" height="62" rx="18" fill="#fff" stroke="#D5DCF7" stroke-width="1.6" class="rise" style="--d:1.1s"/>
        <text x="180" y="204" text-anchor="middle" font-size="15" font-weight="800" ${MONO} class="fadein" style="--d:1.2s"><tspan fill="${C.mint}">~/photos</tspan><tspan fill="${C.muted}">  →  </tspan><tspan fill="${C.ink}">/home/asha/photos</tspan></text>
        ${tx(180, 226, 'when Asha types it', { size: 10.5, color: C.muted })}
      `, { label: 'The path from / to home to asha, and the shortcut ~ equals /home/asha' }),
    },
    {
      tag: 'Big idea',
      title: 'Full address or directions',
      body: `<p>A <b>[[path|path]]</b> is the address of a file. There are two kinds:</p>
             <ul><li>An <b>[[absolute path|absolute-path]]</b> starts with <code>/</code>. Like a full postal address, it works from anywhere.</li>
             <li>A <b>[[relative path|relative-path]]</b> has no <code>/</code> at the start. Like “two doors down”, it starts from the folder you are in now.</li></ul>`,
      key: 'Starts with / ? Absolute. Otherwise, relative to where you are.',
      scene: () => svg(versus(
        { title: 'Absolute', color: C.lilac, icon: `<g transform="translate(20 22)">${rootDot(15)}</g>`, lines: ['starts with /', '/home/asha/notes.txt', 'same from anywhere', 'a full postal address'] },
        { title: 'Relative', color: C.mint, icon: `<g transform="translate(-2 -4) scale(.85)">${person({ color: C.mint })}</g>`, lines: ['starts where you are', 'notes.txt', 'depends on your folder', '“two doors down”'] },
        { y: 18, h: 220 }), { label: 'Absolute paths start with a slash and work from anywhere; relative paths start from the current folder' }),
    },
    {
      tag: 'Try it',
      title: 'Find the way',
      body: `<p>Pick where you are standing, then pick a target. See its absolute path and its relative path from where you stand. <code>..</code> means “the folder above”.</p>`,
      key: 'Relative paths climb up with .. then walk down by name.',
      mount(el) {
        const T = {
          '/': [180, 20, null], home: [92, 58, '/'], etc: [196, 58, '/'], var: [292, 58, '/'],
          asha: [52, 96, 'home'], sam: [134, 96, 'home'], hosts: [196, 96, 'etc', 1], log: [292, 96, 'var'],
          photos: [52, 134, 'asha'], 'cat.jpg': [52, 172, 'photos', 1],
        };
        const up = (n) => { const a = []; while (n) { a.unshift(n); n = T[n][2]; } return a; }; // chain from / to n
        const abs = (n) => (n === '/' ? '/' : '/' + up(n).slice(1).join('/'));
        let at0 = 'asha', to = 'cat.jpg';
        const paint = widget(el, {
          view: '0 0 360 248', label: 'A small file tree with your position and a target, showing absolute and relative paths',
          controls: `<div class="w-row"><span style="align-self:center;font-weight:700;font-size:13px">I’m in</span>${pills([['asha', '~ (asha)'], ['etc', '/etc']], at0, 'data-a').replace(/^<div class="w-row">|<\/div>$/g, '')}</div>
            <div class="w-row"><span style="align-self:center;font-weight:700;font-size:13px">Go to</span>${pills([['cat.jpg', 'cat.jpg'], ['hosts', 'hosts'], ['sam', 'sam'], ['log', 'log']], to, 'data-t').replace(/^<div class="w-row">|<\/div>$/g, '')}</div>`,
        }, (sv, ro) => {
          const A = up(at0), B = up(to);
          let k = 0; while (k < A.length && k < B.length && A[k] === B[k]) k++;
          const ups = A.length - k, downs = B.slice(k);
          const rel = [...Array(ups).fill('..'), ...downs].join('/') || '.';
          const edges = Object.entries(T).filter(([, v]) => v[2]).map(([n, [x, y, p]]) => {
            const [px, py] = T[p], on = A.indexOf(n) >= k || B.indexOf(n) >= k;
            return `<path d="M${px} ${py + 11} C ${px} ${(py + y) / 2}, ${x} ${(py + y) / 2}, ${x} ${y - 11}" fill="none" stroke="${on ? C.coral : '#B7C0E4'}" stroke-width="${on ? 3.4 : 2}" ${on ? '' : 'stroke-dasharray="4 4"'}/>`;
          }).join('');
          const nodes = Object.entries(T).map(([n, [x, y, , f]]) => n === '/' ? `<g transform="translate(${x} ${y})">${rootDot(11)}</g>` : nd(x, y, n, { file: !!f, here: n === at0, hi: n === to, anim: '' })).join('');
          sv.innerHTML = `${edges}${nodes}
            <rect x="10" y="200" width="12" height="12" rx="4" fill="${C.ink}"/>${tx(28, 210, 'you are here', { size: 10, color: C.ink2, anchor: 'start' })}
            <rect x="10" y="220" width="12" height="12" rx="4" fill="${C.coral}"/>${tx(28, 230, 'target', { size: 10, color: C.ink2, anchor: 'start' })}
            <rect x="150" y="122" width="202" height="116" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>
            ${tx(162, 144, 'ABSOLUTE', { size: 9.5, color: C.lilac, anchor: 'start', weight: 800 })}
            <text x="162" y="164" font-size="${abs(to).length > 24 ? 10.5 : 12}" font-weight="800" fill="${C.ink}" ${MONO}>${esc(abs(to))}</text>
            ${tx(162, 192, 'RELATIVE FROM ' + abs(at0).toUpperCase(), { size: 9.5, color: '#0B7A60', anchor: 'start', weight: 800 })}
            <text x="162" y="212" font-size="${rel.length > 24 ? 10.5 : 12}" font-weight="800" fill="${C.ink}" ${MONO}>${esc(rel)}</text>`;
          ro.innerHTML = ups ? note(`climb up ${ups} with .. then walk down`) : good('Straight down, no climbing');
          press(el, at0, 'data-a'); press(el, to, 'data-t');
        });
        el.onclick = (e) => {
          const a = e.target.closest('[data-a]'), t = e.target.closest('[data-t]');
          if (a) at0 = a.dataset.a; if (t) to = t.dataset.t; if (a || t) paint();
        };
      },
    },
    {
      tag: 'Careful',
      title: 'Two different “roots”',
      body: `<p>People say “root” for two different places, and mixing them up causes mistakes:</p>
             <ul><li><code>/</code> is the <b>root directory</b>, the top of the whole tree.</li><li><code>/root</code> is the home folder of the <b>root user</b>, the all-powerful admin account. It sits outside <code>/home</code>.</li></ul>
             <p>When someone says “put it in root”, ask which one they mean.</p>`,
      key: '/ is the top of the tree. /root is one folder in it.',
      scene: () => svg(`
        <g transform="translate(14 26)"><g class="rise"><rect width="150" height="196" rx="18" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/></g></g>
        <g transform="translate(196 26)"><g class="rise" style="--d:.3s"><rect width="150" height="196" rx="18" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/></g></g>
        ${at(89, 86, rootDot(26), { d: .2 })}
        <text x="89" y="160" text-anchor="middle" font-size="22" font-weight="800" fill="${C.lilac}" ${MONO} class="fadein" style="--d:.4s">/</text>
        ${tx(89, 186, 'root directory', { size: 12, weight: 800 })}${tx(89, 204, 'top of the tree', { size: 10.5, color: C.muted })}
        ${at(239, 66, folder({ color: C.pink }), { s: 1.35, d: .5 })}
        <text x="271" y="160" text-anchor="middle" font-size="20" font-weight="800" fill="#C2386F" ${MONO} class="fadein" style="--d:.6s">/root</text>
        ${tx(271, 186, 'root user’s home', { size: 12, weight: 800 })}${tx(271, 204, 'one folder in the tree', { size: 10.5, color: C.muted })}
        <circle cx="180" cy="124" r="15" fill="${C.coral}" class="pop" style="--d:.8s"/>${tx(180, 130, '≠', { size: 17, color: '#fff', weight: 800 })}
      `, { label: 'The root directory / compared with /root, the root user’s home folder; they are not the same' }),
    },
    {
      tag: 'Recap',
      title: 'One tree to rule them all',
      body: `<ul><li>Every file sits in one tree that starts at <code>/</code>.</li><li><code>/home</code> people, <code>/etc</code> settings, <code>/var</code> changing data, <code>/usr/bin</code> programs.</li><li><code>~</code> is your home folder.</li><li><b>Absolute</b> paths start with <code>/</code>; <b>relative</b> ones start where you are, and <code>..</code> climbs up.</li></ul>`,
      scene: () => svg(`
        ${[[180, 40, 70, 112], [180, 40, 180, 112], [180, 40, 290, 112]].map(([a, b, c, d], i) => drawLine(`M${a} ${b + 18} C ${a} ${(b + d) / 2 + 8}, ${c} ${(b + d) / 2 - 8}, ${c} ${d - 4}`, { color: '#9AA6D8', width: 2.6, d: .2 + i * .1, len: 200 })).join('')}
        ${at(180, 40, rootDot(18))}
        ${[['home', 70, C.sun], ['etc', 180, C.lilac], ['var', 290, C.mint]].map(([n, x, c], i) => at(x - 29, 112, folder({ label: n, color: c }), { s: 1.2, d: .4 + i * .15 })).join('')}
        ${pill(70, 184, '~ lives here', { bg: C.ink, size: 10, d: .9 })}${pill(180, 184, 'settings', { bg: C.lilac, size: 10, d: 1 })}${pill(290, 184, 'logs', { bg: C.mint, size: 10, d: 1.1 })}
        ${at(268, 6, nimbus({ mood: 'happy' }), { s: .8, anim: 'float', d: 1.2 })}
      `, { label: 'Recap: the root / with home, etc and var folders below it' }),
    },
  ],
  quiz: [
    { q: 'A program’s settings file for this machine is missing. Which folder do you check first?', options: ['/home', '/tmp', '/etc', '/usr/bin'], answer: 2, why: 'By the [[FHS|fhs]], machine-wide settings live in /etc.' },
    { q: 'You are in /home/asha. Which path points to /home/asha/photos?', options: ['photos', '/photos', '/root/photos', '../photos'], answer: 0, why: 'A [[relative path|relative-path]] starts from where you are, so photos is enough. /photos would mean a folder at the very top.' },
    { q: 'Which of these will mean the same thing no matter which folder you are in?', options: ['log', '../log', 'var/log', '/var/log'], answer: 3, why: 'It starts with /, so it is an [[absolute path|absolute-path]] and always starts at the root.' },
    { q: 'A teammate says “the file is in root”. Why should you ask what they mean?', options: ['Root is a password', 'It could mean / or the folder /root', 'Root files can’t be opened', 'There is no folder called root'], answer: 1, why: '/ is the [[root directory|root-directory]]; /root is the root user’s home folder. Different places.' },
  ],
  recap: 'Linux keeps every file in <b>one tree</b> starting at <b>/</b>. Settings live in <b>/etc</b>, people in <b>/home</b>, and a path is <b>absolute</b> if it starts with / or <b>relative</b> to the folder you are in.',
  sources: [
    { label: 'man7.org: hier(7), description of the file system hierarchy', url: 'https://man7.org/linux/man-pages/man7/hier.7.html' },
    { label: 'Linux Foundation: Filesystem Hierarchy Standard 3.0', url: 'https://refspecs.linuxfoundation.org/fhs.shtml' },
    { label: 'UAPI Group: Linux File System Hierarchy (/bin as a link to /usr/bin)', url: 'https://uapi-group.org/specifications/specs/linux_file_system_hierarchy/' },
    { label: 'man7.org: path_resolution(7), absolute and relative paths', url: 'https://man7.org/linux/man-pages/man7/path_resolution.7.html' },
    { label: 'GNU Bash manual: Tilde expansion', url: 'https://www.gnu.org/software/bash/manual/html_node/Tilde-Expansion.html' },
  ],
};
