import { svg, at, C, esc, shadow, person, flow, pill, txt, bubble, nimbus, ground, check, cross, warn, lock } from '../art.js';
import { terminal, doc } from '../art2.js';
import { card, tx, widget, good, bad, note } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
const G = '#0F9D7E';
const SCR = '#161A36';

/** Keyboard key cap, w x 30. */
const keycap = (k, w = 30) => `<rect y="3" width="${w}" height="28" rx="7" fill="#C9D1F0"/><rect width="${w}" height="27" rx="7" fill="#fff" stroke="#C9D1F0" stroke-width="1.2"/><text x="${w / 2}" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="${C.ink}" ${MONO}>${esc(k)}</text>`;
/** Ctrl + key, ~ (46 + 14 + w) wide. */
const combo = (k, w = 30) => `${keycap('Ctrl', 44)}<text x="52" y="19" text-anchor="middle" font-size="13" font-weight="800" fill="${C.muted}" font-family="DM Sans, sans-serif">+</text><g transform="translate(60 0)">${keycap(k, w)}</g>`;

/** Microwave with labelled buttons, ~118 x 78. */
const microwave = () => `${shadow(118, 59, 80)}<rect width="118" height="78" rx="12" fill="#E7EBF8" stroke="#C9D1F0" stroke-width="1.4"/>
  <rect x="8" y="9" width="70" height="60" rx="8" fill="${C.steel}"/><rect x="14" y="15" width="58" height="48" rx="6" fill="${C.steel2}"/><path d="M20 22 l14 -4" stroke="#fff" stroke-opacity=".35" stroke-width="3" stroke-linecap="round"/>
  <rect x="84" y="9" width="27" height="12" rx="3" fill="${SCR}"/><rect x="88" y="13.5" width="12" height="3" rx="1.5" fill="#5BE3B5"/>
  ${[C.mint, C.coral, C.sky].map((c, i) => `<rect x="84" y="${26 + i * 15}" width="27" height="12" rx="3" fill="#fff" stroke="#C9D1F0"/><rect x="88" y="${30.5 + i * 15}" width="6" height="3" rx="1.5" fill="${c}"/><rect x="96" y="${30.5 + i * 15}" width="11" height="3" rx="1.5" fill="#C9D1F0"/>`).join('')}`;

/** Camera with a mode dial, ~110 x 74. */
const camera = (mode = 'PHOTO') => `${shadow(110, 55, 76)}<rect x="18" y="0" width="32" height="14" rx="4" fill="${C.ink2}"/><rect y="10" width="110" height="64" rx="13" fill="${C.steel}"/>
  <circle cx="58" cy="42" r="24" fill="${C.steel3}"/><circle cx="58" cy="42" r="16" fill="#0E1230"/><circle cx="58" cy="42" r="9" fill="${C.sky}" opacity=".75"/><circle cx="53" cy="37" r="3.5" fill="#fff" opacity=".8"/>
  <circle cx="94" cy="24" r="8" fill="${C.coral}"/>
  <rect x="6" y="20" width="18" height="18" rx="9" fill="#E7EBF8"/><path d="M15 22 V29" stroke="${C.ink}" stroke-width="2.4" stroke-linecap="round" transform="rotate(${mode === 'PHOTO' ? -35 : 35} 15 29)"/>`;

