import { svg, at, C, server, laptop, person, db, check, cross, gear, flow, pill, txt, bubble, nimbus, ground, esc } from '../art.js';
import { terminal, doc, folder, robot, key, packet, shield } from '../art2.js';
import { card, grid, area, tx, code, widget, good, bad, note } from '../kit.js';
import { glow } from '../light.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';

// Light bulb, ~30 x 44. on: glowing.
const bulb = (on) => `${on ? `<circle cx="15" cy="15" r="24" fill="${glow(C.sun, 0.75)}" class="throb"/>` : ''}<path d="M15 0 a15 15 0 0 1 9 27 v5 h-18 v-5 a15 15 0 0 1 9 -27z" fill="${on ? C.sun : '#DDE3F7'}" stroke="${on ? '#E0A21B' : '#B9C2E6'}" stroke-width="1.6"/><rect x="6" y="33" width="18" height="5" rx="2" fill="${C.steel3}"/><rect x="8" y="39" width="14" height="4" rx="2" fill="${C.steel2}"/>${on ? '<path d="M9 9 a8 8 0 0 1 5 -4" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>' : ''}`;
// Wall switch, ~22 x 34.
const toggle = (up) => `<rect width="22" height="34" rx="5" fill="#fff" stroke="#C9D3F5" stroke-width="1.6"/><rect x="6" y="${up ? 5 : 17}" width="10" height="12" rx="3" fill="${C.ink2}"/>`;

// ----- the idempotence game -----
function game(el) {
  const fresh = () => [{ n: 'web1', inst: false, run: false }, { n: 'web2', inst: true, run: false }, { n: 'web3', inst: true, run: true }];
  let hosts = fresh(), runs = 0, recap = null, msg = '';
  const paint = widget(el, {
    view: '0 0 360 206', label: 'Three web servers, each showing whether nginx is installed and running, and the result of the last playbook run',
    controls: `<div class="w-row"><button class="w-pill" data-a="run">▶ Run the playbook</button><button class="w-pill" data-a="break">Stop nginx on web2</button><button class="w-pill" data-a="reset">↺ Reset</button></div>`,
  }, (sv, ro) => {
    sv.innerHTML = hosts.map((h, i) => {
      const x = 8 + i * 118, ch = recap ? recap[i] : null;
      const row = (y, label, ok) => `<circle cx="${x + 16}" cy="${y}" r="5.5" fill="${ok ? C.mint : C.coral}"/>${tx(x + 27, y + 4, label, { size: 10.5, anchor: 'start', color: ok ? C.ink : '#B5321E' })}`;
      return `<rect x="${x}" y="6" width="108" height="112" rx="14" fill="#fff" stroke="${ch ? (ch.c ? C.sun : C.mint) : '#D5DCF7'}" stroke-width="${ch ? 2.4 : 1.8}"/>
        <g transform="translate(${x + 10} 16) scale(.62)">${server({ led: h.run ? C.mint : C.coral })}</g>${tx(x + 46, 34, h.n, { size: 12.5, anchor: 'start', weight: 800 })}${tx(x + 46, 50, 'web group', { size: 10.5, anchor: 'start', color: C.muted })}
        ${row(70, h.inst ? 'installed' : 'not installed', h.inst)}${row(90, h.run ? 'running' : 'stopped', h.run)}`;
    }).join('') + `<rect x="8" y="128" width="344" height="72" rx="12" fill="#161A36"/>
      <text x="20" y="148" font-size="10.5" font-weight="800" fill="#A9B2E6" ${MONO}>${recap ? `PLAY RECAP · run ${runs}` : 'not run yet'}</text>
      ${recap ? recap.map((r, i) => `<text x="20" y="${166 + i * 14}" font-size="10.5" font-weight="600" fill="${r.c ? '#FFC23D' : '#5BE3B5'}" ${MONO}>${esc(`${hosts[i].n} : ok=3  changed=${r.c}  failed=0`).replace(/ {2}/g, '\u00A0\u00A0')}</text>`).join('') : `<text x="20" y="168" font-size="10.5" font-weight="600" fill="#DCE2FF" ${MONO}>$ ansible-playbook -i inventory.ini site.yml</text>`}`;
    ro.innerHTML = msg || note('Each server starts in a different state. Run the playbook.');
  });
  el.onclick = (e) => {
    const b = e.target.closest('[data-a]'); if (!b) return;
    const a = b.dataset.a;
    if (a === 'reset') { hosts = fresh(); runs = 0; recap = null; msg = ''; }
    if (a === 'break') { hosts[1].run = false; recap = null; msg = bad('Someone stopped nginx on web2 by hand. It has drifted.'); }
    if (a === 'run') {
      runs++;
      recap = hosts.map((h) => ({ c: (h.inst ? 0 : 1) + (h.run ? 0 : 1) }));
      hosts.forEach((h) => { h.inst = true; h.run = true; });
      const total = recap.reduce((t, r) => t + r.c, 0);
      msg = total ? good(`${total} change${total > 1 ? 's' : ''} made, only where needed`) : good('changed=0 everywhere: already right, so nothing was touched');
    }
    paint();
  };
  return () => { el.onclick = null; };
}

