import { svg, at, C, esc, person, server, check, cross, flow, pill, txt, bubble, nimbus, bigCloud, panel, gear } from '../art.js';
import { terminal, container, robot, doc } from '../art2.js';
import { tx, widget, good, bad, note } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';

// Real values from Docker’s “Run your first container” guide (IDs differ on every machine).
const ID = '0a62710da0f971131bdcef8ddf7053910d5c92043ad051e39889208c819c395e';
const SHORT = ID.slice(0, 12);
const LOGS = ['Using sqlite database at /etc/todos/todo.db', 'Listening on port 3000'];
const RM_ERR = 'Error response from daemon: cannot remove container "todo": container is running: stop the container before removing or force remove';

/** Split text into lines of at most w characters (on spaces when possible). */
const wrap = (s, w = 53) => {
  const out = [];
  let rest = s;
  while (rest.length > w) {
    let cut = rest.lastIndexOf(' ', w);
    if (cut < w * 0.5) cut = w;
    out.push(rest.slice(0, cut));
    rest = rest.slice(cut).trimStart();
  }
  out.push(rest);
  return out;
};

/** docker ps output with three of its columns: CONTAINER ID, STATUS, NAMES. */
const psTable = (rows) => {
  const sw = Math.max(6, ...rows.map((r) => r[1].length));
  const line = (a, b, c) => `${a.padEnd(12)}  ${b.padEnd(sw)}  ${c}`;
  return ['# shortened: 3 of its 7 columns', line('CONTAINER ID', 'STATUS', 'NAMES'), ...rows.map((r) => line(SHORT, r[1], 'todo'))];
};

/** A numbered step badge. */
const num = (n, color) => `<circle cx="11" cy="11" r="11" fill="${color}"/><text x="11" y="15.5" text-anchor="middle" font-size="12" font-weight="800" fill="#fff" font-family="DM Sans, sans-serif">${n}</text>`;

/** Lifecycle state bubble. */
const state = (x, y, label, color, d) => `<g class="pop" style="--d:${d}s"><rect x="${x - 50}" y="${y - 20}" width="100" height="40" rx="20" fill="${color}"/>
  <path d="M${x - 38} ${y - 18} H${x + 38}" stroke="#fff" stroke-opacity=".45" stroke-width="1.3" stroke-linecap="round"/>
  <text x="${x}" y="${y + 5}" text-anchor="middle" font-size="12.5" font-weight="800" fill="#fff" font-family="DM Sans, sans-serif">${esc(label)}</text></g>`;

const CMDS = [
  ['run', 'run -d', 'docker run -d --name todo todo-app'],
  ['ps', 'ps', 'docker ps'],
  ['psa', 'ps -a', 'docker ps -a'],
  ['logs', 'logs', 'docker logs todo'],
  ['stop', 'stop', 'docker stop todo'],
  ['start', 'start', 'docker start todo'],
  ['rm', 'rm', 'docker rm todo'],
];

