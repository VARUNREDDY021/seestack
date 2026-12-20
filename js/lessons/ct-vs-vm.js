import { svg, at, C, esc, flow, pill, txt, bubble, ground, nimbus, laptop, cloud } from '../art.js';
import { container, core, gauge, stopwatch, shield } from '../art2.js';
import { tone } from '../light.js';
import { tx, widget, good, bad, note, pills, press } from '../kit.js';

/** A layer bar for stack diagrams: w x h, label centred. */
const bar = (w, h, label, color, { fg = '#fff', size = 10.5 } = {}) => `<rect width="${w}" height="${h}" rx="${Math.min(9, h / 2)}" fill="${color}"/>
  <path d="M6 1.6 H${w - 6}" stroke="#fff" stroke-opacity=".4" stroke-width="1.2" stroke-linecap="round"/>
  <text x="${w / 2}" y="${h / 2 + size * 0.36}" text-anchor="middle" font-size="${size}" font-weight="800" fill="${fg}" font-family="DM Sans, sans-serif">${esc(label)}</text>`;

/** A small detached house with its own foundation, ~70 x 92. */
const house = (color) => `<rect x="2" y="80" width="66" height="12" rx="3" fill="${C.steel3}"/>
  <rect x="8" y="38" width="54" height="44" rx="3" fill="${color}"/>
  <path d="M0 42 L35 8 L70 42z" fill="${tone(color, -18)}" stroke-linejoin="round"/>
  <rect x="28" y="56" width="14" height="26" rx="2" fill="#fff" opacity=".9"/><rect x="14" y="48" width="10" height="10" rx="2" fill="#fff" opacity=".85"/><rect x="46" y="48" width="10" height="10" rx="2" fill="#fff" opacity=".85"/>
  <path d="M52 22 V8 h8 v20" fill="${C.ink2}"/>`;

/** An apartment block: 3 floors x 2 flats on one foundation, ~124 x 150. */
const block = () => {
  let w = '';
  const cols = [C.sky, C.mint, C.coral, C.lilac, C.sun, C.pink];
  for (let f = 0; f < 3; f++) for (let k = 0; k < 2; k++) {
    const x = 12 + k * 52, y = 16 + f * 40, c = cols[f * 2 + k];
    w += `<rect x="${x}" y="${y}" width="46" height="32" rx="5" fill="#fff"/><rect x="${x + 5}" y="${y + 6}" width="16" height="20" rx="3" fill="${c}"/><rect x="${x + 25}" y="${y + 6}" width="16" height="12" rx="3" fill="${tone(c, 20)}"/>`;
  }
  return `<rect x="0" y="138" width="124" height="14" rx="3" fill="${C.steel3}"/><rect x="4" y="0" width="116" height="140" rx="6" fill="${C.steel2}"/>${w}
  <path d="M10 2 H114" stroke="#fff" stroke-opacity=".3" stroke-width="1.4"/>`;
};

