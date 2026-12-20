import { svg, at, C, server, person, laptop, cross, check, flow, pill, txt, nimbus, ground, drawLine, esc } from '../art.js';
import { terminal, router, firewall } from '../art2.js';
import { tx, widget, good, bad, note, versus } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
const DIM = '#9AA3D6', OK = '#5BE3B5', ERR = '#FF8C7A', HI = '#FFD27A';

// The load balancer tile, as in the load-balancing lesson.
const lb = (c = C.lilac) => `<rect width="56" height="56" rx="18" fill="${c}"/><path d="M12 28 H24 M24 28 L40 14 M24 28 H42 M24 28 L40 42" stroke="#fff" stroke-width="3.6" fill="none" stroke-linecap="round"/><circle cx="42" cy="13" r="4" fill="#fff"/><circle cx="44" cy="28" r="4" fill="#fff"/><circle cx="42" cy="43" r="4" fill="#fff"/>`;

// ---- "Site won't load" game: real output shapes from iputils ping, traceroute, BIND dig and curl 8 ----
const RUN = {
  dig: '$ dig shop.example.com',
  ping: '$ ping -c 2 192.0.2.7',
  trace: '$ traceroute -n shop.example.com',
  curl: '$ curl -I --connect-timeout 10 https://shop.example.com',
};
const DIG_OK = [[';; ->>HEADER<<- opcode: QUERY, status: NOERROR, id: 4242', OK], [';; ANSWER SECTION:', DIM], 'shop.example.com.  300  IN  A  192.0.2.7', [';; Query time: 18 msec', DIM]];
const TRACE_OK = [' 1  192.168.1.1  1.204 ms  1.011 ms  0.987 ms', ' 2  100.64.0.1  8.412 ms  8.109 ms  8.877 ms', ' 3  198.51.100.9  22.731 ms  23.050 ms  22.914 ms', [' 4  192.0.2.7  24.118 ms  23.902 ms  24.377 ms', OK]];
const PING_OK = ['PING 192.0.2.7 (192.0.2.7) 56(84) bytes of data.', '64 bytes from 192.0.2.7: icmp_seq=1 ttl=54 time=24.1 ms', '64 bytes from 192.0.2.7: icmp_seq=2 ttl=54 time=23.8 ms', ['2 packets transmitted, 2 received, 0% packet loss, time 1001ms', OK]];
const CASES = [
  {
    answer: 'dns',
    run: { ping: '$ ping -c 2 shop.example.com' },
    why: 'NXDOMAIN: the name does not exist in DNS, so every tool that starts from the name fails. Check the domain’s DNS records.',
    out: {
      dig: [[';; ->>HEADER<<- opcode: QUERY, status: NXDOMAIN, id: 4242', ERR], [';; Query time: 21 msec', DIM]],
      ping: [['ping: shop.example.com: Name or service not known', ERR]],
      trace: [['shop.example.com: Name or service not known', ERR], ['Cannot handle "host" cmdline arg `shop.example.com\' on position 1 (argc 1)', DIM]],
      curl: [['curl: (6) Could not resolve host: shop.example.com', ERR]],
    },
  },
  {
    answer: 'app',
    why: 'The name works, the server answers ping and the route is complete. But the web layer says 502 Bad Gateway: the app behind the proxy gave a bad reply.',
    out: {
      dig: DIG_OK,
      ping: PING_OK,
      trace: TRACE_OK,
      curl: [['HTTP/2 502', ERR], 'content-type: text/html', 'content-length: 150'],
    },
  },
  {
    answer: 'net',
    why: 'DNS is fine, but replies stop after hop 2, the provider’s router. Packets get lost beyond it, so nothing reaches the server.',
    out: {
      dig: DIG_OK,
      ping: ['PING 192.0.2.7 (192.0.2.7) 56(84) bytes of data.', '', '--- 192.0.2.7 ping statistics ---', ['2 packets transmitted, 0 received, 100% packet loss, time 1027ms', ERR]],
      trace: [TRACE_OK[0], TRACE_OK[1], [' 3  * * *', ERR], [' 4  * * *', ERR], [' 5  * * *', ERR]],
      curl: [['curl: (28) Failed to connect to shop.example.com port 443 after 10002 ms: Timeout was reached', ERR]],
    },
  },
];
const BLAME = [['dns', 'DNS'], ['net', 'Network'], ['app', 'Web app']];

