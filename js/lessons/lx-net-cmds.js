import { svg, at, C, esc, server, laptop, phone, globe, flow, pill, txt, nimbus, ground, check } from '../art.js';
import { terminal, router, port, stopwatch } from '../art2.js';
import { card, tx, widget, good, bad, note, code, sortGame } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';

/** A little house: the computer in the story. Doors are numbered ports, the plate is its address. ~130 x 112. */
const house = (addr = '192.168.1.23') => `
  <ellipse cx="65" cy="112" rx="70" ry="7" fill="#33408F" opacity=".1" data-flat=""/>
  <path d="M-6 46 L65 0 L136 46z" fill="${C.coral}"/><path d="M4 44 L65 6" stroke="#fff" stroke-opacity=".4" stroke-width="2" stroke-linecap="round"/>
  <rect x="6" y="44" width="118" height="68" rx="6" fill="#F4F6FF" stroke="#CDD5F2" stroke-width="1.4"/>
  <rect x="20" y="52" width="90" height="17" rx="5" fill="${C.ink}"/><text x="65" y="64.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#FFD98A" ${MONO}>${esc(addr)}</text>
  <g transform="translate(22 78)">${port(22, { color: C.lilac })}</g><g transform="translate(52 78)">${port(80, { color: C.sky })}</g><g transform="translate(82 78)">${port(443, { color: C.mint })}</g>`;

/** One row of a toy ss table inside the Try it widget. */
const SOCKETS = [
  { proto: 'tcp', state: 'LISTEN', local: ['0.0.0.0:22', '0.0.0.0:ssh'], peer: '0.0.0.0:*', proc: 'sshd', listen: true },
  { proto: 'tcp', state: 'LISTEN', local: ['0.0.0.0:80', '0.0.0.0:http'], peer: '0.0.0.0:*', proc: 'nginx', listen: true },
  { proto: 'udp', state: 'UNCONN', local: ['127.0.0.53:53', '127.0.0.53:domain'], peer: '0.0.0.0:*', proc: 'systemd-resolve', listen: true },
  { proto: 'tcp', state: 'ESTAB', local: ['192.168.1.23:22', '192.168.1.23:ssh'], peer: '203.0.113.5:51234', proc: 'sshd', listen: false },
];

