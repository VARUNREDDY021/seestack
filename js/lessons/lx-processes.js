import { svg, at, C, esc, shadow, person, gear, flow, pill, txt, bubble, nimbus, ground, check, cross, bolt, warn } from '../art.js';
import { terminal, doc, envelope, gauge, stopwatch } from '../art2.js';
import { card, versus, tx, widget, good, bad, note } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
const G = '#0F9D7E';

/** Order ticket with a number on top, ~58 x 72. */
const ticket = (no, item, c = C.sky) => `${shadow(50, 29, 74)}
  <path d="M0 6 a6 6 0 0 1 6 -6 h46 a6 6 0 0 1 6 6 v60 l-5 6 l-5 -6 l-5 6 l-5 -6 l-5 6 l-5 -6 l-5 6 l-5 -6 l-5 6 l-5 -6 l-6 6z" fill="#fff" stroke="#D5DCF7" stroke-width="1.3"/>
  <rect x="0" y="0" width="58" height="22" rx="6" fill="${c}"/><rect x="0" y="14" width="58" height="8" fill="${c}"/>
  <text x="29" y="16" text-anchor="middle" font-size="12" font-weight="800" fill="#fff" ${MONO}>${esc(no)}</text>
  <text x="29" y="42" text-anchor="middle" font-size="10.5" font-weight="800" fill="${C.ink}" font-family="DM Sans, sans-serif">${esc(item)}</text>
  <rect x="12" y="50" width="34" height="3" rx="1.5" fill="#D5DCF7"/><rect x="16" y="57" width="26" height="3" rx="1.5" fill="#D5DCF7"/>`;

/** A running process: chip with a turning gear, its name and PID. w x 40. */
const proc = (name, pid, { c = C.sky, w = 118, state = 'run' } = {}) => `${shadow(w * 0.9, w / 2, 42)}
  <rect width="${w}" height="40" rx="12" fill="${C.steel}"/><rect x="5" y="5" width="30" height="30" rx="9" fill="${c}"/>
  <g transform="translate(9 9) scale(.7)">${state === 'run' ? gear('#fff') : state === 'gone' ? '' : `<rect x="7" y="5" width="6" height="21" rx="2" fill="#fff"/><rect x="18" y="5" width="6" height="21" rx="2" fill="#fff"/>`}</g>
  <text x="44" y="18" font-size="11.5" font-weight="800" fill="#fff" ${MONO}>${esc(name)}</text>
  <text x="44" y="32" font-size="9.5" font-weight="700" fill="#A9B2E6" ${MONO}>PID ${esc(pid)}</text>`;

/** Keyboard key cap, ~w x 30. */
const keycap = (k, w = 30) => `<rect y="3" width="${w}" height="28" rx="7" fill="#C9D1F0"/><rect width="${w}" height="27" rx="7" fill="#fff" stroke="#C9D1F0" stroke-width="1.2"/><text x="${w / 2}" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="${C.ink}" ${MONO}>${esc(k)}</text>`;

/** A stove with a pan, ~70 x 44. */
const stove = () => `${shadow(70, 35, 46)}<rect y="14" width="70" height="30" rx="7" fill="${C.steel2}"/><circle cx="20" cy="30" r="4" fill="${C.sun}"/><circle cx="50" cy="30" r="4" fill="${C.coral}"/>
  <path d="M8 12 H52 a4 4 0 0 0 4 -4 V6 H8z" fill="${C.ink2}"/><path d="M56 8 H70" stroke="${C.ink2}" stroke-width="4" stroke-linecap="round"/>`;

