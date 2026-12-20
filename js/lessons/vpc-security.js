import { svg, at, C, server, db, person, globe, lock, check, cross, warn, flow, pill, txt, nimbus, ground } from '../art.js';
import { card, list, area, tx, widget, good, bad, note, versus, code } from '../kit.js';

const guard = (c = C.sky) => `${person({ color: c })}<path d="M3 11 q12 -14 24 0 v-3 q-12 -12 -24 0z" fill="${C.ink}"/><rect x="2" y="9" width="26" height="4" rx="2" fill="${C.ink}"/>`;

export default {
  id: 'vpc-security',
  title: 'Security groups and NACLs',
  steps: [
    {
      tag: 'Story',
      title: 'Two guards, two styles',
      body: `<p>An apartment block has a <b>guard at the street gate</b> and a <b>guard at your own door</b>. The one at your door remembers you. The one at the gate checks a list every single time, in and out.</p>
             <p>A [[VPC|vpc]] has both. The door guard is a <b>[[security group|security-group]]</b>. The gate guard is a <b>[[network ACL|nacl]]</b>. Both are [[firewalls|firewall]].</p>`,
      key: 'Security group guards the server. Network ACL guards the subnet.',
      scene: () => svg(`
        ${area(118, 24, 228, 200, 'SUBNET', { color: C.mint, fill: C.mint2 })}
        ${at(96, 108, guard(C.lilac), { s: 1.3, d: .2 })}${pill(102, 88, 'Network ACL', { bg: C.lilac, size: 10, d: .4 })}
        ${at(292, 104, server(), { s: 1.1, d: .3 })}${at(216, 108, guard(C.sky), { s: 1.3, d: .6 })}${pill(236, 88, 'Security group', { bg: C.sky, size: 10, d: .8 })}
        ${flow('M14 196 L 330 196', { color: C.ink2, dur: 2.6, dots: 2, delay: 1 })}${txt(50, 214, 'traffic', { size: 11, color: C.muted, d: 1 })}
      `, { label: 'Traffic passes a network ACL guard at the subnet edge, then a security group guard at the server' }),
    },
    {
      tag: 'Big idea',
      title: 'Ports: numbered doors',
      body: `<p>A server has many numbered doors, called <b>[[ports|port]]</b>. Each service waits behind its own number:</p>
             <ul><li><b>443</b>: secure websites (HTTPS)</li><li><b>80</b>: plain websites (HTTP)</li><li><b>22</b>: remote login to Linux (SSH)</li><li><b>3306</b>: MySQL database</li></ul>
             <p>A firewall rule says <b>which door</b> may be used and <b>by whom</b>.</p>`,
      key: 'A rule = a port + who may use it.',
      scene: () => svg(`
        ${[[443, 'HTTPS', C.mint], [80, 'HTTP', C.sky], [22, 'SSH', C.coral], [3306, 'MySQL', C.lilac]].map(([n, t, c], i) => `<g transform="translate(${16 + i * 84} 66)"><g class="rise" style="--d:${.1 + i * .2}s"><path d="M0 122 V30 a38 30 0 0 1 76 0 V122z" fill="${c}"/><path d="M10 122 V36 a28 22 0 0 1 56 0 V122z" fill="#fff" fill-opacity=".22"/><circle cx="58" cy="82" r="4" fill="${C.sun}"/>${tx(38, 64, n, { size: 18, color: '#fff', weight: 800 })}</g></g>${txt(54 + i * 84, 206, t, { size: 12, d: .3 + i * .2 })}`).join('')}
        <path d="M8 188 H352" stroke="#C9D3F5" stroke-width="4" stroke-linecap="round"/>
      `, { label: 'Four doors numbered 443 HTTPS, 80 HTTP, 22 SSH and 3306 MySQL' }),
    },
    {
      tag: 'Big idea',
      title: 'Security groups remember you',
      body: `<p>A new security group you create lets <b>nothing in</b> and <b>everything out</b>. You then add <b>Allow</b> rules. There’s no “Deny” rule: if nothing allows it, it’s blocked.</p>
             <p>It’s also <b>[[stateful]]</b>: it remembers. If a visitor’s request was let in, the reply goes out automatically. You don’t need a second rule.</p>`,
      key: 'Allow rules only, and replies are automatic.',
      scene: () => svg(`
        ${at(38, 86, globe(26), { anim: 'fadein' })}${at(266, 66, server(), { s: 1.5, d: .2 })}
        ${at(164, 84, guard(C.sky), { s: 1.6, d: .3 })}
        ${flow('M68 78 L 158 78 M214 78 L 260 78', { color: C.sky, dur: 1.4, dots: 1, delay: .5 })}${pill(110, 60, 'request', { bg: C.sky, size: 10, d: .6 })}
        ${flow('M260 152 L 68 152', { color: C.mint, dur: 1.4, dots: 1, delay: 1.1 })}${pill(110, 170, 'reply', { bg: C.mint, size: 10, d: 1.2 })}
        ${card(96, 194, 188, 44, { title: '“I know you, go ahead”', lines: ['no extra rule needed'], size: 11.5, d: 1.4 })}
      `, { label: 'A security group lets a request in on port 443 and automatically lets the reply out' }),
    },
    {
      tag: 'Try it',
      title: 'Set the door rules',
      body: `<p>This server runs a <b>website</b> and a <b>database</b>. Choose which ports are open to the whole internet. Can you get customers in while keeping attackers out?</p>`,
      key: 'Open only what visitors truly need.',
      mount(el) {
        const P = [{ p: 443, n: 'HTTPS', who: 'customers' }, { p: 22, n: 'SSH', who: 'attackers' }, { p: 3306, n: 'MySQL', who: 'attackers' }];
        const open = { 443: false, 22: true, 3306: true };
        const paint = widget(el, {
          view: '0 0 360 210', label: 'Traffic to three ports with a security group; toggle ports',
          controls: `<div class="w-row">${P.map((x) => `<button class="w-pill" data-p="${x.p}">${x.p} ${x.n}</button>`).join('')}</div>`,
        }, (sv, ro) => {
          sv.innerHTML = `<rect x="176" y="10" width="14" height="190" rx="7" fill="${C.ink2}"/><g transform="translate(262 40) scale(1.9)">${server()}</g>
            ${P.map((x, i) => {
              const y = 40 + i * 64, o = open[x.p], evil = x.who === 'attackers';
              return `${o ? `<rect x="174" y="${y - 18}" width="18" height="36" rx="3" fill="#EEF2FF"/>` : ''}
                <g transform="translate(6 ${y - 20}) scale(.75)">${person({ color: evil ? C.ink2 : C.mint, hair: evil ? C.coral : '#2C2440' })}</g>${tx(62, y - 8, evil ? 'stranger' : 'customer', { size: 10 })}
                ${flow(o ? `M40 ${y + 4} L 256 ${y + 4}` : `M40 ${y + 4} L 166 ${y + 4}`, { color: evil ? C.coral : C.mint, dur: 1.3, dots: 2 })}
                ${o ? '' : `<g transform="translate(160 ${y - 7})">${cross(evil ? C.mint : C.coral)}</g>`}${tx(222, y - 6, x.p, { size: 11 })}`;
            }).join('')}`;
          const risky = open[22] || open[3306];
          ro.innerHTML = (open[443] ? good('Customers can visit') : bad('Customers can’t reach the site')) + (risky ? bad(`Strangers can knock on ${[22, 3306].filter((p) => open[p]).join(' and ')}`) : good('Private doors shut'));
          el.querySelectorAll('[data-p]').forEach((b) => b.setAttribute('aria-pressed', String(open[b.dataset.p])));
        });
        el.onclick = (e) => { const b = e.target.closest('[data-p]'); if (b) { open[b.dataset.p] = !open[b.dataset.p]; paint(); } };
      },
    },
    {
      tag: 'Big idea',
      title: 'Rules that point to each other',
      body: `<p>Servers come and go, so their addresses change. Instead of listing addresses, a rule can name <b>another security group</b>.</p>
             <p>For the database: “allow port 3306 <b>from the web servers’ group</b>”. Add ten more web servers to that group and they all work at once. Nobody else gets in.</p>`,
      key: 'Allow a group, not a list of addresses.',
      scene: () => svg(`
        ${area(14, 34, 140, 178, 'GROUP: web', { color: C.sky, fill: C.sky2 })}
        ${at(32, 64, server(), { s: .95, d: .2 })}${at(92, 64, server(), { s: .95, d: .3 })}${at(62, 138, server(), { s: .95, d: 1.3 })}
        ${area(228, 70, 118, 112, 'GROUP: db', { color: C.lilac, fill: C.lilac2, d: .4 })}${at(266, 100, db(), { s: 1.2, d: .5 })}
        ${flow('M154 124 L 228 124', { color: C.mint, dur: 1, dots: 2, delay: .8 })}${pill(190, 104, '3306', { bg: C.mint, size: 11, d: .9 })}
        ${card(170, 196, 148, 44, { title: 'Allow 3306', lines: ['from group “web”'], d: 1.1 })}${pill(84, 226, 'new server: works', { bg: C.ink, size: 10, d: 1.6 })}
      `, { label: 'The database group allows port 3306 from the web group, so new web servers work immediately' }),
    },
    {
      tag: 'Big idea',
      title: 'Network ACLs: the gate list',
      body: `<p>A network ACL covers a <b>whole subnet</b>. Its rules are <b>numbered</b> and checked from the lowest. The <b>first match decides</b>.</p>
             <ul><li>It can <b>Deny</b>, so it can block one bad address.</li>
             <li>It’s <b>stateless</b>: it forgets. Replies need their own rule.</li></ul>
             <p>The default network ACL allows everything, so most teams rely on security groups and use this only as an extra layer.</p>`,
      key: 'Numbered list, first match wins, no memory.',
      scene: () => svg(`
        <g class="rise"><rect x="24" y="24" width="312" height="148" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/>${[['90', 'Deny', '203.0.113.9', C.coral], ['100', 'Allow', 'port 443 from anyone', C.mint], ['*', 'Deny', 'everything else', C.coral]].map(([n, a, t, c], i) => `<g transform="translate(38 ${40 + i * 44})"><rect width="34" height="30" rx="9" fill="${C.sky2}"/>${tx(17, 20, n, { size: 12.5 })}<rect x="44" width="52" height="30" rx="9" fill="${c}"/>${tx(70, 20, a, { size: 12, color: '#fff' })}${tx(108, 20, t, { size: 12, anchor: 'start' })}</g>`).join('')}</g>
        ${flow('M16 40 V 160', { color: C.ink2, dur: 1.8, dots: 1, delay: .6 })}
        ${txt(164, 198, 'checked from the top, first match decides', { size: 11, color: C.muted, d: .9 })}
      `, { label: 'A numbered list: rule 90 denies one address, rule 100 allows port 443, the last rule denies everything else' }),
    },
    {
      tag: 'Careful',
      title: 'Never open login to the world',
      body: `<p>The source <code>0.0.0.0/0</code> means <b>anyone on the internet</b>. That’s fine for a public website on 443. It’s a bad idea for port 22 (SSH) or 3389 (Windows remote login).</p>
             <p>Automated bots scan the internet for open login doors all day. Allow only your own address, or use <b>Session Manager</b> and open no login port at all.</p>`,
      key: '0.0.0.0/0 is for websites, never for logins.',
      scene: () => svg(`${ground()}
        ${at(258, 84, server({ led: C.coral }), { s: 1.6 })}${pill(294, 70, 'port 22 open', { bg: C.coral, size: 10, d: .2 })}
        ${[40, 84, 128, 172].map((y, i) => `${at(20 + (i % 2) * 22, y, `<rect width="30" height="24" rx="7" fill="${C.ink2}"/><circle cx="10" cy="11" r="3" fill="${C.coral}"/><circle cx="20" cy="11" r="3" fill="${C.coral}"/><path d="M15 0 v-6" stroke="${C.ink2}" stroke-width="2.4"/>`, { d: .3 + i * .15 })}${flow(`M${56 + (i % 2) * 22} ${y + 12} L 252 134`, { color: C.coral, dur: 1 + i * .2, dots: 1, delay: .6 + i * .15 })}`).join('')}
        ${at(148, 34, warn(), { s: 1.4, d: 1 })}
      `, { label: 'Bots from everywhere knock on a server whose port 22 is open to the world' }),
    },
    {
      tag: 'Recap',
      title: 'Guards, compared',
      body: `<ul><li><b>Security group</b>: around the server, allow only, remembers replies.</li><li><b>Network ACL</b>: around the subnet, allow and deny, numbered, forgets.</li><li>Open <b>only the ports you need</b>, to <b>only who needs them</b>.</li></ul>`,
      scene: () => svg(versus({ title: 'Security group', color: C.sky, icon: `<g transform="translate(3 0) scale(1.15)">${guard(C.sky)}</g>`, lines: ['guards the server', 'allow rules only', 'remembers (stateful)', 'all rules checked'] }, { title: 'Network ACL', color: C.lilac, icon: `<g transform="translate(3 0) scale(1.15)">${guard(C.lilac)}</g>`, lines: ['guards the subnet', 'allow and deny', 'forgets (stateless)', 'first match wins'] }, { y: 18, h: 200 }), { label: 'Security group and network ACL compared' }),
    },
  ],
  quiz: [
    { q: 'A request was allowed in by a security group. What about the reply?', options: ['It needs its own rule', 'It’s allowed automatically', 'It’s always blocked', 'It’s sent by email'], answer: 1, why: 'Security groups are [[stateful]], so they remember the conversation.' },
    { q: 'You want to block one specific bad IP address. Which can do it?', options: ['A security group', 'A network ACL', 'A snapshot', 'An AMI'], answer: 1, why: 'Only the [[network ACL|nacl]] has Deny rules. Security groups can only allow.' },
    { q: 'Which rule is a bad idea?', options: ['443 open to everyone for a website', 'Port 22 open to 0.0.0.0/0', 'Port 3306 open only to the web servers’ group', 'All inbound blocked on a database nobody uses'], answer: 1, why: 'That lets anyone on the internet try to log in to your server.' },
    { q: 'What’s the neat way to let only your web servers reach the database?', options: ['Make the database public', 'Allow the web servers’ security group in the database’s rule', 'Type in every server’s address by hand', 'Turn the firewall off'], answer: 1, why: 'Rules can name another [[security group|security-group]], so new servers work without changes.' },
  ],
  recap: '<b>Security groups</b> guard servers and remember replies. <b>Network ACLs</b> guard subnets with numbered allow and deny rules.',
  sources: [
    { label: 'AWS Docs: Compare security groups and network ACLs', url: 'https://docs.aws.amazon.com/vpc/latest/userguide/infrastructure-security.html' },
    { label: 'AWS Docs: Security groups', url: 'https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html' },
    { label: 'AWS Docs: Security group rules', url: 'https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html' },
    { label: 'AWS Docs: Network ACLs', url: 'https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html' },
  ],
};
