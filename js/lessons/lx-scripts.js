import { svg, at, C, esc, person, flow, pill, txt, nimbus, ground, check, cross, gear } from '../art.js';
import { terminal, robot, core } from '../art2.js';
import { tx, widget, good, bad, note } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';

/** A script file as a recipe card: coloured header with the file name, numbered mono lines. ~w x (34 + n*lh). */
const file = (name, lines, { w = 150, size = 10, accent = C.sky, nums = true } = {}) => {
  const lh = size + 7, h = 30 + lines.length * lh, gx = nums ? 26 : 12;
  return `<rect x="3" y="6" width="${w}" height="${h}" rx="12" fill="#33408F" opacity=".08" data-flat=""/>
    <rect width="${w}" height="${h}" rx="12" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>
    <path d="M0 12 a12 12 0 0 1 12 -12 h${w - 24} a12 12 0 0 1 12 12 v8 h-${w}z" fill="${accent}"/>
    <text x="12" y="14.5" font-size="9.5" font-weight="800" fill="#fff" ${MONO}>${esc(name)}</text>
    ${nums ? `<rect x="0" y="20" width="20" height="${h - 20}" fill="${C.sky2}" opacity=".7" data-flat=""/>` : ''}
    ${lines.map((l, i) => {
      const [s, c] = Array.isArray(l) ? l : [l, C.ink];
      return `${nums ? `<text x="10" y="${36 + i * lh}" text-anchor="middle" font-size="9.5" font-weight="700" fill="${C.muted}" ${MONO}>${i + 1}</text>` : ''}<text x="${gx}" y="${36 + i * lh}" font-size="${size}" font-weight="700" fill="${c}" ${MONO}>${esc(s)}</text>`;
    }).join('')}`;
};

/** A labelled glass jar holding a value: a shell variable. ~84 x 96. */
const jar = (label, value, c = C.lilac) => `
  <ellipse cx="42" cy="96" rx="40" ry="6" fill="#33408F" opacity=".1" data-flat=""/>
  <rect x="14" y="0" width="56" height="14" rx="5" fill="${c}"/>
  <path d="M10 18 h64 a6 6 0 0 1 6 6 v58 a12 12 0 0 1 -12 12 h-52 a12 12 0 0 1 -12 -12 v-58 a6 6 0 0 1 6 -6z" fill="${C.lilac2}" stroke="${c}" stroke-width="2"/>
  <path d="M14 30 v44" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>
  <rect x="16" y="24" width="52" height="18" rx="6" fill="#fff" stroke="${c}" stroke-width="1.4"/>
  <text x="42" y="37" text-anchor="middle" font-size="10.5" font-weight="800" fill="${C.ink}" ${MONO}>${esc(label)}</text>
  <g class="pop" style="--d:.9s"><rect x="18" y="54" width="48" height="24" rx="8" fill="${c}"/><text x="42" y="70" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" font-family="DM Sans, sans-serif">${esc(value)}</text></g>`;

const SCRIPT = ['#!/bin/bash', 'echo "Hello, $1! You are $2."'];

