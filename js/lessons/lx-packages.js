import { svg, at, C, esc, person, laptop, datacenter, boxPkg, check, cross, flow, pill, txt, nimbus, warn, panel, globe } from '../art.js';
import { terminal, doc, robot, shield } from '../art2.js';
import { tx, widget, good, bad, note, versus } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';

/** Shop shelves with boxes, 130 x 120. */
const shelves = () => `<rect width="130" height="120" rx="10" fill="#C99A62"/><rect x="6" y="6" width="118" height="108" rx="6" fill="#F3E3CC"/>
  ${[38, 74, 110].map((y) => `<rect x="2" y="${y}" width="126" height="6" rx="3" fill="#B07D45"/>`).join('')}
  ${[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => `<g transform="translate(${12 + c * 28} ${10 + r * 36}) scale(.92)">${boxPkg(['#E8B77A', '#9DB8FF', '#8FE0C7', '#C9B8FF'][(r + c) % 4])}</g>`).join('')).join('')}`;

/** A package box with a mono label under it. */
const pkg = (name, color = '#E8B77A') => `${boxPkg(color)}<text x="13" y="42" text-anchor="middle" font-size="10" font-weight="800" fill="${C.ink}" ${MONO}>${esc(name)}</text>`;

export default {
  id: 'lx-packages',
  title: 'Installing software',
  steps: [
    {
      tag: 'Story',
      title: 'A shop with a helpful assistant',
      body: `<p>On a phone you install apps from an app store. Linux has something similar. You ask a helper for a program by name, it fetches the right box from a trusted warehouse and sets it up for you.</p>
             <p>The helper is a <b>[[package manager|package-manager]]</b>. The boxes are <b>[[packages|software-package]]</b>.</p>`,
      key: 'Ask by name; the package manager fetches and installs.',
      scene: () => svg(`
        <rect x="0" y="214" width="360" height="46" fill="#DCE3FA" opacity=".7"/>
        ${at(218, 92, shelves(), { anim: 'rise' })}
        ${at(26, 152, person({ color: C.sky }), { s: 1.2, d: .2 })}
        <g transform="translate(14 64)"><g class="pop" style="--d:.4s"><rect width="96" height="44" rx="12" fill="#fff" stroke="#CDD5F2" stroke-width="1.2"/><path d="M18 44 L12 56 L30 44z" fill="#fff" stroke="#CDD5F2" stroke-width="1.2"/><path d="M19 43 h10" stroke="#fff" stroke-width="2.4"/>
          <text x="48" y="20" text-anchor="middle" font-size="10" font-weight="700" fill="${C.muted}" font-family="DM Sans, sans-serif">please install</text><text x="48" y="35" text-anchor="middle" font-size="12" font-weight="800" fill="${C.ink}" ${MONO}>tree</text></g></g>
        ${at(130, 126, robot({ color: C.lilac }), { s: 1.3, d: .6 })}
        ${pill(160, 104, 'package manager', { bg: C.lilac, size: 10.5, d: .8 })}
        ${flow('M240 150 C 220 168, 206 172, 190 170', { color: '#C98F4E', dur: 1.2, dots: 1, delay: 1.1 })}
        ${at(184, 186, pkg('tree'), { d: 1.3 })}
        ${pill(284, 76, 'repository', { bg: '#B07D45', size: 10.5, d: .9 })}
      `, { label: 'A person asks for the program tree; a robot package manager fetches the tree box from shelves labelled repository' }),
    },
    {
      tag: 'Big idea',
      title: 'One command installs it',
      body: `<p>On Debian and Ubuntu the package manager is <b>APT</b>. Installing changes the system, so it needs <code>sudo</code>:</p>
             <p><code>sudo apt install tree</code></p>
             <p>APT downloads the package, unpacks it into the right folders and sets it up. Now <code>tree</code> works as a command.</p>`,
      key: 'sudo apt install name',
      scene: () => svg(`
        ${at(14, 40, datacenter(), { s: .8, anim: 'rise' })}
        ${txt(66, 116, 'Ubuntu repository', { size: 10.5, color: C.ink2, d: .2 })}
        ${flow('M118 74 C 150 74, 160 120, 196 120', { color: '#C98F4E', dur: 1.4, dots: 2, delay: .5 })}
        ${at(146, 70, boxPkg('#E8B77A'), { s: 1.1, d: .6, anim: 'float' })}
        ${at(14, 140, terminal(['$ sudo apt install tree', ['Reading package lists... Done', '#9FB2FF'], ['Setting up tree ...', '#5BE3B5'], '$ tree'], { w: 216, h: 104, size: 10 }), { anim: 'rise', d: .4 })}
        ${at(232, 96, laptop(), { s: 1.35, d: .3 })}
        ${at(300, 82, check(), { d: 1.8 })}
        ${pill(290, 212, 'tree is installed', { bg: '#12997B', size: 10.5, d: 1.9 })}
      `, { label: 'A package box travels from an Ubuntu repository to a laptop; the terminal shows sudo apt install tree' }),
    },
    {
      tag: 'Big idea',
      title: 'Repositories: the trusted warehouses',
      body: `<p>A <b>[[repository|package-repository]]</b> is an online store of packages, usually run by your distribution. Your computer keeps a list of which repositories to use.</p>
             <p>On recent Ubuntu (24.04 and later) that list lives in <code>/etc/apt/sources.list.d/ubuntu.sources</code>. Older releases use <code>/etc/apt/sources.list</code>.</p>`,
      key: 'Your machine installs only from repositories on its list.',
      scene: () => svg(`
        ${at(180, 46, globe(26), { anim: 'fadein' })}
        ${[[24, 'main'], [134, 'universe'], [244, 'multiverse']].map(([x, n], i) => `${at(x + 8, 92, datacenter(), { s: .6, d: .2 + i * .12 })}${pill(x + 48, 148, n, { bg: [C.sky, C.lilac, '#12997B'][i], size: 10.5, d: .4 + i * .12 })}
          ${flow(`M${x + 48} 160 C ${x + 48} 186, 180 176, 180 196`, { color: [C.sky, C.lilac, C.mint][i], dur: 1.4, dots: 1, delay: .8 + i * .2, r: 3.4 })}`).join('')}
        ${panel(96, 196, 168, 50, { fill: C.ink, stroke: C.ink, r: 14, d: .6 })}
        <text x="180" y="216" text-anchor="middle" font-size="10" font-weight="700" fill="#A9B2E6" ${MONO} class="fadein" style="--d:.7s">your list of sources</text>
        <text x="180" y="234" text-anchor="middle" font-size="10.5" font-weight="800" fill="#FFFFFF" ${MONO} class="fadein" style="--d:.8s">ubuntu.sources</text>
      `, { label: 'Three repository areas (main, universe, multiverse) on the internet feed a list on your machine called ubuntu.sources' }),
    },
    {
      tag: 'Big idea',
      title: 'Dependencies come along',
      body: `<p>Many programs need other packages to work, like a recipe needs ingredients. These are <b>[[dependencies|package-dependency]]</b>.</p>
             <p>When you install one package, APT works out what else it needs and installs those too. You don’t have to hunt for them yourself.</p>`,
      key: 'Ask for one; the package manager brings what it needs.',
      scene: () => svg(`
        ${at(152, 18, pkg('app', '#9DB8FF'), { s: 1.9, d: .1 })}
        ${[[50, 'lib-a', '#8FE0C7'], [158, 'lib-b', '#C9B8FF'], [266, 'lib-c', '#E8B77A']].map(([x, n, col], i) => `
          <path d="M177 106 C 177 120, ${x + 17} 116, ${x + 17} 132" stroke="${C.ink2}" stroke-opacity=".35" stroke-width="2" fill="none" stroke-dasharray="4 4" class="fadein" style="--d:${(.4 + i * .1).toFixed(2)}s"/>
          ${at(x, 134, pkg(n, col), { s: 1.3, d: .5 + i * .15 })}`).join('')}
        ${pill(70, 44, 'you asked for', { bg: C.sky, size: 10.5, d: .3 })}
        ${pill(180, 222, 'installed for you too', { bg: '#12997B', size: 10.5, d: 1.1 })}
        ${[0, 1, 2].map((i) => at(78 + i * 108, 120, check(), { s: .8, d: 1.2 + i * .1 })).join('')}
      `, { label: 'One package called app needs three others, lib-a, lib-b and lib-c; all three are installed automatically' }),
    },
    {
      tag: 'Try it',
      title: 'update vs upgrade',
      body: `<p><code>sudo apt update</code> downloads a fresh <b>[[catalogue|package-index]]</b>: the list of what the repositories offer. It installs nothing.</p>
             <p><code>sudo apt upgrade</code> installs newer versions, using that catalogue. Release new versions, then try them in different orders.</p>`,
      key: 'update refreshes the list; upgrade installs from it.',
      mount(el) {
        const names = ['browser', 'editor', 'tree'];
        let repo = [4, 7, 2], index = [4, 7, 2], inst = [4, 7, 2], msg = null;
        const paint = widget(el, {
          view: '0 0 360 220', label: 'Three columns of versions: the repository online, your catalogue, and what is installed',
          controls: `<div class="w-row"><button class="w-pill" data-a="new">New versions released</button></div>
            <div class="w-row"><button class="w-pill" data-a="update">sudo apt update</button><button class="w-pill" data-a="upgrade">sudo apt upgrade</button></div>`,
        }, (sv, ro) => {
          const cols = [['repository', 'online', repo, C.lilac], ['catalogue', 'on your PC', index, C.sky], ['installed', 'on your PC', inst, '#12997B']];
          sv.innerHTML = cols.map(([t, s, v, col], c) => {
            const x = 14 + c * 116;
            return `<rect x="${x}" y="8" width="104" height="204" rx="16" fill="#FFFFFF" stroke="#D5DCF7" stroke-width="1.6"/><rect x="${x}" y="8" width="104" height="6" rx="3" fill="${col}"/>
              ${tx(x + 52, 36, t, { size: 12.5, weight: 800 })}${tx(x + 52, 51, s, { size: 10.5, color: C.muted })}
              ${names.map((n, r) => {
                const behind = c > 0 && v[r] < cols[c - 1][2][r];
                return `<rect x="${x + 10}" y="${66 + r * 48}" width="84" height="38" rx="10" fill="${behind ? C.coral2 : '#F3F6FF'}"/>
                  <text x="${x + 18}" y="${82 + r * 48}" font-size="10.5" font-weight="700" fill="${C.ink2}" ${MONO}>${n}</text>
                  <text x="${x + 18}" y="${97 + r * 48}" font-size="11.5" font-weight="800" fill="${behind ? '#B5321E' : C.ink}" font-family="DM Sans, sans-serif">version ${v[r]}</text>`;
              }).join('')}`;
          }).join('') + `<path d="M118 110 h10 M234 110 h10" stroke="${C.muted}" stroke-width="2" stroke-linecap="round"/>`;
          const stale = index.some((v, i) => v < repo[i]), old = inst.some((v, i) => v < index[i]);
          ro.innerHTML = msg || (!stale && !old ? good('Everything is up to date') : note('New versions exist online. Your PC doesn’t know yet.'));
          msg = null;
        });
        el.onclick = (e) => {
          const b = e.target.closest('[data-a]'); if (!b) return;
          const a = b.dataset.a;
          if (a === 'new') { repo = repo.map((v, i) => (i < 2 ? v + 1 : v)); msg = note('The repository now has newer browser and editor. Your catalogue is out of date.'); }
          if (a === 'update') {
            const was = index.join();
            index = [...repo];
            msg = index.join() === was ? note('Catalogue refreshed. Nothing new, nothing installed.') : good('Catalogue refreshed: your PC now knows about the new versions. Nothing installed yet.');
          }
          if (a === 'upgrade') {
            const n = inst.filter((v, i) => v < index[i]).length;
            const stale = index.some((v, i) => v < repo[i]);
            inst = [...index];
            msg = n ? good(`Upgraded ${n} package${n > 1 ? 's' : ''} to the versions in your catalogue.`)
              : stale ? bad('Nothing to upgrade: your old catalogue doesn’t know about the new versions. Run update first.')
                : note('Nothing to upgrade: everything is already up to date.');
          }
          paint();
        };
      },
    },
    {
      tag: 'Fact',
      title: 'apt on Ubuntu, dnf on Fedora',
      body: `<p>Different Linux families use different package managers. <b>Debian</b> and <b>Ubuntu</b> use <b>apt</b> with <code>.deb</code> packages. <b>Fedora</b> and <b>Red Hat Enterprise Linux</b> use <b>dnf</b> with <code>.rpm</code> packages.</p>
             <p>The ideas are the same. dnf refreshes its catalogue by itself when it gets old, so there is no separate update step.</p>`,
      key: 'Same idea, different command: apt or dnf.',
      scene: () => svg(versus(
        { title: 'apt · Debian, Ubuntu', color: '#D2491F', lines: ['sudo apt update', 'sudo apt install tree', 'sudo apt upgrade', 'apt search tree', 'sudo apt remove tree'] },
        { title: 'dnf · Fedora, RHEL', color: '#2D5BD8', lines: ['(refreshes by itself)', 'sudo dnf install tree', 'sudo dnf upgrade', 'dnf search tree', 'sudo dnf remove tree'] },
        { y: 20, h: 196 }) + txt(180, 242, 'install · upgrade · search · remove', { size: 11, color: C.muted, d: .8 }),
      { label: 'Comparison of apt and dnf commands: update, install, upgrade, search and remove' }),
    },
    {
      tag: 'Careful',
      title: 'Prefer the repositories',
      body: `<p>Software from your distribution’s repositories is updated through apt or dnf along with everything else. A program downloaded from a random website gets no automatic updates, and you can’t be sure what is inside it.</p>
             <p>Install from the repositories when you can. Only add extra sources you trust.</p>`,
      key: 'Trusted repositories first; random downloads last.',
      scene: () => svg(`
        <g class="rise" style="--d:0s"><rect x="12" y="16" width="160" height="228" rx="18" fill="${C.mint2}" stroke="${C.mint}" stroke-width="1.8"/></g>
        <g class="rise" style="--d:.25s"><rect x="188" y="16" width="160" height="228" rx="18" fill="${C.coral2}" stroke="${C.coral}" stroke-width="1.8"/></g>
        ${pill(92, 40, 'repository', { bg: '#12997B', size: 11.5, d: .3 })}${pill(268, 40, 'random website', { bg: C.coral, size: 11.5, d: .5 })}
        ${at(46, 70, datacenter(), { s: .7, d: .4 })}
        ${at(76, 132, shield(C.mint), { s: 1.1, d: .6 })}
        ${txt(92, 200, 'updated with apt', { size: 11, color: '#0B7A60', d: .8 })}${txt(92, 216, 'or dnf', { size: 11, color: '#0B7A60', d: .85 })}
        ${at(232, 74, doc({ lines: 3, accent: C.coral, label: '.deb' }), { s: 1.3, d: .6 })}
        ${at(296, 70, `<text x="0" y="22" font-size="28" font-weight="800" fill="#B5321E" font-family="Bricolage Grotesque, sans-serif">?</text>`, { d: .7 })}
        ${at(254, 144, warn(), { s: 1.3, d: .9 })}
        ${txt(268, 200, 'no auto updates', { size: 11, color: '#B5321E', d: 1 })}${txt(268, 216, 'unknown contents', { size: 11, color: '#B5321E', d: 1.05 })}
      `, { label: 'Left: a repository with a green shield, updated with apt or dnf. Right: a package from a random website with a question mark and a warning sign' }),
    },
    {
      tag: 'Recap',
      title: 'Your software shop',
      body: `<ul><li>A <b>package manager</b> installs <b>packages</b> from trusted <b>repositories</b>, with their dependencies.</li><li>Ubuntu: <code>sudo apt update</code> refreshes the catalogue, <code>sudo apt upgrade</code> installs newer versions.</li><li>Fedora: <code>sudo dnf install</code> / <code>sudo dnf upgrade</code>.</li></ul>`,
      scene: () => svg(`
        ${at(20, 24, terminal(['$ sudo apt update', '$ sudo apt upgrade', '$ sudo apt install tree'], { w: 226, h: 90, size: 10.5, title: 'ubuntu' }), { anim: 'rise' })}
        ${at(20, 136, terminal(['$ sudo dnf upgrade', '$ sudo dnf install tree'], { w: 226, h: 80, size: 10.5, title: 'fedora', d: .8 }), { anim: 'rise', d: .4 })}
        ${at(262, 70, robot({ color: C.lilac }), { s: 1.2, d: .9 })}
        ${at(270, 160, boxPkg('#E8B77A'), { s: 1.2, d: 1.1 })}${at(304, 172, boxPkg('#9DB8FF'), { s: 1, d: 1.2 })}
        ${at(282, 18, nimbus({ mood: 'happy' }), { s: .7, anim: 'float', d: 1.3 })}
      `, { label: 'Recap: apt commands for Ubuntu and dnf commands for Fedora, with a robot package manager and boxes' }),
    },
  ],
  quiz: [
    { q: 'You run <code>sudo apt upgrade</code> but haven’t run <code>apt update</code> for months. What is the risk?', options: ['It deletes all your files', 'It upgrades only to versions your old catalogue knows about', 'It installs Windows', 'Nothing, upgrade always checks online first'], answer: 1, why: 'upgrade uses the local catalogue. Run <code>sudo apt update</code> first so it knows about the newest versions.' },
    { q: 'What does <code>sudo apt update</code> do?', options: ['Installs every new version', 'Removes old programs', 'Downloads the latest list of available packages', 'Updates your password'], answer: 2, why: 'It refreshes the [[package index|package-index]] from the repositories. It doesn’t install anything.' },
    { q: 'You are on Fedora. Which command installs <code>tree</code>?', options: ['sudo apt install tree', 'sudo tree install', 'apt get tree', 'sudo dnf install tree'], answer: 3, why: 'Fedora and Red Hat Enterprise Linux use dnf.' },
    { q: 'A program needs three other packages to run. What happens when you install it with apt?', options: ['apt installs those dependencies too', 'You must find them yourself', 'The install always fails', 'apt deletes them'], answer: 0, why: 'Package managers resolve [[dependencies|package-dependency]] and install them automatically.' },
  ],
  recap: 'A <b>package manager</b> (<b>apt</b> on Debian/Ubuntu, <b>dnf</b> on Fedora/RHEL) installs <b>packages</b> and their <b>dependencies</b> from trusted <b>repositories</b>. <code>apt update</code> refreshes the catalogue; <code>apt upgrade</code> installs the newer versions.',
  sources: [
    { label: 'Debian manpages: apt(8)', url: 'https://manpages.debian.org/bookworm/apt/apt.8.en.html' },
    { label: 'Ubuntu Server docs: Package management', url: 'https://ubuntu.com/server/docs/how-to/software/package-management/' },
    { label: 'DNF command reference', url: 'https://dnf.readthedocs.io/en/latest/command_ref.html' },
    { label: 'DNF5 manual', url: 'https://dnf5.readthedocs.io/en/latest/dnf5.8.html' },
    { label: 'Red Hat: Linux package management with YUM and RPM (DNF is the default since RHEL 8)', url: 'https://www.redhat.com/en/blog/how-manage-packages' },
    { label: 'Fedora Project wiki: Switch to DNF5 as the dnf command', url: 'https://www.fedoraproject.org/wiki/Changes/SwitchToDnf5' },
  ],
};