export default {
  id: 'lx-net-cmds',
  title: 'Network commands: ip, ss, curl',
  steps: [
    {
      tag: 'Story',
      title: 'A check-up for your computer’s house',
      body: `<p>Think of your computer as a house on a street. When “the internet is broken”, ask simple questions in order:</p>
             <ul><li>What’s my <b>address</b>? (<code>ip addr</code>)</li><li>Which <b>road</b> leads out? (<code>ip route</code>)</li><li>Which <b>doors</b> are open? (<code>ss</code>)</li><li>Does anyone <b>answer</b>? (<code>ping</code>, <code>curl</code>)</li></ul>`,
      key: 'Address, road, doors, answer: four questions, five commands.',
      scene: () => svg(`${ground()}
        ${at(26, 104, house(), { anim: 'rise' })}
        ${flow('M160 206 C 200 206, 214 196, 236 186', { color: C.sky, dur: 1.2, dots: 1, delay: .8 })}
        ${at(236, 150, router(), { s: .9, d: .5 })}
        ${flow('M282 152 C 300 130, 306 110, 312 92', { color: C.mint, dur: 1.1, dots: 1, delay: 1.2 })}
        ${at(314, 64, globe(24), { anim: 'fadein', d: .6 })}
        ${pill(91, 88, 'ip addr · address', { bg: C.ink, size: 10, d: .9 })}
        ${pill(91, 240, 'ss · open doors', { bg: C.lilac, size: 10, d: 1.1 })}
        ${pill(248, 124, 'ip route · road out', { bg: C.sky, size: 10, d: 1.3 })}
        ${pill(244, 26, 'ping · curl · any answer?', { bg: C.mint, size: 10, d: 1.5 })}
      `, { label: 'A computer drawn as a house with an address plate and numbered doors, a road to a router and on to the internet' }),
    },
    {
      tag: 'Big idea',
      title: 'ip addr: what’s my address?',
      body: `<p><code>ip addr</code> lists your network <b>[[interfaces|network-interface]]</b> and their addresses.</p>
             <ul><li><code>lo</code> is the <b>[[loopback]]</b>: the computer talking to itself, <code>127.0.0.1</code>.</li><li><code>eth0</code> (names vary, like <code>enp3s0</code> or <code>wlan0</code>) is the real network card. <code>inet</code> is its IPv4 address. The <code>/24</code> is the [[prefix length|prefix-length]].</li></ul>`,
      key: 'Look for inet on your real interface: that’s your address.',
      scene: () => svg(`
        ${at(10, 10, terminal(['$ ip addr', '1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536', ['    inet 127.0.0.1/8 scope host lo', '#A9B2E6'], '2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP>', ['    inet 192.168.1.23/24 brd 192.168.1.255', '#FFD98A']], { w: 340, h: 122, size: 9.5, title: '' }), { anim: 'rise' })}
        ${card(10, 150, 166, 84, { title: 'lo', lines: ['127.0.0.1', 'talks to itself'], icon: `<g transform="translate(0 6) scale(.34)">${laptop()}</g>`, color: C.muted, d: 1.6, size: 13 })}
        ${card(184, 150, 166, 84, { title: 'eth0', lines: ['192.168.1.23', 'your home address'], icon: `<g transform="translate(0 6) scale(.4)">${router()}</g>`, color: C.sun, d: 1.9, size: 13 })}
      `, { label: 'ip addr output with two interfaces: lo with 127.0.0.1 and eth0 with 192.168.1.23/24' }),
    },
    {
      tag: 'Big idea',
      title: 'ip route: which road leads out?',
      body: `<p><code>ip route</code> shows your [[routing table|routing-table]]. The key line is:</p>
             <p><code>default via 192.168.1.1 dev eth0</code></p>
             <p>It means: “for any address I don’t know, hand the packet to <b>192.168.1.1</b> (the [[router]]) through <code>eth0</code>.” That router is your <b>[[default gateway|default-gateway]]</b>. Devices on your own network are reached directly.</p>`,
      key: '“default via” = the door to everything else.',
      scene: () => svg(`
        ${at(18, 30, laptop(), { s: 1 })}${txt(56, 98, '192.168.1.23', { size: 10, color: C.ink2, d: .2 })}
        ${at(152, 26, router(), { s: 1, d: .3 })}${txt(184, 82, '192.168.1.1', { size: 10, color: C.ink2, d: .4 })}
        ${at(310, 46, globe(26), { anim: 'fadein', d: .5 })}${txt(310, 96, 'internet', { size: 10, color: C.ink2, d: .6 })}
        ${flow('M96 54 L 148 54', { color: C.sky, dur: 1, dots: 1, delay: .7 })}${flow('M218 54 L 280 54', { color: C.sky, dur: 1, dots: 1, delay: 1 })}
        ${pill(240, 30, 'default', { bg: C.sky, size: 10, d: 1 })}
        ${at(84, 116, phone(), { s: .8, d: .8 })}${flow('M70 100 C 70 124, 76 134, 82 138', { color: C.mint, dur: .9, dots: 1, delay: 1.2 })}
        ${pill(150, 140, 'same network: direct', { bg: C.mint, size: 10, d: 1.2 })}
        ${code(14, 176, 332, [['$ ip route', '#F4F6FF'], ['default via 192.168.1.1 dev eth0 …', '#A9C3FF'], ['192.168.1.0/24 dev eth0 …', '#8FF0C8']], { size: 10, d: .4 })}
      `, { label: 'Traffic for the internet goes through the default gateway 192.168.1.1; a phone on the same network is reached directly' }),
    },
    {
      tag: 'Big idea',
      title: 'ss -tulpn: which doors are open?',
      body: `<p>A server program waits for visitors at a numbered [[port]]. That is called <b>[[listening|listen]]</b>. <code>ss -tulpn</code> lists every open door. Read it as five letters:</p>
             <p><code>t</code> [[TCP|tcp]], <code>u</code> [[UDP|udp]], <code>l</code> listening only, <code>p</code> show the program, <code>n</code> numbers, not names.</p>
             <p>You may need <code>sudo</code> to see the programs owned by other users.</p>`,
      key: 'ss -tulpn: who is listening, on which port.',
      scene: () => svg(`
        <g class="rise"><rect x="62" y="14" width="236" height="50" rx="16" fill="${C.ink}"/><text x="180" y="48" text-anchor="middle" font-size="24" font-weight="800" ${MONO}><tspan fill="#F4F6FF">ss -</tspan><tspan fill="${C.sky}">t</tspan><tspan fill="${C.coral}">u</tspan><tspan fill="${C.mint}">l</tspan><tspan fill="${C.lilac}">p</tspan><tspan fill="${C.sun}">n</tspan></text></g>
        ${[['t', 'TCP', C.sky], ['u', 'UDP', C.coral], ['l', 'listening', C.mint], ['p', 'program', C.lilac], ['n', 'numbers', C.sun]].map(([l, m, c], i) => `<g class="pop" style="--d:${(.4 + i * .15).toFixed(2)}s"><rect x="${12 + i * 68}" y="80" width="62" height="54" rx="14" fill="#fff" stroke="${c}" stroke-width="2"/><text x="${43 + i * 68}" y="106" text-anchor="middle" font-size="18" font-weight="800" fill="${c}" ${MONO}>${l}</text>${tx(43 + i * 68, 124, m, { size: 10, color: C.ink2 })}</g>`).join('')}
        ${at(36, 160, server(), { s: 1, d: 1.1 })}
        ${[['22', 'sshd', C.lilac], ['80', 'nginx', C.sky]].map(([p, n, c], i) => `${flow(`M84 ${186 + i * 26} L 118 ${186 + i * 26}`, { color: c, dur: .9, dots: 1, delay: 1.3 + i * .2, r: 3.5 })}${at(122, 172 + i * 26, `<rect width="212" height="22" rx="8" fill="#fff" stroke="#D5DCF7" stroke-width="1.4"/><text x="10" y="15" font-size="10.5" font-weight="700" fill="${C.ink}" ${MONO}>tcp LISTEN 0.0.0.0:${p}</text><text x="202" y="15" text-anchor="end" font-size="10.5" font-weight="800" fill="${c}" ${MONO}>${n}</text>`, { anim: 'rise', d: 1.3 + i * .2 })}`).join('')}
      `, { label: 'The command ss -tulpn decoded letter by letter, and a server with sshd listening on port 22 and nginx on port 80' }),
    },
    {
      tag: 'Try it',
      title: 'Build your own ss command',
      body: `<p>This server runs <code>sshd</code>, a web server called <code>nginx</code> and a DNS helper, and one person is logged in over SSH. Switch the letters <code>l</code>, <code>p</code> and <code>n</code> on and off and watch the answer change.</p>`,
      key: 'Without l you see live connections. With l you see open doors.',
      mount(el) {
        const on = { l: true, p: true, n: true };
        const paint = widget(el, {
          view: '0 0 360 200', label: 'A simplified ss table that changes as the l, p and n options are switched',
          controls: `<div class="w-row">${[['l', 'l · listening'], ['p', 'p · program'], ['n', 'n · numbers']].map(([k, t]) => `<button class="w-pill" data-k="${k}">${t}</button>`).join('')}</div>`,
        }, (sv, ro) => {
          const cmd = `ss -tu${on.l ? 'l' : ''}${on.p ? 'p' : ''}${on.n ? 'n' : ''}`;
          const rows = SOCKETS.filter((s) => s.listen === on.l);
          sv.innerHTML = `<rect x="6" y="6" width="348" height="188" rx="14" fill="${C.ink}"/>
            <text x="18" y="30" font-size="12" font-weight="800" fill="#5BE3B5" ${MONO}>$</text><text x="32" y="30" font-size="12" font-weight="700" fill="#F4F6FF" ${MONO}>${cmd}</text>
            <text x="18" y="54" font-size="9.5" font-weight="700" fill="#A9B2E6" ${MONO}>Netid State  Local address:port${on.l ? '' : '  Peer'}</text><text x="342" y="30" text-anchor="end" font-size="9.5" font-weight="700" fill="#A9B2E6" font-family="DM Sans, sans-serif">simplified</text>
            ${rows.map((s, i) => { const y = 78 + i * 34; const loc = s.local[on.n ? 0 : 1];
              return `<g class="pop" style="--d:${(i * 0.08).toFixed(2)}s"><rect x="14" y="${y - 16}" width="332" height="28" rx="8" fill="#252A52"/>
              <text x="22" y="${y + 2}" font-size="10" font-weight="700" fill="${s.proto === 'tcp' ? '#A9C3FF' : '#FFB4A6'}" ${MONO}>${s.proto}</text>
              <text x="54" y="${y + 2}" font-size="10" font-weight="700" fill="#DCE2FF" ${MONO}>${s.state}</text>
              <text x="104" y="${y + 2}" font-size="10" font-weight="700" fill="#FFD98A" ${MONO}>${esc(loc)}</text>
              ${on.l ? '' : `<text x="216" y="${y + 2}" font-size="10" font-weight="700" fill="#DCE2FF" ${MONO}>${s.peer}</text>`}
              ${on.p ? `<text x="338" y="${y + 2}" text-anchor="end" font-size="10" font-weight="800" fill="#8FF0C8" ${MONO}>${on.l ? s.proc : ''}</text>` : ''}</g>`; }).join('')}
            ${!on.l && on.p ? `<text x="338" y="${78 + 18 + 14}" text-anchor="end" font-size="10" font-weight="800" fill="#8FF0C8" ${MONO}>program: sshd</text>` : ''}
            ${!on.l ? `<text x="180" y="176" text-anchor="middle" font-size="10.5" font-weight="700" fill="#A9B2E6" font-family="DM Sans, sans-serif">someone at 203.0.113.5 is logged in over SSH</text>` : ''}`;
          ro.innerHTML = (on.l ? good('Listening: the open doors (3)') : note('No l: live connections instead (1)'))
            + (on.n ? note('Ports as numbers: 22, 80, 53') : bad('No n: ports become names like ssh, http'))
            + (on.p ? '' : bad('No p: you can’t see which program'));
          el.querySelectorAll('[data-k]').forEach((b) => b.setAttribute('aria-pressed', String(on[b.dataset.k])));
        });
        el.onclick = (e) => { const b = e.target.closest('[data-k]'); if (b) { on[b.dataset.k] = !on[b.dataset.k]; paint(); } };
      },
    },
    {
      tag: 'Fact',
      title: 'ping: is anyone there?',
      body: `<p><code>ping</code> sends a tiny “are you there?” message (an [[ICMP|icmp]] echo request) and times the reply. That time is the round trip, in milliseconds.</p>
             <p>On Linux it keeps going until you press <b>Ctrl+C</b>, so add <code>-c 3</code> to send three and stop.</p>
             <p>No reply doesn’t always mean the machine is off: some firewalls drop pings on purpose.</p>`,
      key: 'ping checks “can I reach it?” and “how long does it take?”',
      scene: () => svg(`
        ${at(24, 34, laptop(), { s: 1.05 })}${at(262, 36, router(), { s: 1.1, d: .2 })}
        ${flow('M110 50 C 160 30, 210 30, 258 50', { color: C.sky, dur: 1.1, dots: 1, delay: .5 })}
        ${flow('M258 76 C 210 96, 160 96, 110 76', { color: C.mint, dur: 1.1, dots: 1, delay: 1.1 })}
        ${pill(184, 24, 'echo request', { bg: C.sky, size: 10, d: .6 })}${pill(184, 102, 'echo reply', { bg: C.mint, size: 10, d: 1.1 })}
        ${at(166, 46, stopwatch(C.coral), { s: .85, d: .8 })}
        ${at(10, 122, terminal(['$ ping -c 3 192.168.1.1', ['64 bytes from 192.168.1.1: icmp_seq=1 ttl=64', '#8FF0C8'], ['time=1.84 ms', '#8FF0C8'], ['3 packets transmitted, 3 received, 0% packet loss', '#FFD98A']], { w: 340, h: 108, size: 9.5, title: '' }), { anim: 'rise', d: 1.2 })}
        ${txt(180, 249, 'output shortened', { size: 9.5, color: C.muted, d: 1.6 })}
      `, { label: 'A laptop sends an echo request to the router and gets an echo reply; ping reports the time and 0 percent packet loss' }),
    },
    {
      tag: 'Big idea',
      title: 'curl -I: does the website answer?',
      body: `<p><code>curl</code> asks a web server for something, right from the terminal. With <code>-I</code> it asks for the <b>headers only</b> (an HTTP HEAD request), so you see the reply without the whole page.</p>
             <p>The first line holds the <b>[[status code|status-code]]</b>: <code>200</code> OK, <code>301</code> moved, <code>404</code> not found, <code>503</code> service unavailable.</p>`,
      key: 'curl -I shows the status line: 200 means the site answered OK.',
      scene: () => svg(`
        ${at(10, 22, terminal(['$ curl -I https://example.com', ['HTTP/2 200', '#8FF0C8'], ['content-type: text/html', '#A9B2E6'], ['…', '#A9B2E6']], { w: 214, h: 112, size: 10, title: '' }), { anim: 'rise' })}
        ${at(56, 156, server(), { s: 1, d: .3 })}${flow('M80 152 L 80 140', { color: C.mint, dur: .7, dots: 1, delay: .9 })}
        ${txt(118, 238, 'the web server replies', { size: 10.5, color: C.ink2, d: .6, anchor: 'start' })}
        ${[['200', 'OK', C.mint], ['301', 'moved', C.sun], ['404', 'not found', C.coral], ['503', 'unavailable', C.lilac]].map(([n, t, c], i) => `<g class="rise" style="--d:${(.8 + i * .18).toFixed(2)}s"><rect x="238" y="${22 + i * 52}" width="112" height="44" rx="12" fill="#fff" stroke="${c}" stroke-width="2"/><rect x="238" y="${22 + i * 52}" width="44" height="44" rx="12" fill="${c}"/><text x="260" y="${49 + i * 52}" text-anchor="middle" font-size="13" font-weight="800" fill="#fff" ${MONO}>${n}</text>${tx(316, 48 + i * 52, t, { size: 10.5, color: C.ink })}</g>`).join('')}
        ${at(326, 8, check(), { s: .8, d: 1.2 })}
      `, { label: 'curl -I prints HTTP/2 200 from a web server; a legend explains status codes 200, 301, 404 and 503' }),
    },
    {
      tag: 'Try it',
      title: 'Which command would you run?',
      body: `<p>Something on the network is wrong. Pick the command that answers each question.</p>`,
      key: 'Address → ip. Doors → ss. Reach → ping. Web reply → curl.',
      mount: (el) => sortGame(el, {
        prompt: 'Which command?',
        bins: [{ id: 'ip', name: 'ip', sub: 'addr / route' }, { id: 'ss', name: 'ss', sub: '-tulpn' }, { id: 'ping', name: 'ping', sub: '-c 3' }, { id: 'curl', name: 'curl', sub: '-I' }],
        items: [
          ['What is my computer’s IP address?', 'ip', '<code>ip addr</code> lists your interfaces and their addresses.'],
          ['Is my web server really listening on port 80?', 'ss', '<code>ss -tulpn</code> lists the listening ports and the program on each.'],
          ['Can I reach the router at 192.168.1.1 at all?', 'ping', '<code>ping -c 3 192.168.1.1</code> checks if it replies, and how fast.'],
          ['The site loads blank. Which status code does it send?', 'curl', '<code>curl -I</code> shows the status line, like 200 or 503.'],
          ['Which router do my packets use to leave my network?', 'ip', '<code>ip route</code> shows the “default via” line: your gateway.'],
          ['Which program is using port 5432?', 'ss', 'With <code>-p</code>, ss shows the program behind each port.'],
        ],
      }),
    },
    {
      tag: 'Recap',
      title: 'Ask in order',
      body: `<ul><li><code>ip addr</code>: my address.</li><li><code>ip route</code>: my way out (default gateway).</li><li><code>ss -tulpn</code>: which ports are listening, and who.</li><li><code>ping -c 3</code>: can I reach it?</li><li><code>curl -I</code>: does the web server answer, and with which code?</li></ul>`,
      scene: () => svg(`
        ${[['ip addr', 'address', C.ink], ['ip route', 'road out', C.sky], ['ss -tulpn', 'open doors', C.lilac], ['ping -c 3', 'reachable?', C.coral], ['curl -I', 'web answer', C.mint]].map(([c, t, col], i) => `<g class="rise" style="--d:${(i * .18).toFixed(2)}s"><rect x="${20 + i * 22}" y="${20 + i * 44}" width="190" height="36" rx="12" fill="#fff" stroke="${col}" stroke-width="2"/><rect x="${20 + i * 22}" y="${20 + i * 44}" width="36" height="36" rx="12" fill="${col}"/><text x="${38 + i * 22}" y="${43 + i * 44}" text-anchor="middle" font-size="14" font-weight="800" fill="#fff" font-family="DM Sans, sans-serif">${i + 1}</text><text x="${66 + i * 22}" y="${43 + i * 44}" font-size="11.5" font-weight="800" fill="${C.ink}" ${MONO}>${c}</text>${tx(200 + i * 22, 43 + i * 44, t, { size: 10, color: C.muted, anchor: 'end' })}</g>`).join('')}
        ${at(268, 32, nimbus({ mood: 'happy' }), { s: 1, anim: 'float', d: 1 })}
      `, { label: 'Recap: five commands as a staircase, from ip addr down to curl -I' }),
    },
  ],
  quiz: [
    { q: 'ping to a server gets no reply, but the website on it loads fine. What’s the likely reason?', options: ['The server is off', 'A firewall drops ping messages', 'Your IP address is wrong', 'The website has no status code'], answer: 1, why: 'The server clearly works. Some firewalls block [[ICMP|icmp]] pings on purpose, so silence doesn’t prove a machine is down.' },
    { q: 'In ip route you see default via 10.0.0.1 dev eth0. What is 10.0.0.1?', options: ['Your own address', 'The DNS server', 'The router that leads to everything else', 'A blocked address'], answer: 2, why: 'The “default” route sends any unknown destination to that [[default gateway|default-gateway]].' },
    { q: 'You start a web app on port 3000 but can’t open it. Which command shows whether anything listens on 3000?', options: ['ss -tulpn', 'ip addr', 'curl -I', 'chmod +x'], answer: 0, why: '<code>ss -tulpn</code> lists listening ports with numbers and the program behind each.' },
    { q: 'curl -I https://shop.example shows HTTP/2 503. What does that tell you?', options: ['The page was found and is fine', 'The page moved', 'Your network cable is out', 'The server is reachable, but says it can’t serve right now'], answer: 3, why: 'You got a reply, so the network path works. <code>503</code> means “service unavailable”.' },
  ],
  recap: 'Check the network in order: <b>ip addr</b> (my address), <b>ip route</b> (my way out), <b>ss -tulpn</b> (open ports), <b>ping</b> (can I reach it?) and <b>curl -I</b> (does the web server answer?).',
  sources: [
    { label: 'man7.org: ip-address(8)', url: 'https://man7.org/linux/man-pages/man8/ip-address.8.html' },
    { label: 'man7.org: ip-route(8)', url: 'https://man7.org/linux/man-pages/man8/ip-route.8.html' },
    { label: 'man7.org: ss(8)', url: 'https://man7.org/linux/man-pages/man8/ss.8.html' },
    { label: 'man7.org: ping(8)', url: 'https://man7.org/linux/man-pages/man8/ping.8.html' },
    { label: 'curl man page (-I, --head)', url: 'https://curl.se/docs/manpage.html' },
    { label: 'RFC 9110: HTTP Semantics (HEAD and status codes)', url: 'https://www.rfc-editor.org/rfc/rfc9110.html' },
  ],
};
