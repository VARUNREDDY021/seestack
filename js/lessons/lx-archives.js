import { svg, at, C, esc, flow, pill, txt, nimbus, ground, check, cross, boxPkg } from '../art.js';
import { terminal, doc, folder } from '../art2.js';
import { tx, widget, good, bad, note, code, versus } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';

/** A vacuum-packed box: smaller, with straps and squeeze arrows. ~60 x 56. */
const squeezed = () => `<g transform="translate(8 6) scale(1.7)">${boxPkg('#D9A066')}</g>
  <path d="M8 26 h46 M8 40 h46" stroke="${C.ink2}" stroke-opacity=".55" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M-10 33 l8 -6 v12z M72 33 l-8 -6 v12z" fill="${C.mint}"/>`;

/** Greedy Lempel–Ziv (LZ77-style) parse, simplified for teaching: literals and (back, length) copies of 3+ characters. */
function lz(s) {
  const out = [];
  let i = 0;
  while (i < s.length) {
    let best = 0, back = 0;
    for (let j = 0; j < i; j++) {
      let n = 0;
      while (i + n < s.length && s[j + n] === s[i + n]) n++;
      if (n > best) { best = n; back = i - j; }
    }
    if (best >= 3) { out.push({ back, len: best }); i += best; } else { out.push({ ch: s[i] }); i++; }
  }
  return out;
}

const cell = (x, y, ch, color = C.sky, d = 0) => `<g class="pop" style="--d:${d.toFixed(2)}s"><rect x="${x}" y="${y}" width="13" height="22" rx="4" fill="#fff" stroke="${color}" stroke-width="1.3"/><text x="${x + 6.5}" y="${y + 15.5}" text-anchor="middle" font-size="11" font-weight="800" fill="${ch === ' ' ? C.muted : C.ink}" ${MONO}>${ch === ' ' ? '·' : esc(ch)}</text></g>`;
const ref = (x, y, back, len, d = 0) => { const t = `←${back} ×${len}`; const w = t.length * 7 + 14; return [`<g class="pop" style="--d:${d.toFixed(2)}s"><rect x="${x}" y="${y}" width="${w}" height="22" rx="7" fill="${C.mint}"/><text x="${x + w / 2}" y="${y + 15.5}" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" ${MONO}>${t}</text></g>`, w]; };

/** Draw a parsed string as cells and copy-chips starting at x. */
const parsed = (toks, x, y, d = 0) => {
  let o = '', cx = x;
  toks.forEach((t, i) => {
    if (t.ch !== undefined) { o += cell(cx, y, t.ch, C.sky, d + i * 0.05); cx += 15; } else { const [g, w] = ref(cx, y, t.back, t.len, d + i * 0.05); o += g; cx += w + 2; }
  });
  return o;
};

