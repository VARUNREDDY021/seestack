import { svg, at, C, flow, pill, txt, nimbus, check, cross, warn, esc } from '../art.js';
import { terminal, token, tokenW, stat } from '../art2.js';
import { tx, code, card, widget, good, bad, note, pills, press } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
const nb = (s) => s.replace(/ /g, ' ');

/** Railway signal post with one lit lamp, ~18 x 56. */
const signal = (ok = true, d = 0) => `<rect x="7" y="22" width="4" height="34" rx="2" fill="${C.ink2}"/><rect x="0" y="0" width="18" height="28" rx="7" fill="${C.ink}"/>
  <circle cx="9" cy="9" r="5" fill="${ok ? '#2A3156' : C.coral}" ${ok ? '' : `class="blink" style="--d:${d}s"`}/><circle cx="9" cy="20" r="5" fill="${ok ? C.mint : '#2A3156'}" ${ok ? `class="blink" style="--d:${d}s"` : ''}/>`;
/** A little train, ~70 x 30. */
const train = (c = C.sky) => `<rect x="0" y="4" width="44" height="22" rx="6" fill="${c}"/><rect x="6" y="9" width="10" height="8" rx="2" fill="#E4ECFF"/><rect x="20" y="9" width="10" height="8" rx="2" fill="#E4ECFF"/>
  <rect x="46" y="0" width="24" height="26" rx="6" fill="${C.ink2}"/><rect x="52" y="5" width="12" height="9" rx="2" fill="#E4ECFF"/>
  ${[10, 32, 58].map((x) => `<circle cx="${x}" cy="28" r="4.5" fill="${C.ink}"/><circle cx="${x}" cy="28" r="1.8" fill="#C9D3F5"/>`).join('')}`;
/** Straight rails from x1 to x2 at height y. */
const rails = (x1, x2, y) => `<path d="M${x1} ${y} H${x2} M${x1} ${y + 7} H${x2}" stroke="${C.steel3}" stroke-width="2"/>${[...Array(Math.floor((x2 - x1) / 14))].map((_, i) => `<rect x="${x1 + 4 + i * 14}" y="${y - 2}" width="5" height="11" rx="1.5" fill="#B9A27E"/>`).join('')}`;

// The step-through script.
const SCRIPT = ['#!/bin/bash', 'set -euo pipefail', 'for f in a.log b.log; do', '  if grep -q ERROR "$f"; then', '    echo "$f: has errors"', '  else', '    echo "$f: clean"', '  fi', 'done', 'echo "all checked"'];
function trace(aHasError) {
  const t = [{ line: 1, f: '', q: '', out: [], say: 'set -euo pipefail: safety options on' }];
  const out = [];
  for (const f of ['a.log', 'b.log']) {
    const hit = f === 'a.log' && aHasError;
    t.push({ line: 2, f, q: '', out: [...out], say: `for: f is now ${f}` });
    t.push({ line: 3, f, q: hit ? '0' : '1', out: [...out], say: hit ? 'grep found ERROR: exit 0, so then' : 'grep found nothing: exit 1, so else (set -e does not stop an if)' });
    out.push(hit ? `${f}: has errors` : `${f}: clean`);
    t.push({ line: hit ? 4 : 6, f, q: '0', out: [...out], say: 'echo prints a line, exit 0' });
  }
  t.push({ line: 8, f: 'b.log', q: '0', out: [...out], say: 'no more items: the loop ends' });
  out.push('all checked');
  t.push({ line: 9, f: 'b.log', q: '0', out: [...out], say: 'last command succeeded' });
  t.push({ line: -1, f: 'b.log', q: '0', out: [...out], say: 'script ends with exit code 0' });
  return t;
}

