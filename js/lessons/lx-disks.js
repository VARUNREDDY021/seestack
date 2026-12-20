import { svg, at, C, esc, flow, pill, txt, nimbus, ground, drawLine, gear, check, cross, warn, pin } from '../art.js';
import { doc, folder, gauge } from '../art2.js';
import { tx, widget, good, bad, note, F } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
const mono = (x, y, s, { size = 10.5, color = '#DCE2FF', anchor = 'start', weight = 600 } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${color}" ${MONO}>${esc(s)}</text>`;

/** A disk drawn as a bar split into partitions. parts: [{f, color, label}]. */
const slab = (parts, { w = 200, h = 34, size = 10 } = {}) => {
  let x = 4, o = '';
  const inner = w - 8 - (parts.length - 1) * 3;
  parts.forEach((p) => {
    const pw = p.f * inner;
    o += `<rect x="${x}" y="4" width="${pw}" height="${h - 8}" rx="6" fill="${p.color}"/>${p.label ? `<text x="${x + pw / 2}" y="${h / 2 + size * 0.36}" text-anchor="middle" font-size="${size}" font-weight="800" fill="#fff" ${F}>${esc(p.label)}</text>` : ''}`;
    x += pw + 3;
  });
  return `<rect width="${w}" height="${h}" rx="10" fill="${C.steel}"/>${o}`;
};

/** Bookcase, 62 x 84. stage 0 empty, 1 shelves, 2 shelves + books + labels. */
const bookcase = (stage = 0) => {
  const books = (y, k) => [0, 1, 2, 3, 4].map((i) => `<rect x="${9 + i * 9}" y="${y - [14, 18, 12, 16, 15][(i + k) % 5]}" width="7" height="${[14, 18, 12, 16, 15][(i + k) % 5]}" rx="1.5" fill="${[C.coral, C.sky, C.mint, C.lilac, C.sun][(i + k) % 5]}"/>`).join('');
  return `<rect width="62" height="84" rx="6" fill="#B9773D"/><rect x="5" y="5" width="52" height="74" rx="3" fill="#7A4A22" data-flat=""/>
    ${stage >= 1 ? [30, 54].map((y) => `<rect x="5" y="${y}" width="52" height="4" fill="#B9773D"/>`).join('') : ''}
    ${stage >= 2 ? `${books(30, 0)}${books(54, 2)}${books(79, 4)}${[30, 54, 79].map((y) => `<rect x="44" y="${y - 9}" width="10" height="7" rx="1.5" fill="#fff"/>`).join('')}` : ''}`;
};

/** A row of coloured "files" for the mount game. */
const fileChip = (x, y, name, c) => `<rect x="${x}" y="${y}" width="${name.length * 6.4 + 22}" height="20" rx="7" fill="${c}" fill-opacity=".16" stroke="${c}" stroke-width="1.4"/><rect x="${x + 6}" y="${y + 5}" width="8" height="10" rx="1.5" fill="${c}"/>${mono(x + 18, y + 14, name, { color: C.ink, size: 10.5, weight: 700 })}`;

export default {
  id: 'lx-disks',
  title: 'Disks, partitions and mounts',
  steps: [
    {
      tag: 'Story',
      title: 'A new bookcase for the library',
      body: `<p>A library gets a new, empty bookcase. Before anyone can use it, staff fit <b>shelves</b>, set up a <b>catalogue</b> so books can be found, and add it to the <b>library map</b>.</p>
             <p>A new disk needs the same three jobs: split it into <b>[[partitions|partition]]</b>, put a <b>filesystem</b> on each, and <b>[[mount|mount-point]]</b> it into the folder tree.</p>`,
      key: 'Disk → partitions → filesystem → mount.',
      scene: () => svg(`${ground(234)}
        ${[[0, 'new disk', C.ink2], [1, 'partitions', C.sky], [2, 'filesystem', C.mint]].map(([st, l, c], k) => `${at(20 + k * 86, 112, bookcase(st), { d: .1 + k * .3 })}${pill(51 + k * 86, 214, l, { bg: c, size: 10, d: .2 + k * .3 })}
          ${k < 2 ? flow(`M${86 + k * 86} 152 L ${102 + k * 86} 152`, { color: c, dur: .8, dots: 1, delay: .4 + k * .3 }) : ''}`).join('')}
        ${flow('M258 152 L 278 152', { color: C.lilac, dur: .8, dots: 1, delay: 1 })}
        ${at(282, 56, `<rect width="70" height="96" rx="12" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/>${tx(35, 20, 'map', { size: 10.5, color: C.ink2 })}
          <path d="M35 32 V44 M35 44 H16 V58 M35 44 H54 V58 M54 58 V72" stroke="#C6CDEA" stroke-width="2" fill="none"/>
          <circle cx="35" cy="32" r="5" fill="${C.ink2}"/><circle cx="16" cy="60" r="5" fill="${C.ink2}"/><circle cx="54" cy="60" r="5" fill="${C.ink2}"/>`, { d: 1, anim: 'rise' })}
        ${at(336, 134, pin(C.lilac), { d: 1.3 })}${pill(317, 214, 'mount', { bg: C.lilac, size: 10, d: 1.3 })}
        ${txt(180, 34, 'ready to use in four steps', { size: 12, color: C.ink, d: .1, head: true })}
      `, { label: 'An empty bookcase gets shelves, then books and labels, then a place on the library map, like a disk being partitioned, formatted and mounted' }),
    },
    {
      tag: 'Big idea',
      title: 'Disks and partitions',
      body: `<p>Linux shows each disk as a file in <code>/dev</code>. <code>/dev/sda</code> is the first disk; <code>/dev/sda1</code> is its first <b>partition</b>, a slice you can use on its own.</p>
             <p>A <b>[[partition table|partition-table]]</b> at the start of the disk lists the slices. New systems use <b>GPT</b>. The older <b>MBR</b> format has room for only four primary partitions.</p>`,
      key: '/dev/sda = whole disk. /dev/sda1 = its first slice.',
      scene: () => svg(`
        ${pill(180, 40, '/dev/sda · the whole disk', { bg: C.ink, size: 11.5 })}
        ${drawLine('M16 72 V62 H344 V72', { color: C.ink2, width: 2, d: .3, len: 360 })}
        ${at(10, 80, slab([{ f: .1, color: C.sun, label: '' }, { f: .5, color: C.sky, label: 'sda2 · /' }, { f: .4, color: C.lilac, label: 'sda3 · /home' }], { w: 340, h: 60, size: 11.5 }), { d: .4 })}
        ${txt(31, 116, 'sda1', { size: 9.5, color: '#5A3E00', d: .5 })}
        ${drawLine('M31 146 V176', { color: '#C98A06', width: 2, d: .9, len: 40 })}${pill(70, 188, 'sda1 · EFI', { bg: '#C98A06', size: 10.5, d: 1 })}
        ${at(10, 210, `<rect width="56" height="30" rx="9" fill="${C.ink2}"/>${tx(28, 20, 'GPT', { size: 11.5, color: '#fff', weight: 800 })}`, { d: 1.2 })}
        ${txt(76, 230, 'partition table: the list of slices', { size: 10.5, color: C.ink2, anchor: 'start', d: 1.3 })}
      `, { label: 'Disk /dev/sda split into three partitions: sda1 EFI, sda2 root and sda3 home, listed in a GPT partition table' }),
    },
    {
      tag: 'Big idea',
      title: 'See your disks: lsblk',
      body: `<p><code>lsblk</code> draws your disks and their partitions as a tree, with sizes and where each one is mounted.</p>
             <p>Here the second disk, <code>sdb</code>, has one partition mounted at <code>/mnt/data</code>. <code>lsblk -f</code> adds each filesystem’s type and <b>[[UUID|uuid]]</b>, a unique ID.</p>`,
      key: 'lsblk = the map of disks and partitions.',
      scene: () => {
        const rows = [['sda', '40G', 'disk', ''], ['├─sda1', '1G', 'part', '/boot/efi'], ['└─sda2', '39G', 'part', '/'], ['sdb', '100G', 'disk', ''], ['└─sdb1', '100G', 'part', '/mnt/data']];
        return svg(`
          ${at(10, 14, `<rect width="340" height="170" rx="14" fill="#161A36"/>
            ${mono(14, 26, '$', { color: '#5BE3B5', weight: 800 })}${mono(28, 26, 'lsblk -o NAME,SIZE,TYPE,MOUNTPOINTS', { color: '#F4F6FF', size: 10 })}
            ${[['NAME', 14], ['SIZE', 104], ['TYPE', 154], ['MOUNTPOINTS', 200]].map(([h, x]) => mono(x, 52, h, { color: '#A9B2E6', size: 10, weight: 800 })).join('')}
            ${rows.map((r, k) => `<g class="fadein" style="--d:${(.3 + k * .18).toFixed(2)}s">${[[r[0], 14], [r[1], 104], [r[2], 154], [r[3], 200]].map(([v, x], j) => mono(x, 76 + k * 20, v, { size: 10.5, color: j === 3 ? '#5BE3B5' : r[2] === 'disk' ? '#FFD98A' : '#DCE2FF' })).join('')}</g>`).join('')}`, { anim: 'rise' })}
          ${pill(70, 214, 'disk', { bg: '#C98A06', size: 10.5, d: 1.3 })}${pill(150, 214, 'partition', { bg: C.steel3, size: 10.5, d: 1.4 })}${pill(260, 214, 'where it’s mounted', { bg: '#0B7A60', size: 10.5, d: 1.5 })}
        `, { label: 'lsblk output: disks sda and sdb with partitions and their mount points' });
      },
    },
    {
      tag: 'Big idea',
      title: 'A filesystem organises the space',
      body: `<p>A raw partition is empty space. A <b>filesystem</b> is the catalogue that tracks names, folders and where each file’s data sits. Two common ones on Linux servers are <b>ext4</b> and <b>xfs</b>.</p>
             <p><code>sudo mkfs.ext4 /dev/sdb1</code> creates an ext4 filesystem. This is often called <b>formatting</b>.</p>`,
      key: 'Partition = space. Filesystem = order inside it.',
      scene: () => svg(`
        ${at(14, 60, slab([{ f: 1, color: '#7D84B5', label: 'sdb1 · empty' }], { w: 120, h: 56, size: 11 }), { d: 0 })}
        ${flow('M138 88 L 214 88', { color: C.mint, dur: 1, dots: 2, delay: .4 })}
        ${at(160, 40, gear(C.ink2), { s: .8, d: .3 })}${pill(176, 116, 'mkfs.ext4', { bg: C.ink, size: 10.5, d: .4 })}
        ${at(218, 36, `<rect width="132" height="104" rx="14" fill="${C.steel}"/>${[...Array(24)].map((_, i) => `<rect x="${10 + (i % 6) * 19.5}" y="${12 + Math.floor(i / 6) * 20}" width="15" height="15" rx="3.5" fill="${[0, 3, 7, 8, 13, 17, 22].includes(i) ? C.mint : '#4A5290'}"/>`).join('')}`, { d: .8 })}
        ${pill(278, 158, 'ext4 · ready for files', { bg: '#0B7A60', size: 10.5, d: 1.1 })}
        ${['ext4', 'xfs'].map((t, k) => pill(145 + k * 70, 206, t, { bg: [C.mint, C.sky][k], size: 11.5, d: 1.2 + k * .1 })).join('')}
        ${txt(180, 240, 'common filesystem types', { size: 10.5, color: C.muted, d: 1.5 })}
      `, { label: 'mkfs.ext4 turns an empty partition into an organised ext4 filesystem; ext4, xfs and vfat are common types' }),
    },
    {
      tag: 'Try it',
      title: 'Mount a disk',
      body: `<p>The folder <code>/mnt/data</code> already holds <code>notes.txt</code> on the main disk. Mount the new disk <code>sdb1</code> there, save a file, then unmount. Where did each file really go?</p>`,
      key: 'Mounting swaps what a folder shows. Unmounted? Files land on the main disk.',
      mount(el) {
        let on = false, last = 'start';
        const sda = ['notes.txt'], sdb = ['photos/'];
        const paint = widget(el, {
          view: '0 0 360 214', label: 'A folder tree with /mnt/data and two disks; mounting links the folder to the new disk',
          controls: `<div class="w-row"><button class="w-pill" data-a="mount">mount</button><button class="w-pill" data-a="umount">umount</button><button class="w-pill" data-a="save">save report.txt</button></div>`,
        }, (sv, ro) => {
          const shown = on ? sdb : sda;
          const node = (x, y, t, c = C.ink2) => `<rect x="${x}" y="${y}" width="${t.length * 6.6 + 18}" height="22" rx="8" fill="${c}"/>${mono(x + 9, y + 15.5, t, { color: '#fff', size: 10.5, weight: 800 })}`;
          sv.innerHTML = `${node(12, 8, '/')}
            <path d="M22 30 V 112 M22 46 H38 M22 80 H38 M22 112 H38" stroke="#C6CDEA" stroke-width="2" fill="none"/>
            ${node(40, 36, 'etc', '#9AA1C8')}${node(40, 70, 'home', '#9AA1C8')}${node(40, 102, 'mnt')}
            <path d="M54 124 V 146 H64" stroke="#C6CDEA" stroke-width="2" fill="none"/>
            <rect x="64" y="134" width="124" height="${28 + shown.length * 24}" rx="12" fill="#fff" stroke="${on ? C.lilac : '#D5DCF7'}" stroke-width="2.2"/>
            ${mono(76, 152, '/mnt/data', { color: on ? '#5638C9' : C.ink, size: 10.5, weight: 800 })}
            ${shown.map((f, k) => fileChip(74, 160 + k * 24, f, on ? C.lilac : C.sky)).join('')}
            ${[['sda', 'main disk', sda, C.sky, 8], ['sdb1', 'new disk', sdb, C.lilac, 112]].map(([n, w, files, c, y]) => `<g transform="translate(212 ${y})"><rect width="140" height="94" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><rect width="140" height="26" rx="13" fill="${c}"/><rect y="13" width="140" height="13" fill="${c}"/>
              ${tx(70, 18, `${n} · ${w}`, { size: 11, color: '#fff', weight: 800 })}${tx(10, 42, 'files in its data folder', { size: 9.5, color: C.muted, anchor: 'start', weight: 600 })}
              ${files.map((f, k) => fileChip(10, 50 + k * 22, f, c)).join('')}</g>`).join('')}
            ${on ? flow('M188 158 C 200 158, 200 160, 210 160', { color: C.lilac, dur: .8, dots: 1 }) : ''}`;
          ro.innerHTML = last === 'mount' ? good('Mounted. /mnt/data now shows sdb1. notes.txt is hidden, not deleted.')
            : last === 'umount' ? note('Unmounted. /mnt/data shows the main disk again, with notes.txt.')
            : last === 'save' ? (on ? good('Saved onto the new disk, sdb1.') : bad('Saved onto the main disk, because nothing is mounted there.'))
            : last === 'busy' ? note('Already in that state.')
            : last === 'full' ? note('That disk’s list is full in this demo.')
            : note('Nothing mounted yet. Try <b>save report.txt</b> first, then <b>mount</b>.');
          el.querySelector('[data-a="mount"]').setAttribute('aria-pressed', String(on));
        });
        el.onclick = (e) => {
          const b = e.target.closest('[data-a]'); if (!b) return;
          const a = b.dataset.a;
          if (a === 'mount') { last = on ? 'busy' : 'mount'; on = true; }
          if (a === 'umount') { last = on ? 'umount' : 'busy'; on = false; }
          if (a === 'save') {
            const t = on ? sdb : sda;
            if (t.includes('report.txt')) last = 'save';
            else if (t.length >= 2) last = 'full';
            else { t.push('report.txt'); last = 'save'; }
          }
          paint();
        };
      },
    },
    {
      tag: 'Big idea',
      title: 'How full is it? df -h',
      body: `<p><code>df -h</code> lists every mounted filesystem with its size, space used, space free and <b>Use%</b>. The <code>-h</code> makes sizes readable, like <code>39G</code>.</p>
             <p>Check it first whenever a program cannot save files or a disk seems slow to fill up.</p>`,
      key: 'df -h = free space per mounted filesystem.',
      scene: () => svg(`
        ${at(10, 12, `<rect width="340" height="104" rx="14" fill="#161A36"/>${mono(14, 26, '$', { color: '#5BE3B5', weight: 800 })}${mono(28, 26, 'df -h', { color: '#F4F6FF' })}
          ${[['Filesystem', 14], ['Size', 112], ['Used', 152], ['Avail', 192], ['Use%', 240], ['Mounted on', 280]].map(([h, x]) => mono(x, 50, h, { color: '#A9B2E6', size: 9.5, weight: 800 })).join('')}
          ${[['/dev/sda2', '39G', '28G', '9.2G', '76%', '/'], ['/dev/sdb1', '98G', '89G', '4.1G', '96%', '/mnt/data']].map((r, k) => `<g class="fadein" style="--d:${.4 + k * .25}s">${r.map((v, j) => mono([14, 112, 152, 192, 240, 280][j], 72 + k * 20, v, { size: 9.5, color: j === 4 ? (k ? '#FF9C8C' : '#FFD98A') : '#DCE2FF' })).join('')}</g>`).join('')}`, { anim: 'rise' })}
        ${at(48, 140, gauge(.76), { s: 1.3, d: .8 })}${txt(94, 224, '/  76%', { size: 12, color: C.ink, d: .9 })}
        ${at(220, 140, gauge(.96), { s: 1.3, d: 1 })}${txt(266, 224, '/mnt/data  96%', { size: 12, color: '#B5321E', d: 1.1 })}
        ${at(306, 132, warn(), { s: .9, d: 1.3 })}
      `, { label: 'df -h shows / at 76 percent and /mnt/data at 96 percent, drawn as two gauges' }),
    },
    {
      tag: 'Big idea',
      title: 'Mount at every boot: /etc/fstab',
      body: `<p>A <code>mount</code> command lasts until reboot. To mount a disk every time, add a line to <b>[[/etc/fstab|fstab]]</b>. It has six fields: what, where, type, options, dump, and check order.</p>
             <p>The last field is <code>1</code> for the root filesystem, <code>2</code> for others, <code>0</code> to skip the check.</p>`,
      key: 'One fstab line = one disk mounted at boot.',
      scene: () => {
        const F6 = [['UUID=3f2a…', 'what', C.sky, 64], ['/mnt/data', 'where', C.lilac, 60], ['ext4', 'type', C.mint, 34], ['defaults,nofail', 'options', '#C98A06', 96], ['0', 'dump', C.muted, 30], ['2', 'check', C.coral, 30]];
        let x = 8;
        const tiles = F6.map(([v, l, c, w], k) => {
          const o = `<g class="pop" style="--d:${(.1 + k * .14).toFixed(2)}s"><rect x="${x}" y="60" width="${w}" height="40" rx="10" fill="${c}"/>${mono(x + w / 2, 84, v, { anchor: 'middle', color: '#fff', size: 9.5, weight: 800 })}
            ${tx(x + w / 2, 120, l, { size: 10.5, color: C.ink2 })}</g>`;
          x += w + 6; return o;
        }).join('');
        return svg(`
          ${at(8, 14, `<rect width="140" height="30" rx="10" fill="${C.ink}"/>${mono(70, 20, '/etc/fstab', { anchor: 'middle', color: '#F4F6FF', size: 11, weight: 800 })}`)}
          ${tiles}
          ${at(14, 148, `<rect width="332" height="92" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/>
            ${tx(16, 26, 'UUID instead of /dev/sdb1:', { size: 11.5, anchor: 'start', weight: 800 })}${tx(16, 44, 'the fstab manual recommends UUID= or LABEL=', { size: 10.5, anchor: 'start', color: C.muted, weight: 600 })}
            ${tx(16, 68, 'nofail:', { size: 11.5, anchor: 'start', weight: 800 })}${tx(66, 68, 'no error if this disk is missing', { size: 10.5, anchor: 'start', color: C.muted, weight: 600 })}`, { d: 1.1, anim: 'rise' })}
        `, { label: 'An /etc/fstab line split into six fields: UUID, mount point, type, options, dump and check order' });
      },
    },
    {
      tag: 'Careful',
      title: 'A bad fstab line can stop the boot',
      body: `<p>At boot, Linux mounts everything in <code>/etc/fstab</code>. A typo, or a missing disk without <code>nofail</code>, can stop the server from starting normally.</p>
             <p>Before you reboot, run <code>sudo findmnt --verify</code> to check the file, then <code>sudo mount -a</code> to mount all entries now. Fix any error first.</p>`,
      key: 'After editing fstab: findmnt --verify, then mount -a.',
      scene: () => svg(`
        ${at(14, 24, `<rect width="168" height="132" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><rect width="168" height="26" rx="13" fill="${C.ink}"/><rect y="13" width="168" height="13" fill="${C.ink}"/>${mono(84, 18, '/etc/fstab', { anchor: 'middle', color: '#fff', size: 10, weight: 800 })}
          ${mono(12, 48, 'UUID=91c0… /  ext4', { color: C.ink2, size: 9.5 })}${mono(12, 68, 'UUID=6b1e… /boot/efi', { color: C.ink2, size: 9.5 })}
          <rect x="6" y="78" width="156" height="22" rx="6" fill="${C.coral2}"/>${mono(12, 93, 'UUID=3f2a… /mnt/dta ext5', { color: '#B5321E', size: 9.5, weight: 800 })}
          ${tx(84, 120, 'typo: dta, ext5', { size: 10.5, color: '#B5321E' })}`, { anim: 'rise' })}
        ${flow('M186 70 C 214 70, 220 60, 236 60', { color: C.coral, dur: 1.1, dots: 1, delay: .6 })}
        ${at(240, 34, `<rect width="108" height="56" rx="14" fill="${C.coral2}" stroke="${C.coral}" stroke-width="1.8"/>${tx(54, 24, 'boot stops', { size: 11.5, color: '#B5321E', weight: 800 })}${tx(54, 42, 'needs a console', { size: 10, color: '#B5321E', weight: 600 })}`, { d: .8 })}
        ${flow('M186 128 C 214 128, 220 140, 236 140', { color: C.mint, dur: 1.1, dots: 1, delay: 1 })}
        ${at(240, 112, `<rect width="108" height="56" rx="14" fill="${C.mint2}" stroke="${C.mint}" stroke-width="1.8"/>${tx(54, 24, 'check first', { size: 11.5, color: '#0B6B54', weight: 800 })}${tx(54, 42, 'fix, then reboot', { size: 10, color: '#0B6B54', weight: 600 })}`, { d: 1.1 })}
        ${pill(180, 196, 'sudo findmnt --verify', { bg: C.ink, size: 11.5, d: 1.3 })}${pill(180, 232, 'sudo mount -a', { bg: C.steel3, size: 11.5, d: 1.5 })}
      `, { label: 'A typo in /etc/fstab can stop the boot; checking with findmnt --verify and mount -a catches it first' }),
    },
    {
      tag: 'Recap',
      title: 'From empty disk to folder',
      body: `<ul><li><code>lsblk</code> shows disks and <b>partitions</b>.</li><li><code>mkfs.ext4</code> puts a <b>filesystem</b> on one.</li><li><code>mount</code> attaches it to a folder; <code>df -h</code> shows free space.</li><li><code>/etc/fstab</code> mounts it at every boot. Check it with <code>findmnt --verify</code>.</li></ul>`,
      scene: () => svg(`${ground()}
        ${['lsblk', 'mkfs', 'mount', 'df -h', 'fstab'].map((w, k) => `${at(14 + k * 68, 168, `<rect width="60" height="36" rx="12" fill="${[C.sky, C.mint, C.lilac, '#C98A06', C.coral][k]}"/>${mono(30, 23, w, { anchor: 'middle', color: '#fff', size: 10.5, weight: 800 })}`, { d: .2 + k * .15 })}`).join('')}
        ${at(40, 52, bookcase(2), { s: 1.1, d: .1 })}${at(150, 40, nimbus(), { s: 1.05, anim: 'float', d: .9 })}${at(290, 70, folder({ color: C.lilac }), { s: 1.1, d: .5 })}
      `, { label: 'Recap: a filled bookcase, the tools lsblk, mkfs, mount, df -h and fstab, and a folder' }),
    },
  ],
  quiz: [
    { q: 'Your backup script writes to /mnt/data, but the new disk was never mounted. Where did the backup go?', options: ['Onto the new disk anyway', 'Nowhere: it failed', 'Onto the disk that holds the /mnt/data folder, usually the main disk', 'Into /etc/fstab'], answer: 2, why: 'Without a mount, <code>/mnt/data</code> is an ordinary folder on the main disk, so the files fill that disk.' },
    { q: 'What does /dev/sdb1 name?', options: ['The first partition on the second disk', 'The second partition on the first disk', 'A whole disk', 'A mount point'], answer: 0, why: '<code>sdb</code> is the second disk and the <code>1</code> is its first partition.' },
    { q: 'You mount a disk on /mnt/data, which already had files in it. What happens to those files?', options: ['They are deleted', 'They are copied to the new disk', 'They are merged with the new disk’s files', 'They are hidden until you unmount'], answer: 3, why: 'The mount covers the folder. The old files are still on the main disk and come back after <code>umount</code>.' },
    { q: 'You added a new line to /etc/fstab. What should you do before rebooting?', options: ['Nothing, fstab is checked at boot', 'Run sudo findmnt --verify and sudo mount -a', 'Run mkfs.ext4 on every disk', 'Delete the UUID'], answer: 1, why: 'Checking now catches typos while you still have a working shell, instead of at boot.' },
  ],
  recap: 'A disk is split into <b>partitions</b>, each gets a <b>filesystem</b>, and <b>mount</b> attaches it to a folder. <code>lsblk</code> and <code>df -h</code> show the picture; <b>/etc/fstab</b> makes mounts permanent.',
  sources: [
    { label: 'man7.org: lsblk(8)', url: 'https://man7.org/linux/man-pages/man8/lsblk.8.html' },
    { label: 'man7.org: mount(8)', url: 'https://man7.org/linux/man-pages/man8/mount.8.html' },
    { label: 'man7.org: fstab(5)', url: 'https://man7.org/linux/man-pages/man5/fstab.5.html' },
    { label: 'man7.org: df(1)', url: 'https://man7.org/linux/man-pages/man1/df.1.html' },
    { label: 'man7.org: fdisk(8), partition tables (GPT and MBR)', url: 'https://man7.org/linux/man-pages/man8/fdisk.8.html' },
  ],
};
