import { svg, at, C, server, rack, flow, bubble, pill, txt, nimbus, tile, chip, ground, panel, fire, check, clock, truck, esc } from '../art.js';

const VMC = [C.sky, C.mint, C.lilac, C.coral, C.sun, C.pink];
const OSN = ['Linux', 'Windows', 'Linux', 'Linux', 'Windows', 'Linux'];

/** A virtual machine card, ~w x h, origin top-left. */
function vm(w, h, color, os, app = 'App') {
  return `<rect width="${w}" height="${h}" rx="8" fill="#fff" stroke="${color}" stroke-width="2.2"/>
  <rect width="${w}" height="${Math.min(16, h / 3)}" rx="8" fill="${color}"/><rect y="${Math.min(16, h / 3) - 6}" width="${w}" height="6" fill="${color}"/>
  <text x="${w / 2}" y="${Math.min(16, h / 3) - 4}" text-anchor="middle" font-size="9" font-weight="700" fill="#fff" font-family="DM Sans, sans-serif">${esc(os)}</text>
  <rect x="8" y="${h - 18}" width="${w - 16}" height="10" rx="5" fill="${color}" opacity=".2"/>
  <text x="${w / 2}" y="${h - 10}" text-anchor="middle" font-size="8" font-weight="700" fill="${C.ink}" font-family="DM Sans, sans-serif">${esc(app)}</text>`;
}

/** Small usage meter: level 0..1, ~ 40 x 8 */
const meter = (lvl, color = C.mint) => `<rect width="40" height="7" rx="3.5" fill="#E2E5F6"/><rect width="${Math.max(3, 40 * lvl)}" height="7" rx="3.5" fill="${color}" class="grow-x"/>`;