export default {
  id: 'ct-vs-vm',
  title: 'Containers vs virtual machines',
  steps: [
    {
      tag: 'Story',
      title: 'Houses or flats?',
      body: `<p>Three families can live in three <b>separate houses</b>. Each house has its own foundation, its own pipes, its own roof.</p>
             <p>Or they can live in three <b>flats</b> in one building. They share the foundation and the pipes, but each flat has its own locked door. A [[virtual machine|vm]] is like a house. A container is like a flat.</p>`,
      key: 'Houses each have their own base. Flats share one.',
      scene: () => svg(`${ground(236)}
        ${at(22, 30, cloud(), { s: .6, anim: 'float', d: .2 })}${at(112, 52, cloud(), { s: .42, anim: 'float', d: .4 })}
        ${[0, 1, 2].map((i) => at(10 + i * 62, 132 + (i % 2) * 6, house([C.sky, C.mint, C.coral][i]), { s: .82, d: .1 + i * .15 })).join('')}
        ${pill(96, 118, '3 houses', { bg: C.ink, size: 11, d: .6 })}
        ${at(218, 76, block(), { s: 1, d: .4 })}
        ${pill(280, 62, '1 building, 6 flats', { bg: C.ink, size: 11, d: .8 })}
        ${txt(96, 252, 'virtual machines', { size: 11, color: C.ink2, d: .9 })}${txt(280, 252, 'containers', { size: 11, color: C.ink2, d: 1 })}
      `, { label: 'Left: three separate houses, each with its own foundation, like virtual machines. Right: one apartment building with six flats sharing a foundation, like containers' }),
    },
    {
      tag: 'Big idea',
      title: 'A VM pretends to be a whole computer',
      body: `<p>A virtual machine boots its own <b>complete operating system</b>, including its own <b>[[kernel]]</b>: the core part that talks to the hardware.</p>
             <p>A piece of software called a <b>[[hypervisor]]</b> shares the real machine’s hardware between the VMs.</p>`,
      key: 'Every VM carries its own operating system and kernel.',
      scene: () => svg(`
        ${[0, 1, 2].map((i) => {
          const x = 22 + i * 108, col = [C.sky, C.mint, C.coral][i];
          return `<g class="rise" style="--d:${(.5 + i * .15).toFixed(2)}s"><rect x="${x - 6}" y="14" width="100" height="148" rx="16" fill="#fff" stroke="${col}" stroke-width="2"/></g>
            ${tx(x + 44, 32, `VM ${i + 1}`, { size: 11, color: col === C.mint ? '#0B7A60' : col === C.coral ? '#B5321E' : '#2448B8', weight: 800 })}
            ${at(x, 40, bar(88, 28, 'app', col), { d: .6 + i * .15 })}
            ${at(x, 74, bar(88, 28, 'OS files', C.lilac), { d: .7 + i * .15 })}
            ${at(x, 108, bar(88, 44, '', C.steel2), { d: .8 + i * .15 })}
            ${at(x + 4, 117, core(C.lilac), { s: .42, d: .9 + i * .15 })}${txt(x + 59, 128, 'own', { size: 10.5, color: '#fff', d: .9 + i * .15 })}${txt(x + 59, 141, 'kernel', { size: 10.5, color: '#fff', d: .9 + i * .15 })}`;
        }).join('')}
        ${at(16, 172, bar(328, 30, 'hypervisor', '#E0A21E'), { d: .3 })}
        ${at(16, 208, bar(328, 36, 'real hardware: CPU, memory, disk', C.ink), { d: .1 })}
      `, { label: 'Stack: real hardware at the bottom, a hypervisor on top, and three VMs, each with an app, its own operating system files and its own kernel' }),
    },
    {
      tag: 'Big idea',
      title: 'A container shares the kernel',
      body: `<p>A container is a [[process]], not a whole computer. So every container on a machine <b>shares that machine’s kernel</b>. There is no operating system to boot.</p>
             <p>A container still has its own operating system <i>files</i> (its own libraries and tools). It only borrows the kernel.</p>`,
      key: 'Own files, shared kernel.',
      scene: () => svg(`
        ${[0, 1, 2].map((i) => {
          const x = 22 + i * 108, col = [C.sky, C.mint, C.coral][i];
          return `${at(x - 2, 30, container({ color: col, w: 92 }), { d: .6 + i * .15 })}
            ${at(x, 76, bar(88, 28, 'app', col), { d: .7 + i * .15 })}
            ${at(x, 110, bar(88, 28, 'OS files', C.lilac), { d: .8 + i * .15 })}
            ${flow(`M${x + 44} 142 L ${x + 44} 166`, { color: col, dur: 1, dots: 1, delay: 1 + i * .2, r: 3.4 })}`;
        }).join('')}
        <g class="rise" style="--d:.3s"><rect x="16" y="168" width="328" height="36" rx="12" fill="${C.steel2}"/></g>
        ${at(34, 171, core(C.lilac), { s: .5, d: .4 })}
        ${txt(196, 191, 'one shared kernel (the machine’s own OS)', { size: 11, color: '#fff', d: .45 })}
        ${at(16, 210, bar(328, 34, 'real hardware: CPU, memory, disk', C.ink), { d: .1 })}
      `, { label: 'Stack: real hardware, then one shared kernel, then three containers, each with an app and its own operating system files but no kernel of its own' }),
    },
    {
      tag: 'Fact',
      title: 'Two kernel tricks make it work',
      body: `<p>Linux builds containers from two kernel features:</p>
             <ul><li><b>[[Namespaces|namespace]]</b> give a process its own private view: its own process list, network, files and hostname.</li><li><b>[[cgroups|cgroup]]</b> limit and measure what a group of processes may use, such as CPU time and memory.</li></ul>`,
      key: 'Namespaces hide. cgroups limit.',
      scene: () => svg(`
        ${at(150, 92, core(C.lilac), { s: 1, d: .1 })}
        ${txt(180, 172, 'Linux kernel', { size: 12, color: C.ink, d: .2 })}
        <g class="rise" style="--d:.4s"><rect x="14" y="30" width="122" height="196" rx="18" fill="#fff" stroke="${C.sky}" stroke-width="2"/></g>
        ${txt(75, 54, 'namespaces', { size: 13, color: '#2448B8', head: true, d: .5 })}
        ${['own processes', 'own network', 'own files', 'own hostname'].map((l, i) => at(26, 68 + i * 36, bar(98, 26, l, [C.sky, '#3D6BEA', '#2F5BD6', '#2448B8'][i], { size: 10 }), { d: .6 + i * .1 })).join('')}
        <g class="rise" style="--d:.6s"><rect x="224" y="30" width="122" height="196" rx="18" fill="#fff" stroke="${C.mint}" stroke-width="2"/></g>
        ${txt(285, 54, 'cgroups', { size: 13, color: '#0B7A60', head: true, d: .7 })}
        ${at(250, 66, gauge(.62, { color: C.mint }), { s: 1, d: .8 })}${txt(285, 128, 'CPU time', { size: 10.5, color: C.ink2, d: .9 })}
        ${at(250, 140, gauge(.35, { color: C.coral }), { s: 1, d: 1 })}${txt(285, 204, 'memory', { size: 10.5, color: C.ink2, d: 1.1 })}
        ${flow('M138 128 L 152 128', { color: C.sky, dur: 1, dots: 1, delay: 1, r: 3 })}${flow('M210 128 L 222 128', { color: C.mint, dur: 1, dots: 1, delay: 1.2, r: 3 })}
      `, { label: 'The Linux kernel in the middle. Left: namespaces give own processes, network, files and hostname. Right: cgroups meter CPU time and memory' }),
    },
    {
      tag: 'Try it',
      title: 'Fill one server',
      body: `<p>Put apps on one machine, as VMs or as containers. Count how many <b>kernels</b> and <b>operating systems</b> must start.</p>`,
      key: 'Ten VMs boot ten operating systems. Ten containers boot none.',
      mount(el) {
        let k = 'vm', n = 3;
        const paint = widget(el, {
          view: '0 0 360 200', label: 'Apps on one machine as virtual machines or containers, with a count of kernels running',
          controls: `${pills([['vm', 'Virtual machines'], ['ct', 'Containers']], k)}<label class="w-ctrl">Apps <input type="range" data-n min="1" max="6" value="${n}"></label>`,
        }, (sv, ro) => {
          const vm = k === 'vm', cw = 52, gap = 4, x0 = 180 - (n * cw + (n - 1) * gap) / 2;
          const cols = [C.sky, C.mint, C.coral, C.lilac, C.pink, '#E0A21E'];
          let o = `<rect x="10" y="164" width="340" height="30" rx="10" fill="${C.ink}"/>${tx(180, 184, 'one real machine', { size: 11, color: '#fff' })}`;
          if (vm) o += `<rect x="10" y="134" width="340" height="26" rx="9" fill="#E0A21E"/>${tx(180, 151, 'hypervisor', { size: 10.5, color: '#fff' })}`;
          else o += `<rect x="10" y="134" width="340" height="26" rx="9" fill="${C.steel2}"/>${tx(180, 151, '1 shared kernel', { size: 10.5, color: '#fff' })}`;
          for (let i = 0; i < n; i++) {
            const x = x0 + i * (cw + gap), c = cols[i];
            if (vm) {
              o += `<rect x="${x}" y="14" width="${cw}" height="116" rx="10" fill="#fff" stroke="${c}" stroke-width="1.8"/>
                <rect x="${x + 4}" y="20" width="${cw - 8}" height="26" rx="7" fill="${c}"/>${tx(x + cw / 2, 37, 'app', { size: 10.5, color: '#fff' })}
                <rect x="${x + 4}" y="50" width="${cw - 8}" height="26" rx="7" fill="${C.lilac}"/>${tx(x + cw / 2, 67, 'OS', { size: 10.5, color: '#fff' })}
                <rect x="${x + 4}" y="80" width="${cw - 8}" height="44" rx="7" fill="${C.steel2}"/>${tx(x + cw / 2, 99, 'own', { size: 10.5, color: '#fff' })}${tx(x + cw / 2, 113, 'kernel', { size: 10.5, color: '#fff' })}`;
            } else {
              o += `<rect x="${x}" y="70" width="${cw}" height="60" rx="10" fill="#fff" stroke="${c}" stroke-width="1.8"/>
                <rect x="${x + 4}" y="76" width="${cw - 8}" height="24" rx="7" fill="${c}"/>${tx(x + cw / 2, 92, 'app', { size: 10.5, color: '#fff' })}
                <rect x="${x + 4}" y="103" width="${cw - 8}" height="22" rx="7" fill="${C.lilac2}"/>${tx(x + cw / 2, 118, 'files', { size: 10.5, color: '#5638C9' })}`;
            }
          }
          if (!vm) o += tx(180, 40, 'no operating system to boot', { size: 11.5, color: '#0B7A60', weight: 800 });
          sv.innerHTML = o;
          ro.innerHTML = vm ? bad(`${n} kernel${n > 1 ? 's' : ''} running`) + note(`${n} operating system${n > 1 ? 's' : ''} to boot`)
            : good('1 kernel running, shared by all') + note(`${n} app${n > 1 ? 's' : ''}, 0 operating systems to boot`);
          press(el, k);
        });
        el.onclick = (e) => { const b = e.target.closest('[data-v]'); if (b) { k = b.dataset.v; paint(); } };
        el.oninput = (e) => { if (e.target.matches('[data-n]')) { n = +e.target.value; paint(); } };
      },
    },
    {
      tag: 'Fact',
      title: 'Why containers start fast',
      body: `<p>A VM must boot a whole operating system before your app can start, just like a real computer switching on.</p>
             <p>A container skips that. Docker’s guide says a container starts in <b>about a second</b>, and one machine can run many of them. Real times depend on the app inside.</p>`,
      key: 'No operating system to boot, so it starts quickly.',
      scene: () => svg(`
        ${[0, 1].map((i) => {
          const y = 36 + i * 108, col = i ? C.mint : C.lilac;
          return `<g class="rise" style="--d:${(.1 + i * .2).toFixed(2)}s"><rect x="14" y="${y}" width="332" height="92" rx="18" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/></g>
            ${tx(30, y + 24, i ? 'Container' : 'Virtual machine', { size: 12, anchor: 'start', weight: 800, color: i ? '#0B7A60' : '#5638C9' })}
            <rect x="30" y="${y + 40}" width="270" height="12" rx="6" fill="#EEF1FC"/>`;
        }).join('')}
        <rect x="30" y="76" width="200" height="12" rx="6" fill="${C.lilac}" class="fadein" style="--d:.5s"/>
        ${pill(130, 108, 'boots a whole OS first', { bg: C.lilac, size: 10.5, d: .8 })}
        ${at(236, 70, `<rect width="56" height="24" rx="8" fill="${C.sky}"/><text x="28" y="16" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff" font-family="DM Sans, sans-serif">app</text>`, { d: 1.1 })}
        <rect x="30" y="184" width="16" height="12" rx="6" fill="${C.mint}"/>
        ${at(52, 178, `<rect width="56" height="24" rx="8" fill="${C.sky}"/><text x="28" y="16" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff" font-family="DM Sans, sans-serif">app</text>`, { d: .5 })}
        ${pill(170, 216, 'about a second', { bg: '#12997B', size: 10.5, d: .7 })}
        ${at(306, 50, stopwatch(C.lilac), { s: .9, d: .3 })}${at(306, 158, stopwatch(C.mint), { s: .9, d: .4 })}
      `, { label: 'Two lanes. The virtual machine must boot a whole operating system before the app starts. The container starts the app in about a second' }),
    },
    {
      tag: 'Careful',
      title: 'VMs keep things more apart',
      body: `<p>Sharing a kernel has a cost. Containers are kept apart <b>by that shared kernel</b>. VMs are kept apart by the <b>hardware boundary</b> the hypervisor creates.</p>
             <p>So a VM’s walls are stronger. When you run code you don’t trust, that difference matters.</p>`,
      key: 'Containers are lighter. VMs are more strongly walled.',
      scene: () => svg(`
        <g class="rise" style="--d:.1s"><rect x="14" y="24" width="160" height="214" rx="18" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/></g>
        <g class="rise" style="--d:.3s"><rect x="186" y="24" width="160" height="214" rx="18" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/></g>
        ${tx(94, 48, 'VMs', { size: 13, weight: 800, color: '#5638C9' })}${tx(266, 48, 'Containers', { size: 13, weight: 800, color: '#0B7A60' })}
        ${at(30, 72, container({ color: C.sky, w: 48 }), { d: .4 })}${at(112, 72, container({ color: C.coral, w: 48 }), { d: .5 })}
        <g class="pop" style="--d:.7s"><rect x="84" y="62" width="20" height="96" rx="4" fill="${C.steel2}"/>${[0, 1, 2, 3, 4].map((k) => `<path d="M84 ${74 + k * 18} H104" stroke="#fff" stroke-opacity=".25" stroke-width="1.4"/>`).join('')}</g>
        ${pill(94, 184, 'hardware wall', { bg: C.steel2, size: 10.5, d: .9 })}
        ${at(78, 200, shield(C.mint), { s: .7, d: 1.1 })}
        ${at(202, 72, container({ color: C.sky, w: 48 }), { d: .6 })}${at(284, 72, container({ color: C.coral, w: 48 }), { d: .7 })}
        <g class="pop" style="--d:.9s"><rect x="261" y="62" width="10" height="96" rx="4" fill="${C.sky2}" stroke="${C.sky}" stroke-width="1.4"/></g>
        ${pill(266, 184, 'kernel wall', { bg: C.sky, size: 10.5, d: 1.1 })}
        ${txt(266, 222, 'thinner, lighter', { size: 10.5, color: C.muted, d: 1.2 })}
      `, { label: 'Left: two VMs separated by a thick hardware wall with a shield. Right: two containers separated by a thinner kernel wall' }),
    },
    {
      tag: 'Fact',
      title: 'Most of the time, you use both',
      body: `<p>It isn’t one or the other. Cloud servers are usually VMs that <b>run many containers each</b>.</p>
             <p>You met the other case in the first lesson: on a Mac or Windows PC, Docker Desktop hides a small Linux VM, and your containers run inside it.</p>`,
      key: 'Containers often live inside VMs.',
      scene: () => svg(`
        <g class="rise" style="--d:.1s"><rect x="14" y="26" width="164" height="210" rx="20" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/></g>
        ${at(26, 34, cloud(), { s: .5, d: .2 })}${tx(108, 52, 'cloud server', { size: 11.5, weight: 800 })}
        <g class="pop" style="--d:.4s"><rect x="28" y="70" width="136" height="150" rx="16" fill="${C.lilac2}" stroke="${C.lilac}" stroke-width="2" stroke-dasharray="6 5"/></g>
        ${tx(96, 90, 'a VM', { size: 11, color: '#5638C9', weight: 800 })}
        ${[0, 1, 2, 3].map((i) => at(40 + (i % 2) * 60, 104 + Math.floor(i / 2) * 50, container({ color: [C.sky, C.mint, C.coral, '#E0A21E'][i], w: 52 }), { d: .6 + i * .1 })).join('')}
        ${tx(96, 210, 'many containers', { size: 10.5, color: C.ink2 })}
        ${at(200, 78, laptop(), { s: 1.9, d: .3 })}
        <g class="pop" style="--d:.7s"><rect x="226" y="89" width="92" height="54" rx="8" fill="${C.lilac2}" stroke="${C.lilac}" stroke-width="1.8" stroke-dasharray="5 4"/></g>
        ${tx(272, 104, 'Linux VM', { size: 10.5, color: '#5638C9', weight: 800 })}
        ${[0, 1].map((i) => at(238 + i * 38, 112, container({ color: [C.sky, C.pink][i], w: 38 }), { s: .72, d: .9 + i * .1 })).join('')}
        ${txt(272, 200, 'your Mac or', { size: 11, color: C.ink2, d: 1 })}${txt(272, 216, 'Windows PC', { size: 11, color: C.ink2, d: 1 })}
      `, { label: 'Left: a cloud server running a VM with four containers. Right: a laptop running a small Linux VM with two containers inside' }),
    },
    {
      tag: 'Recap',
      title: 'Houses and flats',
      body: `<ul><li>A <b>VM</b> boots its own operating system and <b>its own kernel</b>.</li><li>A <b>container</b> is a process that <b>shares the machine’s kernel</b>.</li><li>Linux builds containers from <b>namespaces</b> and <b>cgroups</b>.</li><li>Containers start fast; VMs keep things more strongly apart. Often you use both.</li></ul>`,
      scene: () => svg(`${ground(236)}
        ${at(22, 140, house(C.sky), { s: .9, d: .1 })}
        ${at(206, 84, block(), { s: 1, d: .3 })}
        ${pill(54, 124, 'VM', { bg: C.lilac, size: 12, d: .5 })}${pill(268, 70, 'containers', { bg: '#12997B', size: 12, d: .6 })}
        ${at(110, 56, nimbus({ mood: 'wink' }), { s: .9, anim: 'float', d: .8 })}
        ${bubble(98, 116, ['Own kernel', 'or shared?'], { w: 98, d: 1 })}
      `, { label: 'Recap: a house labelled VM, an apartment block labelled containers, and Nimbus asking: own kernel or shared?' }),
    },
  ],
  quiz: [
    { q: 'What does every VM have that a container does not?', options: ['Its own kernel', 'Its own hostname', 'Its own files', 'Its own process list'], answer: 0, why: 'A VM boots a complete operating system with its own kernel. Containers get their own files, hostname and process list too, but they share the kernel of the machine they run on.' },
    { q: 'You start 5 containers on one Linux server. How many kernels are running?', options: ['5, one for each container', '6: one each, plus the host’s', 'One, shared by all of them', 'None: containers don’t need one'], answer: 2, why: 'Every container on a machine shares that machine’s single kernel.' },
    { q: 'Which kernel feature limits how much memory a group of processes may use?', options: ['Namespaces', 'cgroups', 'The hypervisor', 'The image'], answer: 1, why: 'cgroups limit and measure resources like CPU time and memory. Namespaces give a private view instead.' },
    { q: 'You must run code from a stranger and want the strongest separation. Which is the safer pick?', options: ['A container, because it starts faster', 'Straight on the machine, with no wall', 'Either: their walls are equally strong', 'A VM, because of its hardware boundary'], answer: 3, why: 'VMs are separated by the hardware boundary the hypervisor creates, which is stronger than a shared kernel.' },
  ],
  recap: 'A <b>virtual machine</b> boots its own operating system and <b>kernel</b>. A <b>container</b> is a process that <b>shares the machine’s kernel</b>, built from <b>namespaces</b> and <b>cgroups</b>, so it starts fast. VMs keep things more strongly apart, and often you use both together.',
  sources: [
    { label: 'Docker Docs: What is a container? (containers versus virtual machines)', url: 'https://docs.docker.com/learn/content/what-is-a-container/' },
    { label: 'man7.org: namespaces(7)', url: 'https://man7.org/linux/man-pages/man7/namespaces.7.html' },
    { label: 'man7.org: cgroups(7)', url: 'https://man7.org/linux/man-pages/man7/cgroups.7.html' },
  ],
};
