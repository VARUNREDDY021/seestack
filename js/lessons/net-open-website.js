import { svg, at, C, server, phone, laptop, globe, lock, check, flow, pill, txt, nimbus, ground, drawLine } from '../art.js';
import { router, robot, packet, envelope, stopwatch, doc } from '../art2.js';
import { tx, code, widget, good, bad, note } from '../kit.js';

// ---- local pieces (flat fills; light.js shades them) ----
const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
/** Browser window, w x h, with an address bar. */
const browserWin = (w, h, { url = 'example.com', content = '', padlock = true } = {}) => `<ellipse cx="${w / 2}" cy="${h + 4}" rx="${w * 0.48}" ry="6" fill="#1B1F5B" opacity=".1"/>
  <rect width="${w}" height="${h}" rx="12" fill="#fff" stroke="#C9D2F3" stroke-width="1.6"/>
  <path d="M0 12 a12 12 0 0 1 12 -12 h${w - 24} a12 12 0 0 1 12 12 v16 h-${w}z" fill="#E4ECFF"/>
  <circle cx="12" cy="14" r="3" fill="${C.coral}"/><circle cx="22" cy="14" r="3" fill="${C.sun}"/><circle cx="32" cy="14" r="3" fill="${C.mint}"/>
  <rect x="44" y="6" width="${w - 54}" height="16" rx="8" fill="#fff"/>
  ${padlock ? `<g transform="translate(51 9) scale(.36)">${lock()}</g>` : ''}<text x="${padlock ? 64 : 52}" y="18" font-size="9.5" font-weight="700" fill="${C.ink2}" ${MONO}>${url}</text>${content}`;

/** Page skeleton inside a browser window, built piece by piece. */
const pageBits = (w, d = 0) => {
  const bits = [
    `<rect x="12" y="38" width="${w - 24}" height="20" rx="6" fill="${C.lilac}"/>`,
    `<rect x="12" y="66" width="${w * 0.55}" height="9" rx="4.5" fill="${C.ink2}"/>`,
    `<rect x="12" y="82" width="${w * 0.48}" height="6" rx="3" fill="#C6CDEA"/><rect x="12" y="94" width="${w * 0.42}" height="6" rx="3" fill="#C6CDEA"/><rect x="12" y="106" width="${w * 0.5}" height="6" rx="3" fill="#C6CDEA"/>`,
    `<rect x="${w * 0.62}" y="66" width="${w * 0.38 - 12}" height="52" rx="8" fill="${C.sky}"/><circle cx="${w * 0.72}" cy="80" r="5" fill="${C.sun}"/><path d="M${w * 0.64} 114 l${w * 0.1} -18 l${w * 0.08} 10 l${w * 0.06} -6 l${w * 0.08} 14z" fill="${C.mint}"/>`,
    `<rect x="12" y="122" width="58" height="18" rx="9" fill="${C.coral}"/>`,
  ];
  return bits.map((b, i) => `<g class="pop" style="--d:${(d + i * 0.25).toFixed(2)}s">${b}</g>`).join('');
};

const STAGES = [['Look up', 'DNS', C.coral], ['Connect', 'port 443', C.lilac], ['Ask', 'request', C.sky], ['Receive', 'response', C.mint], ['Draw', 'the page', C.sun]];