export default {
  id: 'lx-ansible',
  title: 'Managing many servers: Ansible',
  steps: [
    {
      tag: 'Story',
      title: 'One checklist, fifty shops',
      body: `<p>A shop chain’s head office doesn’t phone 50 managers with 50 different instructions. It writes <b>one checklist</b> (“lights on, till open, prices updated”) and every shop follows it.</p>
             <p>[[Ansible|ansible]] does this for servers. You write the checklist once, and Ansible makes every server match it.</p>`,
      key: 'Describe how servers should look once. Ansible makes them match.',
      scene: () => svg(`${ground()}
        ${at(22, 150, laptop(), { s: 1.15 })}${at(38, 84, doc({ lines: 4, accent: C.lilac }), { s: 1.05, d: .3 })}${pill(60, 70, 'one checklist', { bg: C.lilac, size: 10.5, d: .5 })}
        ${[0, 1, 2].map((r) => [0, 1].map((c) => {
          const x = 220 + c * 66, y = 20 + r * 70, i = r * 2 + c;
          return `${flow(`M112 170 C 160 170, 170 ${y + 34}, ${x - 6} ${y + 34}`, { color: [C.sky, C.mint, C.lilac][r], dur: 1.4, dots: 1, delay: .6 + i * .12 })}${at(x, y, server(), { s: .85, d: .4 + i * .1 })}${at(x + 30, y + 40, check(), { s: .7, d: 1.4 + i * .12 })}`;
        }).join('')).join('')}
      `, { label: 'A laptop with one checklist sends it to six servers, and each server gets a green tick' }),
    },
    {
      tag: 'Big idea',
      title: 'No agent: just SSH and Python',
      body: `<p>Ansible runs on one machine, the [[control node|control-node]]. The servers it manages are [[managed nodes|managed-node]].</p>
             <p>It logs in with plain [[SSH|ssh]] and your normal accounts, sends a small program (a [[module|ansible-module]]) and runs it. The servers need only <b>Python</b> and an SSH login, nothing else installed. That’s why Ansible is called [[agentless|agentless]].</p>`,
      key: 'If you can SSH in and Python is there, Ansible can manage it.',
      scene: () => svg(`
        ${at(14, 104, laptop(), { s: 1.1 })}${txt(56, 184, 'control node', { size: 11 })}${txt(56, 198, 'Ansible lives here', { size: 10, color: C.muted })}
        ${flow('M104 128 C 150 128, 190 128, 236 128', { color: C.sky, dur: 1.4, dots: 2, delay: .4 })}
        ${pill(170, 104, 'SSH', { bg: C.ink, size: 11, d: .3 })}${at(150, 140, packet({ color: C.lilac, label: 'module' }), { s: 1.2, d: .8, anim: 'float' })}
        ${at(254, 90, server({ led: C.mint }), { s: 1.2 })}${txt(280, 184, 'managed node', { size: 11 })}
        ${pill(280, 206, 'needs: SSH + Python', { bg: C.mint, size: 10.5, d: 1 })}
        ${at(300, 24, robot({ color: C.muted, mood: 'oops' }), { s: .8, d: 1.2 })}${at(326, 66, cross(), { s: .8, d: 1.4 })}${txt(258, 36, 'no agent', { size: 11, color: '#B5321E', d: 1.3, anchor: 'end' })}${txt(258, 50, 'to install', { size: 10, color: C.muted, d: 1.3, anchor: 'end' })}
      `, { label: 'A laptop control node sends a small module over SSH to a server that needs only SSH and Python; no agent robot is installed' }),
    },
    {
      tag: 'Big idea',
      title: 'Inventory: the list of servers',
      body: `<p>The [[inventory|ansible-inventory]] lists your servers and puts them in <b>groups</b>. Then you can say “do this to <code>web</code>”, not 20 names.</p>
             <p>The group <code>all</code> always holds every server. Test the list with <code>ansible all -i inventory.ini -m ansible.builtin.ping</code>. It answers <code>pong</code> if Ansible can log in and run Python. It is not a network ping.</p>`,
      key: 'Groups let one line target many servers.',
      scene: () => svg(`
        ${code(12, 20, 150, ['[web]', ['web1.example.com', '#9FE6CB'], ['web2.example.com', '#9FE6CB'], '', '[db]', ['db1.example.com', '#C9B8FF']], { size: 10.5 })}
        ${area(176, 14, 176, 232, 'all', { color: C.ink2, fill: '#fff', fo: .35, d: .2 })}
        ${area(188, 38, 152, 104, 'web', { color: C.mint, fill: C.mint2, d: .4 })}
        ${at(208, 66, server(), { s: .9, d: .5 })}${at(276, 66, server(), { s: .9, d: .6 })}
        ${area(188, 152, 152, 84, 'db', { color: C.lilac, fill: C.lilac2, d: .7 })}
        ${at(246, 176, db(), { s: 1.15, d: .8 })}
        ${pill(88, 178, 'ping → pong', { bg: C.ink, size: 10.5, d: 1 })}
      `, { label: 'An inventory file with web and db groups, drawn as two web servers and one database inside a larger all group' }),
    },
    {
      tag: 'Big idea',
      title: 'A playbook is the checklist',
      body: `<p>A [[playbook|playbook]] is a [[YAML|yaml]] file. It holds <b>plays</b>: each play picks some hosts and runs <b>tasks</b> on them. Each task calls one module with arguments.</p>
             <p>Notice the words: not “install nginx” but <code>state: present</code>, and <code>state: started</code>. You describe the result, not the steps. <code>become: true</code> runs the tasks with sudo.</p>`,
      key: 'Play → hosts + tasks. Task → one module + the state you want.',
      scene: () => svg(`
        ${code(10, 10, 236, ['- name: Set up web servers', ['  hosts: web', '#9FE6CB'], '  become: true', '  tasks:', '    - name: Install nginx', ['      ansible.builtin.apt:', '#C9B8FF'], '        name: nginx', ['        state: present', '#FFC23D'], '    - name: Start nginx', ['      ansible.builtin.service:', '#C9B8FF'], '        name: nginx', ['        state: started', '#FFC23D'], ['        enabled: true', '#FFC23D']], { size: 10 })}
        ${pill(304, 46, 'which servers', { bg: C.mint, size: 10.5, d: .6 })}
        ${pill(304, 112, 'module', { bg: C.lilac, size: 10.5, d: .8 })}
        ${pill(304, 146, 'the result', { bg: C.sun, fg: C.ink, size: 10.5, d: 1 })}
        ${pill(304, 228, 'and at boot', { bg: C.sun, fg: C.ink, size: 10.5, d: 1.2 })}
        <path d="M250 46 H262" stroke="${C.mint}" stroke-width="2" class="fadein" style="--d:.6s"/><path d="M250 112 H272" stroke="${C.lilac}" stroke-width="2" class="fadein" style="--d:.8s"/>
        <path d="M250 146 H270" stroke="${C.sun}" stroke-width="2" class="fadein" style="--d:1s"/><path d="M250 228 H264" stroke="${C.sun}" stroke-width="2" class="fadein" style="--d:1.2s"/>
      `, { label: 'A YAML playbook for web servers that installs nginx with the apt module and keeps it started with the service module' }),
    },
    {
      tag: 'Fact',
      title: 'Modules: a ready-made toolbox',
      body: `<p>Ansible ships with modules for everyday jobs, so you rarely write commands yourself:</p>
             <ul><li><code>apt</code> / <code>dnf</code>: install or remove packages</li><li><code>service</code>: start, stop, enable at boot</li><li><code>copy</code> / <code>template</code>: put files and filled-in config files on servers</li><li><code>user</code>: create accounts</li></ul>
             <p>Their full names start with <code>ansible.builtin.</code></p>`,
      key: 'Pick the module that matches the job.',
      scene: () => svg(grid([
        { title: 'apt / dnf', lines: ['packages'], icon: `<g transform="translate(-1 4) scale(.55)">${folder({ color: C.sun })}</g>`, color: C.sun },
        { title: 'service', lines: ['start, stop, boot'], icon: `<g transform="translate(-2 -2) scale(.95)">${gear(C.sky)}</g>`, color: C.sky },
        { title: 'copy', lines: ['put a file there'], icon: `<g transform="translate(2 -1) scale(.58)">${doc({ accent: C.mint })}</g>`, color: C.mint },
        { title: 'template', lines: ['config, filled in'], icon: `<g transform="translate(2 -1) scale(.58)">${doc({ accent: C.lilac, lines: 3 })}</g>`, color: C.lilac },
        { title: 'user', lines: ['accounts'], icon: `<g transform="translate(5 -2) scale(.6)">${person({ color: C.coral })}</g>`, color: C.coral },
        { title: 'ping', lines: ['can I log in?'], icon: `<g transform="translate(-6 4) scale(.85)">${key(C.ink2)}</g>`, color: C.ink2 },
      ], { x: 16, y: 18, w: 160, h: 68, gap: 10 }), { label: 'Six module cards: apt or dnf for packages, service, copy, template, user and ping' }),
    },
    {
      tag: 'Big idea',
      title: '“Lights on”, not “flip the switch”',
      body: `<p>Tell a cleaner “flip the switch” twice, and the lights end up <b>off</b>. Tell them “make sure the lights are on” twice, and they stay on.</p>
             <p>Ansible modules work the second way. They check first and change only what is different. Running a playbook again is safe. This is called being [[idempotent|idempotent]].</p>`,
      key: 'Run it once or ten times: same result.',
      scene: () => svg(`
        ${area(12, 14, 164, 232, '“flip the switch”', { color: C.coral, fill: C.coral2, fo: .5, size: 10.5 })}
        ${area(184, 14, 164, 232, '“lights: on”', { color: C.mint, fill: C.mint2, fo: .5, size: 10.5 })}
        ${[['run 1', true, true], ['run 2', false, true]].map(([r, a, b], i) => `
          ${txt(36, 70 + i * 92, r, { size: 10.5, color: C.muted, d: .2 + i * .5, anchor: 'start' })}${at(80, 40 + i * 92, bulb(a), { d: .3 + i * .5 })}${at(132, 46 + i * 92, toggle(a), { d: .3 + i * .5 })}${txt(94, 104 + i * 92, a ? 'on' : 'off!', { size: 11, color: a ? C.ink : '#B5321E', d: .4 + i * .5 })}
          ${txt(208, 70 + i * 92, r, { size: 10.5, color: C.muted, d: .2 + i * .5, anchor: 'start' })}${at(252, 40 + i * 92, bulb(b), { d: .3 + i * .5 })}${at(304, 46 + i * 92, toggle(true), { d: .3 + i * .5 })}${txt(266, 104 + i * 92, i ? 'still on' : 'on', { size: 11, d: .4 + i * .5 })}`).join('')}
        ${at(84, 212, cross(), { d: 1.3 })}${at(256, 212, check(), { d: 1.3 })}
      `, { label: 'Flipping a switch twice turns the light off; asking for lights on twice keeps it on' }),
    },
    {
      tag: 'Try it',
      title: 'Run it again and again',
      body: `<p>Three web servers start in different states. Run the playbook from the last step, run it again, then break one by hand and run it once more. Watch <code>changed=</code>.</p>`,
      key: 'changed=0 on a second run is what you want to see.',
      mount: game,
    },
    {
      tag: 'Careful',
      title: 'One mistake, fifty servers',
      body: `<p>Ansible repeats your mistakes everywhere, fast. So:</p>
             <ul><li>Add <code>--check</code> to see what <b>would</b> change, without changing anything.</li><li>Try one server first with <code>--limit web1</code>.</li><li>Prefer real modules over <code>command</code> or <code>shell</code>. Ansible can’t know what a raw command did, so it runs it on every run, unless you add <code>creates:</code>.</li></ul>`,
      key: 'Check mode first, one server next, then all of them.',
      scene: () => svg(`
        ${at(12, 14, terminal(['$ ansible-playbook -i inventory.ini \\', '    site.yml --check --limit web1', ['web1 : ok=3  changed=1  failed=0', '#FFC23D'], ['(nothing was really changed)', '#A9B2E6']].map((l) => (Array.isArray(l) ? [l[0].replace(/ {2,}/g, (m) => ' '.repeat(m.length)), l[1]] : l)), { w: 336, h: 112, size: 10, title: 'control node' }))}
        ${code(12, 140, 224, ['- name: Run setup once', '  ansible.builtin.command:', '    cmd: /opt/app/setup.sh', ['    creates: /opt/app/.done', '#FFC23D']], { size: 10, d: 1.2 })}
        ${at(266, 148, shield(C.mint), { s: 1.3, d: 1.5 })}${txt(288, 224, 'skips if done', { size: 10.5, d: 1.6 })}
      `, { label: 'A terminal runs the playbook in check mode on one server, and a command task uses creates so it runs only once' }),
    },
    {
      tag: 'Recap',
      title: 'Many servers, one source of truth',
      body: `<ul><li><b>Agentless</b>: SSH + Python on the servers.</li><li><b>Inventory</b>: servers in groups.</li><li><b>Playbook</b>: plays → tasks → modules.</li><li><b>Idempotent</b>: describe the state, run it as often as you like.</li><li><code>--check</code> and <code>--limit</code> before going wide.</li></ul>`,
      scene: () => svg(`${ground()}
        ${at(30, 120, laptop(), { s: 1.1 })}${at(44, 58, doc({ lines: 4, accent: C.lilac }), { s: 1 })}
        ${[0, 1, 2, 3].map((i) => `${at(160 + i * 46, 150, server({ led: C.mint }), { s: .8, d: .3 + i * .12 })}${at(176 + i * 46, 126, check(), { s: .65, d: .8 + i * .12 })}`).join('')}
        ${flow('M118 150 L 156 170', { color: C.mint, dur: 1, dots: 2, delay: .5 })}
        ${at(232, 16, nimbus({ mood: 'happy' }), { s: 1.05, anim: 'float', d: 1.1 })}${pill(150, 40, 'changed=0', { bg: C.mint, size: 11, d: 1.3 })}
      `, { label: 'Recap: a laptop with one playbook and four servers all ticked green, reporting changed equals zero' }),
    },
  ],
  quiz: [
    { q: 'What must a server have before Ansible can manage it?', options: ['The Ansible agent running as a service', 'An SSH login and Python', 'A graphical desktop', 'A copy of the playbook'], answer: 1, why: 'Ansible is [[agentless|agentless]]: it logs in over SSH and runs small Python programs (modules). Nothing else needs installing.' },
    { q: 'You run the same playbook twice. The second run reports changed=0. What does that mean?', options: ['The servers already match the playbook, so nothing was touched', 'The playbook failed', 'Ansible could not connect', 'It deleted the changes from run 1'], answer: 0, why: 'Modules check first and only change what differs. That’s what [[idempotent|idempotent]] means.' },
    { q: 'You want to install a package on 30 web servers. What is the best first step?', options: ['Run a shell task with apt-get on all of them', 'Log in to each one', 'Run with --check, then try --limit on one server', 'Reboot them all'], answer: 2, why: 'Check mode shows what would change, and --limit tests one server before you go wide.' },
    { q: 'Where do you say which servers belong to the web group?', options: ['In each task', 'In the module', 'In journald.conf', 'In the inventory'], answer: 3, why: 'The [[inventory|ansible-inventory]] lists hosts and groups; plays then target a group with <code>hosts: web</code>.' },
  ],
  recap: '<b>Ansible</b> manages many servers from one <b>control node</b> over SSH, with no agent. The <b>inventory</b> lists servers in groups, a <b>playbook</b> describes the state you want, and <b>idempotent</b> modules make it safe to run again.',
  sources: [
    { label: 'Ansible docs: Introduction to Ansible', url: 'https://docs.ansible.com/ansible/latest/getting_started/introduction.html' },
    { label: 'Ansible docs: Installation (control and managed node requirements)', url: 'https://docs.ansible.com/ansible/latest/installation_guide/intro_installation.html' },
    { label: 'Ansible docs: How to build your inventory', url: 'https://docs.ansible.com/ansible/latest/inventory_guide/intro_inventory.html' },
    { label: 'Ansible docs: Ansible playbooks (idempotency, check mode)', url: 'https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_intro.html' },
    { label: 'Ansible docs: ansible.builtin.command (creates)', url: 'https://docs.ansible.com/ansible/latest/collections/ansible/builtin/command_module.html' },
  ],
};