export default {
  id: 'lx-processes',
  title: 'Processes: ps, top, kill',
  steps: [
    {
      tag: 'Story',
      title: 'Order tickets in a kitchen',
      body: `<p>In a restaurant kitchen, every order gets a <b>numbered ticket</b> on the rail. The cooks work on many orders at once, and anyone can say “stop order 42” without confusion.</p>
             <p>Linux does the same. Every running program is a <b>[[process]]</b>, and each one gets a number: its <b>[[PID|pid]]</b>.</p>`,
      key: 'Running program = process. Its ticket number = PID.',
      scene: () => svg(`${ground(232)}
        <rect x="18" y="26" width="324" height="8" rx="4" fill="${C.ink2}" class="fadein"/>
        ${[['#41', 'soup', C.coral], ['#42', 'dosa', C.sun], ['#43', 'tea', C.mint], ['#44', 'pasta', C.lilac]].map(([n, it, c], i) => at(36 + i * 78, 32, ticket(n, it, c), { anim: 'rise', d: .15 + i * .15 })).join('')}
        ${at(44, 150, person({ color: C.coral }), { s: 1.1, d: .7 })}${at(84, 170, stove(), { d: .8 })}
        ${at(206, 150, person({ color: C.mint }), { s: 1.1, d: .9 })}${at(246, 170, stove(), { d: 1 })}
        ${bubble(222, 118, ['stop order 42!'], { w: 108, tail: 'bl', d: 1.3 })}
        ${pill(105, 128, 'many orders at once', { bg: C.ink, size: 10, d: 1.1 })}
      `, { label: 'Numbered order tickets hang on a rail while two cooks work; one says stop order 42' }),
    },
    {
      tag: 'Big idea',
      title: 'Processes and PIDs',
      body: `<p>A program file on disk is like a recipe. When you run it, Linux creates a <b>[[process]]</b>: a running copy with its own memory and its own <b>[[PID|pid]]</b>. Run it twice and you get two processes.</p>
             <p><code>ps</code> lists the processes in your terminal. <code>ps aux</code> or <code>ps -ef</code> lists every process on the system.</p>`,
      key: 'ps shows what is running and each PID.',
      scene: () => svg(`
        ${at(26, 26, doc({ lines: 4, accent: C.lilac, label: 'nano' }), { s: 1.15, d: .1 })}${txt(49, 104, 'program file', { size: 10, color: C.muted, d: .2 })}
        ${flow('M80 44 C 100 44, 104 34, 120 34', { color: C.lilac, dur: 1, dots: 1, delay: .4 })}${flow('M80 66 C 100 66, 104 78, 120 80', { color: C.lilac, dur: 1, dots: 1, delay: .6 })}
        ${at(124, 14, proc('nano', '3101', { c: C.lilac }), { d: .5 })}${at(124, 60, proc('nano', '3102', { c: C.lilac }), { d: .7 })}
        ${pill(300, 36, 'same program', { bg: C.lilac, size: 10, d: .9 })}${pill(300, 82, 'two processes', { bg: C.ink, size: 10, d: 1 })}
        ${at(14, 120, `${terminal(['$ ps'], { w: 332, h: 122, size: 10.5, title: '', cursor: false, d: .8 })}${[['PID', 'TTY', 'TIME', 'CMD'], ['2210', 'pts/0', '00:00:00', 'bash'], ['3101', 'pts/0', '00:00:00', 'nano'], ['3398', 'pts/0', '00:00:00', 'ps']].map((r, i) => `<g class="fadein" style="--d:${(1 + i * 0.2).toFixed(1)}s">${r.map((c, k) => `<text x="${[58, 76, 150, 232][k]}" y="${56 + i * 18}" ${k ? '' : 'text-anchor="end"'} font-size="10.5" font-weight="700" fill="${i ? (k === 0 ? '#FFD98A' : '#DCE2FF') : '#A9B2E6'}" ${MONO}>${c}</text>`).join('')}</g>`).join('')}`, { d: .8 })}
      `, { label: 'One program file starts two processes with different PIDs; ps lists processes with their PIDs' }),
    },
    {
      tag: 'Big idea',
      title: 'top: the live view',
      body: `<p><code>ps</code> is a snapshot. <code>top</code> is a live view: it redraws every few seconds, showing each process’s <b>%CPU</b> (share of processor time) and <b>%MEM</b> (share of memory).</p>
             <p>Inside top, press <b>q</b> to quit, or <b>k</b> to send a process a signal.</p>`,
      key: 'top shows who is busy right now.',
      scene: () => {
        const rows = [['4410', 'python3', 0.62, C.coral], ['1873', 'firefox', 0.34, C.sun], ['2210', 'bash', 0.04, C.mint], ['3101', 'nano', 0.02, C.mint]];
        return svg(`
          ${at(14, 12, `<rect width="332" height="178" rx="14" fill="#161A36"/><path d="M0 14 a14 14 0 0 1 14 -14 h304 a14 14 0 0 1 14 14 v8 h-332z" fill="${C.steel}"/><circle cx="14" cy="11" r="3.6" fill="#FF6F59"/><circle cx="26" cy="11" r="3.6" fill="#FFC23D"/><circle cx="38" cy="11" r="3.6" fill="#1FBF9A"/>
            <text x="166" y="15" text-anchor="middle" font-size="9.5" font-weight="700" fill="#A9B2E6" ${MONO}>top</text>
            <text x="14" y="50" font-size="10" font-weight="800" fill="#A9B2E6" ${MONO}>PID</text><text x="60" y="50" font-size="10" font-weight="800" fill="#A9B2E6" ${MONO}>COMMAND</text><text x="134" y="50" font-size="10" font-weight="800" fill="#A9B2E6" ${MONO}>%CPU</text>`, { anim: 'rise' })}
          ${rows.map(([pid, cmd, v, c], i) => `<g class="fadein" style="--d:${(0.3 + i * 0.15).toFixed(2)}s">
            <text x="28" y="${86 + i * 30}" font-size="10.5" font-weight="700" fill="#DCE2FF" ${MONO}>${pid}</text>
            <text x="74" y="${86 + i * 30}" font-size="10.5" font-weight="700" fill="#F4F6FF" ${MONO}>${cmd}</text>
            <rect x="148" y="${76 + i * 30}" width="140" height="12" rx="6" fill="#2B3160"/>
            <rect x="148" y="${76 + i * 30}" width="${Math.max(6, 140 * v)}" height="12" rx="6" fill="${c}" class="act" style="--d:${i * 0.4}s"/>
            <text x="296" y="${86 + i * 30}" font-size="10" font-weight="800" fill="${c}" ${MONO}>${Math.round(v * 100)}%</text></g>`).join('')}
          ${at(52, 204, keycap('q'), { d: 1 })}${tx(90, 222, 'quit', { size: 11, anchor: 'start', color: C.ink2 })}
          ${at(170, 204, keycap('k'), { d: 1.1 })}${tx(208, 222, 'send a signal', { size: 11, anchor: 'start', color: C.ink2 })}
        `, { label: 'A live top screen lists processes with bars for CPU use; press q to quit and k to send a signal' });
      },
    },
    {
      tag: 'Big idea',
      title: 'Signals: asking vs forcing',
      body: `<p>To stop a process you send it a <b>[[signal]]</b> with <code>kill PID</code>.</p>
             <ul><li><code>kill 4242</code> sends <b>SIGTERM</b>: “please stop”. The program can save its work and tidy up first.</li>
             <li><code>kill -9 4242</code> sends <b>SIGKILL</b>: “stop now”. It cannot be caught or ignored, so there is no tidying up.</li></ul>
             <p>Pressing <b>Ctrl+C</b> sends <b>SIGINT</b> to the program in front.</p>`,
      key: 'SIGTERM asks politely. SIGKILL cannot be refused.',
      scene: () => svg(versus(
        { title: 'SIGTERM (15)', color: C.sky, icon: `<g transform="translate(2 8) scale(1.1)">${envelope({ seal: C.sky })}</g>`, lines: ['kill 4242', '“please stop”', 'can save and tidy up', 'the default'] },
        { title: 'SIGKILL (9)', color: C.coral, icon: `<g transform="translate(9 0) scale(1.35)">${bolt(C.coral)}</g>`, lines: ['kill -9 4242', '“stop now”', 'cannot be caught', 'no clean-up'] },
        { y: 18, h: 224 }), { label: 'SIGTERM politely asks a process to stop; SIGKILL stops it at once and cannot be caught' }),
    },
    {
      tag: 'Try it',
      title: 'Stop the export',
      body: `<p>A program called <code>export</code> (PID 4242) is writing a report. Choose how the program behaves, then send it a signal.</p>
             <p>Compare what happens to the report with <code>kill</code> and with <code>kill -9</code>.</p>`,
      key: 'Try kill first. Use kill -9 only if it will not stop.',
      mount(el) {
        let mode = 'saves', st = 'run', file = 'busy', last = '';
        const paint = widget(el, {
          view: '0 0 360 206', label: 'A running process receives SIGTERM or SIGKILL and the report file is saved or left half written',
          controls: `<div class="w-row"><button class="w-pill" data-s="term">kill 4242</button><button class="w-pill" data-s="kill">kill -9 4242</button><button class="w-pill" data-s="again">↺ Start again</button></div>
            <div class="w-row"><button class="w-pill" data-m="saves">Saves on SIGTERM</button><button class="w-pill" data-m="ignores">Ignores SIGTERM</button></div>`,
        }, (sv, ro) => {
          const fileArt = file === 'saved' ? doc({ lines: 4, accent: C.mint, label: 'saved' }) : file === 'half' ? doc({ color: C.coral2, lines: 2, accent: C.coral, label: 'half' }) : doc({ lines: 3, accent: C.sky, label: 'busy' });
          sv.innerHTML = `
            <g transform="translate(14 8)">${terminal(last ? [`$ ${last}`] : ['$ '], { w: 332, h: 46, size: 10.5, title: '', typing: false, cursor: !last })}</g>
            ${last ? flow('M120 60 C 120 80, 120 88, 120 100', { color: last.includes('-9') ? C.coral : C.sky, dur: .7, dots: 1 }) : ''}
            <g transform="translate(40 104)"><g class="pop">${proc('export', '4242', { c: st === 'gone' ? C.muted : C.sky, w: 160, state: st })}</g></g>
            ${st === 'gone' ? `<g transform="translate(186 96)"><g class="pop">${cross()}</g></g>` : ''}
            ${flow('M206 124 L 250 124', { color: st === 'run' ? C.sky : '#C3CAEA', dur: 1, dots: st === 'run' ? 2 : 1 })}
            <g transform="translate(262 98) scale(1.2)"><g class="pop">${fileArt}</g></g>
            ${tx(286, 186, file === 'saved' ? 'report.pdf' : 'report.tmp', { size: 11, color: C.ink2 })}
            ${tx(120, 174, st === 'gone' ? 'process ended' : mode === 'saves' ? 'handles SIGTERM' : 'ignores SIGTERM', { size: 11, color: C.muted })}`;
          ro.innerHTML = !last ? note('Send a signal with the buttons below')
            : last === 'kill 4242' && st === 'run' ? bad('It ignored SIGTERM and kept going') + note('Now try kill -9')
              : last === 'kill 4242' ? good('Got SIGTERM, saved the report, then exited')
                : file === 'half' ? good('Stopped at once') + bad('No chance to save: report left half-written')
                  : good('Stopped');
          el.querySelectorAll('[data-m]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.m === mode)));
          el.querySelectorAll('[data-s]').forEach((b) => { b.disabled = b.dataset.s !== 'again' && st === 'gone'; });
        });
        el.onclick = (e) => {
          const m = e.target.closest('[data-m]'), s = e.target.closest('[data-s]');
          if (m) { mode = m.dataset.m; st = 'run'; file = 'busy'; last = ''; }
          else if (s && s.dataset.s === 'again') { st = 'run'; file = 'busy'; last = ''; }
          else if (s && st !== 'gone') {
            if (s.dataset.s === 'term') { last = 'kill 4242'; if (mode === 'saves') { st = 'gone'; file = 'saved'; } }
            else { last = 'kill -9 4242'; st = 'gone'; file = 'half'; }
          } else return;
          paint();
        };
      },
    },
    {
      tag: 'Big idea',
      title: 'Jobs: front and back',
      body: `<p>End a command with <b>&amp;</b> and the shell runs it as a <b>[[background job|background-job]]</b>, printing its job number and PID. You get your prompt back at once.</p>
             <ul><li><code>jobs</code> lists them. <code>fg %1</code> brings job 1 to the front.</li>
             <li><b>Ctrl+Z</b> pauses the program in front. <code>bg</code> lets it carry on in the background.</li></ul>`,
      key: '& sends to the back. fg brings it to the front.',
      scene: () => svg(`
        ${at(12, 16, terminal(['$ sleep 300 &', ['[1] 5120', '#FFD98A'], '$ jobs', ['[1]+ Running  sleep 300 &', '#A9B2E6'], '$ fg %1', ['sleep 300', '#A9B2E6']], { w: 200, h: 138, size: 9.5, title: '', d: 0 }), { d: 0 })}
        ${at(226, 16, `<rect width="122" height="62" rx="14" fill="${C.sky2}" stroke="${C.sky}" stroke-width="1.6"/>`, { anim: 'fadein', d: .3 })}${tx(287, 34, 'FRONT', { size: 10, color: '#2448B8', weight: 800 })}
        ${tx(287, 50, 'gets the keyboard', { size: 9.5, color: C.ink2 })}${tx(287, 66, 'one at a time', { size: 9.5, color: C.ink2 })}
        ${at(226, 150, `<rect width="122" height="88" rx="14" fill="${C.lilac2}" stroke="${C.lilac}" stroke-width="1.6"/>`, { anim: 'fadein', d: .4 })}${tx(287, 168, 'BACK', { size: 10, color: '#5638C9', weight: 800 })}
        ${at(236, 178, proc('sleep', '5120', { c: C.lilac, w: 102 }), { d: .7 })}
        ${flow('M262 84 L 262 146', { color: C.lilac, dur: 1, dots: 1, delay: .9 })}${flow('M312 146 L 312 84', { color: C.sky, dur: 1, dots: 1, delay: 1.3 })}
        ${pill(244, 115, '&  bg', { bg: C.lilac, size: 10, d: 1 })}${pill(326, 115, 'fg', { bg: C.sky, size: 10, d: 1.2 })}
        ${at(20, 178, keycap('Ctrl', 42), { d: .9 })}${tx(68, 196, '+', { size: 13, color: C.muted })}${at(78, 178, keycap('Z'), { d: 1 })}${tx(118, 196, 'pause', { size: 11, anchor: 'start', color: C.ink2 })}
        ${at(20, 214, keycap('Ctrl', 42), { s: .8, d: 1.1 })}${tx(60, 228, '+', { size: 11, color: C.muted })}${at(68, 214, keycap('C'), { s: .8, d: 1.1 })}${tx(100, 228, 'interrupt (SIGINT)', { size: 10.5, anchor: 'start', color: C.ink2 })}
      `, { label: 'A terminal starts sleep in the background with &, lists it with jobs and brings it to the front with fg' }),
    },
    {
      tag: 'Careful',
      title: 'Check the PID before you kill',
      body: `<p>A wrong number can stop something important. Look it up first: <code>pgrep -l nano</code> prints the PID and name of every process called nano.</p>
             <p>Start with plain <code>kill</code>. Wait a moment. Use <code>kill -9</code> only if it is still there. You can only signal <b>your own</b> processes, unless you use <code>sudo</code>.</p>`,
      key: 'Look up, kill, wait, and only then kill -9.',
      scene: () => svg(`
        ${at(14, 14, terminal(['$ pgrep -l nano', ['3101 nano', '#5BE3B5'], '$ kill 3101'], { w: 200, h: 82, size: 10.5, title: '', cursor: false }), { d: 0 })}
        ${at(236, 20, `<g transform="scale(1.7)">${stopwatch(C.sky)}</g>`, { d: .4 })}${pill(290, 92, 'wait a moment', { bg: C.sky, size: 10, d: .6 })}
        ${[['1', 'pgrep -l name', 'find the PID', C.sky], ['2', 'kill PID', 'ask nicely', G], ['3', 'kill -9 PID', 'only if stuck', C.coral]].map(([n, t, l, c], i) => `
          ${card(14 + i * 113, 124, 106, 66, { title: t, lines: [l], d: .7 + i * .2, size: 11 })}
          ${pill(28 + i * 113, 124, n, { bg: c, size: 10, d: .8 + i * .2 })}`).join('')}
        ${at(108, 206, warn(), { d: 1.4 })}${tx(140, 224, 'kill -9 = no clean-up', { size: 11, anchor: 'start', color: '#B5321E' })}
      `, { label: 'Find the PID with pgrep, send kill, wait, and use kill -9 only as the last step' }),
    },
    {
      tag: 'Recap',
      title: 'Tickets, signals, jobs',
      body: `<ul><li>A running program is a <b>process</b> with a <b>PID</b>.</li><li><code>ps</code> lists, <code>top</code> watches live.</li>
             <li><code>kill</code> sends SIGTERM; <code>kill -9</code> sends SIGKILL.</li><li><code>&amp;</code>, <code>jobs</code>, <code>fg</code>, <code>bg</code> manage jobs.</li></ul>`,
      scene: () => svg(`${ground(232)}
        <rect x="18" y="22" width="324" height="8" rx="4" fill="${C.ink2}" class="fadein"/>
        ${[['2210', 'bash', C.mint], ['3101', 'nano', C.sky], ['4242', 'export', C.coral]].map(([n, it, c], i) => at(60 + i * 96, 28, ticket(n, it, c), { anim: 'rise', d: .1 + i * .15 })).join('')}
        ${at(118, 34, check(), { s: .8, d: .9 })}${at(310, 34, cross(), { s: .8, d: 1 })}
        ${at(140, 140, nimbus({ mood: 'happy' }), { s: 1, anim: 'float', d: .8 })}
        ${pill(90, 210, 'PID', { bg: C.sky, d: 1 })}${pill(180, 210, 'signal', { bg: C.coral, d: 1.1 })}${pill(270, 210, 'job', { bg: C.lilac, d: 1.2 })}
      `, { label: 'Recap: process tickets with PIDs on a rail, one finished and one stopped' }),
    },
  ],
  quiz: [
    { q: 'You ran kill 4242, waited, and the program is still running. What is a sensible next step?', options: ['kill -9 4242', 'Restart the whole computer', 'Delete the program file', 'Run ps until it stops'], answer: 0, why: 'The program may be ignoring SIGTERM. SIGKILL cannot be caught or ignored, so it ends the process. That is why it is the last resort, not the first.' },
    { q: 'You start the same program twice. What do you get?', options: ['One process with two names', 'Two processes, each with its own PID', 'An error', 'Two programs with the same PID'], answer: 1, why: 'Each run creates a new [[process]], and each process gets its own unique [[PID|pid]].' },
    { q: 'Why try plain kill before kill -9?', options: ['kill -9 is slower', 'kill only works for root', 'SIGTERM lets the program save and clean up first', 'There is no difference'], answer: 2, why: 'A program can catch SIGTERM and tidy up. SIGKILL ends it at once, which can leave files half-written.' },
    { q: 'You want to start a long download and keep using the same terminal. What do you add?', options: ['Press Ctrl+C', 'Add -9', 'Run it with sudo', 'Put & at the end of the command'], answer: 3, why: '<code>&amp;</code> runs it as a [[background job|background-job]]. Ctrl+Z and then <code>bg</code> also works if it is already running.' },
  ],
  recap: 'Every running program is a <b>process</b> with a <b>PID</b>. See them with <b>ps</b> and <b>top</b>, stop them with <b>kill</b> (SIGTERM) and only if needed <b>kill -9</b> (SIGKILL), and use <b>&amp;</b>, <b>jobs</b>, <b>fg</b> and <b>bg</b> for background jobs.',
  sources: [
    { label: 'man7.org: signal(7), standard signals and their actions', url: 'https://man7.org/linux/man-pages/man7/signal.7.html' },
    { label: 'man7.org: kill(1)', url: 'https://man7.org/linux/man-pages/man1/kill.1.html' },
    { label: 'man7.org: ps(1) and top(1)', url: 'https://man7.org/linux/man-pages/man1/ps.1.html' },
    { label: 'man7.org: pgrep(1)', url: 'https://man7.org/linux/man-pages/man1/pgrep.1.html' },
    { label: 'GNU Bash manual page (man7.org): JOB CONTROL', url: 'https://man7.org/linux/man-pages/man1/bash.1.html' },
  ],
};
