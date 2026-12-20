import { svg, at, C, server, check, cross, flow, pill, txt, nimbus, ground } from '../art.js';
import { core, container, gauge, terminal } from '../art2.js';
import { card, area, tx, code, versus, widget, good, bad, note } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';

/** One flat in the apartment block, 92 x 88: own door, window, nameplate and a meter on the roof. */
const flat = (name, c = C.sky, level = 0.4) => `<rect y="10" width="92" height="78" rx="10" fill="#fff" stroke="${c}" stroke-width="2"/>
  <path d="M0 20 a10 10 0 0 1 10 -10 h72 a10 10 0 0 1 10 10 v6 h-92z" fill="${c}"/>
  <rect x="12" y="38" width="28" height="22" rx="4" fill="${C.sky2}" stroke="#B9C8F5" stroke-width="1.2"/><path d="M26 38 v22 M12 49 h28" stroke="#B9C8F5" stroke-width="1.2"/>
  <rect x="54" y="44" width="24" height="44" rx="4" fill="${c}"/><circle cx="73" cy="67" r="2" fill="#fff"/>
  <rect x="10" y="68" width="36" height="13" rx="4" fill="${C.ink}"/>${tx(28, 78, name, { size: 9.5, color: '#fff', weight: 800 })}
  <g transform="translate(60 -12) scale(.42)">${gauge(level)}</g>`;

/** Glass tank with a level, 80 x 150, for the memory step. */
const tank = (lvl, c) => `<rect width="80" height="150" rx="14" fill="#fff" stroke="#CBD3F1" stroke-width="2"/>
  <rect x="5" y="${145 - lvl}" width="70" height="${lvl}" rx="10" fill="${c}" opacity=".85"/><path d="M12 ${150 - lvl} h56" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/>`;

const NS = [
  ['PID', 'PID', ['process', 'IDs'], C.coral], ['Network', 'NET', ['devices,', 'ports, stacks'], C.sky], ['Mount', 'MNT', ['mount', 'points'], C.mint], ['UTS', 'UTS', ['hostname,', 'domain name'], C.sun],
  ['IPC', 'IPC', ['message', 'queues'], C.lilac], ['User', 'USER', ['user and', 'group IDs'], C.pink], ['Cgroup', 'CG', ['cgroup', 'root folder'], C.mint], ['Time', 'TIME', ['boot and', 'monotonic', 'clocks'], C.sky],
];

