import { svg, at, C, server, person, laptop, phone, cross, check, boxPkg, flow, pill, txt, bubble, nimbus, ground, drawLine, esc } from '../art.js';
import { router, tower } from '../art2.js';
import { tx, widget, good, bad, note, code, pills, press } from '../kit.js';

const S3 = [['style.css', C.sky], ['app.js', C.sun], ['photo.jpg', C.coral]];
const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';

/** A connection drawn as a glass tube from x0 to x1, centred on y. */
const tube = (x0, x1, y, h = 40) => `<rect x="${x0}" y="${y - h / 2}" width="${x1 - x0}" height="${h}" rx="${h / 2}" fill="#fff" fill-opacity=".7" stroke="#C9D3F5" stroke-width="1.8"/>`;
/** A frame (one piece of one stream) inside a tube. */
const frame = (x, y, c, { held = false, lost = false } = {}) => lost
  ? `<rect x="${x}" y="${y - 9}" width="20" height="18" rx="5" fill="none" stroke="${C.coral}" stroke-width="1.8" stroke-dasharray="4 3"/>`
  : `<rect x="${x}" y="${y - 9}" width="20" height="18" rx="5" fill="${held ? '#C4CAE3' : c}"/>`;
/** A row of frames that slides along the tube, for a sense of motion. */
const moving = (inner, dur = 3) => `<g>${inner}<animateTransform attributeName="transform" type="translate" values="-12 0; 12 0; -12 0" dur="${dur}s" repeatCount="indefinite"/></g>`;

// ---- Try it: one lost packet on three kinds of connection ----
const G = 2, R = 6, LOST = [1, 2]; // request gap, ticks to repair a loss, lost packet = stream 1 (app.js), piece 1
function simulate(proto, loss) {
  const pk = [];
  if (proto === 'h1') {
    let t = 0;
    for (let s = 0; s < 3; s++) {
      t += G;
      let last = 0;
      for (let k = 0; k < 4; k++) {
        const lost = loss && s === LOST[0] && k === LOST[1];
        const arrive = lost ? t + R : t;
        last = Math.max(last, arrive);
        pk.push({ s, k, sent: t, arrive, lost });
        t++;
      }
      t = Math.max(t, last + 1) - 1; // next request only after this file is complete
      t += 1;
    }
  } else {
    let t = G;
    for (let k = 0; k < 4; k++) for (let s = 0; s < 3; s++) {
      const lost = loss && s === LOST[0] && k === LOST[1];
      pk.push({ s, k, sent: t, arrive: lost ? t + R : t, lost });
      t++;
    }
  }
  // When can the browser use each piece? TCP hands over bytes strictly in order; QUIC only in order within a stream.
  const done = {};
  let conn = 0;
  for (const p of pk) {
    const before = proto === 'h3' ? (done[p.s] || 0) : conn;
    p.use = Math.max(p.arrive, before);
    done[p.s] = Math.max(done[p.s] || 0, p.use);
    conn = Math.max(conn, p.use);
  }
  return { pk, finish: [0, 1, 2].map((s) => done[s]) };
}

