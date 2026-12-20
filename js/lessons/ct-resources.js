import { svg, at, C, person, nimbus, check, cross, flow, pill, txt, bubble, warn } from '../art.js';
import { pod, container, ship, gauge, terminal } from '../art2.js';
import { tone } from '../light.js';
import { tx, widget, good, bad, note, code, versus } from '../kit.js';

/** Sea band with soft waves along the bottom of a scene, from y down. */
const sea = (y = 196) => `<g aria-hidden="true"><path d="M0 ${y} Q30 ${y - 6} 60 ${y} T120 ${y} T180 ${y} T240 ${y} T300 ${y} T360 ${y} V260 H0z" fill="#BCD0FF"/>
  <path d="M0 ${y + 18} Q30 ${y + 12} 60 ${y + 18} T120 ${y + 18} T180 ${y + 18} T240 ${y + 18} T300 ${y + 18} T360 ${y + 18} V260 H0z" fill="#A6BEFA" opacity=".8"/>
  <path d="M0 ${y} Q30 ${y - 6} 60 ${y} T120 ${y} T180 ${y} T240 ${y} T300 ${y} T360 ${y}" stroke="#fff" stroke-opacity=".8" stroke-width="1.6" fill="none"/></g>`;

/** A memory stick, ~92 x 34. */
const ram = (c = C.mint) => `<rect width="92" height="30" rx="4" fill="${c}"/>${[0, 1, 2, 3].map((i) => `<rect x="${8 + i * 21}" y="6" width="15" height="13" rx="2" fill="${tone(c, -22)}"/>`).join('')}
  ${[...Array(11)].map((_, i) => `<rect x="${6 + i * 7.6}" y="24" width="4" height="10" rx="1" fill="#E7B94A"/>`).join('')}`;

/** A pie for a share of one CPU core, radius 26. */
const pie = (f, c) => {
  if (f >= 1) return `<circle cx="26" cy="26" r="26" fill="${c}"/>`;
  const a = f * Math.PI * 2, x = 26 + 26 * Math.sin(a), y = 26 - 26 * Math.cos(a);
  return `<circle cx="26" cy="26" r="26" fill="#E6EAF8"/><path d="M26 26 V0 A26 26 0 ${f > .5 ? 1 : 0} 1 ${x.toFixed(1)} ${y.toFixed(1)}z" fill="${c}"/>`;
};

// Try it: pods that ask for CPU (millicores) and memory (MiB).
const KINDS = [
  { k: 's', name: 'small', cpu: 500, mem: 512, c: C.sky },
  { k: 'b', name: 'CPU-heavy', cpu: 1500, mem: 1024, c: C.coral },
  { k: 'm', name: 'memory-heavy', cpu: 250, mem: 2048, c: C.lilac },
];
const CAP = { cpu: 2000, mem: 4096 };
const cpuTxt = (m) => (m % 1000 === 0 ? `${m / 1000}` : `${m / 1000}`.replace(/^0/, '0'));
const memTxt = (m) => (m >= 1024 ? `${m / 1024}Gi` : `${m}Mi`);