export default {
  id: 'net-open-website',
  title: 'What happens when you open a website',
  steps: [
    {
      tag: 'Story',
      title: 'One tap, five jobs',
      body: `<p>Ordering a catalogue by post takes a few steps: <b>look up</b> the shop’s address, <b>go to</b> the right door, <b>ask</b> for the catalogue, <b>receive</b> the parcels, and <b>unpack</b> them.</p>
             <p>Typing <code>example.com</code> sets off the same five jobs, every single time. This lesson ties together everything in this level.</p>`,
      key: 'Look up, connect, ask, receive, draw.',
      scene: () => {
        const P = [[44, 176], [110, 120], [180, 96], [250, 120], [316, 176]];
        return svg(`${ground()}
          <path d="M44 176 C 70 130, 90 122, 110 120 S 150 96, 180 96 S 230 104, 250 120 S 300 140, 316 176" fill="none" stroke="#C3CBEA" stroke-width="3" stroke-dasharray="5 6"/>
          ${flow('M44 176 C 70 130, 90 122, 110 120 S 150 96, 180 96 S 230 104, 250 120 S 300 140, 316 176', { color: C.sky, dur: 3.2, dots: 2, delay: 1.2 })}
          ${STAGES.map(([t, s, c], i) => { const [x, y] = P[i]; return `<g transform="translate(${x} ${y})"><g class="pop" style="--d:${(.2 + i * .2).toFixed(1)}s"><circle r="21" fill="${c}" stroke="#fff" stroke-width="3"/>${tx(0, 6, String(i + 1), { size: 16, color: '#fff', weight: 800 })}</g></g>${txt(x, y + 38, t, { size: 11.5, d: .3 + i * .2 })}${txt(x, y + 52, s, { size: 10, color: C.muted, d: .35 + i * .2 })}`; }).join('')}
          ${at(150, 16, nimbus({ mood: 'wow' }), { s: .8, anim: 'float', d: 1 })}
          ${pill(56, 40, 'example.com', { bg: C.ink, size: 11, d: .2 })}
        `, { label: 'Five steps on a path: look up, connect, ask, receive and draw' });
      },
    },
    {
      tag: 'Big idea',
      title: '1. Look up the address',
      body: `<p>The browser needs an <b>[[IP address|ip-address]]</b>, not a name. First it checks the copies it already keeps. If there’s none, your device asks its <b>[[DNS resolver|dns-resolver]]</b>, which finds the answer as you saw in the DNS lesson.</p>
             <p>Now the browser knows which computer to talk to.</p>`,
      key: 'Name in, IP address out.',
      scene: () => svg(`
        ${at(14, 46, browserWin(170, 120, { url: 'example.com', padlock: false }), { anim: 'rise' })}
        ${at(36, 92, `<rect width="126" height="44" rx="10" fill="${C.sky2}"/><text x="63" y="27" text-anchor="middle" font-size="10.5" font-weight="700" fill="${C.ink2}" font-family="DM Sans, sans-serif">where is example.com?</text>`, { anim: 'fadein', d: .3 })}
        ${flow('M188 106 C 214 106, 222 120, 246 120', { color: C.sky, dur: 1, dots: 1, delay: .5 })}
        ${at(250, 86, robot({ mood: 'happy' }), { s: 1.15, d: .4 })}${txt(278, 168, 'resolver', { size: 10.5, color: C.ink2, d: .5 })}
        ${flow('M246 146 C 210 160, 160 190, 120 200', { color: C.mint, dur: 1.1, dots: 1, delay: 1.1 })}
        ${pill(92, 206, 'IP 203.0.113.10', { bg: C.mint, size: 12, d: 1.3 })}
      `, { label: 'The browser asks the resolver where example.com is and gets back the IP address 203.0.113.10' }),
    },
    {
      tag: 'Big idea',
      title: '2. Connect: shake hands',
      body: `<p>Next your device opens a connection to <b>port 443</b> with <b>[[TCP|tcp]]</b>. It takes three messages: <b>SYN</b> (“can we talk?”), <b>SYN-ACK</b> (“yes, can we?”), <b>ACK</b> (“yes”).</p>
             <p>Then <b>[[TLS|tls]]</b> agrees on secret keys and checks the server’s certificate, so nobody in between can read along. That gives you the padlock.</p>`,
      key: 'TCP handshake, then TLS: a private line to port 443.',
      scene: () => {
        const M = [['SYN', 60, 74, 310, 92, C.sky], ['SYN-ACK', 310, 104, 60, 122, C.mint], ['ACK', 60, 134, 310, 152, C.sky], ['TLS hello', 60, 172, 310, 188, C.lilac], ['TLS keys', 310, 198, 60, 214, C.lilac]];
        return svg(`
          ${at(26, 12, laptop(), { s: .62 })}${at(294, 4, server({ led: C.mint }), { s: .72, d: .1 })}${pill(334, 22, '443', { bg: C.mint, size: 10, d: .3 })}
          <path d="M60 50 V240 M310 54 V240" stroke="#C3CBEA" stroke-width="2.4" stroke-dasharray="4 5"/>
          ${M.map(([t, x1, y1, x2, y2, c], i) => `${drawLine(`M${x1} ${y1} L ${x2} ${y2}`, { color: c, width: 2.6, d: .3 + i * .35, len: 260 })}<path d="M${x2} ${y2} l${x2 > x1 ? -9 : 9} -6 v12z" fill="${c}" class="fadein" style="--d:${(.5 + i * .35).toFixed(2)}s"/>${pill((x1 + x2) / 2, (y1 + y2) / 2 - 1, t, { bg: c, size: 10, d: .4 + i * .35 })}`).join('')}
          ${pill(30, 113, 'TCP', { bg: C.ink2, size: 10, d: .3 })}${pill(30, 193, 'TLS', { bg: C.lilac, size: 10, d: 1.3 })}
          ${at(171, 222, lock(), { s: .9, d: 2 })}${txt(206, 240, 'private line', { size: 10.5, anchor: 'start', color: C.ink2, d: 2.1 })}
        `, { label: 'A ladder diagram: SYN, SYN-ACK and ACK between laptop and server, then two TLS messages and a padlock' });
      },
    },
    {
      tag: 'Big idea',
      title: '3. Ask: the request',
      body: `<p>Down that private line, the browser sends an <b>[[HTTP|http]] request</b>. In its simplest form (HTTP/1.1) it is a few lines of text:</p>
             <ul><li><code>GET</code>: the verb. “Please give me…”</li><li><code>/</code>: the path, here the home page.</li><li><code>Host</code>: which website, because one server can hold many.</li></ul>`,
      key: 'Verb + path + which site.',
      scene: () => svg(`
        <g transform="translate(0 10)">${pill(70, 26, 'HTTP request', { bg: C.sky, size: 11 })}${at(124, 12, envelope(), { s: .8, d: .1 })}
        ${code(20, 48, 236, ['GET / HTTP/1.1', ['Host: example.com', '#8CF0CF'], ['Accept: text/html', '#A9B2E6']], { size: 12.5, d: .2 })}
        <path d="M45 128 V 142" stroke="${C.coral}" stroke-width="1.8" class="fadein" style="--d:.8s"/>${pill(45, 154, 'verb', { bg: C.coral, size: 10.5, d: .8 })}
        <path d="M68 128 L 92 172" stroke="#D08E10" stroke-width="1.8" class="fadein" style="--d:1s"/>${pill(104, 184, 'path', { bg: C.sun, fg: C.ink, size: 10.5, d: 1 })}
        <path d="M250 87 H 266" stroke="${C.mint}" stroke-width="1.8" class="fadein" style="--d:1.2s"/>${pill(308, 87, 'which site', { bg: C.mint, size: 10.5, d: 1.2 })}
        ${at(290, 160, server({ led: C.mint }), { s: .95, d: .4 })}${flow('M226 202 L 284 196', { color: C.sky, dur: .9, dots: 1, delay: 1.4 })}
        ${at(158, 180, `<rect width="64" height="40" rx="10" fill="#fff" stroke="#D5DCF7" stroke-width="1.4"/><g transform="translate(18 6) scale(.9)">${lock()}</g>`, { d: 1.3 })}
        ${txt(190, 236, 'sent inside the encrypted line', { size: 10, color: C.muted, d: 1.5 })}</g>
      `, { label: 'An HTTP request: GET / HTTP/1.1, Host: example.com, sent inside the encrypted connection to the server' }),
    },
    {
      tag: 'Big idea',
      title: '4. Receive: the response',
      body: `<p>The server answers with a <b>response</b>. Its first line has a <b>[[status code|status-code]]</b>: <code>200 OK</code> means “here it is”, <code>404 Not Found</code> means “no such page”. Then comes the page itself, written in <b>[[HTML|html]]</b>.</p>
             <p>A big answer travels as many <b>[[packets|packet]]</b>, often through many [[routers|router]], and is put back together in order on your device.</p>`,
      key: '200 OK + the HTML, arriving as packets.',
      scene: () => svg(`
        ${at(286, 100, server({ led: C.mint }), { s: 1.1 })}
        ${at(14, 124, laptop(), { s: .95, d: .1 })}
        <path d="M280 150 C 240 150, 230 190, 190 190 S 120 160, 92 152" fill="none" stroke="#C3CBEA" stroke-width="2.4" stroke-dasharray="4 5"/>
        ${at(186, 172, router(), { s: .6, d: .3 })}
        ${[0, 1, 2, 3].map((i) => at(104 + i * 44, i % 2 ? 112 : 124, packet({ color: [C.mint, C.sky, C.lilac, C.coral][i] }), { s: .95, d: .5 + i * .15 })).join('')}
        ${[1, 2, 3, 4].map((n, i) => txt(119 + i * 44, i % 2 ? 108 : 120, String(n), { size: 10.5, color: C.ink2, d: .6 + i * .15 })).join('')}
        ${flow('M280 150 C 240 150, 230 190, 190 190 S 120 160, 92 152', { color: C.mint, dur: 1.6, dots: 3, delay: .8 })}
        <g class="pop" style="--d:.2s"><rect x="96" y="20" width="168" height="54" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><rect x="108" y="32" width="70" height="30" rx="9" fill="${C.mint}"/>
          <text x="143" y="52" text-anchor="middle" font-size="14" font-weight="800" fill="#fff" ${MONO}>200</text><text x="188" y="52" font-size="14" font-weight="800" fill="${C.ink}" font-family="DM Sans, sans-serif">OK</text></g>
        ${at(108, 214, doc({ accent: C.sky, lines: 3, label: 'HTML' }), { s: .6, d: 1.1 })}${txt(140, 238, 'the page, as HTML', { size: 10.5, anchor: 'start', color: C.ink2, d: 1.2 })}
      `, { label: 'The server answers 200 OK and sends the HTML page as numbered packets through a router to the laptop' }),
    },
    {
      tag: 'Big idea',
      title: '5. Draw the page',
      body: `<p>The browser reads the HTML from top to bottom. It finds links to more files, like styles (CSS), pictures and scripts, and fetches those too, the same way.</p>
             <p>Then it works out where every box goes (<b>layout</b>) and colours in the pixels (<b>paint</b>). It often starts drawing before everything has arrived.</p>`,
      key: 'Read HTML, fetch the extras, lay out, paint.',
      scene: () => svg(`
        ${at(120, 34, browserWin(226, 176, { url: 'example.com', content: `<g transform="translate(0 0)">${pageBits(226, .5)}</g>` }), { anim: 'rise' })}
        ${[['HTML', C.sky, 40], ['CSS', C.lilac, 108], ['image', C.mint, 176]].map(([t, c, y], i) => `${at(18, y, doc({ accent: c, lines: 3 }), { s: .8, d: .2 + i * .2 })}${pill(36, y + 52, t, { bg: c, size: 10, d: .3 + i * .2 })}${flow(`M58 ${y + 20} C 84 ${y + 20}, 96 ${110}, 118 ${110}`, { color: c, dur: 1, dots: 1, delay: .5 + i * .25 })}`).join('')}
        ${pill(233, 236, 'layout, then paint', { bg: C.ink, size: 10.5, d: 1.6 })}
      `, { label: 'HTML, CSS and an image flow into a browser window, which draws the page piece by piece' }),
    },
    {
      tag: 'Try it',
      title: 'Put the trip in order',
      body: `<p>Tap the five jobs in the order they happen.</p>`,
      key: 'Address first, then the door, then talk.',
      mount(el) {
        const ORDER = ['lookup', 'connect', 'ask', 'receive', 'draw'];
        const BTN = [['draw', 'Draw the page'], ['ask', 'Send the request'], ['lookup', 'Look up the IP address'], ['receive', 'Get the response'], ['connect', 'Connect to port 443']];
        const HINT = { lookup: 'You can’t knock before you know the address', connect: 'You need a connection before you can ask', ask: 'The server answers only after you ask', receive: 'Nothing to draw until the page arrives', draw: 'Drawing is the last job' };
        let n = 0, msg = '';
        const paint = widget(el, {
          view: '0 0 360 170', label: 'Five slots fill in as you pick the steps in order',
          controls: `<div class="w-row">${BTN.map(([k, t]) => `<button class="w-pill" data-k="${k}">${t}</button>`).join('')}</div><div class="w-row"><button class="w-pill" data-reset>Start over</button></div>`,
        }, (sv, ro) => {
          const X = [40, 110, 180, 250, 320];
          sv.innerHTML = `<path d="M40 70 H320" stroke="#D5DCF0" stroke-width="6" stroke-linecap="round"/>
            ${n > 1 ? `<path d="M40 70 H${X[n - 1]}" stroke="${C.mint}" stroke-width="6" stroke-linecap="round"/>` : ''}
            ${n > 1 ? flow(`M40 70 H${X[n - 1]}`, { color: C.mint, dur: 1.2, dots: 1 }) : ''}
            ${STAGES.map(([t, s, c], i) => i < n
              ? `<circle cx="${X[i]}" cy="70" r="22" fill="${c}" stroke="#fff" stroke-width="3"/>${tx(X[i], 76, String(i + 1), { size: 16, color: '#fff', weight: 800 })}${tx(X[i], 114, t, { size: 11.5 })}${tx(X[i], 129, s, { size: 10.5, color: C.muted })}`
              : `<circle cx="${X[i]}" cy="70" r="22" fill="#fff" stroke="#C3CAEA" stroke-width="2" stroke-dasharray="4 4"/>${tx(X[i], 76, '?', { size: 15, color: '#B7BEDF', weight: 800 })}`).join('')}
            ${n === 5 ? `<g transform="translate(169 6)">${check()}</g>` : ''}`;
          ro.innerHTML = n === 5 ? good('That’s the whole trip, every time you open a page') : msg || note(`Which job comes ${['first', 'second', 'third', 'fourth', 'last'][n]}?`);
          el.querySelectorAll('[data-k]').forEach((b) => { const done = ORDER.indexOf(b.dataset.k) < n; b.setAttribute('aria-pressed', String(done)); b.disabled = done; });
        });
        el.onclick = (e) => {
          if (e.target.closest('[data-reset]')) { n = 0; msg = ''; paint(); return; }
          const b = e.target.closest('[data-k]'); if (!b || n >= 5) return;
          if (b.dataset.k === ORDER[n]) { n++; msg = ''; } else msg = bad(`Not yet. ${HINT[ORDER[n]]}.`);
          paint();
        };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Careful',
      title: 'Most of the wait is travel',
      body: `<p>Before the browser can even send its request, your device and the server go back and forth: one round trip for the TCP handshake and one more for TLS 1.3 (two for the older TLS 1.2), plus the DNS lookup if there’s no copy.</p>
             <p>Each trip is slower when the server is far away. That is why big sites keep copies near you, on a <b>[[CDN|cdn]]</b>.</p>`,
      key: 'Fewer and shorter round trips make pages faster.',
      scene: () => svg(`
        ${txt(16, 30, 'far-away server', { size: 11, anchor: 'start', color: C.ink2 })}
        ${at(14, 44, phone(), { s: .9 })}${at(306, 36, server(), { s: .85, d: .2 })}
        ${[0, 1].map((i) => `<path d="M50 ${62 + i * 14} H300" stroke="#C3CBEA" stroke-width="2" stroke-dasharray="4 5"/>${flow(`M50 ${62 + i * 14} H300 `, { color: C.coral, dur: 2.4, dots: 1, delay: .3 + i * .4 })}`).join('')}
        ${pill(176, 110, '2 long round trips', { bg: C.coral, size: 10.5, d: .6 })}
        <path d="M16 132 H344" stroke="#D5DCF0" stroke-width="1.5"/>
        ${txt(16, 158, 'copy nearby', { size: 11, anchor: 'start', color: C.ink2, d: .7 })}
        ${at(14, 172, phone(), { s: .9, d: .7 })}${at(120, 164, server({ led: C.mint }), { s: .85, d: .8 })}
        ${[0, 1].map((i) => `<path d="M50 ${190 + i * 14} H114" stroke="#C3CBEA" stroke-width="2" stroke-dasharray="4 5"/>${flow(`M50 ${190 + i * 14} H114`, { color: C.mint, dur: .6, dots: 1, delay: .9 + i * .2 })}`).join('')}
        ${pill(110, 244, '2 short round trips', { bg: C.mint, size: 10.5, d: 1 })}
        ${at(236, 178, stopwatch(C.mint), { s: 1.3, d: 1.1 })}${txt(286, 206, 'done sooner', { size: 11, anchor: 'start', color: '#0B7A60', d: 1.2 })}
      `, { label: 'Two round trips to a far-away server take long; the same two trips to a nearby copy finish sooner' }),
    },
    {
      tag: 'Recap',
      title: 'The whole trip',
      body: `<ol><li><b>Look up</b> the IP address with DNS.</li><li><b>Connect</b> to port 443: TCP handshake, then TLS.</li><li><b>Ask</b> with an HTTP request.</li><li><b>Receive</b> the response: a status code and HTML, in packets.</li><li><b>Draw</b> the page, fetching the extra files.</li></ol>
             <p><small>Newer sites may use HTTP/3, which connects with QUIC over UDP instead of TCP. The five jobs stay the same.</small></p>`,
      scene: () => svg(`${ground()}
        ${at(20, 140, phone({ content: `<rect x="6" y="12" width="20" height="5" rx="2" fill="${C.lilac}"/><rect x="6" y="21" width="14" height="3" rx="1.5" fill="${C.ink2}"/><rect x="6" y="27" width="20" height="10" rx="2" fill="${C.sky}"/>` }), { s: 1.4 })}
        ${STAGES.map(([t, , c], i) => `${at(92 + i * 46, 116 - (i % 2) * 22, `<circle cx="16" cy="16" r="16" fill="${c}" stroke="#fff" stroke-width="2.4"/>`, { d: .2 + i * .15 })}${txt(108 + i * 46, (i % 2 ? 84 : 106) - 0, t, { size: 10, color: C.ink2, d: .3 + i * .15 })}${tx(108 + i * 46, 137 - (i % 2) * 22, String(i + 1), { size: 13, color: '#fff', weight: 800 })}`).join('')}
        ${flow('M70 180 C 120 180, 200 150, 300 176', { color: C.sky, dur: 1.6, dots: 2, delay: 1 })}
        ${at(296, 150, server({ led: C.mint }), { s: 1.05, d: .3 })}
        ${at(150, 16, nimbus({ mood: 'wink' }), { s: .85, anim: 'float', d: 1 })}
      `, { label: 'Recap: a phone and a server joined by the five steps, look up, connect, ask, receive, draw' }),
    },
  ],
  quiz: [
    { q: 'What must happen before your browser can connect to example.com?', options: ['Draw the page', 'Find its IP address with DNS', 'Receive a 200 OK', 'Paint the pixels'], answer: 1, why: 'A connection needs an address, so the [[DNS|dns]] lookup comes first.' },
    { q: 'The server answers “404 Not Found”. What does that mean?', options: ['The server is switched off', 'Your Wi-Fi is broken', 'The server works, but that page doesn’t exist', 'DNS failed'], answer: 2, why: 'A [[status code|status-code]] comes from the server, so the server was reached. 404 means it has no such page.' },
    { q: 'What do SYN, SYN-ACK and ACK do?', options: ['Encrypt the page', 'Look up the IP address', 'Draw the layout', 'Open a TCP connection'], answer: 3, why: 'They are the [[TCP|tcp]] three-way handshake. Encryption comes after, from [[TLS|tls]].' },
    { q: 'The same site loads faster from a copy in your own city than from a server on another continent. Why?', options: ['Each round trip is shorter', 'Nearby servers use bigger letters', 'DNS is skipped forever', 'Pages are smaller at night'], answer: 0, why: 'Opening a page takes several round trips, and every one is quicker over a short distance. That’s what a [[CDN|cdn]] is for.' },
  ],
  recap: 'Opening a page is five jobs: <b>look up</b> the address (DNS), <b>connect</b> (TCP and TLS on port 443), <b>ask</b> (HTTP request), <b>receive</b> (status code and HTML in packets) and <b>draw</b>.',
  sources: [
    { label: 'MDN: How browsers work (DNS, TCP, TLS, request, parsing, paint)', url: 'https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work' },
    { label: 'RFC 9110: HTTP Semantics (GET, status codes, port 443)', url: 'https://www.rfc-editor.org/rfc/rfc9110.html' },
    { label: 'RFC 9293: Transmission Control Protocol (three-way handshake)', url: 'https://www.rfc-editor.org/rfc/rfc9293.html' },
    { label: 'RFC 9114: HTTP/3 (HTTP over QUIC)', url: 'https://www.rfc-editor.org/rfc/rfc9114.html' },
    { label: 'MDN: What is a domain name? (the DNS step)', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name' },
  ],
};