export default {
  id: 'net-http-versions',
  title: 'HTTP/1.1, HTTP/2 and HTTP/3',
  steps: [
    {
      tag: 'Story',
      title: 'Stuck behind a big trolley',
      body: `<p>At a supermarket with one checkout, you wait behind a huge trolley even if you only want milk. That is <b>[[head-of-line blocking|head-of-line-blocking]]</b>.</p>
             <p>HTTP/1.1 works like this: on one connection, each response must finish before the next can start. So browsers open extra lanes, usually up to <b>six connections</b> per site.</p>`,
      key: 'One lane means everyone waits for the slowest item.',
      scene: () => svg(`${ground(236)}
        <rect x="70" y="168" width="214" height="14" rx="7" fill="${C.ink2}"/>
        ${[86, 116, 146, 176, 206, 236, 266].map((x) => `<circle cx="${x}" cy="175" r="3" fill="#8D95C6"/>`).join('')}
        ${at(196, 108, boxPkg(), { s: 2.3, d: .2 })}${pill(226, 96, 'photo.jpg', { bg: C.coral, size: 10.5, d: .5 })}
        ${[[96, C.sky, 'css'], [140, C.sun, 'js']].map(([x, c, l], i) => `<g class="pop" style="--d:${.3 + i * .12}s"><rect x="${x}" y="146" width="30" height="22" rx="6" fill="${c}"/><text x="${x + 15}" y="161" text-anchor="middle" font-size="10" font-weight="800" fill="#fff" ${MONO}>${l}</text></g>`).join('')}
        ${at(14, 148, person({ color: C.mint }), { s: 1, d: .4 })}
        ${bubble(8, 62, ['I only need', 'the small ones!'], { w: 112, d: .9, tail: 'bl' })}
        ${at(292, 120, server(), { s: .9, d: .1 })}${txt(312, 208, 'checkout', { size: 10, color: C.ink2, d: .3 })}
        ${pill(176, 30, 'HTTP/1.1: one at a time per lane', { bg: C.ink, size: 10.5, d: .7 })}
      `, { label: 'A big photo on a checkout belt blocks two small files waiting behind it' }),
    },
    {
      tag: 'Big idea',
      title: 'Same meaning, new delivery',
      body: `<p>All three versions share the same meaning: methods like <code>GET</code>, status codes like <code>200</code>, and headers. That is defined once, in RFC 9110.</p>
             <p>What changes is how messages travel. HTTP/1.1 sends text over TCP. HTTP/2 sends binary frames over TCP. HTTP/3 sends frames over <b>[[QUIC|quic]]</b>, which runs on UDP.</p>`,
      key: 'The words stay the same; the delivery van changes.',
      scene: () => {
        const col = (x, rows, d) => rows.map(([l, c, y, h = 30], i) => `<g class="rise" style="--d:${(d + (3 - i) * .12).toFixed(2)}s"><rect x="${x}" y="${y}" width="104" height="${h}" rx="9" fill="${c}"/>${tx(x + 52, y + h / 2 + 4, l, { size: 11, color: '#fff', weight: 800 })}</g>`).join('');
        return svg(`
          <g class="pop" style="--d:0s"><rect x="14" y="22" width="332" height="42" rx="14" fill="${C.ink}"/>${tx(180, 40, 'Same meaning in every version', { size: 11.5, color: '#fff', weight: 800 })}${tx(180, 55, 'GET · 200 OK · headers', { size: 10.5, color: '#C9D2FF', weight: 700 })}</g>
          ${col(14, [['HTTP/1.1 text', C.sky, 76], ['TLS', C.steel3, 112], ['TCP', C.steel2, 148]], .2)}
          ${col(128, [['HTTP/2 frames', C.lilac, 76], ['TLS', C.steel3, 112], ['TCP', C.steel2, 148]], .4)}
          ${col(242, [['HTTP/3 frames', C.mint, 76], ['QUIC + TLS 1.3', '#0F9C7C', 112], ['UDP', C.coral, 148]], .6)}
          <g class="rise" style="--d:1s"><rect x="14" y="186" width="332" height="30" rx="9" fill="${C.ink2}"/>${tx(180, 205, 'IP', { size: 11, color: '#fff', weight: 800 })}</g>
          ${txt(180, 240, 'the top layer is shared; the layers below change', { size: 10, color: C.muted, d: 1.2 })}
        `, { label: 'Three protocol stacks: HTTP/1.1 and HTTP/2 over TLS and TCP, HTTP/3 over QUIC and UDP, all with the same HTTP meaning on top' });
      },
    },
    {
      tag: 'Big idea',
      title: 'HTTP/2: many streams, one connection',
      body: `<p>HTTP/2 cuts every request and response into small <b>frames</b>. Each file gets its own numbered <b>stream</b>, and frames from different streams take turns on one connection. This is <b>[[multiplexing|multiplexing]]</b>.</p>
             <p>It also compresses repeated headers (a scheme called HPACK), so less is sent.</p>`,
      key: 'One connection carries many files at once, mixed frame by frame.',
      scene: () => svg(`
        ${at(8, 98, laptop(), { s: .9 })}${at(310, 92, server(), { s: .9, d: .1 })}
        ${tube(80, 300, 124)}
        ${moving([0, 1, 2, 3, 4, 5, 6, 7].map((i) => frame(92 + i * 25, 124, S3[i % 3][1])).join(''))}
        ${pill(190, 88, 'one TCP connection', { bg: C.ink, size: 10.5, d: .3 })}
        ${S3.map(([n, c], i) => `<g class="rise" style="--d:${.6 + i * .15}s"><rect x="${22 + i * 110}" y="178" width="98" height="40" rx="12" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/><rect x="${32 + i * 110}" y="190" width="16" height="16" rx="5" fill="${c}"/>${tx(54 + i * 110, 196, `stream ${i * 2 + 1}`, { size: 10.5, anchor: 'start' })}${tx(54 + i * 110, 210, n, { size: 10, anchor: 'start', color: C.muted, weight: 600 })}</g>`).join('')}
      `, { label: 'Frames of three streams, coloured by file, take turns inside one connection' }),
    },
    {
      tag: 'Careful',
      title: 'One lost packet stops every stream',
      body: `<p>HTTP/2 still rides on TCP, and TCP hands data over strictly in order. If one packet is lost, everything behind it waits for the resend, even frames for other files.</p>
             <p>The HTTP/2 standard says so itself: TCP head-of-line blocking is not addressed by this protocol.</p>`,
      key: 'HTTP/2 removed the HTTP queue, but TCP still has one.',
      scene: () => svg(`
        ${at(8, 98, laptop(), { s: .9 })}${at(310, 92, server(), { s: .9, d: .1 })}
        ${tube(80, 300, 124)}
        ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => i === 2 ? frame(92 + i * 25, 124, '', { lost: true }) : frame(92 + i * 25, 124, S3[i % 3][1], { held: i < 2 })).join('')}
        ${at(144, 70, cross(), { d: .5 })}${pill(156, 56, 'lost', { bg: C.coral, size: 10, d: .6 })}
        ${drawLine('M92 150 H140', { color: C.muted, width: 2, d: .8, len: 60 })}
        ${txt(116, 166, 'waiting', { size: 10.5, color: C.muted, d: .9 })}
        ${pill(180, 210, 'all three files stall until the resend', { bg: C.ink, size: 10.5, d: 1.1 })}
      `, { label: 'In one TCP connection a lost frame makes the frames that arrived after it wait, whatever file they belong to' }),
    },
    {
      tag: 'Big idea',
      title: 'HTTP/3: separate lanes on QUIC',
      body: `<p>HTTP/3 runs on <b>[[QUIC|quic]]</b>, which is built on UDP. QUIC knows about the streams, so it repairs a loss <b>only in the stream that lost it</b>. The other files keep flowing.</p>
             <p>QUIC also has TLS 1.3 encryption built in, so setting up a secure connection takes fewer round trips.</p>`,
      key: 'A loss in one lane does not block the others.',
      scene: () => svg(`
        ${at(8, 98, laptop(), { s: .9 })}${at(310, 92, server(), { s: .9, d: .1 })}
        <rect x="80" y="84" width="220" height="80" rx="22" fill="#fff" fill-opacity=".7" stroke="#C9D3F5" stroke-width="1.8"/>
        ${[0, 1].map((i) => `<path d="M92 ${110 + i * 28} H288" stroke="#D5DCF7" stroke-width="1.4" stroke-dasharray="5 4"/>`).join('')}
        ${S3.map(([, c], r) => moving([0, 1, 2, 3, 4, 5].map((i) => r === 1 && i === 2 ? frame(102 + i * 30, 97 + r * 27, '', { lost: true }) : frame(102 + i * 30, 97 + r * 27, c, { held: r === 1 && i < 2 })).join(''), 2.6 + r * .4)).join('')}
        ${pill(190, 66, 'QUIC over UDP', { bg: C.mint, size: 10.5, d: .3 })}
        ${S3.map(([n, c], i) => `${pill(70 + i * 110, 200, n, { bg: c, size: 10.5, d: .6 + i * .15 })}${at(58 + i * 110, 216, i === 1 ? `<circle cx="11" cy="11" r="11" fill="#C4CAE3"/>` : check(), { d: .9 + i * .15 })}`).join('')}
        ${txt(180, 250, 'only app.js waits for its resend', { size: 10.5, color: C.ink2, d: 1.2 })}
      `, { label: 'Three lanes inside a QUIC connection; a loss in the app.js lane does not stop the other two' }),
    },
    {
      tag: 'Try it',
      title: 'Drop a packet',
      body: `<p>Three files load as small pieces over time. Pick a version, then drop one piece of <b>app.js</b>. Grey pieces have arrived but must wait. The tick shows when each file is ready.</p>`,
      key: 'Same loss, very different waits.',
      mount(el) {
        let proto = 'h2', loss = true;
        const CW = 11, X0 = 72;
        const paint = widget(el, {
          view: '0 0 360 200', label: 'Timeline of three files loading, with one lost packet',
          controls: pills([['h1', 'HTTP/1.1'], ['h2', 'HTTP/2'], ['h3', 'HTTP/3']], proto, 'data-p')
            + `<div class="w-row"><button class="w-pill" data-loss>Drop a packet</button></div>`,
        }, (sv, ro) => {
          const { pk, finish } = simulate(proto, loss);
          const yOf = (s) => 30 + s * 46;
          let out = `${tx(X0, 16, 'time →', { size: 10.5, anchor: 'start', color: C.muted })}`;
          for (let t = 0; t <= 20; t += 5) out += `<path d="M${X0 + t * CW} 22 V170" stroke="#DCE2F5" stroke-width="1"/>${tx(X0 + t * CW + 2, 186, String(t), { size: 10.5, anchor: 'start', color: C.muted, weight: 600 })}`;
          S3.forEach(([n, c], s) => {
            const y = yOf(s);
            out += `<rect x="6" y="${y}" width="62" height="24" rx="8" fill="${c}"/>${tx(37, y + 16, n, { size: 10.5, color: '#fff', weight: 800 })}`;
          });
          for (const p of pk) {
            const y = yOf(p.s), c = S3[p.s][1];
            if (p.lost) out += `<rect x="${X0 + p.sent * CW + 1}" y="${y + 2}" width="${CW - 2}" height="20" rx="4" fill="none" stroke="${C.coral}" stroke-width="1.6" stroke-dasharray="3 2"/><path d="M${X0 + p.sent * CW + 4} ${y + 7} l5 10 M${X0 + p.sent * CW + 9} ${y + 7} l-5 10" stroke="${C.coral}" stroke-width="1.6"/>`;
            const held = p.use > p.arrive;
            out += `<rect x="${X0 + p.arrive * CW + 1}" y="${y + 2}" width="${CW - 2}" height="20" rx="4" fill="${held ? '#C4CAE3' : c}" ${p.lost ? `stroke="${C.ink}" stroke-width="1.6"` : ''}/>`;
          }
          finish.forEach((f, s) => { out += `<g transform="translate(${X0 + (f + 1) * CW + 2} ${yOf(s) + 2}) scale(.9)">${check()}</g>`; });
          sv.innerHTML = out;
          const all = Math.max(...finish) + 1, js = finish[1] + 1;
          ro.innerHTML = note(`All ready at ${all}`) + (!loss ? good('No loss: smooth')
            : proto === 'h1' ? bad('Each file waits for the one before')
            : proto === 'h2' ? bad('The loss held up all three files')
            : good(`Only app.js waited (ready at ${js})`));
          press(el, proto, 'data-p');
          const lb = el.querySelector('[data-loss]');
          lb.setAttribute('aria-pressed', String(loss));
          lb.textContent = loss ? 'Packet dropped' : 'Drop a packet';
        });
        el.onclick = (e) => {
          const p = e.target.closest('[data-p]');
          if (p) { proto = p.dataset.p; paint(); }
          if (e.target.closest('[data-loss]')) { loss = !loss; paint(); }
        };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Fact',
      title: 'Walk out of Wi-Fi, keep the connection',
      body: `<p>A TCP connection is tied to your IP address. When your phone moves from Wi-Fi to mobile data, the address changes and the connection must start again.</p>
             <p>QUIC labels each connection with a <b>connection ID</b>, not just an address. So the phone can carry the same connection onto the new network. This is called <b>connection migration</b>.</p>`,
      key: 'QUIC connections can survive a change of network.',
      scene: () => svg(`${ground()}
        ${at(150, 14, server(), { s: .85 })}${pill(240, 40, 'ID 7f3a', { bg: C.mint, size: 10.5, d: .6 })}
        ${at(20, 168, router(), { s: .9, d: .1 })}${txt(48, 226, 'Wi-Fi', { size: 10.5, color: C.ink2, d: .2 })}
        ${at(300, 150, tower(), { s: .95, d: .2 })}${txt(320, 236, 'mobile', { size: 10.5, color: C.ink2, d: .3 })}
        <g><g transform="translate(110 150)">${phone()}</g><animateTransform attributeName="transform" type="translate" values="0 0; 120 0; 120 0; 0 0; 0 0" keyTimes="0; .4; .5; .9; 1" dur="6s" repeatCount="indefinite"/></g>
        ${drawLine('M170 80 C 170 110, 160 120, 150 140', { color: C.mint, width: 2.6, d: .4, len: 100 })}
        ${drawLine('M180 80 C 190 110, 240 120, 260 140', { color: C.mint, width: 2.6, d: .7, len: 100 })}
        ${pill(180, 112, 'same connection', { bg: C.ink, size: 10, d: .9 })}
      `, { label: 'A phone moves from a Wi-Fi router to a mobile tower while its QUIC connection, ID 7f3a, stays open' }),
    },
    {
      tag: 'Fact',
      title: 'How a browser finds HTTP/3',
      body: `<p>A browser often makes its first visit over TCP. The server can reply with an <code>alt-svc</code> header saying “HTTP/3 is here too”. The browser can then try QUIC.</p>
             <p>Some networks block UDP. Then QUIC cannot connect, and the browser falls back to HTTP/2 or HTTP/1.1 over TCP.</p>`,
      key: 'HTTP/3 is advertised, tried, and dropped if UDP is blocked.',
      scene: () => svg(`
        ${code(20, 18, 320, [['HTTP/2 200', '#9FB2FF'], ['content-type: text/html', '#DCE2FF'], ['alt-svc: h3=":443"', '#5BE3B5']], { size: 11 })}
        ${at(150, 100, laptop(), { s: .85 })}
        ${flow('M150 150 C 110 160, 90 180, 80 206', { color: C.mint, dur: 1.2, dots: 2, delay: .5 })}
        ${flow('M220 150 C 250 160, 270 180, 280 206', { color: C.sky, dur: 1.2, dots: 2, delay: .7 })}
        <g class="rise" style="--d:.8s"><rect x="14" y="206" width="150" height="42" rx="12" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>${tx(89, 224, 'UDP gets through', { size: 11 })}${tx(89, 239, 'use HTTP/3', { size: 10.5, color: '#0B6B54' })}</g>
        <g class="rise" style="--d:1s"><rect x="196" y="206" width="150" height="42" rx="12" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>${tx(271, 224, 'UDP blocked', { size: 11 })}${tx(271, 239, 'stay on TCP', { size: 10.5, color: '#2448B8' })}</g>
      `, { label: 'A response header advertises HTTP/3; the browser uses it if UDP gets through, otherwise stays on TCP' }),
    },
    {
      tag: 'Recap',
      title: 'Three ways to carry the same words',
      body: `<ul><li><b>HTTP/1.1</b>: one response at a time per connection, so browsers open several.</li><li><b>HTTP/2</b>: many streams on one TCP connection, but a lost packet stalls them all.</li><li><b>HTTP/3</b>: streams on QUIC over UDP, so a loss only stalls its own stream.</li></ul>`,
      scene: () => svg(`${ground()}
        ${[['HTTP/1.1', C.sky, 'one at a time'], ['HTTP/2', C.lilac, 'shared lane'], ['HTTP/3', C.mint, 'own lanes']].map(([n, c, l], i) => `<g class="rise" style="--d:${.1 + i * .2}s"><rect x="${16 + i * 112}" y="${120 - i * 26}" width="104" height="${100 + i * 26}" rx="16" fill="${c}"/>${tx(68 + i * 112, 146 - i * 26, n, { size: 13, color: '#fff', weight: 800 })}${tx(68 + i * 112, 164 - i * 26, l, { size: 10.5, color: '#fff', weight: 600 })}</g>`).join('')}
        ${at(270, 18, nimbus(), { s: .75, anim: 'float', d: .9 })}
      `, { label: 'Recap: three podium blocks for HTTP/1.1, HTTP/2 and HTTP/3' }),
    },
  ],
  quiz: [
    { q: 'A page needs 20 small files. Why is HTTP/1.1 slower here than HTTP/2?', options: ['HTTP/1.1 cannot send images', 'On one HTTP/1.1 connection each response must finish before the next starts', 'HTTP/2 uses a faster cable', 'HTTP/1.1 has no status codes'], answer: 1, why: 'HTTP/2 [[multiplexes|multiplexing]] many streams over one connection, so files do not queue behind each other.' },
    { q: 'On HTTP/2, one TCP packet carrying part of a photo is lost. What happens to the CSS file on the same connection?', options: ['Nothing, it is a different stream', 'It is deleted', 'It waits too, because TCP delivers in order', 'It switches to HTTP/3'], answer: 2, why: 'TCP holds back everything after the gap until the resend arrives: [[head-of-line blocking|head-of-line-blocking]].' },
    { q: 'An office firewall blocks all UDP. What happens when a browser tries HTTP/3?', options: ['The site cannot be reached at all', 'It falls back to HTTP/2 or HTTP/1.1 over TCP', 'It sends HTTP/3 over email', 'The firewall is switched off'], answer: 1, why: '[[QUIC|quic]] needs UDP. Without it the browser keeps using TCP.' },
    { q: 'Which part is the same in HTTP/1.1, HTTP/2 and HTTP/3?', options: ['Methods, status codes and headers', 'The transport protocol', 'The way bytes are framed', 'Whether UDP is used'], answer: 0, why: 'RFC 9110 defines the shared meaning; each version only changes how messages travel.' },
  ],
  recap: 'All HTTP versions share the same <b>meaning</b>. <b>HTTP/2</b> adds <b>multiplexing</b> on one TCP connection but still suffers TCP <b>head-of-line blocking</b>. <b>HTTP/3</b> runs on <b>QUIC</b> over UDP, so a loss only delays its own stream.',
  sources: [
    { label: 'RFC 9110: HTTP Semantics', url: 'https://www.rfc-editor.org/rfc/rfc9110.html' },
    { label: 'RFC 9113: HTTP/2', url: 'https://www.rfc-editor.org/rfc/rfc9113.html' },
    { label: 'RFC 9114: HTTP/3', url: 'https://www.rfc-editor.org/rfc/rfc9114.html' },
    { label: 'RFC 9000: QUIC transport (connection IDs, migration)', url: 'https://www.rfc-editor.org/rfc/rfc9000.html' },
    { label: 'MDN: Evolution of HTTP', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Evolution_of_HTTP' },
  ],
};