/** A nano screen mock-up, w x h. */
const nanoScreen = (lines, { w = 332, h = 206, modified = true, file = 'notes.txt', status = '' } = {}) => {
  const help = [[['^G', 'Help'], ['^O', 'Write Out'], ['^W', 'Where Is'], ['^K', 'Cut']], [['^X', 'Exit'], ['^R', 'Read File'], ['^\\', 'Replace'], ['^U', 'Paste']]];
  const cw = (w - 16) / 4;
  return `${shadow(w * 0.9, w / 2, h + 2)}<rect width="${w}" height="${h}" rx="12" fill="${SCR}"/>
  <rect x="6" y="6" width="${w - 12}" height="18" rx="5" fill="#DCE2FF"/>
  <text x="14" y="19" font-size="9.5" font-weight="800" fill="${SCR}" ${MONO}>GNU nano</text><text x="${w / 2}" y="19" text-anchor="middle" font-size="9.5" font-weight="800" fill="${SCR}" ${MONO}>${esc(file)}</text>
  ${modified ? `<text x="${w - 14}" y="19" text-anchor="end" font-size="9.5" font-weight="800" fill="${C.coral}" ${MONO}>Modified</text>` : ''}
  ${lines.map((l, i) => `<text x="14" y="${44 + i * 16}" font-size="10.5" font-weight="700" fill="#F4F6FF" ${MONO}>${esc(l)}</text>`).join('')}
  <rect x="${14 + lines[lines.length - 1].length * 6.3}" y="${35 + (lines.length - 1) * 16}" width="6.5" height="12" rx="1" fill="#5BE3B5" class="blink" data-flat=""/>
  ${status ? `<rect x="${w / 2 - status.length * 3.2 - 8}" y="${h - 62}" width="${status.length * 6.4 + 16}" height="16" rx="4" fill="#DCE2FF"/><text x="${w / 2}" y="${h - 50.5}" text-anchor="middle" font-size="9.5" font-weight="800" fill="${SCR}" ${MONO}>${esc(status)}</text>` : ''}
  ${help.map((row, r) => row.map(([k, l], i) => `<rect x="${8 + i * cw}" y="${h - 40 + r * 18}" width="20" height="14" rx="3" fill="#DCE2FF"/><text x="${18 + i * cw}" y="${h - 29.5 + r * 18}" text-anchor="middle" font-size="9.5" font-weight="800" fill="${SCR}" ${MONO}>${esc(k)}</text><text x="${32 + i * cw}" y="${h - 29.5 + r * 18}" font-size="9.5" font-weight="700" fill="#DCE2FF" ${MONO}>${esc(l)}</text>`).join('')).join('')}`;
};

/** A mode bubble for the vim mode map. */
const modeNode = (name, sub, c) => `${shadow(118, 59, 52)}<rect width="118" height="50" rx="16" fill="#fff" stroke="${c}" stroke-width="2"/><rect width="118" height="20" rx="10" fill="${c}"/><rect y="10" width="118" height="10" fill="${c}"/>
  <text x="59" y="14.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff" font-family="DM Sans, sans-serif">${esc(name)}</text>
  <text x="59" y="38" text-anchor="middle" font-size="10" font-weight="700" fill="${C.ink2}" font-family="DM Sans, sans-serif">${esc(sub)}</text>`;

