import { svg, at, C, server, person, crowd, cross, check, db, flow, pill, txt, bubble, nimbus, ground, drawLine } from '../art.js';
import { envelope, doc, packet } from '../art2.js';
import { card, tx, widget, good, bad, note, versus, area } from '../kit.js';

// The load balancer: a tile with one line splitting into three.
const lb = (c = C.lilac) => `<rect width="56" height="56" rx="18" fill="${c}"/><path d="M12 28 H24 M24 28 L40 14 M24 28 H42 M24 28 L40 42" stroke="#fff" stroke-width="3.6" fill="none" stroke-linecap="round"/><circle cx="42" cy="13" r="4" fill="#fff"/><circle cx="44" cy="28" r="4" fill="#fff"/><circle cx="42" cy="43" r="4" fill="#fff"/>`;

// A heartbeat trace from x0 to x1 at height y. flat = no beats (the server stopped answering).
const beat = (x0, x1, y, flat) => {
  if (flat) return `M${x0} ${y} H${x1}`;
  let d = `M${x0} ${y}`;
  for (let x = x0 + 14; x + 26 <= x1; x += 34) d += ` H${x} l4 -12 l5 22 l5 -16 l3 6`;
  return `${d} H${x1}`;
};

// Connection chip on a server: long downloads are wide coral bars, short page loads small mint ones.
const chip = (x, y, long) => `<rect x="${x}" y="${y}" width="${long ? 44 : 22}" height="11" rx="5" fill="${long ? C.coral : C.mint}"/>`;

const PATTERN = [9, 2, 2]; // a long download, then two quick page loads, over and over (example numbers)