export default {
  id: 'lx-archives',
  title: 'Archives: tar and gzip',
  steps: [
    {
      tag: 'Story',
      title: 'Moving house: one box, then squeeze it',
      body: `<p>When you move house, you don’t carry 200 loose things. You pack them into <b>one box</b>. If space is tight, you <b>vacuum-pack</b> it so it takes less room.</p>
             <p>Linux does the same with files. <b>tar</b> packs many files into one [[archive]]. <b>gzip</b> squeezes it smaller. Together they make a <code>.tar.gz</code> file.</p>`,
      key: 'tar packs the box. gzip squeezes it.',
      scene: () => svg(`${ground()}
        ${at(14, 70, doc({ accent: C.coral }), { s: .8, d: .1 })}${at(54, 120, folder({ color: C.sun }), { s: .85, d: .2 })}${at(20, 160, doc({ accent: C.sky }), { s: .8, d: .3 })}${at(64, 54, doc({ accent: C.mint }), { s: .7, d: .35 })}
        ${flow('M100 90 C 116 110, 120 130, 132 150', { color: C.sun, dur: 1, dots: 1, delay: .6 })}${flow('M98 180 C 110 180, 120 176, 132 172', { color: C.sky, dur: 1, dots: 1, delay: .8 })}
        ${at(136, 110, boxPkg('#E8B77A'), { s: 3, d: .5 })}${pill(175, 92, 'tar: one box', { bg: C.ink, size: 10.5, d: .8 })}
        ${flow('M222 170 L 262 170', { color: C.mint, dur: .8, dots: 1, delay: 1.2 })}
        ${at(272, 138, squeezed(), { s: 1, d: 1.2 })}${pill(306, 112, 'gzip: smaller', { bg: C.mint, size: 10.5, d: 1.4 })}
        ${txt(180, 248, 'photos.tar.gz', { size: 11, color: C.ink2, d: 1.6 })}
      `, { label: 'Loose files and folders are packed into one box by tar, then the box is squeezed smaller by gzip' }),
    },
    {
      tag: 'Big idea',
      title: 'tar: many files become one',
      body: `<p><b>tar</b> joins files and folders into a single file, keeping their names, folders and permissions.</p>
             <p><code>tar -cf photos.tar photos/</code> makes one file, <code>photos.tar</code>. One file is easy to copy, upload or back up.</p>
             <p>On its own, tar does <b>not</b> make things smaller: the archive is about the same size as the files.</p>`,
      key: 'tar = bundle, not shrink.',
      scene: () => svg(`
        <g class="fadein"><rect x="14" y="20" width="132" height="150" rx="16" fill="#fff" fill-opacity=".7" stroke="${C.sun}" stroke-width="1.8" stroke-dasharray="6 5"/></g>
        ${tx(26, 40, 'photos/', { size: 11, color: '#8A5A00', anchor: 'start', weight: 800 })}
        ${[0, 1, 2].map((i) => at(28 + i * 36, 58 + (i % 2) * 14, doc({ accent: [C.coral, C.sky, C.mint][i] }), { s: .72, d: .2 + i * .12 })).join('')}
        ${[0, 1].map((i) => at(46 + i * 36, 112, doc({ accent: [C.lilac, C.sun][i] }), { s: .72, d: .55 + i * .12 })).join('')}
        ${flow('M152 96 L 212 96', { color: C.sun, dur: .9, dots: 2, delay: .9 })}${pill(182, 76, 'tar -cf', { bg: C.ink, size: 10, d: 1 })}
        ${at(232, 50, doc({ accent: C.sun, lines: 5 }), { s: 1.7, d: 1.2 })}${txt(266, 154, 'photos.tar', { size: 11.5, color: C.ink, d: 1.3 })}
        ${pill(80, 190, '5 files', { bg: C.sun, fg: C.ink, size: 10.5, d: .7 })}${pill(266, 176, '1 file, same size', { bg: C.sky, size: 10.5, d: 1.5 })}
        ${code(14, 210, 332, [['$ tar -cf photos.tar photos/', '#DCE2FF']], { size: 11, d: .4 })}
      `, { label: 'A photos folder with five files is bundled by tar -cf into one file, photos.tar, of about the same size' }),
    },
    {
      tag: 'Big idea',
      title: 'What compression really does',
      body: `<p><b>[[Compression|compression]]</b> finds repeats and writes them in a shorter way. gzip uses <b>Lempel–Ziv</b> coding: instead of writing a repeat again, it writes “go back 3 letters and copy 17”.</p>
             <p>It’s <b>[[lossless]]</b>: unzipping gives back every byte exactly. Text and code usually shrink by about 60–70%.</p>`,
      key: 'Compression = say the repeats more briefly, lose nothing.',
      scene: () => {
        const s = 'la la la la la la la';
        return svg(`
          ${tx(18, 30, 'before: 20 characters', { size: 11, color: C.ink2, anchor: 'start', weight: 800 })}
          ${[...s].map((ch, i) => cell(18 + i * 16, 40, ch, C.sky, i * 0.03)).join('')}
          ${flow('M180 72 L 180 104', { color: C.mint, dur: .8, dots: 1, delay: .8 })}${pill(232, 88, 'gzip', { bg: C.mint, size: 10.5, d: .8 })}
          ${tx(18, 126, 'after: 4 pieces', { size: 11, color: '#0B6B54', anchor: 'start', weight: 800 })}
          ${parsed(lz(s), 18, 136, 1)}
          ${at(130, 128, `<rect width="212" height="40" rx="12" fill="#fff" stroke="#D5DCF7" stroke-width="1.4"/><text x="14" y="25" font-size="11" font-weight="800" fill="#0B6B54" ${MONO}>←3 ×17</text>${tx(72, 25, 'go back 3, copy 17', { size: 10.5, color: C.ink2, anchor: 'start' })}`, { anim: 'rise', d: 1.3 })}
          ${at(18, 192, `<rect width="324" height="46" rx="14" fill="${C.mint2}" stroke="${C.mint}" stroke-width="1.4"/>`, { anim: 'rise', d: 1.6 })}
          ${at(32, 204, check(), { d: 1.8 })}${txt(196, 220, 'unpack it: exactly the same 20 characters', { size: 11, color: '#0B6B54', d: 1.8 })}
        `, { label: 'The text la la la la la la la becomes three letters plus one instruction: go back 3 and copy 17. Unpacking gives the exact same text' });
      },
    },
    {
      tag: 'Try it',
      title: 'Squeeze three kinds of data',
      body: `<p>Pick some data and watch a simplified Lempel–Ziv squeeze it. Blue boxes are letters written out. Green chips say “go back, copy”.</p>`,
      key: 'Repeats shrink. Randomness doesn’t.',
      mount(el) {
        const data = [
          ['Song chorus', 'la la la la la la la'],
          ['Web log', 'GET / GET / GET / GET /'],
          ['Random', 'q7#Zp!x2Lm9@vB'],
        ];
        let k = 0;
        const paint = widget(el, {
          view: '0 0 360 196', label: 'A text before and after a simplified Lempel-Ziv compression',
          controls: `<div class="w-row">${data.map(([n], i) => `<button class="w-pill" data-i="${i}">${n}</button>`).join('')}</div>`,
        }, (sv, ro) => {
          const s = data[k][1], toks = lz(s), n = toks.length;
          const cw = s.length > 20 ? 14 : 16;
          sv.innerHTML = `${tx(12, 22, `before: ${s.length} characters`, { size: 11.5, color: C.ink2, anchor: 'start', weight: 800 })}
            ${[...s].map((ch, i) => cell(12 + i * cw, 32, ch, C.sky, i * 0.02)).join('')}
            ${flow('M180 64 L 180 96', { color: C.mint, dur: .8, dots: 1 })}
            ${tx(12, 118, `after: ${n} pieces`, { size: 11.5, color: n < s.length / 2 ? '#0B6B54' : '#B5321E', anchor: 'start', weight: 800 })}
            ${parsed(toks, 12, 128, 0.3)}
            <rect x="12" y="166" width="336" height="10" rx="5" fill="#E6EAF8"/>
            <rect x="12" y="166" width="${(336 * n / s.length).toFixed(1)}" height="10" rx="5" fill="${n < s.length / 2 ? C.mint : C.coral}"/>
            ${tx(348, 192, `${Math.round(100 * n / s.length)}% of the size (in pieces, simplified)`, { size: 10.5, color: C.muted, anchor: 'end', weight: 600 })}`;
          ro.innerHTML = k === 2 ? bad('No repeats, so nothing to shorten') + note('Like photos and videos that are already compressed')
            : good(`${s.length} characters → ${n} pieces`) + note('Repeats became “go back, copy”');
          el.querySelectorAll('[data-i]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.i === k)));
        });
        el.onclick = (e) => { const b = e.target.closest('[data-i]'); if (b) { k = +b.dataset.i; paint(); } };
      },
    },
    {
      tag: 'Fact',
      title: 'Pack and squeeze: tar -czf',
      body: `<p>One command does both jobs:</p><p><code>tar -czf photos.tar.gz photos/</code></p>
             <ul><li><code>c</code>: <b>create</b> an archive</li><li><code>z</code>: squeeze it with g<b>z</b>ip</li><li><code>f</code>: the next word is the archive’s <b>file</b> name</li></ul>
             <p>Add <code>v</code> (<code>-czvf</code>) to see each file’s name as it’s packed.</p>`,
      key: 'c = create, z = gzip, f = file name next.',
      scene: () => svg(`
        <g class="rise"><rect x="10" y="22" width="340" height="50" rx="16" fill="${C.ink}"/>
        <text x="180" y="53" text-anchor="middle" font-size="15" font-weight="800" ${MONO}><tspan fill="#F4F6FF">tar -</tspan><tspan fill="${C.sky}">c</tspan><tspan fill="${C.mint}">z</tspan><tspan fill="${C.coral}">f</tspan><tspan fill="${C.sun}"> photos.tar.gz</tspan><tspan fill="#DCE2FF"> photos/</tspan></text></g>
        ${[['c', 'create', C.sky, 20], ['z', 'gzip it', C.mint, 128], ['f', 'file name →', C.coral, 236]].map(([l, m, c, x], i) => `<g class="pop" style="--d:${(.5 + i * .2).toFixed(2)}s"><rect x="${x}" y="98" width="100" height="64" rx="16" fill="#fff" stroke="${c}" stroke-width="2"/><rect x="${x}" y="98" width="100" height="26" rx="13" fill="${c}"/><rect x="${x}" y="111" width="100" height="13" fill="${c}"/><text x="${x + 50}" y="116" text-anchor="middle" font-size="15" font-weight="800" fill="#fff" ${MONO}>${l}</text>${tx(x + 50, 147, m, { size: 11.5, color: C.ink })}</g>`).join('')}
        ${flow('M286 166 C 286 190, 250 200, 226 204', { color: C.coral, dur: 1, dots: 1, delay: 1.3 })}${at(146, 178, squeezed(), { s: .9, d: 1.2 })}${txt(112, 236, 'photos.tar.gz', { size: 12, color: C.ink, d: 1.4 })}
      `, { label: 'tar -czf decoded: c means create, z means compress with gzip, f means the next word is the file name, giving photos.tar.gz' }),
    },
    {
      tag: 'Big idea',
      title: 'Peek, then unpack',
      body: `<ul><li><b>Look inside</b> without unpacking: <code>tar -tzf photos.tar.gz</code> (<code>t</code> = list).</li>
             <li><b>Unpack</b> here: <code>tar -xzf photos.tar.gz</code> (<code>x</code> = extract).</li>
             <li>Unpack into another folder: add <code>-C folder</code>.</li></ul>
             <p>GNU tar can spot gzip by itself when extracting, so <code>tar -xf photos.tar.gz</code> works too.</p>`,
      key: 't to peek, x to unpack.',
      scene: () => svg(`
        ${at(10, 22, terminal(['$ tar -tzf photos.tar.gz', ['photos/', '#A9B2E6'], ['photos/beach.jpg', '#A9B2E6'], ['photos/cake.jpg', '#A9B2E6'], '$ tar -xzf photos.tar.gz'], { w: 214, h: 128, size: 10, title: '' }), { anim: 'rise' })}
        ${at(244, 40, squeezed(), { s: 1, d: .3 })}
        ${flow('M276 104 L 276 140', { color: C.mint, dur: .8, dots: 1, delay: 1.6 })}
        ${at(250, 146, folder({ color: C.sun, label: 'photos' }), { s: 1.15, d: 1.8 })}
        ${at(232, 200, doc({ accent: C.coral }), { s: .6, d: 2 })}${at(266, 204, doc({ accent: C.sky }), { s: .6, d: 2.1 })}${at(300, 200, doc({ accent: C.mint }), { s: .6, d: 2.2 })}
        ${pill(76, 172, 't · peek', { bg: C.sky, size: 10.5, d: .6 })}${pill(160, 172, 'x · unpack', { bg: C.mint, size: 10.5, d: 1.6 })}
        ${txt(117, 214, 'list first, then extract', { size: 11, color: C.muted, d: 1 })}
      `, { label: 'tar -tzf lists the files inside photos.tar.gz; tar -xzf unpacks them into a photos folder' }),
    },
    {
      tag: 'Careful',
      title: 'f must come last in the bunch',
      body: `<p>The letter <code>f</code> takes the <b>next word</b> as the archive’s name. In <code>tar -cfz photos.tar.gz photos/</code> that word is <code>z</code>. tar makes an archive called <b>z</b> and goes looking for a file called <code>photos.tar.gz</code> to pack.</p>
             <p>Also: unpacking can <b>replace files</b> with the same names. Peek with <code>-t</code> first, or unpack into an empty folder with <code>-C</code>.</p>`,
      key: 'Write -czf, never -cfz.',
      scene: () => svg(`
        ${at(10, 14, terminal(['$ tar -cfz photos.tar.gz photos/', ['tar: photos.tar.gz: Cannot stat: No such…', '#FF9C8A']], { w: 270, h: 74, size: 9.5, title: '' }), { anim: 'rise' })}
        ${at(296, 22, doc({ accent: C.coral }), { s: .9, d: .7 })}${txt(314, 82, 'z ?!', { size: 12, color: '#B5321E', d: .8 })}${at(318, 14, cross(), { s: .8, d: 1 })}
        ${at(10, 110, terminal(['$ tar -czf photos.tar.gz photos/', ['$ ls', '#A9B2E6'], ['photos  photos.tar.gz', '#8FF0C8']], { w: 270, h: 90, size: 9.5, title: '', d: 1 }), { anim: 'rise', d: .9 })}
        ${at(292, 122, squeezed(), { s: .8, d: 1.6 })}${at(322, 110, check(), { s: .8, d: 1.8 })}
        ${pill(180, 228, 'f is followed by the file name', { bg: C.ink, size: 11, d: 2 })}
      `, { label: 'tar -cfz creates an archive wrongly named z and an error; tar -czf creates photos.tar.gz correctly' }),
    },
    {
      tag: 'Big idea',
      title: 'zip or tar.gz?',
      body: `<ul><li><b>.zip</b> squeezes each file on its own, so you can pull out one file quickly. Windows opens it with no extra app.</li>
             <li><b>.tar.gz</b> bundles first, then squeezes the whole bundle as one stream. It keeps Linux permissions, and it’s the usual choice on Linux.</li></ul>
             <p>Sending to a Windows friend? zip. Backing up a Linux server? tar.gz.</p>`,
      key: 'zip for sharing with anyone; tar.gz for Linux.',
      scene: () => svg(versus(
        { title: '.zip', color: C.sky, icon: `<g transform="translate(-14 10)">${[0, 1, 2].map((i) => `<g transform="translate(${i * 22} ${i % 2 ? 4 : 0}) scale(.7)">${boxPkg(['#9DB6FF', '#E8B77A', '#B9A6FF'][i])}</g>`).join('')}</g>`, lines: ['each file squeezed', 'grab one file fast', 'built into Windows'] },
        { title: '.tar.gz', color: C.mint, icon: `<g transform="translate(2 -4) scale(.75)">${squeezed()}</g>`, lines: ['one bundle squeezed', 'keeps permissions', 'usual on Linux'] },
        { y: 22, h: 196 }), { label: 'Comparison: zip squeezes each file separately and opens on Windows; tar.gz squeezes one bundle and keeps Linux permissions' }),
    },
    {
      tag: 'Recap',
      title: 'Pack, squeeze, unpack',
      body: `<ul><li><b>tar</b> bundles files into one archive; <b>gzip</b> makes it smaller.</li><li>Compression is <b>lossless</b>: repeats are written briefly.</li><li><code>tar -czf name.tar.gz folder/</code> to pack.</li><li><code>tar -tzf</code> to peek, <code>tar -xzf</code> to unpack.</li></ul>`,
      scene: () => svg(`${ground()}
        ${at(30, 120, folder({ color: C.sun, label: 'project' }), { s: 1.4 })}
        ${flow('M106 150 L 144 150', { color: C.sky, dur: .8, dots: 1, delay: .4 })}${pill(126, 128, '-czf', { bg: C.sky, size: 10.5, d: .5 })}
        ${at(156, 118, squeezed(), { s: 1.05, d: .5 })}
        ${flow('M238 150 L 272 150', { color: C.mint, dur: .8, dots: 1, delay: .9 })}${pill(256, 128, '-xzf', { bg: C.mint, size: 10.5, d: 1 })}
        ${at(280, 124, folder({ color: C.sun, label: 'project' }), { s: 1.3, d: 1.1 })}
        ${at(144, 20, nimbus({ mood: 'wink' }), { s: 1, anim: 'float', d: 1.2 })}
      `, { label: 'Recap: a project folder is packed with tar -czf into a squeezed archive and unpacked again with tar -xzf' }),
    },
  ],
  quiz: [
    { q: 'You ran tar -cf backup.tar logs/. Why is backup.tar about as big as the logs folder?', options: ['tar is broken', 'tar bundles but doesn’t compress', 'Logs can’t be compressed', 'You need sudo'], answer: 1, why: 'Plain tar only joins files. Add <code>z</code> (<code>-czf</code>) to squeeze it with gzip.' },
    { q: 'Which kind of file will gzip shrink the most?', options: ['A long text log full of repeated lines', 'A JPEG photo', 'An MP4 video', 'A file of random bytes'], answer: 0, why: 'Compression shortens repeats. Photos, videos and random data have few repeats left to remove.' },
    { q: 'A friend sends site.tar.gz. You want to see what’s inside before unpacking. Which command?', options: ['tar -xzf site.tar.gz', 'tar -czf site.tar.gz', 'tar -tzf site.tar.gz', 'gzip site.tar.gz'], answer: 2, why: '<code>t</code> lists the contents without extracting anything.' },
    { q: 'What goes wrong with tar -cfz out.tar.gz docs/?', options: ['Nothing, the order of letters never matters', 'The archive ends up named z', 'It deletes docs/', 'It makes a zip file'], answer: 1, why: '<code>f</code> takes the next word as the file name. Here that is <code>z</code>. Keep <code>f</code> last: <code>-czf</code>.' },
  ],
  recap: '<b>tar</b> bundles many files into one <b>archive</b>; <b>gzip</b> makes it smaller with <b>lossless</b> compression. Pack with <code>tar -czf</code>, peek with <code>-tzf</code>, unpack with <code>-xzf</code>. Choose <b>zip</b> for Windows friends and <b>tar.gz</b> on Linux.',
  sources: [
    { label: 'GNU tar manual: Creating and reading compressed archives', url: 'https://www.gnu.org/software/tar/manual/html_node/gzip.html' },
    { label: 'tar(1) manual page (Debian)', url: 'https://manpages.debian.org/bookworm/tar/tar.1.en.html' },
    { label: 'gzip(1) manual page (Debian)', url: 'https://manpages.debian.org/bookworm/gzip/gzip.1.en.html' },
    { label: 'zip(1) manual page (Debian)', url: 'https://manpages.debian.org/bookworm/zip/zip.1.en.html' },
    { label: 'Microsoft Support: Zip and unzip files', url: 'https://support.microsoft.com/en-us/windows/zip-and-unzip-files-8d28fa72-f2f9-712f-67df-f80cf89fd4e5' },
  ],
};