export default {
  id: 'lx-editors',
  title: 'Editing files: nano and vim',
  steps: [
    {
      tag: 'Story',
      title: 'A microwave and a camera',
      body: `<p>On a server there is no mouse and no window to click. To change a settings file you use a <b>[[text editor|text-editor]]</b> that runs inside the terminal.</p>
             <p><b>nano</b> is like a microwave: every button’s job is printed on the front. <b>vim</b> is like a camera with a mode dial: the same button does different things in each mode.</p>`,
      key: 'nano shows its keys. vim has modes.',
      scene: () => svg(`${ground(232)}
        ${at(26, 74, microwave(), { s: 1.12, d: .1 })}${pill(92, 186, 'nano', { bg: C.sky, size: 12, d: .4 })}${txt(92, 212, 'buttons labelled', { size: 10.5, color: C.muted, d: .5 })}
        ${at(212, 82, camera(), { s: 1.12, d: .3 })}${pill(274, 186, 'vim', { bg: G, size: 12, d: .6 })}${txt(274, 212, 'mode dial', { size: 10.5, color: C.muted, d: .7 })}
        ${pill(234, 62, 'PHOTO', { bg: C.ink2, size: 9.5, d: .9 })}${pill(296, 62, 'VIDEO', { bg: C.muted, size: 9.5, d: 1 })}
        ${at(146, 18, nimbus({ mood: 'wink' }), { s: .85, anim: 'float', d: 1.1 })}
      `, { label: 'A microwave with labelled buttons stands for nano; a camera with a mode dial stands for vim' }),
    },
    {
      tag: 'Big idea',
      title: 'nano: start typing',
      body: `<p><code>nano notes.txt</code> opens the file (or starts a new one with that name). You can type straight away, like the microwave: no modes.</p>
             <p>The two lines at the bottom list the main shortcuts. <b>^</b> means <b>Ctrl</b>, so <code>^X</code> is Ctrl+X. After a change, the top bar says <b>Modified</b>.</p>`,
      key: 'In nano, keys type text. Ctrl+letter runs commands.',
      scene: () => svg(`
        ${at(14, 14, nanoScreen(['Shopping list', '- milk', '- rice', '- tea'], { h: 196 }), { anim: 'rise' })}
        ${pill(84, 236, '^ = Ctrl', { bg: C.sky, size: 11, d: 1 })}${pill(224, 236, 'shortcuts live here', { bg: C.ink, size: 10.5, d: 1.1 })}
        ${flow('M224 224 L 224 214', { color: C.sky, dur: .6, dots: 1, delay: 1.2 })}
      `, { label: 'The nano editor showing a short list, the Modified flag and the shortcut lines at the bottom' }),
    },
    {
      tag: 'Big idea',
      title: 'Save and leave nano',
      body: `<ul><li><b>Ctrl+O</b> (“Write Out”) saves. nano shows the file name; press <b>Enter</b> to keep it.</li>
             <li><b>Ctrl+X</b> exits. If there are unsaved changes, nano asks whether to save them first.</li>
             <li>Also handy: <b>Ctrl+W</b> search, <b>Ctrl+K</b> cut a line, <b>Ctrl+U</b> paste it.</li></ul>
             <p>Newer versions also save with <b>Ctrl+S</b>.</p>`,
      key: 'Ctrl+O, Enter to save. Ctrl+X to exit.',
      scene: () => svg(`
        ${[['O', '1', 'save', C.sky], ['Enter', '2', 'keep the name', C.lilac], ['X', '3', 'exit', G]].map(([k, n, l, c], i) => `
          ${at(14, 20 + i * 62, `<rect width="332" height="52" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>`, { anim: 'rise', d: .1 + i * .25 })}
          ${pill(36, 46 + i * 62, n, { bg: c, size: 11, d: .2 + i * .25 })}
          ${at(60, 32 + i * 62, k === 'Enter' ? keycap('Enter', 58) : combo(k), { d: .3 + i * .25 })}
          ${tx(166, 51 + i * 62, l, { size: 12.5, anchor: 'start', weight: 800, color: C.ink })}`).join('')}
        ${tx(166, 68, 'Write Out', { size: 10.5, anchor: 'start', color: C.muted })}${tx(166, 192, 'asks first if unsaved', { size: 10.5, anchor: 'start', color: C.muted })}
        ${[['W', 'search'], ['K', 'cut line'], ['U', 'paste']].map(([k, l], i) => `${pill(66 + i * 114, 222, `Ctrl+${k}  ${l}`, { bg: C.ink2, size: 10.5, d: 1 + i * .12 })}`).join('')}
      `, { label: 'Three steps: Ctrl+O to save, Enter to keep the file name, Ctrl+X to exit; plus search, cut and paste keys' }),
    },
    {
      tag: 'Big idea',
      title: 'vim has modes',
      body: `<p>vim is the camera with a dial. It has <b>modes</b>:</p>
             <ul><li><b>Normal</b>: where vim starts. Keys are commands, not text.</li>
             <li><b>Insert</b>: press <code>i</code>. Now keys type text, and <code>-- INSERT --</code> shows at the bottom.</li>
             <li><b>Command-line</b>: press <code>:</code> in Normal mode, type a command, press Enter.</li></ul>
             <p><b>Esc</b> always takes you back to Normal.</p>`,
      key: 'i to type, Esc to stop, : for commands.',
      scene: () => svg(`
        ${at(121, 96, modeNode('NORMAL', 'keys are commands', C.sky), { d: .1 })}
        ${at(14, 14, modeNode('INSERT', 'keys type text', G), { d: .4 })}
        ${at(228, 14, modeNode('COMMAND-LINE', ':w  :q  :wq', C.lilac), { d: .6 })}
        ${flow('M128 110 C 100 110, 84 90, 76 68', { color: G, dur: 1, dots: 1, delay: .7 })}${pill(84, 98, 'i', { bg: G, size: 11, d: .8 })}
        ${flow('M100 40 C 150 40, 140 70, 160 94', { color: C.coral, dur: 1, dots: 1, delay: 1 })}${pill(150, 54, 'Esc', { bg: C.coral, size: 10.5, d: 1.1 })}
        ${flow('M232 110 C 262 110, 278 90, 284 68', { color: C.lilac, dur: 1, dots: 1, delay: 1.2 })}${pill(278, 98, ':', { bg: C.lilac, size: 11, d: 1.3 })}
        ${flow('M240 40 C 210 40, 216 70, 200 94', { color: C.sky, dur: 1, dots: 1, delay: 1.4 })}${pill(212, 54, 'Enter', { bg: C.sky, size: 10.5, d: 1.5 })}
        ${at(22, 176, `<rect width="316" height="64" rx="14" fill="${SCR}"/><text x="14" y="24" font-size="10.5" font-weight="700" fill="#F4F6FF" ${MONO}>port=8080</text><text x="14" y="40" font-size="10.5" font-weight="700" fill="#5A628F" ${MONO}>~</text><text x="14" y="56" font-size="10.5" font-weight="800" fill="#FFD98A" ${MONO}>-- INSERT --</text>`, { anim: 'rise', d: 1.6 })}
        ${pill(270, 220, 'you are typing', { bg: G, size: 10, d: 1.8 })}
      `, { label: 'Normal mode in the middle; i goes to Insert mode, colon goes to Command-line mode, Esc and Enter come back' }),
    },
    {
      tag: 'Try it',
      title: 'Change a setting in vim',
      body: `<p><code>config.txt</code> says <code>port=80</code>. Make it <code>port=8080</code>, save, and quit.</p>
             <p>Press the keys in order. Then try pressing <code>:wq</code> while still in Insert mode, and see what happens.</p>`,
      key: 'Esc first, then :wq.',
      mount(el) {
        let s;
        const reset = () => { s = { mode: 'normal', text: 'port=80', disk: 'port=80', msg: '"config.txt" 1L, 8B', quit: false, last: '' }; };
        reset();
        const bytes = (t) => t.length + 1;
        const paint = widget(el, {
          view: '0 0 360 196', label: 'A small vim window and the file on disk, changing as you press keys',
          controls: `<div class="w-row">${[['i', 'i'], ['type', 'type 80'], ['esc', 'Esc'], [':w', ':w']].map(([k, l]) => `<button class="w-pill" data-k="${k}">${l}</button>`).join('')}</div>
            <div class="w-row">${[[':q', ':q'], [':q!', ':q!'], [':wq', ':wq'], ['reset', '↺ Again']].map(([k, l]) => `<button class="w-pill" data-k="${k}">${l}</button>`).join('')}</div>`,
        }, (sv, ro) => {
          const mod = s.text !== s.disk;
          const bottom = s.mode === 'insert' ? ['-- INSERT --', '#FFD98A'] : [s.msg, s.msg.startsWith('E37') ? '#FF9C8A' : '#A9B2E6'];
          let o = `<rect x="8" y="8" width="232" height="180" rx="14" fill="${SCR}"/>
            <rect x="8" y="8" width="232" height="22" rx="11" fill="${C.steel}"/><rect x="8" y="19" width="232" height="11" fill="${C.steel}"/>
            <circle cx="22" cy="19" r="3.6" fill="#FF6F59"/><circle cx="34" cy="19" r="3.6" fill="#FFC23D"/><circle cx="46" cy="19" r="3.6" fill="#1FBF9A"/>
            ${tx(140, 23, s.quit ? 'terminal' : `vim config.txt${mod ? ' [+]' : ''}`, { size: 10.5, color: '#A9B2E6' })}`;
          if (s.quit) {
            o += `<text x="20" y="56" font-size="11" font-weight="800" fill="#5BE3B5" ${MONO}>$</text><rect x="34" y="46" width="7" height="12" rx="1" fill="#5BE3B5" class="blink" data-flat=""/>
              ${tx(124, 110, 'vim closed', { size: 12, color: '#F4F6FF', weight: 800 })}${tx(124, 130, 'back at the shell prompt', { size: 10.5, color: '#A9B2E6' })}`;
          } else {
            const lines = s.text.split('\n');
            lines.forEach((l, i) => { o += `<text x="20" y="${52 + i * 17}" font-size="11" font-weight="700" fill="#F4F6FF" ${MONO}>${esc(l)}</text>`; });
            const ll = lines[lines.length - 1];
            o += `<rect x="${20 + ll.length * 6.6 - (s.mode === 'insert' ? 0 : 6.6)}" y="${42 + (lines.length - 1) * 17}" width="${s.mode === 'insert' ? 2 : 6.6}" height="13" fill="#5BE3B5" class="blink" data-flat=""/>`;
            for (let i = lines.length; i < 6; i++) o += `<text x="20" y="${52 + i * 17}" font-size="11" font-weight="700" fill="#5A628F" ${MONO}>~</text>`;
            const parts = bottom[0].startsWith('E37') ? ['E37: No write since last change', '(add ! to override)'] : [bottom[0]];
            parts.forEach((t, i) => { o += `<text x="20" y="${176 - (parts.length - 1 - i) * 15}" font-size="10.5" font-weight="800" fill="${bottom[1]}" ${MONO}>${esc(t)}</text>`; });
          }
          o += `<g transform="translate(250 28)"><rect width="102" height="96" rx="12" fill="#fff" stroke="#CDD5F2" stroke-width="1.5"/>
            <path d="M0 12 a12 12 0 0 1 12 -12 h78 a12 12 0 0 1 12 12 v8 h-102z" fill="${C.lilac}"/>${tx(51, 15, 'on disk', { size: 10.5, color: '#fff', weight: 800 })}
            <text x="51" y="52" text-anchor="middle" font-size="11" font-weight="800" fill="${C.ink}" ${MONO}>${esc(s.disk.split('\n')[0].slice(0, 12))}</text>
            ${tx(51, 78, s.disk === 'port=8080' ? 'changed!' : s.disk === 'port=80' ? 'unchanged' : 'saved', { size: 10.5, color: s.disk === 'port=8080' ? G : C.muted })}</g>`;
          o += `<g transform="translate(250 136)"><rect width="102" height="52" rx="12" fill="${s.mode === 'insert' ? C.mint2 : s.mode === 'normal' ? C.sky2 : C.lilac2}"/>
            ${tx(51, 22, 'mode', { size: 10.5, color: C.muted })}${tx(51, 41, s.quit ? 'closed' : s.mode.toUpperCase(), { size: 12, weight: 800, color: C.ink })}</g>`;
          sv.innerHTML = o;
          const L = s.last;
          ro.innerHTML = !L ? note('vim starts in Normal mode. Press i to start typing.')
            : L === 'typed-cmd' ? bad('You are in Insert mode, so those keys were typed into the file') + note('Press Esc first')
              : L === 'normal-type' ? bad('Normal mode: keys are commands, so nothing was typed') + note('Press i first')
                : L === 'e37' ? bad('vim refuses: unsaved changes') + note('Use :w, :wq, or :q! to throw them away')
                  : L === 'lost' ? (s.disk === 'port=8080' ? good('Closed without saving the latest changes') : bad('Closed and your changes were thrown away'))
                    : s.quit ? (s.disk === 'port=8080' ? good('Saved and closed: the port is now 8080') : note('Closed: the file on disk did not change'))
                      : L === 'saved' ? good('Saved to disk') : L === 'insert' ? good('Insert mode: now keys type text') : L === 'typed' ? good('Typed. Now press Esc') : L === 'esc' ? good('Back in Normal mode') : note('');
          el.querySelectorAll('[data-k]').forEach((b) => { b.disabled = s.quit && b.dataset.k !== 'reset'; });
        });
        el.onclick = (e) => {
          const b = e.target.closest('[data-k]'); if (!b) return;
          const k = b.dataset.k;
          if (k === 'reset') { reset(); paint(); return; }
          if (s.quit) return;
          if (s.mode === 'insert') {
            if (k === 'esc') { s.mode = 'normal'; s.msg = ''; s.last = 'esc'; }
            else if (k === 'i') { s.text += 'i'; s.last = 'typed-cmd'; }
            else if (k === 'type') { s.text += '80'; s.last = 'typed'; }
            else { s.text += k; s.last = 'typed-cmd'; }
          } else if (k === 'i') { s.mode = 'insert'; s.last = 'insert'; }
          else if (k === 'type') { s.last = 'normal-type'; }
          else if (k === 'esc') { s.last = 'esc'; }
          else {
            const mod = s.text !== s.disk;
            if (k === ':w' || k === ':wq') { s.disk = s.text; s.msg = `"config.txt" ${s.text.split('\n').length}L, ${bytes(s.text)}B written`; s.last = 'saved'; if (k === ':wq') s.quit = true; }
            else if (k === ':q') { if (mod) { s.msg = 'E37: No write since last change (add ! to override)'; s.last = 'e37'; } else { s.quit = true; s.last = 'quit'; } }
            else if (k === ':q!') { s.quit = true; s.last = mod ? 'lost' : 'quit'; }
          }
          paint();
        };
      },
    },
    {
      tag: 'Fact',
      title: 'How to quit vim',
      body: `<p>First press <b>Esc</b> to be sure you are in Normal mode. Then type one of these and press Enter:</p>
             <ul><li><code>:wq</code> save and quit.</li><li><code>:q!</code> quit and throw away changes.</li><li><code>:q</code> quit, but only if nothing is unsaved.</li><li><code>:w</code> save and keep editing.</li></ul>
             <p>Want practice? Run <code>vimtutor</code>, a 30-minute hands-on lesson.</p>`,
      key: 'Esc, then :wq to save and quit, or :q! to discard.',
      scene: () => svg(`
        ${at(14, 14, keycap('Esc', 52), { s: 1.3, d: .1 })}${tx(92, 34, 'first, always', { size: 12, anchor: 'start', weight: 800, color: C.coral })}
        ${flow('M48 58 L 48 74', { color: C.coral, dur: .7, dots: 1, delay: .4 })}
        ${[[':wq', 'save and quit', G, check()], [':q!', 'quit, discard changes', C.coral, warn()], [':q', 'quit if nothing unsaved', C.sky, ''], [':w', 'save, keep editing', C.lilac, '']].map(([c, l, col, ic], i) => `
          ${at(14, 80 + i * 42, `<rect width="332" height="36" rx="12" fill="#fff" stroke="#D5DCF7" stroke-width="1.5"/><rect x="6" y="6" width="58" height="24" rx="8" fill="${col}"/><text x="35" y="22.5" text-anchor="middle" font-size="12.5" font-weight="800" fill="#fff" ${MONO}>${c}</text>`, { anim: 'rise', d: .4 + i * .15 })}
          ${tx(90, 103 + i * 42, l, { size: 12, anchor: 'start', weight: 700, color: C.ink })}
          ${ic ? at(312, 87 + i * 42, ic, { s: .9, d: .7 + i * .15 }) : ''}`).join('')}
      `, { label: 'Press Esc first, then :wq to save and quit, :q! to discard, :q to quit if nothing changed, :w to save' }),
    },
    {
      tag: 'Careful',
      title: 'System files need sudo',
      body: `<p>Settings files in <code>/etc</code> usually belong to <b>root</b>. Without sudo you can often open and read them, but saving fails with <b>Permission denied</b>.</p>
             <p>Make a backup copy first, then edit with sudo:</p>
             <p><code>sudo cp /etc/hosts /etc/hosts.bak</code><br><code>sudo nano /etc/hosts</code></p>`,
      key: 'Back up first, then edit /etc files with sudo.',
      scene: () => svg(`
        ${at(30, 20, doc({ lines: 4, accent: C.coral }), { s: 1.3, d: .1 })}${at(62, 58, lock(), { s: 1, d: .3 })}${txt(56, 104, '/etc/hosts', { size: 10.5, color: C.ink2, d: .2 })}
        ${at(108, 22, terminal(['$ nano /etc/hosts', ['Permission denied', '#FF9C8A']], { w: 238, h: 62, size: 10.5, title: 'saving fails', cursor: false }), { d: .4 })}${at(318, 36, cross(), { d: .9 })}
        ${at(14, 118, terminal(['$ sudo cp /etc/hosts /etc/hosts.bak', '$ sudo nano /etc/hosts', ['saved', '#5BE3B5']], { w: 332, h: 82, size: 10.5, title: 'the safe way', cursor: false, d: .8 }), { d: .8 })}${at(318, 146, check(), { d: 1.4 })}
        ${pill(96, 228, '1 · back up', { bg: C.sky, size: 11, d: 1.5 })}${pill(240, 228, '2 · edit with sudo', { bg: G, size: 11, d: 1.6 })}
      `, { label: 'Saving /etc/hosts without sudo fails; the safe way is to copy a backup and then edit with sudo' }),
    },
    {
      tag: 'Recap',
      title: 'Two editors, one goal',
      body: `<ul><li><b>nano</b>: type straight away. <b>Ctrl+O</b> then Enter saves, <b>Ctrl+X</b> exits.</li>
             <li><b>vim</b>: <code>i</code> to type, <b>Esc</b> to stop, <code>:wq</code> to save and quit, <code>:q!</code> to give up.</li>
             <li>Use <b>sudo</b> for files in <code>/etc</code>, after a backup.</li></ul>`,
      scene: () => svg(`${ground(232)}
        ${at(22, 60, microwave(), { s: .95, d: .1 })}${at(30, 150, combo('O'), { d: .4 })}${at(30, 188, combo('X'), { d: .5 })}
        ${at(232, 66, camera('VIDEO'), { s: .95, d: .2 })}${at(222, 150, keycap('i'), { d: .6 })}${at(260, 150, keycap('Esc', 44), { d: .7 })}${at(222, 188, keycap(':wq', 52), { d: .8 })}${at(282, 188, keycap(':q!', 52), { d: .9 })}
        ${at(146, 18, nimbus({ mood: 'happy' }), { s: .85, anim: 'float', d: 1 })}
      `, { label: 'Recap: the nano microwave with Ctrl+O and Ctrl+X, and the vim camera with i, Esc, :wq and :q!' }),
    },
  ],
  quiz: [
    { q: 'At the bottom of nano you see ^X Exit. What do you press?', options: ['Shift and X', 'Hold Ctrl and press X', 'Type ^ then X', 'Esc then X'], answer: 1, why: 'In nano’s help lines, <b>^</b> stands for the Ctrl key.' },
    { q: 'In vim you typed :wq, but the letters :wq appeared in your file. What happened?', options: ['vim is broken', 'The file is read-only', 'You were still in Insert mode', 'You needed sudo'], answer: 2, why: 'In Insert mode every key is text. Press <b>Esc</b> to get back to Normal mode, then type <code>:wq</code>.' },
    { q: 'You made a mess in vim and want to leave without saving anything. What do you type in Normal mode?', options: [':w', ':wq', ':q', ':q!'], answer: 3, why: '<code>:q!</code> quits and throws away the changes. Plain <code>:q</code> refuses while there are unsaved changes.' },
    { q: 'You edit /etc/hosts with nano, without sudo, and cannot save. Why?', options: ['The file belongs to root, so you need sudo to write it', 'nano cannot edit files in /etc', 'You must press Ctrl+S, not Ctrl+O', 'The file is too big'], answer: 0, why: 'Files in <code>/etc</code> are usually owned by root. Back it up, then use <code>sudo nano /etc/hosts</code>.' },
  ],
  recap: 'A <b>text editor</b> changes files inside the terminal. In <b>nano</b>, type and use <b>Ctrl+O</b> to save and <b>Ctrl+X</b> to exit. In <b>vim</b>, press <b>i</b> to type, <b>Esc</b> to stop, then <b>:wq</b> to save and quit or <b>:q!</b> to discard.',
  sources: [
    { label: 'GNU nano documentation', url: 'https://www.nano-editor.org/dist/latest/nano.html' },
    { label: 'GNU nano cheatsheet', url: 'https://www.nano-editor.org/dist/latest/cheatsheet.html' },
    { label: 'Vim user manual: first steps (modes, inserting text, quitting)', url: 'https://vimhelp.org/usr_02.txt.html' },
    { label: 'Vim help: editing.txt (:w, :q, :q!, :wq)', url: 'https://vimhelp.org/editing.txt.html' },
    { label: 'Vim help: intro.txt (Vim modes) and usr_01 (vimtutor)', url: 'https://vimhelp.org/intro.txt.html' },
  ],
};