/** SVG collapses runs of spaces; keep them so columns line up. */
const sp = (lines) => lines.map((l) => (Array.isArray(l) ? [l[0].replace(/ (?= )/g, '\u00a0'), l[1]] : l.replace(/ (?= )/g, '\u00a0')));
const term = (lines, o) => terminal(sp(lines), o);

/** Wrap long lines the way a narrow terminal would. */
function wrap(lines, max) {
  const out = [];
  for (const l of lines) {
    const [s, c] = Array.isArray(l) ? l : [l, '#DCE2FF'];
    let rest = s;
    while (rest.length > max) {
      let cut = rest.lastIndexOf(' ', max);
      if (cut < max * 0.5) cut = max;
      out.push([rest.slice(0, cut), c]);
      rest = rest.slice(cut).replace(/^ /, '');
    }
    out.push([rest, c]);
  }
  return out;
}

export default {
  id: 'net-troubleshoot',
  title: 'Troubleshooting: ping, traceroute, dig',
  steps: [
    {
      tag: 'Story',
      title: 'Think like a doctor',
      body: `<p>A good doctor does not guess. They check one thing at a time: breathing, pulse, then tests, until the cause shows itself.</p>
             <p>When a site won’t load, do the same. Does the <b>name</b> work? Can you <b>reach</b> the server? Where does the <b>route</b> stop? Does the <b>web app</b> answer? Each question has its own tool.</p>`,
      key: 'One test at a time, each with its own tool.',
      scene: () => svg(`${ground()}
        ${at(14, 136, person({ color: C.mint }), { s: 1.15 })}
        <g class="rise" style="--d:.2s"><rect x="78" y="22" width="150" height="196" rx="14" fill="#B98A5A"/><rect x="88" y="36" width="130" height="174" rx="8" fill="#fff"/><rect x="128" y="14" width="50" height="16" rx="6" fill="${C.steel2}"/></g>
        ${[['name', 'dig'], ['reach', 'ping'], ['route', 'traceroute'], ['web', 'curl']].map(([a, b], i) => `
          <g class="fadein" style="--d:${.5 + i * .2}s">${tx(98, 64 + i * 40, `${i + 1}. ${a}`, { size: 12, anchor: 'start' })}<text x="98" y="${78 + i * 40}" font-size="10" font-weight="700" fill="${C.muted}" ${MONO}>${b}</text></g>
          ${at(190, 52 + i * 40, i < 2 ? check() : `<circle cx="11" cy="11" r="10" fill="none" stroke="#C3CAEA" stroke-width="2" stroke-dasharray="3 3"/>`, { d: .7 + i * .2 })}`).join('')}
        ${at(258, 96, laptop(), { s: 1.05, d: .3 })}${at(272, 38, nimbus({ mood: 'worried' }), { s: .75, anim: 'float', d: .6 })}
        ${pill(296, 176, 'site won’t load', { bg: C.coral, size: 10.5, d: 1 })}
      `, { label: 'A doctor with a clipboard checklist: name, reach, route, web; next to a laptop whose site will not load' }),
    },
    {
      tag: 'Big idea',
      title: 'dig: does the name work?',
      body: `<p><code>dig shop.example.com</code> asks DNS for the address. Look at <b>status</b>: <code>NOERROR</code> means it worked, <code>NXDOMAIN</code> means no such name, <code>SERVFAIL</code> means the resolver could not get an answer.</p>
             <p><code>dig @1.1.1.1 shop.example.com</code> asks a different resolver, to compare.</p>`,
      key: 'If the name does not turn into an address, nothing else can work.',
      scene: () => svg(`
        ${at(8, 12, term(['$ dig shop.example.com', [';; ->>HEADER<<- opcode: QUERY, status: NOERROR, id: 4242', OK], [';; ANSWER SECTION:', DIM], 'shop.example.com.  300  IN  A  192.0.2.7', [';; Query time: 18 msec', DIM], [';; SERVER: 192.168.1.1#53(192.168.1.1) (UDP)', DIM]], { w: 344, h: 140, size: 9.5, title: 'dig', cursor: false }))}
        ${[['NOERROR', 'found it', C.mint], ['NXDOMAIN', 'no such name', C.coral], ['SERVFAIL', 'resolver failed', C.sun]].map(([s, l, c], i) => `<g class="rise" style="--d:${1.6 + i * .2}s"><rect x="${8 + i * 116}" y="178" width="108" height="56" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/><rect x="${8 + i * 116}" y="178" width="108" height="6" rx="3" fill="${c}"/><text x="${62 + i * 116}" y="206" text-anchor="middle" font-size="11" font-weight="800" fill="${C.ink}" ${MONO}>${s}</text>${tx(62 + i * 116, 223, l, { size: 10.5, color: C.muted, weight: 600 })}</g>`).join('')}
      `, { label: 'dig output with status NOERROR and an answer, and three cards: NOERROR, NXDOMAIN, SERVFAIL' }),
    },
    {
      tag: 'Big idea',
      title: 'ping: can I reach it?',
      body: `<p><code>ping -c 3 192.0.2.7</code> sends three small <b>[[ICMP|icmp]]</b> echo requests and waits for replies. Each reply shows <code>time=</code>, the <b>[[round-trip time|rtt]]</b>.</p>
             <p>The summary shows <b>packet loss</b> and the min/avg/max times. Some loss, or times that jump around, point to a struggling link.</p>`,
      key: 'Replies mean the machine is reachable; time= is the round trip.',
      scene: () => svg(`
        ${at(8, 10, term(['$ ping -c 3 192.0.2.7', ['PING 192.0.2.7 (192.0.2.7) 56(84) bytes of data.', DIM], '64 bytes from 192.0.2.7: icmp_seq=1 ttl=54 time=24.1 ms', '64 bytes from 192.0.2.7: icmp_seq=2 ttl=54 time=23.8 ms', '64 bytes from 192.0.2.7: icmp_seq=3 ttl=54 time=24.4 ms', '', ['--- 192.0.2.7 ping statistics ---', DIM], ['3 packets transmitted, 3 received, 0% packet loss', OK], ['rtt min/avg/max/mdev = 23.800/24.100/24.400/0.245 ms', HI]], { w: 344, h: 186, size: 9.5, title: 'ping', cursor: false }))}
        ${pill(96, 224, 'time = round trip', { bg: C.sky, size: 10.5, d: 3.4 })}
        ${pill(262, 224, '0% loss: healthy', { bg: C.mint, size: 10.5, d: 3.6 })}
      `, { label: 'ping output: three replies about 24 ms each and a summary with 0% packet loss' }),
    },
    {
      tag: 'Big idea',
      title: 'traceroute: the hop-by-hop trick',
      body: `<p>Every packet carries a <b>[[TTL|hop-limit]]</b>. Each router lowers it by one and, at zero, drops the packet and sends back a “time exceeded” note.</p>
             <p><code>traceroute</code> sends probes with TTL 1, then 2, then 3… so each router on the path reveals itself in turn. By default it tries 3 probes per hop, up to 30 hops.</p>`,
      key: 'Growing the TTL one step at a time maps the route.',
      scene: () => svg(`${ground()}
        ${at(4, 168, laptop(), { s: .7 })}
        ${[0, 1, 2].map((i) => at(92 + i * 76, 178, router({ color: [C.sky, C.lilac, C.mint][i] }), { s: .75, d: .2 + i * .15 })).join('')}
        ${at(318, 160, server(), { s: .75, d: .6 })}
        ${[0, 1, 2].map((i) => { const x = 116 + i * 76, y = 44 + i * 40, c = [C.sky, C.lilac, C.mint][i]; return `
          <path d="M${x} ${y + 12} V172" stroke="${c}" stroke-opacity=".35" stroke-width="1.6" stroke-dasharray="3 4"/>
          ${pill(30, y, `TTL ${i + 1}`, { bg: c, size: 10.5, d: .3 + i * .3 })}
          ${flow(`M58 ${y} H ${x - 10}`, { color: c, dur: 1.4, dots: 1, delay: .5 + i * .3 })}
          ${at(x - 9, y - 9, `<circle cx="9" cy="9" r="9" fill="${c}"/><path d="M5 5 l8 8 M13 5 l-8 8" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>`, { d: .9 + i * .3 })}
          ${txt(x, y - 15, 'time exceeded', { size: 10, color: C.ink2, d: 1.1 + i * .3 })}
          ${txt(x, 240, `hop ${i + 1}`, { size: 10.5, color: C.ink2, d: .4 + i * .15 })}`; }).join('')}
      `, { label: 'Probes with TTL 1, 2 and 3 reach one router further each time, and each router sends back time exceeded' }),
    },
    {
      tag: 'Fact',
      title: 'Reading a traceroute',
      body: `<p>Each line is one hop: its address, then the round-trip time of each of the 3 probes. Times usually grow as you go further.</p>
             <p><code>* * *</code> means no reply came back in time. If later hops answer, that router is only staying quiet, not blocking. If the stars never end, the trouble starts there.</p>`,
      key: 'Look for where the times jump or the replies stop.',
      scene: () => svg(`
        ${at(8, 14, term(['$ traceroute -n 192.0.2.7', ' 1  192.168.1.1  1.204 ms  1.011 ms  0.987 ms', ' 2  100.64.0.1  8.412 ms  8.109 ms  8.877 ms', [' 3  * * *', HI], ' 4  198.51.100.9  22.731 ms  23.050 ms  22.914 ms', [' 5  192.0.2.7  24.118 ms  23.902 ms  24.377 ms', OK]], { w: 344, h: 136, size: 9.5, title: 'traceroute', cursor: false }))}
        ${[['your router', 'hop 1', C.sky], ['quiet hop', '* * *', C.sun], ['arrived', '24 ms', C.mint]].map(([a, b, c], i) => `<g class="rise" style="--d:${2.4 + i * .2}s"><rect x="${8 + i * 116}" y="172" width="108" height="60" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/><circle cx="${30 + i * 116}" cy="202" r="9" fill="${c}"/>${tx(46 + i * 116, 198, a, { size: 10.5, anchor: 'start' })}<text x="${46 + i * 116}" y="214" font-size="10" font-weight="700" fill="${C.muted}" ${MONO}>${esc(b)}</text></g>`).join('')}
      `, { label: 'traceroute output with five hops; hop 3 shows three stars but hops 4 and 5 answer' }),
    },
    {
      tag: 'Big idea',
      title: 'curl -I: does the web app answer?',
      body: `<p><code>curl -I https://shop.example.com</code> asks only for the response headers. The first line has the <b>[[status code|status-code]]</b>.</p>
             <p>When a load balancer or proxy sits in front: <b>502</b> means the app behind it gave a bad reply, <b>504</b> means it did not reply in time, and <b>503</b> means the service cannot take requests right now.</p>`,
      key: 'The network can be fine while the app is broken.',
      scene: () => svg(`
        ${at(8, 12, term(['$ curl -I https://shop.example.com', ['HTTP/2 502', ERR], 'content-type: text/html'], { w: 344, h: 84, size: 10, title: 'curl', cursor: false }))}
        ${at(14, 150, laptop(), { s: .8 })}
        ${flow('M80 172 L 136 172', { color: C.sky, dur: .9, dots: 1, delay: .8 })}
        ${at(140, 144, lb(), { s: .95, d: .3 })}
        ${flow('M200 172 L 262 172', { color: C.coral, dur: .9, dots: 1, delay: 1 })}
        ${at(270, 140, server({ led: C.coral }), { s: .9, d: .4 })}${at(296, 128, cross(), { d: 1.2 })}
        ${pill(168, 126, 'proxy answers 502', { bg: C.ink, size: 10.5, d: 1.3 })}
        ${pill(290, 222, 'app is broken', { bg: C.coral, size: 10.5, d: 1.4 })}
      `, { label: 'curl shows HTTP/2 502: the load balancer answered, but the app server behind it failed' }),
    },
    {
      tag: 'Try it',
      title: 'Game: the site won’t load',
      body: `<p><b>shop.example.com</b> is down for a user. Run the tests in any order, read the output, then blame the culprit. Three cases.</p>`,
      key: 'Name, reach, route, web: the output tells you which one broke.',
      mount(el) {
        let k = 0, last = null, verdict = null, ran = new Set(), score = 0;
        const paint = widget(el, {
          view: '0 0 360 208', label: 'A terminal showing the output of the test you ran',
          controls: `<div class="w-row">${[['dig', 'dig'], ['ping', 'ping'], ['trace', 'traceroute'], ['curl', 'curl -I']].map(([v, l]) => `<button class="w-pill" data-t="${v}">${l}</button>`).join('')}</div><div class="w-row" data-row2></div>`,
        }, (sv, ro) => {
          const c = CASES[k];
          const cmd = (c.run && c.run[last]) || RUN[last];
          const lines = verdict != null ? wrap([[`# It was ${BLAME.find((x) => x[0] === c.answer)[1]}.`, HI], ...c.why.split('. ').map((w, i, a) => [`# ${w}${i < a.length - 1 ? '.' : ''}`, '#DCE2FF'])], 49)
            : last ? wrap([cmd, ...c.out[last]], 49) : [['# Run a test below.', DIM], ['# Tip: start with the name (dig),', DIM], ['# then reach, route and web.', DIM]];
          sv.innerHTML = `${tx(8, 13, `Case ${k + 1} of 3`, { size: 11, anchor: 'start', color: C.muted })}${tx(352, 13, `${ran.size}/4 tests run`, { size: 10.5, anchor: 'end', color: C.muted })}
            <g transform="translate(6 20)">${term(lines.slice(0, 9), { w: 348, h: 182, size: 10.5, title: verdict != null ? 'verdict' : last ? cmd.slice(2).split(' ')[0] : 'terminal', typing: false, cursor: !last && verdict == null })}</g>`;
          ro.innerHTML = verdict == null ? note('Who is to blame? Pick below')
            : verdict === c.answer ? good('Right! Read why above') : bad('Not quite. Read why above');
          el.querySelectorAll('[data-t]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.t === last)));
          el.querySelector('[data-row2]').innerHTML = verdict == null
            ? BLAME.map(([v, l]) => `<button class="w-pill" data-b="${v}">${l}</button>`).join('')
            : `<button class="w-pill" data-next>${k < CASES.length - 1 ? 'Next case →' : `Score ${score}/3 · play again ↺`}</button>`;
        });
        el.onclick = (e) => {
          const t = e.target.closest('[data-t]'), b = e.target.closest('[data-b]');
          if (t) { last = t.dataset.t; ran.add(last); paint(); }
          if (b && verdict == null) { verdict = b.dataset.b; if (verdict === CASES[k].answer) score++; paint(); }
          if (e.target.closest('[data-next]')) { if (k === CASES.length - 1) { k = 0; score = 0; } else k++; last = null; verdict = null; ran = new Set(); paint(); }
        };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Careful',
      title: 'Ping is not the whole story',
      body: `<p>Some firewalls block ping. A server can ignore every ping and still serve its website fine.</p>
             <p>The opposite happens too: ping works perfectly while the web app is broken. So never judge by one test. Check the name, the route <b>and</b> the web answer.</p>`,
      key: 'No ping reply does not mean down; a ping reply does not mean working.',
      scene: () => svg(`
        ${versus(
          { title: 'Ping fails', color: C.coral, icon: `<g transform="translate(-14 4) scale(.95)">${firewall()}</g>`, lines: ['ICMP is blocked', 'but the site', 'loads fine'] },
          { title: 'Ping works', color: C.mint, icon: `<g transform="translate(-2 -6) scale(.85)">${server({ led: C.coral })}</g>`, lines: ['server replies', 'but the app', 'returns 502'] },
          { y: 22, h: 216 })}
        ${at(118, 196, check(), { d: .9 })}${at(288, 196, cross(), { d: 1.1 })}
      `, { label: 'Two cases: ping blocked by a firewall while the site works, and ping working while the app returns 502' }),
    },
    {
      tag: 'Recap',
      title: 'Your network check-up',
      body: `<ul><li><code>dig</code>: does the name turn into an address?</li><li><code>ping</code>: can I reach it, and how long is the round trip?</li><li><code>traceroute</code>: which hop does the route stop at?</li><li><code>curl -I</code>: what status does the web app give?</li></ul>`,
      scene: () => svg(`${ground()}
        ${[['dig', 'name', C.sky], ['ping', 'reach', C.mint], ['traceroute', 'route', C.lilac], ['curl -I', 'web', C.coral]].map(([cmd, w, c], i) => `<g class="rise" style="--d:${.1 + i * .15}s"><rect x="${10 + i * 86}" y="${150 - i * 22}" width="80" height="${70 + i * 22}" rx="14" fill="${c}"/><text x="${50 + i * 86}" y="${176 - i * 22}" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" ${MONO}>${esc(cmd)}</text>${tx(50 + i * 86, 194 - i * 22, w, { size: 10.5, color: '#fff', weight: 600 })}</g>`).join('')}
        ${drawLine('M50 136 L 136 114 L 222 92 L 308 70', { color: C.ink2, width: 2.4, d: .8, len: 300 })}
        ${at(26, 30, nimbus(), { s: .85, anim: 'float', d: 1 })}
      `, { label: 'Recap: four rising steps labelled dig, ping, traceroute and curl -I for name, reach, route and web' }),
    },
  ],
  quiz: [
    { q: 'curl says “Could not resolve host”. What should you check first?', options: ['The web app’s code', 'The server’s disk', 'DNS: does the name have an address?', 'Your screen brightness'], answer: 2, why: '“Resolve” means turning the name into an address. Run <code>dig</code> and look at the status.' },
    { q: 'traceroute shows hop 3 as “* * *”, but hops 4 and 5 answer normally. What does that tell you?', options: ['Hop 3 is blocking all traffic', 'Hop 3 just does not reply to probes; traffic passes through it', 'The site is down', 'DNS is broken'], answer: 1, why: 'If later hops answer, packets got through hop 3. It simply stayed quiet.' },
    { q: 'A server does not answer ping, but the site opens in a browser. How can that be?', options: ['A firewall blocks ICMP but allows web traffic', 'The browser is lying', 'Ping only works on Wi-Fi', 'DNS is broken'], answer: 0, why: 'Many networks block [[ICMP|icmp]]. No ping reply alone does not mean the server is down.' },
    { q: 'dig works, ping works, traceroute reaches the server, but curl shows “HTTP/2 502”. Where is the problem?', options: ['DNS', 'The network path', 'Your Wi-Fi', 'The app behind the proxy or load balancer'], answer: 3, why: '502 Bad Gateway: the proxy got an invalid reply from the server behind it.' },
  ],
  recap: 'Troubleshoot one layer at a time: <b>dig</b> for the name, <b>ping</b> for reach and round-trip time, <b>traceroute</b> for where the route stops, and <b>curl -I</b> for the web app’s <b>status code</b>. Never trust a single test.',
  sources: [
    { label: 'man7.org: ping(8)', url: 'https://man7.org/linux/man-pages/man8/ping.8.html' },
    { label: 'man7.org: traceroute(8)', url: 'https://man7.org/linux/man-pages/man8/traceroute.8.html' },
    { label: 'BIND 9 manual: dig', url: 'https://bind9.readthedocs.io/en/latest/manpages.html' },
    { label: 'curl man page', url: 'https://curl.se/docs/manpage.html' },
    { label: 'RFC 9110: HTTP Semantics, 5xx status codes', url: 'https://www.rfc-editor.org/rfc/rfc9110.html#name-server-error-5xx' },
  ],
};