export default {
  id: 'lx-bash-pro',
  title: 'Bash: ifs, loops and exit codes',
  steps: [
    {
      tag: 'Story',
      title: 'Every command shows a signal',
      body: `<p>Picture a script as a train passing signals. Each command, when it finishes, shows a light: <b>green</b> if it worked, <b>red</b> if it failed.</p>
             <p>That light is the <b>[[exit code|exit-code]]</b>: a number from 0 to 255. <b>0 means success.</b> Anything else means failure. Scripts read these lights to decide where to go next.</p>`,
      key: 'Exit code 0 = success. Not 0 = failure.',
      scene: () => svg(`
        ${rails(0, 360, 176)}
        ${[[70, true, 'mkdir'], [176, true, 'cp'], [282, false, 'tar']].map(([x, ok, c], i) => `${at(x, 118, signal(ok, i * .3), { d: .3 + i * .25 })}
          ${pill(x + 9, 102, c, { bg: '#fff', fg: C.ink, size: 10.5, d: .4 + i * .25 })}
          ${pill(x + 9, 216, ok ? 'exit 0' : 'exit 2', { bg: ok ? C.mint : C.coral, size: 10.5, d: .6 + i * .25 })}`).join('')}
        <g><animateTransform attributeName="transform" type="translate" values="-80 146; 200 146; 200 146" keyTimes="0; .8; 1" dur="5s" repeatCount="indefinite"/><g class="pop" style="--d:.2s">${train()}</g></g>
        ${pill(96, 34, '0 = green = success', { bg: C.mint, size: 11, d: 1.2 })}${pill(262, 34, 'not 0 = red = failure', { bg: C.coral, size: 11, d: 1.3 })}
        ${at(162, 50, nimbus(), { s: .5, anim: 'float', d: 1.4 })}
      `, { label: 'A train passes signals: mkdir and cp show green exit 0, tar shows red exit 2' }),
    },
    {
      tag: 'Big idea',
      title: '$? holds the last light',
      body: `<p>Bash keeps the exit code of the most recent command in <code>$?</code>. Read it straight away: the next command replaces it.</p>
             <p>Each command decides its own failure numbers. <code>ls</code> uses 1 for minor problems and 2 for serious trouble. <code>grep</code> exits 0 if it found a match, 1 if not, 2 on an error.</p>`,
      key: 'echo $? right after a command shows its exit code.',
      scene: () => svg(`
        ${at(10, 14, terminal(['$ ls /etc/hostname', '/etc/hostname', '$ echo $?', ['0', '#5BE3B5'], '$ ls /nope', ["ls: cannot access '/nope': No such file or directory", '#FF9C8A'], '$ echo $?', ['2', '#FF9C8A']], { w: 340, h: 166, title: 'asha@server: ~', size: 10 }))}
        ${stat(26, 190, '0', 'it worked', { color: C.mint, d: 1.4, w: 92 })}${stat(134, 190, '1, 2…', 'it failed', { color: C.coral, d: 1.5, w: 92 })}${stat(242, 190, '$?', 'last exit code', { color: C.lilac, d: 1.6, w: 92 })}
      `, { label: 'Terminal: ls of an existing file then echo $? prints 0; ls of a missing path then echo $? prints 2' }),
    },
    {
      tag: 'Big idea',
      title: 'if reads the light',
      body: `<p><code>if</code> runs a command and looks only at its exit code: 0 takes the <code>then</code> branch, anything else takes <code>else</code>.</p>
             <p><code>[ -f "$f" ]</code> is a command too (<code>test</code>): it exits 0 if <code>$f</code> is an existing regular file. <code>-d</code> checks for a folder, <code>-z</code> for an empty string, <code>-eq</code> compares numbers.</p>`,
      key: 'if cmd; then … else … fi — the junction follows the exit code.',
      scene: () => svg(`
        ${code(14, 12, 332, ['if grep -q ERROR app.log; then', ['  echo "found errors"', '#5BE3B5'], 'else', ['  echo "all clean"', '#FFD98A'], 'fi'], { size: 11 })}
        <path d="M10 196 H130 C 170 196, 180 150, 230 150 H350" stroke="${C.mint}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".5"/>
        <path d="M130 196 C 170 196, 180 228, 230 228 H350" stroke="${C.sun}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".5"/>
        ${flow('M10 196 H130 C 170 196, 180 150, 230 150 H330', { color: C.mint, dur: 2.2, dots: 2, delay: .6 })}
        ${at(112, 150, signal(true, .2), { s: .8, d: .4 })}${pill(64, 176, 'grep exits 0?', { bg: C.ink, size: 10.5, d: .5 })}
        ${pill(290, 134, 'yes → then', { bg: C.mint, size: 10.5, d: .8 })}${pill(290, 212, 'no → else', { bg: C.sun, fg: C.ink, size: 10.5, d: .9 })}
      `, { label: 'An if statement as a railway junction: if grep exits 0 the train takes the then track, otherwise the else track' }),
    },
    {
      tag: 'Big idea',
      title: 'Loops: the circle line',
      body: `<p><code>for</code> repeats the same steps for each item in a list, like a train stopping at every station on a circle line. <code>while</code> keeps going as long as its command exits 0.</p>
             <p>To read a file line by line: <code>while read -r line; do … done &lt; list.txt</code>.</p>`,
      key: 'for: once per item. while: until the command fails.',
      scene: () => svg(`
        <ellipse cx="180" cy="130" rx="150" ry="92" fill="none" stroke="${C.steel3}" stroke-width="9" opacity=".25"/>
        <ellipse cx="180" cy="130" rx="150" ry="92" fill="none" stroke="#B9A27E" stroke-width="7" stroke-dasharray="3 9"/>
        ${flow('M30 130 A150 92 0 1 1 330 130 A150 92 0 1 1 30 130', { color: C.sky, dur: 5, dots: 1, r: 6 })}
        ${[[30, 130, 'a.log'], [180, 38, 'b.log'], [330, 130, 'c.log']].map(([x, y, n], i) => `<circle cx="${x}" cy="${y}" r="9" fill="#fff" stroke="${C.ink}" stroke-width="3" class="pop" style="--d:${(.3 + i * .2).toFixed(2)}s"/>${pill(x, y + (y < 60 ? -20 : 24), n, { bg: C.lilac, size: 10.5, d: .4 + i * .2 })}`).join('')}
        ${code(84, 88, 192, ['for f in *.log; do', ['  gzip "$f"', '#5BE3B5'], 'done'], { size: 11, d: .8 })}
        ${pill(180, 232, 'one lap: gzip runs once per file', { bg: C.ink, size: 10.5, d: 1.2 })}
      `, { label: 'A circle railway with stations a.log, b.log and c.log; the loop for f in *.log runs gzip once at each station' }),
    },
    {
      tag: 'Try it',
      title: 'Run a script, one line at a time',
      body: `<p>Tap <b>Step</b> to run the next line. Watch <code>f</code>, <code>$?</code> and the output. Then switch off the ERROR in <code>a.log</code> and run it again.</p>`,
      key: 'The script follows the exit codes, line by line.',
      mount(el) {
        let err = true, i = -1, t = trace(err);
        const paint = widget(el, {
          view: '0 0 360 214', label: 'A ten-line bash script with the current line highlighted, the value of f and $?, and the output so far',
          controls: `<div class="w-row"><button class="w-pill" data-a="step">Step ▶</button><button class="w-pill" data-a="reset">↺ Reset</button>${pills([['1', 'a.log has ERROR'], ['0', 'a.log is clean']], '1')}</div>`,
        }, (sv, ro) => {
          const cur = t[i] || { line: -2, f: '', q: '', out: [], say: '' };
          let s = `<rect x="6" y="6" width="214" height="202" rx="12" fill="${C.ink}"/>`;
          SCRIPT.forEach((l, k) => {
            const y = 30 + k * 18.2;
            if (k === cur.line) s += `<rect x="10" y="${y - 13}" width="206" height="18" rx="5" fill="${C.sky}" opacity=".55"/><path d="M12 ${y - 9} l5 4 l-5 4z" fill="#fff"/>`;
            const ind = l.length - l.trimStart().length;
            s += `<text x="${22 + ind * 6}" y="${y}" font-size="10.5" font-weight="600" fill="${k === 0 ? '#8C95C9' : '#DCE2FF'}" ${MONO}>${esc(l.trim())}</text>`;
          });
          const box = (x, y, k, v, c) => `<rect x="${x}" y="${y}" width="62" height="46" rx="11" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>${tx(x + 31, y + 17, k, { size: 10.5, color: C.muted })}<text x="${x + 31}" y="${y + 36}" text-anchor="middle" font-size="12" font-weight="800" fill="${c}" ${MONO}>${esc(v || '—')}</text>`;
          s += box(228, 8, 'f', cur.f, C.lilac) + box(292, 8, '$?', cur.q, cur.q === '1' ? '#B5321E' : '#0B7A60');
          s += `<rect x="228" y="64" width="126" height="144" rx="12" fill="#161A36"/>${tx(291, 80, 'output', { size: 10.5, color: '#A9B2E6' })}`;
          cur.out.forEach((o, k) => { s += `<text x="236" y="${102 + k * 18}" font-size="10.5" font-weight="700" fill="${o.includes('errors') ? '#FF9C8A' : '#5BE3B5'}" ${MONO}>${esc(o)}</text>`; });
          sv.innerHTML = s;
          ro.innerHTML = i < 0 ? note('Tap Step to run line 2') : cur.line === -1 ? good(cur.say) : cur.q === '1' ? bad(cur.say) : note(cur.say);
          const st = el.querySelector('[data-a="step"]'); st.disabled = i >= t.length - 1; st.style.opacity = st.disabled ? '.45' : '';
        });
        el.onclick = (e) => {
          const a = e.target.closest('[data-a]'), v = e.target.closest('[data-v]');
          if (a && a.dataset.a === 'step' && i < t.length - 1) i++;
          if (a && a.dataset.a === 'reset') i = -1;
          if (v) { err = v.dataset.v === '1'; t = trace(err); i = -1; press(el, v.dataset.v); }
          if (a || v) paint();
        };
      },
    },
    {
      tag: 'Big idea',
      title: 'set -euo pipefail: the safety brakes',
      body: `<p>Put this near the top of a script:</p>
             <ul><li><code>-e</code>: stop as soon as a command fails (not inside an <code>if</code> test or a <code>&amp;&amp;</code>/<code>||</code> list).</li><li><code>-u</code>: using an unset variable is an error, not an empty string.</li><li><code>-o pipefail</code>: a pipeline fails if <i>any</i> part fails, not only the last.</li></ul>`,
      key: 'Fail early and loudly instead of carrying on broken.',
      scene: () => svg(`
        ${at(70, 10, terminal(['$ set -euo pipefail'], { w: 220, h: 46, title: 'top of the script', size: 12, cursor: false }))}
        ${card(14, 70, 332, 52, { title: '-e  stop on the first failure', lines: ['cp fails → the script stops, nothing after runs'], icon: cross(), color: C.coral, d: .3, size: 12 })}
        ${card(14, 130, 332, 52, { title: '-u  unset variable = error', lines: ['a typo like $DIRR stops the script'], icon: warn(), color: C.sun, d: .5, size: 12 })}
        ${card(14, 190, 332, 52, { title: '-o pipefail  every pipe part counts', lines: ['a failing grep in grep … | sort is noticed'], icon: check(), color: C.mint, d: .7, size: 12 })}
      `, { label: 'set -euo pipefail: -e stops on failure, -u treats unset variables as errors, pipefail makes any failing part fail the pipeline' }),
    },
    {
      tag: 'Careful',
      title: 'Quote your variables',
      body: `<p>Without quotes, Bash splits a variable’s value at spaces (<b>[[word splitting|word-splitting]]</b>). With <code>file="my notes.txt"</code>, <code>rm $file</code> tries to delete <b>two</b> files: <code>my</code> and <code>notes.txt</code>.</p>
             <p>Write <code>rm "$file"</code>. Double quotes keep the value as one word. Make it a habit for every <code>"$variable"</code>.</p>`,
      key: 'Always write "$var", in double quotes.',
      scene: () => svg(`
        ${at(50, 10, terminal(['$ file="my notes.txt"'], { w: 260, h: 46, size: 11.5, cursor: false, title: 'one file, with a space' }))}
        ${tx(20, 92, 'rm $file', { size: 13, anchor: 'start', weight: 800, color: '#B5321E' })}${tx(340, 92, 'two arguments!', { size: 11, anchor: 'end', color: '#B5321E' })}
        ${(() => { let x = 20; return ['rm', 'my', 'notes.txt'].map((w, i) => { const o = token(x, 104, w, { color: i ? C.coral : C.steel3, d: .4 + i * .2, size: 12 }); x += tokenW(w, 12) + 10; return o; }).join(''); })()}
        ${at(204, 105, cross(), { d: 1 })}
        <path d="M20 152 H340" stroke="#D5DCF7" stroke-width="1.6" stroke-dasharray="5 5"/>
        ${tx(20, 184, 'rm "$file"', { size: 13, anchor: 'start', weight: 800, color: '#0B7A60' })}${tx(340, 184, 'one argument', { size: 11, anchor: 'end', color: '#0B7A60' })}
        ${(() => { let x = 20; return ['rm', 'my notes.txt'].map((w, i) => { const o = token(x, 196, w, { color: i ? C.mint : C.steel3, d: 1.1 + i * .2, size: 12 }); x += tokenW(w, 12) + 10; return o; }).join(''); })()}
        ${at(182, 197, check(), { d: 1.5 })}
      `, { label: 'Without quotes rm $file becomes rm, my, notes.txt: two files. With quotes rm "$file" is one argument: my notes.txt' }),
    },
    {
      tag: 'Fact',
      title: 'The departure board of exit codes',
      body: `<p>A few exit codes mean the same thing everywhere in Bash:</p>
             <ul><li><b>126</b>: found, but not executable (check <code>chmod +x</code>).</li><li><b>127</b>: command not found (typo, or not in <code>PATH</code>).</li><li><b>128 + N</b>: killed by signal N. 130 = Ctrl+C (signal 2), 137 = <code>SIGKILL</code> (9).</li></ul>`,
      key: '127 = not found, 126 = not executable, 128+N = killed by a signal.',
      scene: () => svg(`
        <g class="rise" style="--d:.1s"><rect x="14" y="14" width="332" height="232" rx="16" fill="${C.ink}"/>
        <rect x="14" y="14" width="332" height="34" rx="16" fill="${C.steel2}"/><rect x="14" y="34" width="332" height="14" fill="${C.steel2}"/>
        <text x="30" y="37" font-size="12" font-weight="800" fill="#FFD98A" ${MONO}>EXIT CODE</text><text x="132" y="37" font-size="12" font-weight="800" fill="#FFD98A" ${MONO}>MEANS</text></g>
        ${[['0', 'success', '#5BE3B5'], ['1–125', 'failure (the command decides)', '#FF9C8A'], ['126', 'not executable', '#FFD98A'], ['127', 'command not found', '#FFD98A'], ['128+N', 'killed by signal N', '#C9B8FF'], ['137', 'SIGKILL, e.g. OOM killer', '#C9B8FF']].map(([c, m, col], i) => `<g class="fadein" style="--d:${(.4 + i * .18).toFixed(2)}s">
          <rect x="24" y="${58 + i * 31}" width="96" height="25" rx="6" fill="#262B52"/><text x="34" y="${75 + i * 31}" font-size="12" font-weight="800" fill="${col}" ${MONO}>${nb(c)}</text>
          <text x="132" y="${75 + i * 31}" font-size="11.5" font-weight="700" fill="#DCE2FF" font-family="DM Sans, sans-serif">${esc(m)}</text></g>`).join('')}
      `, { label: 'A departure board of exit codes: 0 success, 1 to 125 failure, 126 not executable, 127 not found, 128 plus N killed by signal N, 137 SIGKILL' }),
    },
    {
      tag: 'Recap',
      title: 'Follow the signals',
      body: `<ul><li>Every command returns an <b>exit code</b>; <code>$?</code> holds the last one.</li><li><code>if</code> and <code>while</code> branch on it; <code>for</code> repeats per item.</li><li>Start scripts with <code>set -euo pipefail</code>.</li><li>Quote every <code>"$variable"</code>.</li></ul>`,
      scene: () => svg(`
        ${rails(0, 360, 186)}
        ${[[40, true], [130, true], [220, true], [310, true]].map(([x, ok], i) => at(x, 128, signal(ok, i * .2), { d: .2 + i * .15 })).join('')}
        <g><animateTransform attributeName="transform" type="translate" values="-80 156; 380 156" dur="6s" repeatCount="indefinite"/><g class="pop" style="--d:.2s">${train(C.mint)}</g></g>
        ${code(60, 22, 240, ['set -euo pipefail', 'for f in *.log; do', ['  gzip "$f"', '#5BE3B5'], 'done'], { size: 11, d: .4 })}
        ${pill(180, 230, 'all green: exit 0', { bg: C.mint, size: 11, d: 1 })}
      `, { label: 'Recap: a train passes four green signals under a short safe bash script' }),
    },
  ],
  quiz: [
    { q: 'A command finishes and echo $? prints 0. What does that mean?', options: ['It succeeded', 'It failed', 'It printed nothing', 'It is still running'], answer: 0, why: 'An [[exit code|exit-code]] of 0 means success; any other number means failure.' },
    { q: 'In if grep -q ERROR app.log; then … else … fi, when does the else part run?', options: ['When grep finds ERROR', 'When app.log is big', 'When grep exits with a non-zero code', 'Never'], answer: 2, why: 'if only looks at the exit code. grep exits 1 when it finds no match, so else runs.' },
    { q: 'file="my notes.txt". What does rm $file (no quotes) do?', options: ['Deletes my notes.txt', 'Asks for confirmation', 'Nothing', 'Tries to delete “my” and “notes.txt”'], answer: 3, why: '[[Word splitting|word-splitting]] cuts the unquoted value at the space. rm "$file" is safe.' },
    { q: 'Your script runs mysql-dump (a typo) and gets exit code 127. What went wrong?', options: ['The disk is full', 'The command was not found', 'It ran out of memory', 'It finished fine'], answer: 1, why: 'Bash returns 127 when it cannot find the command, often a typo or a missing PATH entry.' },
  ],
  recap: 'Every command returns an <b>exit code</b> (0 = success) kept in <code>$?</code>. <b>if</b> and <b>while</b> branch on it, <b>for</b> repeats per item, <code>set -euo pipefail</code> stops on failures, and <b>"$quotes"</b> stop word splitting.',
  sources: [
    { label: 'man7.org: bash(1), Exit Status, Pipelines, set -e/-u/pipefail', url: 'https://man7.org/linux/man-pages/man1/bash.1.html' },
    { label: 'man7.org: ls(1), exit status 0, 1 and 2', url: 'https://man7.org/linux/man-pages/man1/ls.1.html' },
    { label: 'man7.org: grep(1), exit status', url: 'https://man7.org/linux/man-pages/man1/grep.1.html' },
    { label: 'man7.org: test(1), file and string checks', url: 'https://man7.org/linux/man-pages/man1/test.1.html' },
    { label: 'man7.org: signal(7), signal numbers (SIGINT 2, SIGKILL 9)', url: 'https://man7.org/linux/man-pages/man7/signal.7.html' },
  ],
};