export default {
  id: 'ct-resources',
  title: 'Requests and limits',
  steps: [
    {
      tag: 'Story',
      title: 'Booking space on a ship',
      body: `<p>At a port, the harbour master loads cargo by what each customer has <b>booked</b>, not by weighing every box. If a ship’s booked space is full, the next box waits for another ship.</p>
             <p>Kubernetes works like this. Each container books CPU and memory with a <b>[[request|resource-request]]</b>. The scheduler puts pods on nodes by those bookings.</p>`,
      key: 'The scheduler packs by what is booked.',
      scene: () => svg(`${sea(196)}
        ${at(16, 146, ship({ cargo: [C.sky, C.coral, C.mint] }), { s: 1.12, d: .1 })}
        ${at(200, 146, ship({ cargo: [C.lilac, C.sun] }), { s: 1.12, d: .3 })}
        <path d="M290 18 V 92" stroke="${C.ink2}" stroke-width="2" class="fadein" style="--d:.6s"/>
        ${at(262, 92, container({ color: C.pink, label: 'pod', w: 56 }), { d: .7, anim: 'rise' })}
        ${at(22, 30, person({ color: C.sun, hair: '#4A2E22' }), { s: 1, d: .4 })}
        ${bubble(62, 18, ['booked: 1 slot', 'ship 2 has room'], { w: 132, tail: 'l', d: .9 })}
        ${pill(84, 240, 'node 1: full', { bg: C.coral, size: 10, d: 1.1 })}${pill(268, 240, 'node 2: room', { bg: C.mint, size: 10, d: 1.2 })}
      `, { label: 'A harbour master places a pink container on the second ship, which still has booked space free; the first ship is full' }),
    },
    {
      tag: 'Big idea',
      title: 'Request: the floor. Limit: the ceiling.',
      body: `<p>Each container can set two numbers for CPU and for memory:</p>
             <ul><li><b>Request</b>: what it books. The scheduler only places it where this much is free.</li><li><b>[[Limit|resource-limit]]</b>: the most it may use.</li></ul>
             <p>Between the two, a container may use spare room on the node.</p>`,
      key: 'Requests place pods; limits cap them.',
      scene: () => svg(`
        <rect x="36" y="26" width="70" height="200" rx="18" fill="#fff" stroke="#D5DCF7" stroke-width="2" class="fadein" style="--d:0s"/>
        <rect x="42" y="112" width="58" height="108" rx="13" fill="${C.sky}" class="rise" style="--d:.3s"/>
        ${txt(71, 204, 'in use', { size: 10.5, color: '#fff', d: .5 })}
        <path d="M26 166 H 116" stroke="${C.mint}" stroke-width="3" stroke-dasharray="6 4" class="fadein" style="--d:.6s"/>
        <path d="M26 66 H 116" stroke="${C.coral}" stroke-width="3" class="fadein" style="--d:.9s"/>
        ${pill(150, 166, 'request', { bg: C.mint, size: 10.5, d: .7 })}${pill(146, 66, 'limit', { bg: C.coral, size: 10.5, d: 1 })}
        ${txt(71, 246, 'one container', { size: 10.5, color: C.muted, d: .2 })}
        ${code(190, 36, 158, [
          ['resources:', '#8FB0FF'],
          ['  requests:', '#5BE3B5'],
          '    memory: "64Mi"',
          '    cpu: "250m"',
          ['  limits:', '#FF9C8A'],
          '    memory: "128Mi"',
          '    cpu: "500m"',
        ], { size: 10.5, d: .4 })}
        ${txt(268, 204, 'from the Kubernetes docs', { size: 10, color: C.muted, d: .8 })}
      `, { label: 'A tall gauge for one container with a green request line and a red limit line above it, beside YAML setting requests and limits' }),
    },
    {
      tag: 'Fact',
      title: 'Counting CPU and memory',
      body: `<p><b>CPU</b>: <code>1</code> means one CPU core. <code>500m</code> (“500 millicpu”) means half a core.</p>
             <p><b>Memory</b> is in bytes, usually with <code>Mi</code> or <code>Gi</code> (mebibytes, gibibytes). Watch the letter case: for memory, <code>400m</code> means 0.4 <b>bytes</b>. You almost surely meant <code>400Mi</code>.</p>`,
      key: '500m CPU = half a core. 128Mi = 128 mebibytes.',
      scene: () => svg(`
        ${txt(180, 30, 'CPU', { size: 14, head: true, d: .1 })}
        ${[[1, '1', 'one core', C.sky], [.5, '500m', 'half a core', C.lilac], [.1, '100m', 'a tenth', C.mint]].map(([f, a, b, c], i) => `${at(42 + i * 106, 44, pie(f, c), { d: .2 + i * .2 })}${txt(68 + i * 106, 116, a, { size: 13, d: .3 + i * .2 })}${txt(68 + i * 106, 132, b, { size: 10.5, color: C.muted, d: .3 + i * .2 })}`).join('')}
        ${txt(70, 168, 'Memory', { size: 14, head: true, d: .8 })}
        ${at(24, 182, ram(C.mint), { d: .9 })}
        ${txt(70, 238, '128Mi', { size: 12, d: 1 })}
        ${at(162, 168, warn(), { s: 1, d: 1.1 })}
        ${pill(270, 180, 'memory: 400m', { bg: C.coral, size: 11, d: 1.2 })}
        ${txt(270, 214, '= 0.4 bytes, not 400Mi', { size: 11, color: C.ink2, d: 1.3 })}
      `, { label: 'Pies showing 1 CPU as a whole core, 500m as half and 100m as a tenth; a memory stick labelled 128Mi; a warning that 400m of memory is 0.4 bytes' }),
    },
    {
      tag: 'Try it',
      title: 'Pack the nodes',
      body: `<p>Each node has <b>2 CPU and 4Gi</b> free for pods. Add pods and watch where they go. A pod fits only if <b>both</b> its CPU and memory requests fit.</p>
             <p>When nothing fits, it waits as <b>Pending</b>. (The real scheduler also scores nodes; here we fill the first one that fits.)</p>`,
      key: 'A pod lands only where all its requests fit.',
      mount(el) {
        let nodes = [[], []], pending = [], last = '';
        const paint = widget(el, {
          view: '0 0 360 214', label: 'Two nodes with CPU and memory bars filled by pod requests, plus a Pending area',
          controls: `<div class="w-row">${KINDS.map((p, i) => `<button class="w-pill" data-a="${i}">+ ${p.name}</button>`).join('')}<button class="w-pill" data-r>Reset</button></div>`,
        }, (sv, ro) => {
          let o = '';
          nodes.forEach((list, n) => {
            const x = 8 + n * 176, cpu = list.reduce((a, p) => a + p.cpu, 0), mem = list.reduce((a, p) => a + p.mem, 0);
            o += `<rect x="${x}" y="6" width="168" height="138" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>
              ${tx(x + 12, 26, `node ${n + 1}`, { size: 12, anchor: 'start', weight: 800 })}${tx(x + 158, 26, '2 CPU · 4Gi', { size: 10.5, anchor: 'end', color: C.muted })}`;
            [['CPU', 'cpu', 46], ['memory', 'mem', 94]].forEach(([lab, key, y]) => {
              const used = key === 'cpu' ? cpu : mem;
              o += `${tx(x + 12, y - 4, lab, { size: 10.5, anchor: 'start', color: C.ink2 })}
                ${tx(x + 158, y - 4, key === 'cpu' ? `${cpuTxt(used)} / 2` : `${memTxt(used || 0)} / 4Gi`.replace('0Mi', '0'), { size: 10.5, anchor: 'end', color: used === CAP[key] ? '#C94431' : C.ink2 })}
                <rect x="${x + 12}" y="${y + 2}" width="146" height="20" rx="7" fill="#EEF1FB"/>`;
              let off = 0;
              list.forEach((p) => {
                const w = (p[key] / CAP[key]) * 146;
                o += `<rect x="${(x + 12 + off).toFixed(1)}" y="${y + 2}" width="${(w - 1.5).toFixed(1)}" height="20" rx="6" fill="${p.c}"/>`;
                off += w;
              });
            });
            o += list.map((p, i) => `<rect x="${x + 12 + i * 22}" y="124" width="18" height="12" rx="4" fill="${p.c}"/>`).join('');
          });
          o += `<rect x="8" y="152" width="344" height="56" rx="14" fill="${pending.length ? C.coral2 : '#F3F5FC'}" stroke="${pending.length ? C.coral : '#D5DCF7'}" stroke-width="1.6" stroke-dasharray="6 5"/>
            ${tx(22, 185, 'Pending', { size: 12, anchor: 'start', color: pending.length ? '#C94431' : C.muted, weight: 800 })}`;
          pending.forEach((p, i) => { if (i < 9) o += `<g transform="translate(${88 + i * 29} 160) scale(.5)">${pod({ n: 1, colors: [p.c], label: '' })}</g>`; });
          if (!pending.length) o += tx(90, 185, 'nothing waiting', { size: 10.5, anchor: 'start', color: C.muted, weight: 600 });
          sv.innerHTML = o;
          ro.innerHTML = last || note('Add a pod. Each colour asks for different CPU and memory.');
        });
        el.onclick = (e) => {
          const a = e.target.closest('[data-a]');
          if (e.target.closest('[data-r]')) { nodes = [[], []]; pending = []; last = ''; paint(); return; }
          if (!a) return;
          const p = KINDS[+a.dataset.a];
          const n = nodes.findIndex((l) => l.reduce((s, q) => s + q.cpu, 0) + p.cpu <= CAP.cpu && l.reduce((s, q) => s + q.mem, 0) + p.mem <= CAP.mem);
          const ask = `${p.cpu}m CPU, ${memTxt(p.mem)}`;
          if (n === -1) { pending.push(p); last = bad(`No node has ${ask} free: the ${p.name} pod is Pending`); }
          else { nodes[n].push(p); last = good(`${p.name} pod (${ask}) → node ${n + 1}`); }
          paint();
        };
      },
    },
    {
      tag: 'Big idea',
      title: 'Too much CPU vs too much memory',
      body: `<p>Limits are enforced by the Linux kernel, but CPU and memory behave differently:</p>
             <ul><li><b>CPU</b>: at its limit, the container is <b>[[throttled|cpu-throttling]]</b>. It runs slower but keeps running.</li><li><b>Memory</b>: above its limit, the kernel may <b>kill</b> it ([[OOM|oom-killer]]). Kubernetes shows the reason <code>OOMKilled</code> and usually restarts it.</li></ul>`,
      key: 'CPU over the limit: slowed. Memory over: killed.',
      scene: () => svg(`
        ${versus(
          { title: 'CPU at limit', color: C.sun, icon: `<g transform="translate(-15 0)">${gauge(1, { color: C.sun })}</g>`, lines: ['kernel slows it', 'requests take longer', 'it keeps running'] },
          { title: 'Memory over limit', color: C.coral, icon: `<g transform="translate(-26 6)">${ram(C.coral)}</g>`, lines: ['kernel may kill it', 'Reason: OOMKilled', 'usually restarted'] },
          { y: 20, h: 222 },
        )}
        ${at(132, 52, check(C.sun), { d: .8 })}${at(302, 52, cross(), { d: 1.1 })}
      `, { label: 'Comparison: a container at its CPU limit is slowed but keeps running; one over its memory limit is OOMKilled and restarted' }),
    },
    {
      tag: 'Fact',
      title: 'Three quality-of-service classes',
      body: `<p>From its requests and limits, every pod gets a <b>[[QoS class|qos-class]]</b>:</p>
             <ul><li><b>Guaranteed</b>: every container sets CPU and memory, with requests equal to limits.</li><li><b>Burstable</b>: some requests or limits set.</li><li><b>BestEffort</b>: none at all.</li></ul>
             <p>When a node runs short, Kubernetes <b>[[evicts|pod-eviction]]</b> BestEffort pods first, then Burstable, and Guaranteed last.</p>`,
      key: 'No requests at all = first out when the node is short.',
      scene: () => svg(`
        ${at(16, 40, gauge(.95, { label: 'node memory' }), { s: 1.15, d: .1 })}
        ${pill(56, 120, 'running short', { bg: C.coral, size: 10, d: .3 })}
        ${[['BestEffort', 'nothing set', '1st out', C.coral], ['Burstable', 'some set', '2nd', C.sun], ['Guaranteed', 'requests = limits', 'last', C.mint]].map(([n, s, o, c], i) => {
          const y = 24 + i * 76;
          return at(122, y, `<rect width="226" height="62" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><rect width="8" height="62" rx="4" fill="${c}"/>
            <g transform="translate(16 12) scale(.62)">${pod({ n: 1, colors: [c], label: '' })}</g>
            ${tx(72, 27, n, { size: 13.5, anchor: 'start', weight: 800 })}${tx(72, 45, s, { size: 10.5, anchor: 'start', color: C.muted, weight: 600 })}
            <rect x="166" y="18" width="50" height="24" rx="12" fill="${c}"/>${tx(191, 34.5, o, { size: 10.5, color: '#fff' })}`, { d: .3 + i * .25, anim: 'rise' });
        }).join('')}
        ${flow('M96 64 C 106 58, 110 55, 120 55', { color: C.coral, dur: 1, dots: 1, delay: .9 })}
      `, { label: 'A node low on memory evicts BestEffort pods first, Burstable second and Guaranteed last' }),
    },
    {
      tag: 'Careful',
      title: 'Stuck in Pending',
      body: `<p>The scheduler counts <b>requests</b>, not real use. Nodes can look idle and still have no room, because their space is booked.</p>
             <p>A pod that asks for more than any node has free stays <b>Pending</b>. Check its events with <code>kubectl describe pod</code>. Fixes: add nodes, lower the request, or remove pods you don’t need.</p>`,
      key: 'Pending + “insufficient cpu” = requests don’t fit.',
      scene: () => svg(`
        ${at(12, 20, terminal(['$ kubectl describe pod frontend', ['...', '#8C94C8'], ['Events:', '#8FB0FF'], ['  Warning  FailedScheduling  ...', '#FF9C8A'], ['  0/42 nodes available:', '#DCE2FF'], ['  insufficient cpu', '#FFD98A']], { w: 336, h: 138, title: 'shortened example from the Kubernetes docs', size: 10.5 }), { d: .1, anim: 'rise' })}
        ${at(36, 178, pod({ n: 1, colors: [C.coral], label: 'frontend' }), { s: 1, d: .9 })}
        ${pill(160, 196, 'Pending', { bg: C.coral, size: 12, d: 1.1 })}
        ${at(232, 176, gauge(.2, { label: 'real use: low' }), { s: 1, d: 1.2 })}
      `, { label: 'Shortened terminal output from the Kubernetes docs: FailedScheduling, 0 of 42 nodes available, insufficient cpu; the frontend pod is Pending though real use is low' }),
    },
    {
      tag: 'Recap',
      title: 'Book it, cap it',
      body: `<ul><li><b>Requests</b> book CPU and memory; the scheduler packs nodes by them.</li><li><b>Limits</b> cap use: CPU is <b>throttled</b>, memory is <b>OOM-killed</b>.</li><li>Requests and limits set the <b>QoS class</b>, which decides who is evicted first.</li><li>No room for the requests means <b>Pending</b>.</li></ul>`,
      scene: () => svg(`${sea(200)}
        ${at(22, 150, ship({ cargo: [C.sky, C.mint, C.lilac] }), { s: 1.1, d: .1 })}
        ${at(206, 150, ship({ cargo: [C.coral, C.sun] }), { s: 1.1, d: .3 })}
        ${pill(70, 50, 'request', { bg: C.mint, d: .8 })}${pill(180, 34, 'limit', { bg: C.coral, d: 1 })}${pill(290, 50, 'QoS class', { bg: C.lilac, d: 1.2 })}
        ${at(144, 64, nimbus({ mood: 'happy' }), { s: .75, anim: 'float', d: 1.3 })}
      `, { label: 'Recap: two ships carrying containers, neatly packed by their bookings' }),
    },
  ],
  quiz: [
    { q: 'A node has 1 CPU left unbooked, but its real CPU use is only 10%. A pod requests 1.5 CPU. What happens?', options: ['It runs there, since use is low', 'It is not placed on that node', 'It gets 1 CPU and is throttled', 'The node adds more CPU to fit'], answer: 1, why: 'The scheduler counts [[requests|resource-request]], not real use. 1.5 CPU does not fit in the 1 CPU left.' },
    { q: 'A container keeps using more memory than its limit. What usually happens?', options: ['The kernel slows it down', 'Its limit is raised to fit', 'Nothing: limits are hints', 'It is killed: OOMKilled'], answer: 3, why: 'Memory over the [[limit|resource-limit]] can be [[OOM|oom-killer]]-killed. Only CPU is throttled.' },
    { q: 'Every container in a pod sets CPU and memory requests equal to its limits. Which QoS class is it?', options: ['Guaranteed', 'Burstable', 'BestEffort', 'Pending'], answer: 0, why: 'Requests equal to limits for both CPU and memory in every container gives Guaranteed: the last to be evicted.' },
    { q: 'Someone writes <code>memory: "400m"</code>. What did they ask for?', options: ['400 megabytes', '400 mebibytes', '0.4 bytes', '0.4 CPU'], answer: 2, why: 'Lower-case <code>m</code> means milli. For memory they wanted <code>400Mi</code>.' },
  ],
  recap: '<b>Requests</b> book CPU and memory and decide where pods fit; <b>limits</b> cap them. Over the CPU limit a container is <b>throttled</b>; over the memory limit it can be <b>OOM-killed</b>. Together they set the <b>QoS class</b>.',
  sources: [
    { label: 'Kubernetes docs: Resource Management for Pods and Containers', url: 'https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/' },
    { label: 'Kubernetes docs: Pod Quality of Service Classes', url: 'https://kubernetes.io/docs/concepts/workloads/pods/pod-qos/' },
    { label: 'Kubernetes docs: Assign Memory Resources (OOMKilled)', url: 'https://kubernetes.io/docs/tasks/configure-pod-container/assign-memory-resource/' },
  ],
};