export default {
  id: 'net-load-balancing',
  title: 'Load balancing: layer 4 and 7',
  steps: [
    {
      tag: 'Story',
      title: 'The host at the restaurant door',
      body: `<p>A busy restaurant has one front door and many waiters. A host at the door greets each group and sends them to a free table.</p>
             <p>A <b>[[load balancer|load-balancer]]</b> is that host. Visitors see <b>one address</b>. Behind it, the load balancer shares them between many servers.</p>`,
      key: 'One address in front, many servers behind.',
      scene: () => svg(`${ground()}
        ${at(4, 116, `<g transform="scale(1.45)">${crowd(4)}</g>`)}
        ${flow('M106 160 L 128 160', { color: C.ink2, dur: .7, dots: 1, delay: .4 })}
        ${at(130, 126, lb(), { s: 1.05, d: .2 })}
        ${pill(160, 200, '203.0.113.10', { bg: C.ink, size: 10, d: .5 })}
        ${bubble(100, 52, ['Table 2, please'], { w: 112, d: .7, tail: 'br' })}
        ${[18, 92, 166].map((y, i) => `${at(290, y, server({ led: [C.mint, C.sun, C.sky][i] }), { s: .95, d: .5 + i * .15 })}${flow(`M190 156 C 220 156, 236 ${y + 30}, 286 ${y + 30}`, { color: [C.coral, C.mint, C.sky][i], dur: 1.2, dots: 2, delay: .9 + i * .2 })}`).join('')}
      `, { label: 'A crowd arrives at one address; the load balancer sends them to three app servers' }),
    },
    {
      tag: 'Big idea',
      title: 'Layer 4 reads the envelope, layer 7 reads the letter',
      body: `<p>A <b>layer 4</b> load balancer sees only IP addresses and [[ports|port]]. It picks a server once for each connection, without looking inside.</p>
             <p>A <b>layer 7</b> load balancer reads the HTTP request itself: the path, headers and cookies. It can choose a server for every request. For HTTPS it must first decrypt the traffic (<b>[[TLS termination|tls-termination]]</b>).</p>`,
      key: 'Layer 4: fast and content-blind. Layer 7: reads each request.',
      scene: () => svg(`
        ${versus(
          { title: 'Layer 4', color: C.sky, icon: `<g transform="translate(-6 6) scale(1.45)">${envelope({ seal: C.sky })}</g>`, lines: ['sees IP + port', 'one choice per', 'connection'] },
          { title: 'Layer 7', color: C.lilac, icon: `<g transform="translate(-2 -4) scale(1.1)">${doc({ accent: C.lilac, lines: 5 })}</g>`, lines: ['sees path, headers,', 'cookies, one choice', 'per request'] },
          { y: 22, h: 216 })}
        ${pill(95, 210, '198.51.100.7 → :443', { bg: C.sky, size: 10, d: .8 })}
        ${pill(265, 210, 'GET /cart', { bg: C.lilac, size: 10.5, d: 1 })}
      `, { label: 'Comparison: layer 4 sees only addresses and ports, layer 7 reads the HTTP request' }),
    },
    {
      tag: 'Fact',
      title: 'Round robin: take turns',
      body: `<p>The simplest rule is <b>[[round robin|round-robin]]</b>: request 1 to server A, 2 to B, 3 to C, then back to A. It is the default in NGINX.</p>
             <p>With <b>weights</b> you can give a bigger server more turns, for example 3 out of every 5 requests.</p>`,
      key: 'Round robin hands out turns in order, like dealing cards.',
      scene: () => svg(`
        ${[0, 1, 2, 3, 4, 5].map((i) => { const c = [C.coral, C.mint, C.sky][i % 3], x = 34, y = 44 + i * 34; return `<g class="pop" style="--d:${.1 + i * .08}s"><circle cx="${x}" cy="${y}" r="13" fill="${c}"/><text x="${x}" y="${y + 4.5}" text-anchor="middle" font-size="12.5" font-weight="800" fill="#fff" font-family="DM Sans, sans-serif">${i + 1}</text></g>`; }).join('')}
        ${txt(34, 24, 'arrivals', { size: 10, color: C.muted })}${flow('M54 130 L 104 130', { color: C.ink2, dur: .8, dots: 2, delay: .5 })}
        ${at(108, 102, lb(), { s: 1, d: .2 })}
        ${['A', 'B', 'C'].map((n, i) => { const y = 20 + i * 80, c = [C.coral, C.mint, C.sky][i]; return `${flow(`M166 130 C 200 130, 206 ${y + 31}, 228 ${y + 31}`, { color: c, dur: 1.2, dots: 1, delay: .7 + i * .25 })}${at(232, y, server({ led: c }), { s: 1, d: .4 + i * .15 })}${pill(314, y + 31, `${n}: ${i + 1}, ${i + 4}`, { bg: c, size: 11, d: 1 + i * .2 })}`; }).join('')}
      `, { label: 'Six numbered requests dealt in turn: 1 and 4 to A, 2 and 5 to B, 3 and 6 to C' }),
    },
    {
      tag: 'Try it',
      title: 'Round robin vs least connections',
      body: `<p>Every third request is a <b>long download</b> (coral). The others are quick page loads (green). Send requests and compare the two rules.</p>
             <p><b>[[Least connections|least-connections]]</b> sends each new request to the server with the fewest open connections.</p>`,
      key: 'Turn-taking ignores how busy a server is; least connections does not.',
      mount(el) {
        let alg = 'rr', S, t;
        const reset = (n) => { S = [[], [], []]; t = 0; for (let i = 0; i < n; i++) send(); };
        function send() {
          S = S.map((q) => q.map((j) => ({ ...j, r: j.r - 1 })).filter((j) => j.r > 0));
          const r = PATTERN[t % 3];
          const n = S.map((q) => q.length);
          const i = alg === 'rr' ? t % 3 : n.indexOf(Math.min(...n));
          S[i].push({ r, long: r > 2 });
          t++;
        }
        reset(6);
        const paint = widget(el, {
          view: '0 0 360 214', label: 'Three servers and the connections each one is holding',
          controls: `<div class="w-row"><button class="w-pill" data-a="rr">Round robin</button><button class="w-pill" data-a="lc">Least connections</button></div>
            <div class="w-row"><button class="w-pill" data-go="1">+1 request</button><button class="w-pill" data-go="5">+5</button><button class="w-pill" data-go="0">↺ Reset</button></div>`,
        }, (sv, ro) => {
          const xs = [44, 158, 272];
          const next = PATTERN[t % 3] > 2;
          sv.innerHTML = `<g transform="translate(158 2) scale(.78)">${lb()}</g>
            ${tx(232, 22, 'next:', { size: 10.5, anchor: 'start', color: C.muted })}${chip(262, 13, next)}
            ${xs.map((x, i) => {
              const q = S[i], shown = q.slice(-5);
              const lead = alg === 'rr' ? t % 3 === i : false;
              return `<path d="M180 46 C 180 62, ${x + 22} 58, ${x + 22} 72" fill="none" stroke="${lead ? C.ink : '#C3CBEB'}" stroke-width="${lead ? 2.4 : 1.6}" stroke-dasharray="4 4"/>
                ${shown.map((j, k) => chip(x + 22 - (j.long ? 22 : 11), 116 - k * 14, j.long)).join('')}
                ${q.length > 5 ? tx(x + 22, 52, `+${q.length - 5}`, { size: 10.5 }) : ''}
                <g transform="translate(${x} 132)">${server({ led: q.length >= 3 ? C.coral : C.mint })}</g>
                ${tx(x + 22, 210, `${'ABC'[i]} · ${q.length} open`, { size: 11, color: q.length >= 3 ? '#B5321E' : C.ink })}`;
            }).join('')}`;
          const n = S.map((q) => q.length), longs = S.map((q) => q.filter((j) => j.long).length);
          const spread = Math.max(...n) - Math.min(...n);
          ro.innerHTML = note(`${t} sent`) + (Math.max(...longs) >= 2
            ? bad(`Server ${'ABC'[longs.indexOf(Math.max(...longs))]} holds ${Math.max(...longs)} long downloads`)
            : spread <= 1 ? good('Work is spread evenly') : note(`Busiest has ${Math.max(...n)} open`));
          el.querySelectorAll('[data-a]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.a === alg)));
        });
        el.onclick = (e) => {
          const a = e.target.closest('[data-a]'), g = e.target.closest('[data-go]');
          if (a) { alg = a.dataset.a; reset(6); paint(); }
          if (g) { const k = +g.dataset.go; if (k) for (let i = 0; i < k; i++) send(); else reset(0); paint(); }
        };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'Health checks: a pulse for every server',
      body: `<p>The load balancer sends each server a small test request every few seconds, such as <code>GET /health</code>. This is a <b>[[health check|health-check]]</b>.</p>
             <p>After a few failures in a row the server is taken out. After a few passes it comes back. Counting several, not one, stops a server flapping in and out.</p>`,
      key: 'Only servers that answer their checks get traffic.',
      scene: () => svg(`
        ${at(14, 100, lb(), { s: 1.1 })}${pill(45, 72, 'GET /health', { bg: C.ink, size: 10, d: .2 })}
        ${[[22, true], [100, false], [178, true]].map(([y, ok], i) => `
          ${drawLine(beat(86, 220, y + 30, !ok), { color: ok ? C.mint : C.coral, width: 2.6, d: .3 + i * .2, len: 260 })}
          ${at(228, y, server({ off: !ok, led: C.mint }), { s: .95, d: .2 + i * .15 })}
          ${ok ? at(300, y + 18, check(), { d: 1.1 + i * .2 }) : at(300, y + 18, cross(), { d: 1.1 })}
          ${txt(311, y + 56, ok ? 'in' : 'taken out', { size: 10, color: ok ? '#0B6B54' : '#B5321E', d: 1.2 + i * .2 })}`).join('')}
        ${pill(152, 162, '3 misses in a row', { bg: C.coral, size: 10, d: 1.3 })}
      `, { label: 'Heartbeat lines from the load balancer to three servers; the middle one is flat and taken out' }),
    },
    {
      tag: 'Big idea',
      title: 'Sticky sessions: same visitor, same server',
      body: `<p>Some apps keep a visitor’s cart in one server’s memory. Then each visitor must keep going back to that server. This is a <b>[[sticky session|sticky-session]]</b>.</p>
             <p>A layer 7 balancer often does it with a cookie. Another way is to hash the visitor’s IP address, so the same address always picks the same server.</p>`,
      key: 'Stickiness pins a visitor to one server.',
      scene: () => svg(`${ground()}
        ${at(14, 40, person({ color: C.coral }), { s: 1, d: 0 })}${pill(36, 30, 'srv=A', { bg: C.coral, size: 10, d: .3 })}
        ${at(14, 150, person({ color: C.sky }), { s: 1, d: .15 })}${pill(36, 140, 'srv=C', { bg: C.sky, size: 10, d: .45 })}
        ${at(138, 100, lb(), { s: 1, d: .2 })}
        ${flow('M60 80 C 100 80, 110 122, 136 124', { color: C.coral, dur: 1.1, dots: 1, delay: .5 })}
        ${flow('M60 186 C 100 186, 110 140, 136 136', { color: C.sky, dur: 1.1, dots: 1, delay: .7 })}
        ${[['A', C.coral, 22], ['B', null, 98], ['C', C.sky, 174]].map(([n, c, y], i) => `
          ${c ? flow(`M196 128 C 230 128, 240 ${y + 30}, 270 ${y + 30}`, { color: c, dur: 1.1, dots: 2, delay: .9 + i * .1 }) : ''}
          ${at(274, y, server({ led: c || C.mint }), { s: .9, d: .4 + i * .15 })}${txt(340, y + 34, n, { size: 13, color: c || C.muted, d: .6 + i * .15, head: true })}`).join('')}
      `, { label: 'A visitor with cookie srv=A always goes to server A; a visitor with srv=C always goes to C' }),
    },
    {
      tag: 'Careful',
      title: 'Stickiness has a price',
      body: `<p>If server A goes down, its sticky visitors are sent elsewhere, and whatever A remembered about them is gone: they may have to log in again.</p>
             <p>Load can also get uneven. That is why many teams keep session data in a shared store, so <b>any</b> server can answer anyone.</p>`,
      key: 'Prefer servers that remember nothing; keep sessions in a shared store.',
      scene: () => svg(`
        ${at(14, 70, person({ color: C.coral }), { s: 1 })}${pill(36, 60, 'srv=A', { bg: C.coral, size: 10, d: .2 })}
        ${at(124, 18, server({ off: true }), { s: .95, d: .1 })}${at(150, 8, cross(), { d: .5 })}${txt(145, 94, 'A is down', { size: 10, color: '#B5321E', d: .5 })}
        ${flow('M62 110 C 120 120, 160 130, 214 128', { color: C.coral, dur: 1.2, dots: 2, delay: .6 })}
        ${at(218, 96, server(), { s: .95, d: .3 })}${txt(240, 172, 'B', { size: 12, color: C.ink2, d: .4 })}
        ${bubble(242, 30, ['Who are you?', 'Log in again'], { w: 104, d: 1, tail: 'bl' })}
        ${area(12, 186, 336, 62, 'the fix', { color: C.mint, fill: C.mint2, d: 1.2 })}
        ${at(56, 204, db(C.mint), { s: .85, d: 1.3 })}${txt(170, 222, 'shared session store', { size: 11, color: '#0B6B54', d: 1.4 })}
        ${txt(170, 238, 'any server can answer anyone', { size: 10, color: C.ink2, weight: 600, d: 1.5 })}
      `, { label: 'Server A is down; its sticky visitor moves to B, which does not know them. The fix is a shared session store' }),
    },
    {
      tag: 'Recap',
      title: 'The host at the door',
      body: `<ul><li><b>Layer 4</b> balances connections by IP and port.</li><li><b>Layer 7</b> reads each HTTP request.</li><li><b>Round robin</b> takes turns; <b>least connections</b> watches how busy servers are.</li><li><b>Health checks</b> skip broken servers; <b>sticky sessions</b> pin visitors.</li></ul>`,
      scene: () => svg(`${ground()}
        ${at(152, 96, lb(), { s: 1 })}
        ${[['layer 4 / 7', 70, 56, C.sky], ['round robin', 290, 56, C.coral], ['health checks', 72, 172, C.mint], ['sticky', 290, 172, C.lilac]].map(([l, x, y, c], i) => `${drawLine(`M180 124 L ${x} ${y}`, { color: c, width: 2, d: .2 + i * .1, len: 160 })}${pill(x, y, l, { bg: c, size: 11, d: .4 + i * .15 })}`).join('')}
        ${at(154, 10, nimbus(), { s: .9, anim: 'float', d: .9 })}
      `, { label: 'Recap: the load balancer linked to layer 4 and 7, round robin, health checks and sticky sessions' }),
    },
  ],
  quiz: [
    { q: 'You want /api requests to go to one group of servers and /images to another. Which kind of load balancer?', options: ['Layer 4', 'Neither', 'Either: both see the path', 'Layer 7'], answer: 3, why: 'Only a layer 7 balancer reads the HTTP request, so only it can see the path.' },
    { q: 'Requests take very different times: some are long downloads. Which rule usually spreads the work better?', options: ['Least connections', 'Alphabetical order', 'Round robin', 'Always the first server'], answer: 0, why: '[[Least connections|least-connections]] looks at how many connections each server already holds; round robin only takes turns.' },
    { q: 'A server stops answering its health checks. What happens?', options: ['The whole site goes down', 'It is taken out and gets no new traffic', 'Visitors see an error from that server for ever', 'The load balancer restarts it'], answer: 1, why: 'After a few failed [[checks|health-check]] the balancer stops sending it traffic, and brings it back once it passes again.' },
    { q: 'Your app keeps carts in one server’s memory and uses sticky sessions. That server crashes. What do its visitors notice?', options: ['Nothing at all', 'The site gets faster', 'Their carts are lost and they may need to log in again', 'They are blocked'], answer: 2, why: 'They are moved to another server that never knew them. A shared session store avoids this.' },
  ],
  recap: 'A <b>load balancer</b> gives many servers one address. <b>Layer 4</b> balances connections; <b>layer 7</b> reads each request. Rules like <b>round robin</b> and <b>least connections</b> pick a server, <b>health checks</b> skip broken ones, and <b>sticky sessions</b> pin a visitor to one server.',
  sources: [
    { label: 'NGINX docs: Using nginx as HTTP load balancer', url: 'https://nginx.org/en/docs/http/load_balancing.html' },
    { label: 'HAProxy 2.8 Starter Guide (layer 4 vs 7, algorithms, health checks, stickiness)', url: 'https://docs.haproxy.org/2.8/intro.html' },
  ],
};