export default {
  id: 'ct-run',
  title: 'docker run: your first container',
  steps: [
    {
      tag: 'Story',
      title: 'You order, the kitchen cooks',
      body: `<p>In a restaurant you don’t cook. You tell the waiter your order, the waiter takes it to the kitchen, and the kitchen does the work.</p>
             <p>Docker works the same way. The <code>docker</code> command you type is the <b>client</b>: the waiter. A background program called the <b>[[Docker daemon|docker-daemon]]</b> is the kitchen: a program that keeps running in the background, downloads images and runs containers.</p>`,
      key: 'You type to the client. The daemon does the work.',
      scene: () => svg(`
        ${panel(10, 150, 340, 96, { fill: '#FFFFFF', r: 18, d: 0 })}
        ${at(26, 92, person({ color: C.coral }), { s: 1.2, d: .1 })}
        ${bubble(14, 30, ['hello-world,', 'please'], { w: 92, d: .3 })}
        ${at(138, 82, robot({ color: C.sky }), { s: 1.05, d: .4 })}
        ${at(162, 150, doc({ lines: 3, accent: C.coral }), { s: .55, anim: 'float', d: .6 })}
        ${flow('M70 132 L 128 132', { color: C.coral, dur: 1, dots: 1, delay: .7, r: 3.4 })}
        ${flow('M196 132 L 254 132', { color: C.sky, dur: 1, dots: 1, delay: 1, r: 3.4 })}
        ${at(262, 70, server({ led: C.mint }), { s: 1.3, d: .5 })}
        ${at(300, 48, gear(C.lilac), { s: .9, d: .8 })}
        ${txt(54, 196, 'you', { size: 12, color: C.ink, d: .5 })}${txt(54, 214, 'type a command', { size: 10, color: C.muted, d: .6 })}
        ${txt(162, 196, 'docker client', { size: 12, color: '#2448B8', d: .7 })}${txt(162, 214, 'the waiter', { size: 10, color: C.muted, d: .8 })}
        ${txt(292, 196, 'Docker daemon', { size: 12, color: '#5638C9', d: .9 })}${txt(292, 214, 'the kitchen', { size: 10, color: C.muted, d: 1 })}
      `, { label: 'You order hello-world; the docker client, drawn as a waiter robot, carries the order to the Docker daemon, a server that does the work' }),
    },
    {
      tag: 'Big idea',
      title: 'docker run hello-world',
      body: `<p>Type <code>docker run hello-world</code>. Docker’s own reply lists what happened:</p>
             <ul><li><b>1.</b> The client contacted the daemon.</li><li><b>2.</b> The daemon pulled (downloaded) the <code>hello-world</code> image from <b>Docker Hub</b>, a public image library.</li><li><b>3.</b> It created a new container from that image.</li><li><b>4.</b> It sent the program’s output back to your terminal.</li></ul>`,
      key: 'Contact, pull, create, show.',
      scene: () => svg(`
        ${at(14, 30, terminal(['$ docker run', '  hello-world'], { w: 104, h: 74, size: 10, cursor: false, title: '' }), { d: .1 })}
        ${at(150, 34, server({ led: C.mint }), { s: 1, d: .2 })}${txt(172, 116, 'daemon', { size: 11, color: '#5638C9', d: .3 })}
        ${at(232, 8, bigCloud(), { s: .74, d: .3 })}${txt(288, 92, 'Docker Hub', { size: 11, color: '#2448B8', d: .4 })}
        ${flow('M120 60 L 146 60', { color: C.sky, dur: .9, dots: 1, delay: .5, r: 3.4 })}${at(122, 30, num(1, C.sky), { d: .5 })}
        ${flow('M246 70 C 226 70, 222 66, 200 66', { color: C.lilac, dur: .9, dots: 1, delay: .8, r: 3.4 })}${at(212, 36, num(2, C.lilac), { d: .8 })}
        ${flow('M172 122 L 172 150', { color: C.mint, dur: .9, dots: 1, delay: 1.1, r: 3.4 })}${at(180, 124, num(3, '#12997B'), { d: 1.1 })}
        ${at(126, 154, container({ color: C.mint, label: 'hello-world', w: 92 }), { d: 1.2 })}
        ${flow('M124 172 C 80 172, 66 150, 66 110', { color: C.coral, dur: 1, dots: 1, delay: 1.4, r: 3.4 })}${at(70, 140, num(4, C.coral), { d: 1.4 })}
        ${pill(66, 214, 'Hello from Docker!', { bg: C.ink, size: 10.5, d: 1.6 })}
        ${txt(270, 172, 'a new container', { size: 10.5, color: C.muted, anchor: 'middle', d: 1.3 })}
      `, { label: 'Four numbered steps: the terminal contacts the daemon, the daemon pulls the hello-world image from Docker Hub, creates a container, and its output returns to the terminal' }),
    },
    {
      tag: 'Fact',
      title: 'It prints, then it stops',
      body: `<p>The reply starts like this. The <code>hello-world</code> image holds one tiny program that prints this text and ends.</p>
             <p>A container stops when its <b>main process</b> ends. So this container exits as soon as the message is printed. Web apps keep running, because their main process keeps running.</p>`,
      key: 'When the main program ends, the container stops.',
      scene: () => svg(`
        ${at(12, 12, terminal(['$ docker run hello-world', '', ['Hello from Docker!', '#5BE3B5'], 'This message shows that your installation', 'appears to be working correctly.', '', ['To generate this message, Docker took the', '#A9B2E6'], ['following steps:', '#A9B2E6']], { w: 336, h: 170, size: 10.5, cursor: false, title: 'terminal · first lines only' }), { anim: 'rise' })}
        ${at(40, 200, container({ color: C.mint, label: 'hello-world', w: 96 }), { d: 1.8 })}
        ${flow('M144 217 L 198 217', { color: C.muted, dur: 1, dots: 1, delay: 2, r: 3 })}
        ${state(258, 217, 'exited', C.steel3, 2.1)}
      `, { label: 'Terminal: docker run hello-world prints Hello from Docker! This message shows that your installation appears to be working correctly. Then the hello-world container exits' }),
    },
    {
      tag: 'Big idea',
      title: 'Run in the background, with a name',
      body: `<p>Docker’s guide uses a small to-do app image called <code>todo-app</code> (you’ll write one like it in the Dockerfile lesson).</p>
             <p><code>-d</code> (detached) runs the container in the <b>background</b> and prints its ID, so you get your terminal back. <code>--name todo</code> gives it a name to use in later commands. Without one, Docker makes a name up.</p>`,
      key: '-d: background. --name: a name you choose.',
      scene: () => svg(`
        ${at(12, 14, terminal(['$ docker run -d --name todo todo-app', ['0a62710da0f971131bdcef8ddf7053910d5c92043ad0', '#A9B2E6'], ['51e39889208c819c395e', '#A9B2E6']], { w: 336, h: 92, size: 10.5 }), { anim: 'rise' })}
        ${[['-d', 'in the background', C.sky, 64], ['--name todo', 'call it “todo”', C.lilac, 180], ['todo-app', 'the image', '#12997B', 296]].map(([a, b, col, x], i) => `
          <path d="M${x} 112 V 130" stroke="${col}" stroke-width="2" stroke-linecap="round" class="fadein" style="--d:${(1 + i * .2).toFixed(2)}s"/>
          ${pill(x, 146, a, { bg: col, size: 11.5, d: 1 + i * .2 })}
          ${txt(x, 180, b, { size: 10.5, color: C.ink2, d: 1.1 + i * .2 })}`).join('')}
        ${at(126, 196, container({ color: C.sky, label: 'todo', w: 108 }), { d: 1.7 })}
        ${pill(300, 214, 'running', { bg: '#12997B', size: 10.5, d: 1.9 })}
      `, { label: 'Terminal: docker run -d --name todo todo-app prints a long container ID. Labels: -d means in the background, --name todo names it, todo-app is the image' }),
    },
    {
      tag: 'Big idea',
      title: 'docker ps and docker logs',
      body: `<p><code>docker ps</code> lists the containers that are <b>running</b>: their ID, image, status and name, among other things.</p>
             <p><code>docker logs todo</code> shows what the app inside has printed. Here the app says it is listening for visitors on port 3000.</p>`,
      key: 'ps: what’s running. logs: what it said.',
      scene: () => svg(`
        ${panel(12, 12, 336, 104, { fill: '#FFFFFF', r: 16, d: 0 })}
        ${tx(28, 34, 'docker ps, shortened: 4 of its 7 columns', { size: 10.5, anchor: 'start', color: C.muted })}
        ${[['CONTAINER ID', SHORT, 28], ['IMAGE', 'todo-app', 134], ['STATUS', 'Up 3 seconds', 210], ['NAMES', 'todo', 310]].map(([h, v, x], i) => `
          <text x="${x}" y="62" font-size="10" font-weight="800" fill="${C.muted}" ${MONO} class="fadein" style="--d:${(.2 + i * .1).toFixed(2)}s">${h}</text>
          <text x="${x}" y="90" font-size="10.5" font-weight="700" fill="${[C.ink, '#2448B8', '#0B7A60', '#5638C9'][i]}" ${MONO} class="fadein" style="--d:${(.3 + i * .1).toFixed(2)}s">${esc(v)}</text>`).join('')}
        <path d="M26 72 H334" stroke="#E2E5F6" stroke-width="1.4"/>
        ${at(12, 128, terminal(['$ docker logs todo', ['Using sqlite database at /etc/todos/todo.db', '#DCE2FF'], ['Listening on port 3000', '#5BE3B5']], { w: 336, h: 84, size: 10.5, d: .6 }), { anim: 'rise', d: .5 })}
        ${pill(180, 236, 'the app’s own messages', { bg: C.ink, size: 10.5, d: 1.8 })}
      `, { label: 'docker ps shows container ID, image todo-app, status Up 3 seconds and name todo. docker logs todo shows: Using sqlite database at /etc/todos/todo.db, Listening on port 3000' }),
    },
    {
      tag: 'Try it',
      title: 'Drive a container',
      body: `<p>A practice terminal. Tap the commands in any order and watch the container’s state. The replies are copied from Docker’s own guide (on your machine the IDs differ).</p>`,
      key: 'run, ps, logs, stop, start, rm: the whole life of a container.',
      mount(el) {
        let st = 'none', lines = [];
        const say = (cmd, out, err = false) => { lines.push([`$ ${cmd}`, 0], ...out.map((l) => [l, err])); lines = lines.slice(-10); };
        const paint = widget(el, {
          view: '0 0 360 204', label: 'Practice terminal for docker run, ps, logs, stop, start and rm, with the container’s state',
          controls: `<div class="w-row">${CMDS.map(([k, l]) => `<button class="w-pill" data-k="${k}" style="font-family:ui-monospace,Menlo,monospace;font-size:12.5px;padding:7px 10px">${l}</button>`).join('')}</div>`,
        }, (sv) => {
          const badge = { none: ['no container', '#565F9E'], running: ['todo: running', '#12997B'], exited: ['todo: stopped', '#B5321E'] }[st];
          let o = `<rect width="360" height="204" rx="14" fill="#161A36"/><path d="M0 14 a14 14 0 0 1 14 -14 h332 a14 14 0 0 1 14 14 v12 h-360z" fill="#2B3160"/>
            <circle cx="15" cy="13" r="4" fill="#FF6F59"/><circle cx="29" cy="13" r="4" fill="#FFC23D"/><circle cx="43" cy="13" r="4" fill="#1FBF9A"/>
            <rect x="${348 - badge[0].length * 6.4 - 16}" y="4" width="${badge[0].length * 6.4 + 16}" height="18" rx="9" fill="${badge[1]}"/>
            <text x="${348 - (badge[0].length * 6.4 + 16) / 2}" y="17" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff" font-family="DM Sans, sans-serif">${badge[0]}</text>`;
          if (!lines.length) o += `<text x="14" y="50" font-size="10.5" font-weight="600" fill="#A9B2E6" ${MONO}>Tap a command below to type it here.</text>`;
          lines.forEach(([l, err], i) => {
            const prompt = l.startsWith('$ ') && !err;
            o += `<text x="14" y="${46 + i * 15.5}" font-size="10.5" font-weight="600" fill="${prompt ? '#F4F6FF' : err ? '#FF9C8A' : '#B9C1EE'}" ${MONO} xml:space="preserve">${prompt ? `<tspan fill="#5BE3B5" font-weight="800">$</tspan>${esc(l.slice(1))}` : esc(l)}</text>`;
          });
          sv.innerHTML = o;
        });
        const ro = el.querySelector('.w-readout');
        ro.innerHTML = note('Start with <b>run -d</b>');
        el.onclick = (e) => {
          const b = e.target.closest('[data-k]');
          if (!b) return;
          const k = b.dataset.k, cmd = CMDS.find((c) => c[0] === k)[2];
          let r;
          if (k === 'run') {
            if (st !== 'none') { r = note('A container named todo already exists. Remove it first, or start it.'); }
            else { say(cmd, wrap(ID, 44)); st = 'running'; r = good('Started in the background. Docker printed its ID'); }
          } else if (k === 'ps') {
            say(cmd, psTable(st === 'running' ? [['', 'Up 3 seconds']] : []));
            r = st === 'running' ? good('ps shows running containers (output shortened to fit)') : note(st === 'exited' ? 'Empty: ps hides stopped containers. Try ps -a' : 'No containers yet');
          } else if (k === 'psa') {
            say(cmd, psTable(st === 'none' ? [] : [['', st === 'running' ? 'Up 3 seconds' : 'Exited (0) Less than a second ago']]));
            r = st === 'exited' ? good('-a shows all containers, stopped ones too') : note(st === 'none' ? 'No containers at all' : '-a shows all containers, running or stopped');
          } else if (k === 'logs') {
            if (st === 'none') r = note('There is no container named todo. Run one first');
            else { say(cmd, LOGS); r = good('What the app printed'); }
          } else if (k === 'stop') {
            if (st !== 'running') r = note(st === 'none' ? 'Nothing to stop' : 'It is already stopped');
            else { say(cmd, ['todo']); st = 'exited'; r = good('Stopped. It still exists, with its data'); }
          } else if (k === 'start') {
            if (st !== 'exited') r = note(st === 'none' ? 'Nothing to start: run one first' : 'It is already running');
            else { say(cmd, ['todo']); st = 'running'; r = good('Running again, same name and settings'); }
          } else if (k === 'rm') {
            if (st === 'running') { say(cmd, wrap(RM_ERR), true); r = bad('Refused: stop it first (or use rm -f)'); }
            else if (st === 'exited') { say(cmd, ['todo']); st = 'none'; r = bad('Removed, with everything it wrote'); }
            else r = note('Nothing to remove');
          }
          paint();
          ro.innerHTML = r;
        };
      },
    },
    {
      tag: 'Big idea',
      title: 'The life of a container',
      body: `<p><code>docker stop</code> stops a running container. It isn’t gone: its settings and its writable layer are kept, and <code>docker start</code> runs it again.</p>
             <p><code>docker rm</code> deletes a stopped container and everything it wrote.</p>`,
      key: 'stop pauses it. rm deletes it.',
      scene: () => svg(`
        ${state(70, 58, 'running', '#12997B', .1)}${state(290, 58, 'stopped', C.steel3, .4)}${state(290, 200, 'removed', C.coral, .8)}
        ${flow('M124 48 C 170 32, 200 32, 236 48', { color: C.ink2, dur: 1.2, dots: 1, delay: .5, r: 3.4 })}
        ${pill(180, 24, 'docker stop', { bg: C.ink, size: 11, d: .5 })}
        ${flow('M236 70 C 200 88, 170 88, 124 70', { color: '#12997B', dur: 1.2, dots: 1, delay: .7, r: 3.4 })}
        ${pill(180, 98, 'docker start', { bg: '#12997B', size: 11, d: .7 })}
        ${flow('M290 82 L 290 176', { color: C.coral, dur: 1.2, dots: 1, delay: 1, r: 3.4 })}
        ${pill(238, 130, 'docker rm', { bg: C.coral, size: 11, d: 1 })}
        ${at(30, 120, container({ color: C.sky, label: 'todo', w: 80 }), { d: .3 })}
        ${pill(70, 178, 'docker run', { bg: C.sky, size: 11, d: .2 })}
        <path d="M70 166 V 80" stroke="${C.sky}" stroke-width="2" stroke-dasharray="4 4" class="fadein" style="--d:.3s"/>
        ${txt(180, 156, 'stopped = kept', { size: 10.5, color: C.muted, d: 1.2 })}${txt(180, 230, 'removed = gone', { size: 10.5, color: '#B5321E', d: 1.3 })}
      `, { label: 'Life cycle: docker run makes a running container; docker stop moves it to stopped; docker start brings it back; docker rm moves a stopped container to removed' }),
    },
    {
      tag: 'Careful',
      title: 'Stopped containers hide',
      body: `<p><code>docker ps</code> shows only <b>running</b> containers. A stopped one disappears from that list but still exists. Use <code>docker ps -a</code> to see <b>all</b> of them.</p>
             <p><code>docker rm</code> refuses to delete a running container. Stop it first, or use <code>docker rm -f</code>, which stops and removes in one step. Use <code>-f</code> with care.</p>`,
      key: 'ps hides stopped ones. ps -a shows all.',
      scene: () => svg(`
        ${at(12, 12, terminal(['$ docker rm todo', ['Error response from daemon: cannot remove', '#FF9C8A'], ['container "todo": container is running: stop the', '#FF9C8A'], ['container before removing or force remove', '#FF9C8A']], { w: 336, h: 104, size: 10.5 }), { anim: 'rise' })}
        <g class="rise" style="--d:.6s"><rect x="12" y="132" width="164" height="112" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/></g>
        ${tx(94, 154, 'docker ps', { size: 11.5, weight: 800 })}
        ${at(46, 168, container({ color: C.sky, w: 52 }), { d: .8 })}${at(106, 172, cross(), { d: 1 })}
        ${tx(94, 228, 'stopped one: hidden', { size: 10.5, color: C.muted })}
        <g class="rise" style="--d:.8s"><rect x="184" y="132" width="164" height="112" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/></g>
        ${tx(266, 154, 'docker ps -a', { size: 11.5, weight: 800 })}
        ${at(212, 168, container({ color: C.sky, w: 52 }), { d: 1 })}${at(272, 172, check(), { d: 1.2 })}
        ${tx(266, 228, 'stopped one: shown', { size: 10.5, color: '#0B7A60' })}
      `, { label: 'Terminal: docker rm todo fails because the container is running. Below: docker ps hides a stopped container, docker ps -a shows it' }),
    },
    {
      tag: 'Recap',
      title: 'Your first commands',
      body: `<ul><li><code>docker run</code> creates and starts a container from an image.</li><li><code>-d</code> runs it in the background; <code>--name</code> names it.</li><li><code>docker ps</code> (and <code>-a</code>) list containers; <code>docker logs</code> shows their output.</li><li><code>docker stop</code> stops one; <code>docker rm</code> deletes it.</li></ul>`,
      scene: () => svg(`
        ${['run', 'ps', 'logs', 'stop', 'rm'].map((c, i) => `${at(18 + i * 66, 40, `<rect width="58" height="58" rx="16" fill="${[C.sky, C.lilac, '#E0A21E', C.steel3, C.coral][i]}"/><path d="M10 2 H48" stroke="#fff" stroke-opacity=".45" stroke-width="1.4" stroke-linecap="round"/><text x="29" y="35" text-anchor="middle" font-size="14" font-weight="800" fill="#fff" ${MONO}>${c}</text>`, { d: .1 + i * .12 })}`).join('')}
        ${txt(180, 24, 'docker …', { size: 13, color: C.ink2, head: true, d: .1 })}
        ${at(56, 140, nimbus({ mood: 'happy' }), { s: 1.1, anim: 'float', d: .8 })}
        ${bubble(150, 128, ['You ran your', 'first container!'], { w: 130, d: 1, tail: 'l' })}
        ${at(166, 200, container({ color: C.mint, label: 'todo', w: 96 }), { d: 1.2 })}
      `, { label: 'Recap: five command tiles, run, ps, logs, stop and rm, and Nimbus saying you ran your first container' }),
    },
  ],
  quiz: [
    { q: 'You run a container with <code>-d</code>. What happens to your terminal?', options: ['It streams the app’s output until you press Ctrl+C', 'Docker prints the container ID and gives it back', 'It closes, and the container stops with it', 'It waits until the container finishes its work'], answer: 1, why: '<code>-d</code> (detached) runs the container in the background and prints its ID.' },
    { q: 'You stopped a container named <code>web</code>. <code>docker ps</code> shows nothing. Is <code>web</code> gone?', options: ['Yes: stop deletes the container', 'Yes, unless you gave it a name', 'No: docker ps -a still lists it', 'No: stop only pauses its output'], answer: 2, why: 'A stopped container keeps its settings and writable layer. Only <code>docker ps -a</code> lists it.' },
    { q: 'Why does the hello-world container stop right after printing?', options: ['Its main process finished', 'Docker timed it out after a minute', 'It ran out of memory', 'It was started without -d'], answer: 0, why: 'A container stops when its main process ends. The image runs one small program that prints a message and exits, so the container exits with it.' },
    { q: 'You type <code>docker rm todo</code> while it is running. What happens?', options: ['It is stopped, then deleted', 'It is deleted, data and all', 'It is stopped but kept', 'Docker refuses to remove it'], answer: 3, why: '<code>docker rm</code> won’t remove a running container. <code>-f</code> stops and removes it in one step.' },
  ],
  recap: '<b>docker run</b> creates and starts a container (<b>-d</b> for background, <b>--name</b> to name it). <b>docker ps</b> lists running containers (<b>-a</b> for all), <b>docker logs</b> shows their output, <b>docker stop</b> stops one and <b>docker rm</b> deletes it.',
  sources: [
    { label: 'Docker Docs: Run your first container', url: 'https://docs.docker.com/learn/content/run-your-first-container/' },
    { label: 'Docker Docs: docker container run reference (detached mode)', url: 'https://docs.docker.com/reference/cli/docker/container/run/' },
    { label: 'Docker Docs: docker container ls reference', url: 'https://docs.docker.com/reference/cli/docker/container/ls/' },
    { label: 'Docker Docs: dockerd (the daemon)', url: 'https://docs.docker.com/reference/cli/dockerd/' },
    { label: 'docker-library/docs: hello-world example output', url: 'https://github.com/docker-library/docs/blob/master/hello-world/content.md' },
    { label: 'docker-library/hello-world: hello.c (the program inside the image)', url: 'https://github.com/docker-library/hello-world/blob/master/hello.c' },
  ],
};