export default {
  id: 'lx-namespaces',
  title: 'Namespaces and cgroups',
  steps: [
    {
      tag: 'Story',
      title: 'Flats in one building',
      body: `<p>In a block of flats, each family has its own front door, its own nameplate and its own room numbers. Each flat also has its own electricity meter. But they all stand on <b>one foundation</b>.</p>
             <p>A <b>[[container|container]]</b> is a flat. Linux builds it from two kernel features: <b>[[namespaces|namespace]]</b> (own door and nameplate) and <b>[[cgroups|cgroup]]</b> (own meter).</p>`,
      key: 'Containers are ordinary processes, fenced by the kernel.',
      scene: () => svg(`${ground(232)}
        <g class="rise" style="--d:.1s"><rect x="18" y="188" width="324" height="40" rx="12" fill="${C.lilac}"/></g>
        ${at(160, 180, core('#FFFFFF'), { s: .9, d: .3 })}${txt(90, 214, 'one kernel', { size: 12, color: '#fff', d: .5 })}${txt(270, 214, 'shared by all', { size: 12, color: '#fff', d: .6 })}
        ${[['shop', C.coral, .35], ['blog', C.sky, .55], ['db', C.mint, .8]].map(([n, c, l], i) => at(26 + i * 110, 96, flat(n, c, l), { d: .5 + i * .2 })).join('')}
        ${pill(116, 34, 'own door: namespaces', { bg: C.ink, size: 10.5, d: 1.2 })}${pill(266, 64, 'own meter: cgroups', { bg: C.sun, fg: C.ink, size: 10.5, d: 1.4 })}
      `, { label: 'Three flats named shop, blog and db, each with its own door and meter, standing on one shared kernel' }),
    },
    {
      tag: 'Big idea',
      title: 'What you see, and how much you use',
      body: `<ul><li><b>Namespaces</b> control what a process can <b>see</b>: its own process list, network, hostname and files.</li>
             <li><b>Cgroups</b> (control groups) control how much it can <b>use</b>: CPU, memory, disk I/O.</li></ul>
             <p>A container gets both at once: its own view, and its own limits.</p>`,
      key: 'Namespaces = walls. Cgroups = meters.',
      scene: () => svg(versus(
        { title: 'Namespaces', color: C.sky, icon: `<g transform="translate(-6 0)"><rect width="52" height="58" rx="8" fill="${C.sky2}" stroke="${C.sky}" stroke-width="2"/><rect x="14" y="18" width="24" height="40" rx="4" fill="${C.sky}"/><circle cx="33" cy="40" r="2.2" fill="#fff"/></g>`, lines: ['what a process sees', 'own process list', 'own network', 'own hostname'] },
        { title: 'Cgroups', color: C.sun, icon: `<g transform="translate(-14 6) scale(1)">${gauge(.62)}</g>`, lines: ['how much it uses', 'CPU time', 'memory', 'disk I/O'] },
        { y: 20, h: 214 }), { label: 'Namespaces decide what a process sees; cgroups decide how much CPU, memory and disk it may use' }),
    },
    {
      tag: 'Fact',
      title: 'Eight kinds of namespace',
      body: `<p>Linux has eight namespace types. Each one wraps one global thing so a group of processes gets its own copy.</p>
             <p>A container usually gets several at once. You can list the namespaces on a machine with <code>lsns</code>, and see a process’s own set in <code>/proc/&lt;pid&gt;/ns</code>.</p>`,
      key: 'PID, network, mount, UTS, IPC, user, cgroup, time.',
      scene: () => svg(NS.map(([t, tag, ls, c], i) => {
        const x = 10 + (i % 4) * 86, y = 12 + Math.floor(i / 4) * 122;
        return `<g transform="translate(${x} ${y})"><g class="pop" style="--d:${(.1 + i * .1).toFixed(2)}s"><rect width="80" height="114" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/><rect width="80" height="6" rx="3" fill="${c}"/>
          <circle cx="40" cy="30" r="16" fill="${c}"/>${tx(40, 34, tag, { size: 9.5, color: '#fff', weight: 800 })}
          ${tx(40, 64, t, { size: 12, weight: 800 })}${ls.map((l, k) => tx(40, 80 + k * 13, l, { size: 9.5, color: C.muted, weight: 700 })).join('')}</g></g>`;
      }).join(''), { label: 'Eight namespace types: PID, network, mount, UTS, IPC, user, cgroup and time, with what each isolates' }),
    },
    {
      tag: 'Try it',
      title: 'Same process, two views',
      body: `<p>A PID namespace gives a container its own numbering. The first process inside is <b>PID 1</b>, even though the host knows it by another number.</p>
             <p>Try it on a Linux machine: <code>sudo unshare --fork --pid --mount-proc bash</code>, then <code>ps</code>. The new shell sees itself as PID 1.</p>`,
      key: 'Inside, nginx is PID 1. Outside, it’s just one more process.',
      mount(el) {
        let v = 'host';
        const P = [['1', 'systemd', false], ['812', 'sshd', false], ['4127', 'nginx', true], ['4130', 'nginx worker', true], ['5003', 'bash', false]];
        const IN = { 4127: '1', 4130: '7' };
        const paint = widget(el, {
          view: '0 0 360 230', label: 'Process list seen from the host and from inside a container',
          controls: `<div class="w-row"><button class="w-pill" data-v="host">Look from the host</button><button class="w-pill" data-v="in">Look from inside</button></div>`,
        }, (sv, ro) => {
          const inside = v === 'in';
          const rows = P.filter((p) => !inside || p[2]).map((p, k) => {
            const y = (inside ? 92 : 66) + k * 28, pid = inside ? IN[p[0]] : p[0];
            return `<g class="pop" style="--d:${(k * .06).toFixed(2)}s"><rect x="${inside ? 112 : 20}" y="${y - 16}" width="${inside ? 214 : 320}" height="24" rx="8" fill="${p[2] ? C.coral2 : '#fff'}" stroke="${p[2] ? C.coral : '#DCE2F5'}" stroke-width="1.2"/>
              <text x="${inside ? 126 : 34}" y="${y}" font-size="11.5" font-weight="800" fill="${p[2] ? '#B5321E' : C.ink}" ${MONO}>${pid.padStart(4, ' ')}</text>${tx(inside ? 180 : 96, y, p[1], { size: 11.5, anchor: 'start', color: C.ink2 })}</g>`;
          }).join('');
          sv.innerHTML = `<rect x="8" y="8" width="344" height="214" rx="16" fill="${inside ? '#F2F4FB' : C.sky2}" stroke="${inside ? '#DCE2F5' : C.sky}" stroke-width="1.6"/>${tx(22, 28, inside ? 'HOST (hidden from inside)' : 'HOST: hostname web-01', { size: 10.5, anchor: 'start', color: inside ? C.muted : C.sky, weight: 800 })}
            ${inside ? `<rect x="20" y="38" width="320" height="124" rx="14" fill="#fff" stroke="${C.coral}" stroke-width="2"/>${tx(34, 58, 'CONTAINER: hostname shop-7f9c', { size: 10.5, anchor: 'start', color: C.coral, weight: 800 })}<g transform="translate(34 88) scale(.9)">${container({ color: C.coral, label: 'shop', w: 64 })}</g>` : ''}
            ${inside ? '' : tx(34, 44, 'PID   COMMAND', { size: 10.5, anchor: 'start', color: C.muted })}
            ${rows}
            ${inside ? tx(220, 190, 'Only its own processes. nginx is PID 1.', { size: 11, color: C.ink2 }) : ''}`;
          ro.innerHTML = inside ? good('Inside: 2 processes, numbered from 1') : note('Host: sees everything, nginx is 4127');
          el.querySelectorAll('[data-v]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.v === v)));
        });
        el.onclick = (e) => { const b = e.target.closest('[data-v]'); if (b) { v = b.dataset.v; paint(); } };
      },
    },
    {
      tag: 'Big idea',
      title: 'Cgroups are folders of limits',
      body: `<p>In cgroups v2 every group is a folder under <code>/sys/fs/cgroup</code>. Its files are the meters and limits:</p>
             <ul><li><code>cgroup.procs</code>: the processes inside.</li><li><code>cpu.max</code>: CPU time allowed per period.</li><li><code>memory.max</code>: the hard memory limit.</li></ul>
             <p>You rarely edit them by hand. <code>docker run --cpus=0.5 --memory=500m nginx</code> or systemd’s <code>CPUQuota=</code> and <code>MemoryMax=</code> write them for you.</p>`,
      key: 'A cgroup is a folder; its files set the limits.',
      scene: () => svg(`
        ${code(12, 18, 336, [
          ['/sys/fs/cgroup/', '#A9B2E6'],
          ['  system.slice/', '#A9B2E6'],
          ['    shop.service/', '#FFD98A'],
          ['      cgroup.procs    4127 4130', '#DCE2FF'],
          ['      cpu.max         50000 100000', '#5BE3B5'],
          ['      memory.max      524288000', '#FF9C8A'],
        ], { size: 10.5 })}
        ${card(12, 150, 106, 84, { title: 'who', lines: ['PIDs in', 'the group'], color: C.sky, d: .6, size: 13 })}
        ${card(127, 150, 106, 84, { title: 'CPU', lines: ['50 ms of every', '100 ms'], color: C.mint, d: .8, size: 13 })}
        ${card(242, 150, 106, 84, { title: 'memory', lines: ['500 MiB, then', 'OOM killer'], color: C.coral, d: 1, size: 13 })}
      `, { label: 'A cgroup folder for shop.service holding cgroup.procs, cpu.max set to half a CPU and memory.max set to 500 mebibytes' }),
    },
    {
      tag: 'Try it',
      title: 'Turn the CPU tap',
      body: `<p><code>cpu.max</code> holds two numbers in microseconds: <b>quota</b> and <b>period</b>. <code>50000 100000</code> means “50 ms of CPU in every 100 ms”: half of one CPU.</p>
             <p>Slide the quota and watch a busy program run, then wait. The default is <code>max 100000</code>: no limit. A quota above the period, like <code>200000 100000</code>, allows two CPUs’ worth.</p>`,
      key: 'Quota ÷ period = how many CPUs’ worth of time.',
      mount(el) {
        let q = 50;
        const paint = widget(el, {
          view: '0 0 360 190', label: 'Timeline of a busy program running and being throttled under cpu.max',
          controls: '<div class="w-ctrl"><label for="cq">Quota</label><input id="cq" type="range" min="10" max="100" step="10" value="50"/><b id="cqv">50 ms</b></div>',
        }, (sv, ro) => {
          let bars = '';
          for (let p = 0; p < 3; p++) {
            const x = 24 + p * 106, run = q;
            bars += `<rect x="${x}" y="78" width="100" height="40" rx="8" fill="${C.coral2}" stroke="${C.coral}" stroke-width="1.2" stroke-dasharray="4 3"/>
              <rect x="${x}" y="78" width="${run}" height="40" rx="8" fill="${C.mint}"/>
              ${run >= 34 ? tx(x + run / 2, 102, 'runs', { size: 11, color: '#fff', weight: 800 }) : ''}${100 - run >= 40 ? tx(x + run + (100 - run) / 2, 102, 'waits', { size: 11, color: '#B5321E', weight: 800 }) : ''}
              ${tx(x + 50, 136, `period ${p + 1}`, { size: 10.5, color: C.muted })}`;
          }
          sv.innerHTML = `<rect x="64" y="14" width="232" height="34" rx="10" fill="${C.ink}"/><text x="180" y="36" text-anchor="middle" font-size="13" font-weight="700" fill="#5BE3B5" ${MONO}>cpu.max: ${q * 1000} 100000</text>
            ${bars}${tx(180, 170, `${q === 100 ? 'One whole CPU' : `${q}% of one CPU`} for this group`, { size: 14, weight: 800, color: q < 30 ? '#B5321E' : C.ink })}`;
          ro.innerHTML = q === 100 ? good('Never throttled while it uses one CPU') : q < 30 ? bad(`Throttled for ${100 - q} ms of every 100 ms`) : note(`Runs ${q} ms, waits ${100 - q} ms, every 100 ms`);
        });
        const r = el.querySelector('#cq');
        r.oninput = () => { q = +r.value; el.querySelector('#cqv').textContent = `${q} ms`; paint(); };
      },
    },
    {
      tag: 'Careful',
      title: 'memory.high slows, memory.max kills',
      body: `<ul><li>Over <code>memory.high</code>: the group is <b>throttled</b> and the kernel works hard to take memory back. It never calls the OOM killer.</li>
             <li>At <code>memory.max</code>, if memory can’t be freed, the <b>[[OOM killer|oom-killer]]</b> runs <b>inside that cgroup</b>.</li></ul>
             <p>So one leaky container is killed, not the whole server. systemd’s guide suggests <code>MemoryHigh=</code> as the main control and <code>MemoryMax=</code> as the last line of defence.</p>`,
      key: 'high = brake, max = wall.',
      scene: () => svg(`
        ${at(36, 64, tank(136, C.coral), { d: .1 })}
        <g class="fadein" style="--d:.4s"><path d="M24 142 H128" stroke="${C.sun}" stroke-width="3" stroke-dasharray="6 4"/><path d="M24 78 H128" stroke="${C.coral}" stroke-width="3"/></g>
        ${flow('M136 142 L 156 142', { color: C.sun, dur: .8, dots: 1, delay: .7 })}${flow('M136 78 L 156 78', { color: C.coral, dur: .8, dots: 1, delay: .9 })}
        ${pill(240, 142, 'memory.high: slow down', { bg: C.sun, fg: C.ink, size: 11, d: .6 })}${pill(240, 78, 'memory.max: OOM killer', { bg: C.coral, size: 11, d: .8 })}
        ${at(42, 20, `<g transform="scale(.9)">${container({ color: C.sky, label: 'leaky app', w: 76 })}</g>`, { d: .3 })}
        ${area(178, 164, 170, 76, 'REST OF THE SERVER', { color: C.mint, fill: C.mint2, d: 1 })}
        ${at(196, 192, server(), { s: .62, d: 1.1 })}${at(236, 192, server(), { s: .62, d: 1.2 })}${at(282, 196, check(), { d: 1.4 })}${txt(310, 232, 'safe', { size: 10.5, color: '#0B7A60', d: 1.5 })}
      `, { label: 'A memory tank with a yellow memory.high line that slows the app and a red memory.max line where the OOM killer stops it, while the rest of the server stays safe' }),
    },
    {
      tag: 'Fact',
      title: 'Containers share the host’s kernel',
      body: `<p>A <b>[[virtual machine|vm]]</b> boots its own full operating system, kernel included. Containers don’t: Docker’s docs say every container on a machine “shares that machine’s kernel”.</p>
             <p>That makes containers light and fast to start. It also means the kernel is the only wall between them, so a kernel flaw can affect every container. That’s why patching and hardening the host still matter.</p>`,
      key: 'VM: own kernel each. Containers: one shared kernel.',
      scene: () => svg(`
        ${area(10, 14, 166, 232, 'VIRTUAL MACHINES', { color: C.sky, fill: '#fff', fo: .5 })}
        ${[0, 1].map((i) => `<g class="rise" style="--d:${(.2 + i * .2).toFixed(1)}s"><rect x="${22 + i * 76}" y="40" width="66" height="138" rx="12" fill="${C.sky2}" stroke="${C.sky}" stroke-width="1.4"/></g>${at(30 + i * 76, 50, `<g transform="scale(.78)">${container({ color: [C.coral, C.mint][i], w: 64 })}</g>`, { d: .3 + i * .2 })}${at(36 + i * 76, 104, core(C.lilac), { s: .62, d: .5 + i * .2 })}${txt(55 + i * 76, 168, 'own kernel', { size: 9.5, color: C.lilac, d: .7 + i * .2 })}`).join('')}
        <g class="rise" style="--d:.8s"><rect x="22" y="190" width="142" height="44" rx="10" fill="${C.steel2}"/></g>${txt(93, 217, 'hypervisor', { size: 11, color: '#fff', d: .9 })}
        ${area(184, 14, 166, 232, 'CONTAINERS', { color: C.coral, fill: '#fff', fo: .5, d: .2 })}
        ${[[200, 48], [276, 48], [238, 104]].map(([x, y], i) => at(x, y, `<g transform="scale(.9)">${container({ color: [C.coral, C.mint, C.sun][i], w: 64 })}</g>`, { d: .6 + i * .15 })).join('')}
        ${[[229, 82], [305, 82], [267, 138]].map(([x, y], i) => flow(`M${x} ${y} L 267 176`, { color: [C.coral, C.mint, C.sun][i], dur: 1, dots: 1, delay: 1.1 + i * .2 })).join('')}
        <g class="rise" style="--d:1s"><rect x="196" y="176" width="142" height="58" rx="12" fill="${C.lilac}"/></g>${at(204, 176, core('#FFFFFF'), { s: .95, d: 1.1 })}${txt(296, 210, 'one kernel', { size: 11.5, color: '#fff', d: 1.2 })}
      `, { label: 'Two virtual machines each with their own kernel, beside three containers sharing one kernel' }),
    },
    {
      tag: 'Recap',
      title: 'Walls and meters',
      body: `<ul><li>A container is ordinary processes plus kernel fences.</li><li><b>Namespaces</b> give it its own view: PIDs, network, mounts, hostname and more.</li><li><b>Cgroups v2</b> cap what it uses: <code>cpu.max</code>, <code>memory.max</code>, <code>memory.high</code>.</li><li>All containers share <b>one kernel</b>.</li></ul>`,
      scene: () => svg(`${ground(232)}
        <g class="rise" style="--d:.1s"><rect x="18" y="188" width="324" height="40" rx="12" fill="${C.lilac}"/></g>${at(160, 180, core('#FFFFFF'), { s: .9, d: .3 })}
        ${[['shop', C.coral, .35], ['blog', C.sky, .55], ['db', C.mint, .8]].map(([n, c, l], i) => at(26 + i * 110, 96, flat(n, c, l), { d: .4 + i * .15 })).join('')}
        ${at(144, 18, nimbus({ mood: 'happy' }), { s: .9, anim: 'float', d: 1 })}
      `, { label: 'Recap: three container flats on one shared kernel, with Nimbus above' }),
    },
  ],
  quiz: [
    { q: 'Inside a container, <code>ps</code> shows nginx as PID 1. On the host it is PID 4127. Which feature explains this?', options: ['A cgroup', 'A PID namespace', 'A firewall rule', 'A second kernel'], answer: 1, why: 'A PID [[namespace|namespace]] gives the container its own process numbering, starting at 1.' },
    { q: 'A container’s <code>cpu.max</code> is <code>25000 100000</code>. How much CPU can it use?', options: ['A quarter of one CPU', 'Four CPUs', '25 CPUs', 'Unlimited'], answer: 0, why: '25 ms of CPU time in every 100 ms period: a quarter of one CPU.' },
    { q: 'A leaky app in a container reaches its <code>memory.max</code> and memory can’t be freed. What usually happens?', options: ['The whole server reboots', 'Every container is stopped', 'The limit grows by itself', 'The OOM killer stops processes inside that cgroup'], answer: 3, why: 'The OOM killer acts inside that [[cgroup|cgroup]], so the rest of the server keeps running.' },
    { q: 'Why can a serious kernel bug affect every container on a host?', options: ['Containers copy each other’s files', 'They all share the host’s one kernel', 'Cgroups turn off when there is a bug', 'Containers have no namespaces'], answer: 1, why: 'Unlike virtual machines, containers have no kernel of their own. The shared kernel is the wall between them.' },
  ],
  recap: 'Containers are processes fenced by the kernel: <b>namespaces</b> control what they see, <b>cgroups</b> control how much CPU and memory they use, and all of them share <b>one kernel</b>.',
  sources: [
    { label: 'man7.org: namespaces(7)', url: 'https://man7.org/linux/man-pages/man7/namespaces.7.html' },
    { label: 'kernel.org: Control Group v2', url: 'https://docs.kernel.org/admin-guide/cgroup-v2.html' },
    { label: 'man7.org: systemd.resource-control(5)', url: 'https://man7.org/linux/man-pages/man5/systemd.resource-control.5.html' },
    { label: 'Docker Docs: What is a container?', url: 'https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/' },
    { label: 'Docker Docs: Resource constraints (memory and CPUs)', url: 'https://docs.docker.com/engine/containers/resource_constraints/' },
  ],
};