export default {
  id: 'virtualization',
  title: 'Virtualization: one machine, many computers',
  steps: [
    {
      tag: 'Story',
      title: 'One app, one server',
      body: `<p>For years, many companies gave every app its own physical server: one for email, one for the website, one for payroll. Keeping apps apart felt safe.</p>
             <p>The problem? Most of those servers spent much of their day <b>doing very little</b>. Yet each one still cost money, power, cooling and space.</p>`,
      key: 'Lots of servers, lots of idle hardware.',
      scene: () => svg(`${ground()}
        ${['Email', 'Website', 'Payroll', 'Reports'].map((n, i) => `
          ${at(26 + i * 82, 104, server({ led: i === 1 ? C.mint : '#9AA2D6' }), { d: i * .12 })}
          ${txt(48 + i * 82, 196, n, { size: 11, d: .3 + i * .12 })}
          ${at(28 + i * 82, 208, meter(i === 1 ? .45 : .12 + i * .03, i === 1 ? C.sun : C.mint), { anim: 'fadein', d: .6 + i * .12 })}`).join('')}
        ${bubble(110, 22, ['“Zzz… I’m mostly idle”'], { w: 140, d: 1, tail: 'bl' })}
        ${txt(180, 248, 'bars = how busy each server is (example)', { size: 9, color: C.muted, d: 1.2 })}
      `, { label: 'Four servers, each running one app and mostly idle' }),
    },
    {
      tag: 'Big idea',
      title: 'Split one machine into many',
      body: `<p><b>[[virtualization]]</b> uses software to divide one physical server into several separate <b>[[virtual machines|vm]]</b> (VMs).</p>
             <p>Each VM behaves like its own computer, with its own <b>[[operating system|os]]</b> and apps. The apps inside can’t tell they’re sharing.</p>`,
      key: 'One real server can host many virtual ones.',
      scene: () => svg(`${ground()}
        ${panel(40, 40, 280, 170, { fill: C.steel, stroke: C.steel, r: 18, anim: 'rise' })}
        ${txt(180, 62, 'ONE physical server', { size: 12, color: '#fff', d: .2 })}
        ${[0, 1, 2].map((i) => at(58 + i * 84, 78, vm(76, 110, VMC[i], OSN[i], ['Email', 'Website', 'Payroll'][i]), { d: .5 + i * .2 })).join('')}
        ${pill(180, 228, '3 virtual machines inside', { bg: C.sky, d: 1.2 })}
      `, { label: 'One physical server containing three virtual machines' }),
    },
    {
      tag: 'Big idea',
      title: 'Meet the hypervisor',
      body: `<p>The magic layer is called a <b>[[hypervisor]]</b>. It sits between the real hardware and the VMs.</p>
             <p>It hands each VM its share of the <b>[[cpu]]</b>, <b>[[ram|ram]]</b> and <b>[[storage]]</b>, and keeps the VMs walled off from each other.</p>`,
      key: 'Hardware → hypervisor → virtual machines.',
      scene: () => svg(`
        ${[0, 1, 2].map((i) => at(46 + i * 92, 18, vm(84, 96, VMC[i], OSN[i]), { anim: 'rise', d: .9 + i * .15 })).join('')}
        ${panel(40, 126, 280, 34, { fill: C.sun, stroke: C.sun, r: 12, anim: 'rise', d: .45 })}
        ${txt(180, 148, 'Hypervisor', { size: 14, head: true, d: .55 })}
        ${panel(40, 170, 280, 58, { fill: C.steel, stroke: C.steel, r: 14, anim: 'rise' })}
        ${txt(180, 188, 'Physical hardware', { size: 11, color: '#fff', d: .1 })}
        ${pill(100, 210, 'CPU', { bg: C.sky, d: .2 })}
        ${pill(160, 210, 'RAM', { bg: C.lilac, d: .25 })}
        ${pill(230, 210, 'Storage', { bg: C.mint, d: .3 })}
        ${txt(180, 250, 'Each VM gets a share of the hardware', { size: 10, color: C.muted, d: 1.4 })}
      `, { label: 'Layers: hardware at the bottom, hypervisor in the middle, three VMs on top' }),
    },
    {
      tag: 'Try it',
      title: 'Pack the server',
      body: `<p>Drag the slider to add virtual machines to one physical server. Watch the hardware go from mostly idle to well used.</p>
             <p>The numbers here are an <b>illustration</b>, not a measurement. Real limits depend on the server and on how hungry each VM is.</p>`,
      key: 'More VMs per server = less wasted hardware (up to a sensible limit).',
      mount(el) {
        el.innerHTML = `<div class="w">
          <svg viewBox="0 0 340 168" role="img" aria-label="One server holding a chosen number of virtual machines"></svg>
          <div class="w-readout" aria-live="polite"></div>
          <div class="w-ctrl"><span>VMs</span><input type="range" min="1" max="6" value="1" aria-label="Number of virtual machines"><b class="n">1</b></div>
        </div>`;
        const s = el.querySelector('svg'), r = el.querySelector('input'), out = el.querySelector('.w-readout'), n = el.querySelector('.n');
        let last = 0;
        const draw = () => {
          const k = +r.value; n.textContent = k;
          let vms = '';
          for (let i = 0; i < 6; i++) {
            const x = 22 + (i % 3) * 64, y = 30 + Math.floor(i / 3) * 64;
            vms += i < k
              ? `<g transform="translate(${x} ${y})"><g class="${i >= last ? 'pop' : ''}">${vm(56, 56, VMC[i], OSN[i], `App ${i + 1}`)}</g></g>`
              : `<rect x="${x}" y="${y}" width="56" height="56" rx="8" fill="none" stroke="#565F9E" stroke-dasharray="4 4"/>`;
          }
          last = k;
          const lvl = k / 6; // illustrative only
          const col = k <= 2 ? C.coral : k <= 4 ? C.sun : C.mint;
          s.innerHTML = `<rect x="10" y="6" width="214" height="156" rx="14" fill="${C.steel}"/>
            <text x="117" y="22" text-anchor="middle" font-size="10" font-weight="700" fill="#fff" font-family="DM Sans, sans-serif">One physical server</text>${vms}
            <text x="282" y="22" text-anchor="middle" font-size="10" font-weight="700" fill="${C.ink}" font-family="DM Sans, sans-serif">Hardware used</text>
            <rect x="262" y="30" width="40" height="132" rx="10" fill="#E2E5F6"/>
            <rect x="262" y="${30 + 132 * (1 - lvl)}" width="40" height="${132 * lvl}" rx="10" fill="${col}" style="transition:all .4s ease"/>`;
          const msg = k <= 2 ? ['bad', 'Mostly idle: paying for unused hardware'] : k <= 4 ? ['', 'Getting better'] : ['good', 'Well used. Stop here: leave some headroom'];
          out.innerHTML = `<span class="${msg[0]}">${msg[1]}</span><span>illustrative</span>`;
        };
        r.addEventListener('input', draw); draw();
        return () => r.removeEventListener('input', draw);
      },
    },
    {
      tag: 'Fact',
      title: 'Why everyone loved it',
      body: `<ul><li><b>Less waste</b>: fewer physical servers do the same work, saving money, power and space.</li>
        <li><b>Speed</b>: a new VM can be created in minutes. Buying a new physical server can take weeks.</li>
        <li><b>Isolation</b>: VMs are walled off, so one VM’s problems don’t spill into the others.</li>
        <li><b>Mobility</b>: a VM can be moved to another physical server, for example before maintenance.</li></ul>`,
      key: 'Less waste, faster setup, safer separation, easy moves.',
      scene: () => svg(`
        ${tile(40, 30, `<g transform="translate(-2 -8) scale(.68)">${server()}</g>`, { bg: C.mint2, size: 64, d: .05 })}
        ${txt(72, 112, 'Less waste', { size: 12, d: .2 })}
        ${tile(118, 30, `<g transform="translate(0 0)">${clock(C.sky)}</g>`, { bg: C.sky2, size: 64, d: .15 })}
        ${txt(150, 112, 'Minutes', { size: 12, d: .3 })}
        ${tile(196, 30, `<path d="M13 0 L26 5 V13 C26 21 20 26 13 28 C6 26 0 21 0 13 V5Z" fill="${C.lilac}"/><path d="M8 14 l4 4 l7 -8" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/>`, { bg: C.lilac2, size: 64, d: .25 })}
        ${txt(228, 112, 'Isolation', { size: 12, d: .4 })}
        ${tile(274, 30, `<g transform="translate(-11 -1) scale(.68)">${truck()}</g>`, { bg: C.coral2, size: 64, d: .35 })}
        ${txt(306, 112, 'Mobility', { size: 12, d: .5 })}
        ${at(120, 150, nimbus({ mood: 'wow' }), { s: 1, anim: 'float', d: .6 })}
        ${bubble(196, 150, ['Same hardware,', 'way more work!'], { w: 112, d: .9, tail: 'l' })}
      `, { label: 'Four benefits: less waste, speed, isolation, mobility' }),
    },
    {
      tag: 'Big idea',
      title: 'When one VM crashes…',
      body: `<p>Imagine the payroll VM crashes because of a bug. On a well-run hypervisor, the email and website VMs <b>keep running</b>. They don’t share an operating system, so the crash stays inside its own walls.</p>
             <p>That’s <b>isolation</b>, and it’s why different customers can safely share the same physical hardware in the cloud.</p>`,
      key: 'A problem in one VM stays in that VM.',
      scene: () => svg(`${ground()}
        ${panel(30, 52, 300, 150, { fill: C.steel, stroke: C.steel, r: 18, anim: 'rise' })}
        ${[0, 1, 2].map((i) => at(48 + i * 96, 72, vm(84, 110, i === 2 ? '#B9BFDC' : VMC[i], OSN[i], ['Email', 'Website', 'Payroll'][i]), { d: .3 + i * .15 })).join('')}
        ${at(277, 110, fire(), { s: 1.2, anim: 'pop', d: 1 })}
        ${at(79, 30, check(), { d: 1.2 })}${at(175, 30, check(), { d: 1.3 })}
        ${pill(180, 226, 'Crash stays here', { bg: C.coral, d: 1.4 })}
      `, { label: 'One crashed VM while the other two keep running' }),
    },
    {
      tag: 'Fact',
      title: 'An old idea that took over',
      body: `<p>Virtual machines are not new. In <b>1964</b> IBM began CP-40, a research system that ran virtual machines on its big <b>[[mainframe|mainframe]]</b> computers.</p>
             <p>In <b>1999</b> VMware released VMware Workstation, which made it practical to run several virtual machines on ordinary PCs. Soon data centers everywhere were virtualizing their servers.</p>`,
      key: '1964: VMs on mainframes. 1999: VMs on everyday PCs.',
      scene: () => svg(`
        ${`<path d="M40 150 H320" stroke="${C.ink2}" stroke-width="3" stroke-linecap="round" class="draw" style="--len:300"/>`}
        ${at(70, 136, `<circle cx="14" cy="14" r="14" fill="${C.lilac}"/>`, { d: .4 })}
        ${txt(84, 192, '1964', { size: 20, head: true, d: .5 })}
        ${txt(84, 212, 'IBM CP-40', { size: 11, color: C.muted, d: .6 })}
        ${at(42, 36, `<rect width="86" height="86" rx="10" fill="${C.steel}"/>${[0, 1, 2, 3].map((r) => `<rect x="10" y="${10 + r * 18}" width="66" height="10" rx="3" fill="${C.steel2}"/><circle cx="18" cy="${15 + r * 18}" r="2" fill="${C.sun}" class="blink" style="--d:${r * .2}s"/>`).join('')}`, { d: .55 })}
        ${at(262, 136, `<circle cx="14" cy="14" r="14" fill="${C.sky}"/>`, { d: .9 })}
        ${txt(276, 192, '1999', { size: 20, head: true, d: 1 })}
        ${txt(276, 212, 'VMware Workstation', { size: 11, color: C.muted, d: 1.1 })}
        ${at(232, 60, `<rect x="0" y="0" width="60" height="40" rx="5" fill="${C.ink}"/><rect x="4" y="4" width="52" height="32" rx="2" fill="${C.sky2}"/>${[0, 1, 2].map((i) => `<rect x="${7 + i * 17}" y="10" width="14" height="20" rx="3" fill="${VMC[i]}"/>`).join('')}<rect x="22" y="40" width="16" height="10" fill="#C7CCE6"/><rect x="12" y="50" width="36" height="4" rx="2" fill="#C7CCE6"/>`, { d: 1.05 })}
        ${txt(180, 120, 'mainframe → PC', { size: 10, color: C.muted, d: .8 })}
      `, { label: 'Timeline: IBM CP-40 in 1964 and VMware Workstation in 1999' }),
    },
    {
      tag: 'Big idea',
      title: 'The engine under the cloud',
      body: `<p>Virtualization is what makes renting a server in minutes possible. When you launch a typical <b>[[Amazon EC2|ec2]]</b> instance, you get a virtual machine running on AWS hardware.</p>
             <p>The same physical machine may host VMs for other customers, each kept isolated. AWS builds its own virtualization system for this, called the <b>Nitro System</b>.</p>`,
      key: 'Cloud servers are (mostly) virtual machines on shared hardware.',
      scene: () => svg(`${ground()}
        ${at(40, 110, rack({ units: 5 }), { d: .1 })}
        ${at(256, 110, rack({ units: 5, led: C.sky }), { d: .2 })}
        ${panel(118, 92, 124, 120, { fill: '#fff', stroke: '#CBD5FA', r: 16, d: .3 })}
        ${[0, 1, 2, 3].map((i) => at(130 + (i % 2) * 54, 104 + Math.floor(i / 2) * 52, vm(46, 44, VMC[i], ['You', 'Shop', 'Bank', 'Game'][i], 'VM'), { d: .6 + i * .12 })).join('')}
        ${pill(180, 76, 'Customers share hardware, not VMs', { bg: C.ink, d: 1.1 })}
        ${at(150, 4, nimbus({ mood: 'wink' }), { s: .8, anim: 'float', d: 1.3 })}
      `, { label: 'Cloud racks with one server hosting VMs for four different customers' }),
    },
    {
      tag: 'Recap',
      title: 'Virtualization in one breath',
      body: `<ul><li>Old way: one app per physical server, lots of idle hardware.</li>
        <li>A <b>hypervisor</b> splits one server into many isolated <b>virtual machines</b>, each with its own OS.</li>
        <li>Benefits: less waste, faster setup, isolation, easy moves.</li>
        <li>It’s the engine that lets clouds rent you servers in minutes.</li></ul>`,
      scene: () => svg(`${ground()}
        ${panel(70, 70, 220, 140, { fill: C.steel, stroke: C.steel, r: 18, anim: 'rise' })}
        ${[0, 1, 2, 3, 4, 5].map((i) => at(84 + (i % 3) * 68, 84 + Math.floor(i / 3) * 62, vm(60, 54, VMC[i], OSN[i]), { d: .2 + i * .1 })).join('')}
        ${at(260, 16, nimbus({ mood: 'happy' }), { s: .9, anim: 'float', d: .8 })}
      `, { label: 'Recap: one server holding six virtual machines' }),
    },
  ],
  quiz: [
    { q: 'What does a hypervisor do?', options: ['Cools the server down', 'Creates and runs virtual machines on real hardware', 'Connects your phone to Wi-Fi', 'Stores backups'], answer: 1, why: 'The [[hypervisor]] sits between the hardware and the VMs, sharing out CPU, memory and storage and keeping VMs apart.' },
    { q: 'Why did companies start virtualizing servers?', options: ['Physical servers were often mostly idle, wasting money', 'Virtual machines never crash', 'It made the internet faster', 'Laws required it'], answer: 0, why: 'One-app-per-server left lots of hardware unused. Packing several VMs onto one machine wastes far less.' },
    { q: 'One VM crashes. What usually happens to the other VMs on the same server?', options: ['They all crash too', 'They keep running, thanks to isolation', 'They merge into one VM', 'The server deletes them'], answer: 1, why: 'VMs are isolated from each other, so a crash in one normally stays inside that VM.' },
    { q: 'When you rent a typical Amazon EC2 instance, what are you usually getting?', options: ['A whole data center', 'A virtual machine on AWS hardware', 'A laptop delivered to you', 'Only storage space'], answer: 1, why: 'Most EC2 instances are virtual machines. (AWS also offers “bare metal” instances for special cases.)' },
  ],
  recap: '<b>Virtualization</b> lets one physical server run many isolated <b>virtual machines</b>, and that is the engine that lets the cloud rent you servers in minutes.',
  sources: [
    { label: 'AWS: What is virtualization?', url: 'https://aws.amazon.com/what-is/virtualization/' },
    { label: 'IBM: What is virtualization?', url: 'https://www.ibm.com/think/topics/virtualization' },
    { label: 'IBM: What is VMware? (CP-40 and VMware history)', url: 'https://www.ibm.com/think/topics/vmware' },
    { label: 'AWS Nitro System', url: 'https://aws.amazon.com/ec2/nitro/' },
  ],
};