export default {
  id: 'lx-scripts',
  title: 'Your first shell script',
  steps: [
    {
      tag: 'Story',
      title: 'Write the recipe once',
      body: `<p>Every evening you type the same three commands to back up your notes. A cook doesn’t relearn a dish every night: they follow a <b>recipe card</b>.</p>
             <p>A <b>[[shell script|shell-script]]</b> is a recipe card for the terminal: a text file of commands. You write it once, then run the whole thing with one short command.</p>`,
      key: 'A script is a saved list of commands you can run again and again.',
      scene: () => svg(`${ground()}
        ${at(16, 150, person({ color: C.sun }), { s: 1.45 })}
        ${at(66, 34, file('backup.sh', ['mkdir -p backup', 'cp *.txt backup/', 'ls backup'], { w: 134, size: 9.5, accent: C.sun }), { anim: 'rise', d: .2 })}
        ${pill(133, 22, 'the recipe card', { bg: C.ink, size: 10, d: .4 })}
        ${flow('M202 74 C 210 74, 206 84, 214 84', { color: C.sun, dur: .9, dots: 1, delay: .9 })}
        ${at(214, 46, terminal(['$ ./backup.sh', ['notes.txt  todo.txt', '#8FF0C8']], { w: 136, h: 84, size: 9.5, title: '', d: 1 }), { anim: 'rise', d: .7 })}
        ${pill(282, 150, 'one command runs it all', { bg: C.mint, size: 10, d: 1.5 })}
        ${at(258, 172, nimbus({ mood: 'wink' }), { s: .62, anim: 'float', d: 1.6 })}
      `, { label: 'A person holds a recipe card called backup.sh; one command runs all of its steps in the terminal' }),
    },
    {
      tag: 'Big idea',
      title: 'A script is a text file of commands',
      body: `<p>Make a file called <code>hello.sh</code> (with nano or any editor) and put commands in it, one per line. The shell runs them <b>from top to bottom</b>, just as if you had typed them.</p>
             <p>The <code>.sh</code> ending is only a reminder for people. Linux doesn’t need it.</p>`,
      key: 'The shell reads the file line by line, top to bottom.',
      scene: () => svg(`
        ${at(14, 30, file('hello.sh', ['#!/bin/bash', 'echo "Hello!"', 'pwd', 'whoami'], { w: 148, size: 10.5 }), { anim: 'rise' })}
        ${[0, 1, 2].map((i) => `${flow(`M166 ${84 + i * 17.5} C 186 ${84 + i * 17.5}, 186 ${90 + i * 17}, 204 ${90 + i * 17}`, { color: [C.sky, C.mint, C.lilac][i], dur: 1.2, dots: 1, delay: .6 + i * .35, r: 3.5 })}`).join('')}
        ${at(206, 30, terminal(['$ ./hello.sh', ['Hello!', '#8FF0C8'], ['/home/asha', '#8FF0C8'], ['asha', '#8FF0C8']], { w: 142, h: 112, size: 10.5, d: .5 }), { anim: 'rise', d: .3 })}
        ${txt(88, 172, 'what you wrote', { size: 11, color: C.muted, d: .4 })}${txt(277, 172, 'what the shell did', { size: 11, color: C.muted, d: .8 })}
        ${pill(180, 214, 'top to bottom, one line at a time', { bg: C.sky, size: 11, d: 1.4 })}
      `, { label: 'The file hello.sh holds four lines; the terminal shows the output of each command in order' }),
    },
    {
      tag: 'Big idea',
      title: 'The first line picks the reader',
      body: `<p>The first line, <code>#!/bin/bash</code>, is called the <b>[[shebang]]</b>. The <code>#!</code> says “the rest of this line names the program that should read this file”.</p>
             <p>Here that program is <b>Bash</b>, at <code>/bin/bash</code>. You will also see <code>#!/usr/bin/env bash</code>, which looks Bash up in your <code>PATH</code> instead of a fixed place.</p>`,
      key: '#! on line 1 names the program that runs the script.',
      scene: () => svg(`
        <g class="rise" style="--d:0s"><rect x="20" y="30" width="320" height="64" rx="16" fill="${C.ink}"/>
        <text x="180" y="73" text-anchor="middle" font-size="30" font-weight="800" ${MONO}><tspan fill="${C.sun}">#!</tspan><tspan fill="#DCE2FF">/bin/bash</tspan></text></g>
        ${pill(96, 118, 'shebang', { bg: C.sun, fg: C.ink, size: 11, d: .5 })}
        <path d="M96 106 V96" stroke="${C.sun}" stroke-width="2.4" stroke-linecap="round" class="fadein" style="--d:.5s"/>
        ${pill(232, 118, 'which program reads the file', { bg: C.sky, size: 10.5, d: .7 })}
        <path d="M232 106 V96" stroke="${C.sky}" stroke-width="2.4" stroke-linecap="round" class="fadein" style="--d:.7s"/>
        ${flow('M232 132 C 232 160, 200 172, 192 182', { color: C.sky, dur: 1, dots: 1, delay: 1 })}
        ${at(150, 156, core(C.sky), { s: 1.05, d: 1 })}${txt(182, 238, 'bash reads lines 2, 3, 4…', { size: 11, color: C.ink2, d: 1.3 })}
        ${at(40, 160, file('hello.sh', ['#!/bin/bash', 'echo …'], { w: 92, size: 9.5, nums: false }), { s: .95, anim: 'rise', d: .9 })}
      `, { label: 'Close-up of the first line #!/bin/bash: the #! is the shebang and /bin/bash is the program that reads the file' }),
    },
    {
      tag: 'Fact',
      title: 'chmod +x, then ./',
      body: `<p>A new file isn’t allowed to run yet. Turn on its <b>execute</b> permission once with <code>chmod +x hello.sh</code>.</p>
             <p>Then run it with <code>./hello.sh</code>. The <code>./</code> means “the file in this folder”. Without a slash, the shell only looks in the folders listed in <code>PATH</code>.</p>
             <p><code>bash hello.sh</code> also works, even without <code>+x</code>.</p>`,
      key: 'chmod +x once, then ./name.sh to run it.',
      scene: () => svg(`
        ${at(14, 14, terminal(['$ ./hello.sh', ['bash: ./hello.sh: Permission denied', '#FF9C8A'], '$ chmod +x hello.sh', '$ ./hello.sh', ['Hello!', '#8FF0C8']], { w: 332, h: 126, size: 10.5 }), { anim: 'rise' })}
        <g class="rise" style="--d:.8s"><rect x="22" y="164" width="130" height="62" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>
          ${tx(87, 184, 'before', { size: 10, color: C.muted })}<text x="87" y="211" text-anchor="middle" font-size="14" font-weight="800" ${MONO}><tspan fill="${C.ink}">rw-</tspan><tspan fill="${C.muted}">r--r--</tspan></text></g>
        ${flow('M160 195 L 200 195', { color: C.mint, dur: .8, dots: 1, delay: 1.2 })}
        <g class="rise" style="--d:1.1s"><rect x="208" y="164" width="130" height="62" rx="14" fill="${C.mint2}" stroke="${C.mint}" stroke-width="1.6"/>
          ${tx(273, 184, 'after chmod +x', { size: 10, color: '#0B6B54' })}<text x="273" y="211" text-anchor="middle" font-size="14" font-weight="800" ${MONO}><tspan fill="${C.ink}">rw</tspan><tspan fill="#0B8F6E">x</tspan><tspan fill="${C.muted}">r-</tspan><tspan fill="#0B8F6E">x</tspan><tspan fill="${C.muted}">r-</tspan><tspan fill="#0B8F6E">x</tspan></text></g>
        ${at(326, 152, check(), { d: 1.5 })}
      `, { label: 'Running the script first says Permission denied; after chmod +x the permissions gain x and the script prints Hello!' }),
    },
    {
      tag: 'Big idea',
      title: 'Variables: labelled jars',
      body: `<p>A <b>[[variable|shell-variable]]</b> is a labelled jar that holds a value. Fill it with <code>name="Asha"</code>, with <b>no spaces</b> around the <code>=</code>.</p>
             <p>To use what’s inside, put a <code>$</code> in front: <code>echo "Hi, $name"</code> prints <code>Hi, Asha</code>. Change the jar once and every line that uses it changes too.</p>`,
      key: 'name=value fills the jar; $name pours it out.',
      scene: () => svg(`
        ${at(14, 22, file('hi.sh', ['#!/bin/bash', 'name="Asha"', 'echo "Hi, $name"'], { w: 170, size: 10.5, accent: C.lilac }), { anim: 'rise' })}
        ${flow('M150 70 C 190 70, 200 60, 226 60', { color: C.lilac, dur: 1, dots: 1, delay: .5 })}
        ${pill(190, 44, 'fill', { bg: C.lilac, size: 10, d: .6 })}
        ${at(234, 22, jar('name', 'Asha'), { d: .4 })}
        ${flow('M270 128 C 270 160, 230 176, 196 180', { color: C.mint, dur: 1, dots: 1, delay: 1.2 })}
        ${pill(296, 150, '$name', { bg: C.mint, size: 10.5, d: 1.2 })}
        ${at(14, 146, terminal(['$ ./hi.sh', ['Hi, Asha', '#8FF0C8']], { w: 180, h: 78, size: 10.5, d: 1.4 }), { anim: 'rise', d: 1.1 })}
      `, { label: 'The line name="Asha" fills a jar labelled name; $name pours the value out so the script prints Hi, Asha' }),
    },
    {
      tag: 'Try it',
      title: 'Arguments: $1, $2…',
      body: `<p>Words you type after the script’s name are its <b>[[arguments|argument]]</b>. Inside, <code>$1</code> is the first, <code>$2</code> the second, and <code>$#</code> counts them.</p>
             <p>This is <code>greet.sh</code>:</p><p><code>echo "Hello, $1! You are $2."</code></p><p>Try each way of running it.</p>`,
      key: 'Spaces split arguments. Quotes keep words together.',
      mount(el) {
        const runs = [
          ['./greet.sh Asha 15', ['Asha', '15']],
          ['./greet.sh Ravi', ['Ravi']],
          ['./greet.sh Asha Rao 15', ['Asha', 'Rao', '15']],
          ['./greet.sh "Asha Rao" 15', ['Asha Rao', '15']],
        ];
        let k = 0;
        const paint = widget(el, {
          view: '0 0 360 222', label: 'The words after greet.sh fill the slots $1, $2 and $#, and change what the script prints',
          controls: `<div class="w-row">${runs.map((r, i) => `<button class="w-pill" data-i="${i}" style="font-family:ui-monospace,Menlo,monospace;font-size:12px">${esc(r[0].replace('./greet.sh ', ''))}</button>`).join('')}</div>`,
        }, (sv, ro) => {
          const [cmd, args] = runs[k];
          const v1 = args[0] ?? '', v2 = args[1] ?? '';
          const out = `Hello, ${v1}! You are ${v2}.`;
          const slots = [['$0', './greet.sh', C.muted], ['$1', v1, C.sky], ['$2', v2, C.coral], ['$#', String(args.length), C.lilac]];
          sv.innerHTML = `<rect x="8" y="6" width="344" height="40" rx="12" fill="${C.ink}"/>
            <text x="22" y="31" font-size="12.5" font-weight="800" fill="#5BE3B5" ${MONO}>$</text><text x="38" y="31" font-size="12.5" font-weight="700" fill="#F4F6FF" ${MONO}>${esc(cmd)}</text>
            ${slots.map(([n, v, c], i) => { const x = 8 + i * 88; return `<g class="pop" style="--d:${i * 0.08}s"><rect x="${x}" y="60" width="80" height="70" rx="14" fill="#fff" stroke="${c}" stroke-width="2"/>
              <rect x="${x}" y="60" width="80" height="24" rx="12" fill="${c}"/><rect x="${x}" y="72" width="80" height="12" fill="${c}"/>
              <text x="${x + 40}" y="77" text-anchor="middle" font-size="12" font-weight="800" fill="#fff" ${MONO}>${n}</text>
              ${v ? tx(x + 40, 113, v, { size: v.length > 9 ? 10.5 : 13, color: C.ink, weight: 800 }) : tx(x + 40, 113, '(empty)', { size: 11, color: C.muted, weight: 600 })}</g>`; }).join('')}
            <rect x="8" y="148" width="344" height="62" rx="14" fill="${C.ink}"/>
            ${tx(22, 168, 'output', { size: 10.5, color: '#A9B2E6', anchor: 'start' })}
            <text x="22" y="194" font-size="12.5" font-weight="700" fill="#8FF0C8" ${MONO}>${esc(out)}</text>`;
          ro.innerHTML = k === 0 ? good('Two words, two arguments: $1 and $2')
            : k === 1 ? bad('No second word, so $2 is empty') + note('Check $# before trusting $2')
              : k === 2 ? bad('A space splits “Asha Rao” into two arguments')
                : good('Quotes keep “Asha Rao” together as $1');
          el.querySelectorAll('[data-i]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.i === k)));
        });
        el.onclick = (e) => { const b = e.target.closest('[data-i]'); if (b) { k = +b.dataset.i; paint(); } };
      },
    },
    {
      tag: 'Careful',
      title: 'Spaces and quotes matter',
      body: `<ul><li><code>name = "Asha"</code> with spaces doesn’t fill a jar. Bash tries to run a command called <code>name</code> and fails.</li>
             <li>Wrap variables in double quotes: <code>rm "$file"</code>. If <code>file</code> holds <code>my notes.txt</code>, a bare <code>rm $file</code> would try to delete two files, <code>my</code> and <code>notes.txt</code>.</li></ul>`,
      key: 'No spaces around =. Always "$quote" your variables.',
      scene: () => svg(`
        ${at(14, 14, terminal(['$ name = "Asha"', ['bash: name: command not found', '#FF9C8A']], { w: 270, h: 74, size: 10.5 }), { anim: 'rise' })}
        ${at(298, 34, cross(), { s: 1.4, d: .8 })}
        ${at(14, 100, terminal(['$ name="Asha"', '$ echo "Hi, $name"', ['Hi, Asha', '#8FF0C8']], { w: 270, h: 90, size: 10.5, d: .6 }), { anim: 'rise', d: .5 })}
        ${at(298, 128, check(), { s: 1.4, d: 1.4 })}
        ${pill(180, 222, 'spaces around = break it', { bg: C.coral, size: 11, d: 1.6 })}
      `, { label: 'With spaces around the equals sign bash says command not found; without spaces the variable works' }),
    },
    {
      tag: 'Recap',
      title: 'Your recipe, ready to run',
      body: `<ul><li>A script is a text file of commands, run top to bottom.</li><li>Line 1: the <b>shebang</b>, <code>#!/bin/bash</code>.</li><li><code>chmod +x</code> once, then <code>./script.sh</code>.</li><li><code>name=value</code> and <code>"$name"</code>; arguments arrive as <code>$1</code>, <code>$2</code>.</li></ul>`,
      scene: () => svg(`${ground()}
        ${at(22, 40, file('greet.sh', SCRIPT, { w: 232, size: 10.5, accent: C.mint }), { anim: 'rise' })}
        ${at(268, 26, nimbus({ mood: 'happy' }), { s: .9, anim: 'float', d: .6 })}
        ${at(58, 150, robot({ color: C.sky }), { s: 1.05, d: .5 })}${at(116, 168, gear(C.mint), { s: .9, d: .7 })}
        ${flow('M120 120 C 140 150, 160 156, 196 160', { color: C.mint, dur: 1.1, dots: 1, delay: 1 })}
        ${pill(268, 166, 'Hello, Asha! You are 15.', { bg: C.ink, size: 10.5, d: 1.2 })}
      `, { label: 'Recap: the finished greet.sh script, a robot running it, and its greeting' }),
    },
  ],
  quiz: [
    { q: 'You made deploy.sh and typed ./deploy.sh. The shell says “Permission denied”. What fixes it?', options: ['sudo rm deploy.sh', 'chmod +x deploy.sh', 'Rename it to deploy.txt', 'Add a blank first line'], answer: 1, why: 'A new file has no execute permission. <code>chmod +x</code> turns it on. (<code>bash deploy.sh</code> would also work.)' },
    { q: 'What does the first line #!/bin/bash do?', options: ['It’s a comment that nothing reads', 'It deletes old scripts', 'It names the program that should run the file', 'It makes the file secret'], answer: 2, why: 'The [[shebang]] tells the system which program reads the rest of the file: here, Bash.' },
    { q: 'A script says echo "Hi, $1". You run ./hi.sh Mary Jane. What prints?', options: ['Hi, Mary', 'Hi, Mary Jane', 'Hi, $1', 'An error'], answer: 0, why: 'The space splits the words, so <code>$1</code> is Mary and <code>$2</code> is Jane. Use <code>"Mary Jane"</code> to keep them together.' },
    { q: 'Which line correctly stores the value 5 in a variable called count?', options: ['count = 5', '$count=5', 'count=5', 'set count to 5'], answer: 2, why: 'No spaces around <code>=</code>, and no <code>$</code> when filling. The <code>$</code> is for reading the value.' },
  ],
  recap: 'A <b>shell script</b> is a file of commands. Start it with the <b>shebang</b> <code>#!/bin/bash</code>, make it runnable with <b>chmod +x</b>, store values in <b>variables</b> and read <b>arguments</b> as <code>$1</code>, <code>$2</code>.',
  sources: [
    { label: 'GNU Bash manual: Shell Scripts (#! and running scripts)', url: 'https://www.gnu.org/software/bash/manual/html_node/Shell-Scripts.html' },
    { label: 'Bash man page: parameters, positional parameters and quoting', url: 'https://manpages.debian.org/bookworm/bash/bash.1.en.html' },
    { label: 'man7.org: chmod(1)', url: 'https://man7.org/linux/man-pages/man1/chmod.1.html' },
  ],
};
