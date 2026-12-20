import { svg, at, C, person, nimbus, check, cross, bolt, flow, pill, txt, ground } from '../art.js';
import { packet, envelope, robot, stopwatch } from '../art2.js';
import { tone } from '../light.js';
import { tx, widget, good, bad, note, pills, press, versus, sortGame } from '../kit.js';

/** Straight arrow with a head. */
const arrow = (x1, y1, x2, y2, c = C.ink2, d = 0, w = 2.4) => {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, bx = x2 - ux * 9, by = y2 - uy * 9;
  return `<g class="fadein" style="--d:${d}s"><path d="M${x1} ${y1} L${bx.toFixed(1)} ${by.toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><path d="M${x2} ${y2} L${(bx - uy * 5).toFixed(1)} ${(by + ux * 5).toFixed(1)} L${(bx + uy * 5).toFixed(1)} ${(by - ux * 5).toFixed(1)}z" fill="${c}" data-flat=""/></g>`;
};

/** A postcard, ~40 x 28. */
const postcard = (c = C.sky) => `<rect width="40" height="28" rx="4" fill="#fff" stroke="#CBD3F1" stroke-width="1.2"/><rect x="25" y="4" width="11" height="13" rx="2" fill="${c}"/><path d="M5 8 h14 M5 14 h12 M5 20 h16" stroke="#B8C2EA" stroke-width="1.8" stroke-linecap="round"/><path d="M22 4 V24" stroke="#E2E5F6" stroke-width="1"/>`;

/** One row of a header diagram (32 bits wide = w). cells: [[label, share]] */
const hrow = (w, cells, c) => {
  let x = 0;
  return cells.map(([l, f]) => {
    const cw = w * f, o = `<rect x="${x + 1}" width="${cw - 2}" height="24" rx="5" fill="${c}"/>${tx(x + cw / 2, 16, l, { size: 9.5, color: '#fff' })}`;
    x += cw; return o;
  }).join('');
};

export default {
  id: 'net-udp',
  title: 'UDP: fast and loose',
  steps: [
    {
      tag: 'Story',
      title: 'Postcards, not registered post',
      body: `<p>TCP is registered post: tracked, signed for, resent if lost. Sometimes you’d rather <b>drop a postcard</b> in the box and move on. No tracking, no receipt. Most arrive. If one doesn’t, nobody tells you.</p>
             <p>That’s <b>[[UDP|udp]]</b>, the User Datagram Protocol. Each message, a <b>[[datagram]]</b>, travels on its own.</p>`,
      key: 'UDP sends each message on its own, with no promises.',
      scene: () => svg(`${ground(222)}
        ${at(26, 146, person({ color: C.sky }), { s: 1.3, d: 0 })}${at(298, 146, person({ color: C.lilac, hair: '#5A3A22' }), { s: 1.3, d: .1 })}
        ${flow('M70 150 C 130 60, 230 60, 292 150', { color: C.sky, dur: 1.6, dots: 3, delay: .3, dashed: true })}
        ${at(96, 74, postcard(C.coral), { s: 1, d: .4, anim: 'float' })}${at(160, 52, postcard(C.mint), { s: 1, d: .6, anim: 'float' })}${at(226, 74, postcard(C.sun), { s: 1, d: .8, anim: 'float' })}
        ${at(172, 160, `<g transform="rotate(24 20 14)">${postcard(C.pink)}</g>`, { s: .95, d: 1, anim: 'rise' })}${at(206, 150, cross(), { s: .85, d: 1.2 })}
        ${pill(120, 214, 'no tracking', { bg: C.ink2, size: 10, d: 1.3 })}${pill(236, 214, 'no receipt', { bg: C.ink2, size: 10, d: 1.4 })}
      `, { label: 'Postcards fly from one person to another; one falls on the way and nobody is told' }),
    },
    {
      tag: 'Big idea',
      title: 'No handshake: send at once',
      body: `<p>TCP spends a round trip on its handshake before any data moves. UDP has <b>no connection</b>: the very first packet already carries data.</p>
             <p>For one short question and answer, like a DNS lookup, that saves real time.</p>`,
      key: 'UDP skips setup, so data starts immediately.',
      scene: () => {
        const lad = (x0, title, c, rows, foot, d) => `
          <g class="rise" style="--d:${d}s"><rect x="${x0}" y="14" width="164" height="232" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/>
          <path d="M${x0} 30 a16 16 0 0 1 16 -16 h132 a16 16 0 0 1 16 16 v10 h-164z" fill="${c}"/>${tx(x0 + 82, 34, title, { size: 13, color: '#fff', weight: 800 })}
          <path d="M${x0 + 24} 52 V 206 M${x0 + 140} 52 V 206" stroke="#C8D1F0" stroke-width="2" stroke-dasharray="4 4"/></g>
          ${rows.map(([l, dir, col], i) => { const y = 62 + i * 36; const a = dir > 0 ? [x0 + 26, x0 + 138] : [x0 + 138, x0 + 26]; return arrow(a[0], y, a[1], y + 18, col, d + .3 + i * .25) + pill(x0 + 82, y + 9, l, { bg: col, size: 9.5, d: d + .35 + i * .25 }); }).join('')}
          ${tx(x0 + 82, 230, foot, { size: 10.5, color: C.ink2 })}`;
        return svg(`
          ${lad(12, 'TCP', C.coral, [['SYN', 1, '#A6AECF'], ['SYN-ACK', -1, '#A6AECF'], ['ACK + data', 1, C.coral], ['reply', -1, C.coral]], 'data after 1 round trip', 0)}
          ${lad(184, 'UDP', C.mint, [['data', 1, C.mint], ['reply', -1, C.mint]], 'data in the first packet', .3)}
          ${at(250, 150, stopwatch(C.mint), { s: 1, d: 1.2 })}${pill(266, 200, 'a round trip saved', { bg: C.mint, size: 9.5, d: 1.3 })}
        `, { label: 'TCP needs SYN and SYN-ACK before sending data; UDP sends data in its very first packet' });
      },
    },
    {
      tag: 'Fact',
      title: 'A tiny label: 8 bytes',
      body: `<p>The whole UDP <b>[[header]]</b> is 8 bytes: <b>from port</b>, <b>to port</b>, <b>length</b> and a <b>[[checksum]]</b> to spot damage.</p>
             <p>A TCP header is at least 20 bytes, because it also carries sequence numbers, ACK numbers and more. Each row below is 4 bytes.</p>`,
      key: 'UDP header: 8 bytes. TCP header: 20 or more.',
      scene: () => {
        const w = 150, x1 = 14, x2 = 196;
        return svg(`
          ${pill(x1 + w / 2, 26, 'UDP header', { bg: C.mint, d: 0 })}${pill(x2 + w / 2, 26, 'TCP header', { bg: C.coral, d: .2 })}
          ${at(x1, 48, hrow(w, [['from port', .5], ['to port', .5]], C.mint), { d: .2, anim: 'rise' })}
          ${at(x1, 76, hrow(w, [['length', .5], ['checksum', .5]], tone(C.mint, -8)), { d: .35, anim: 'rise' })}
          ${[[['from port', .5], ['to port', .5]], [['sequence number', 1]], [['ack number', 1]], [['flags', .5], ['window', .5]], [['checksum', .5], ['urgent', .5]]].map((r, i) => at(x2, 48 + i * 28, hrow(w, r, i % 2 ? tone(C.coral, -8) : C.coral), { d: .4 + i * .12, anim: 'rise' })).join('')}
          ${at(x1 + 25, 130, `<rect width="100" height="44" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>${tx(50, 29, '8 bytes', { size: 17, color: '#0B7A60', weight: 800 })}`, { d: .7 })}
          ${at(x2 + 25, 196, `<rect width="100" height="44" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>${tx(50, 29, '20+ bytes', { size: 17, color: '#B5321E', weight: 800 })}`, { d: 1 })}
          ${at(x1 + 50, 190, bolt(), { s: 1.4, d: 1 })}
        `, { label: 'The UDP header is two rows of four bytes; the TCP header is at least five rows' });
      },
    },
    {
      tag: 'Big idea',
      title: 'What UDP doesn’t promise',
      body: `<p>UDP makes no promises. Datagrams can be:</p>
             <ul><li><b>lost</b> on the way,</li><li><b>out of order</b>,</li><li><b>duplicated</b>.</li></ul>
             <p>UDP won’t notice or fix any of it. If the app cares, the <b>app itself</b> must deal with it.</p>`,
      key: 'Lost, jumbled or doubled: the app must cope.',
      scene: () => {
        const cols = [C.sky, C.mint, C.lilac, C.sun, C.pink];
        const arr = [[0, 0], [2, 1], [1, 2], [1, 3], [4, 4]];
        return svg(`
          ${txt(42, 22, 'sent', { size: 11, color: C.muted })}${txt(318, 22, 'arrived', { size: 11, color: C.muted })}
          ${cols.map((c, i) => at(22, 32 + i * 42, packet({ color: c, label: String(i + 1) }), { s: 1.3, d: .1 + i * .08 })).join('')}
          ${arr.map(([p, slot], k) => flow(`M64 ${46 + p * 42} C 170 ${46 + p * 42}, 190 ${46 + slot * 42}, 292 ${46 + slot * 42}`, { color: cols[p], dur: 1.6, dots: 1, delay: .4 + k * .15 })).join('')}
          ${flow('M64 172 C 110 172, 140 160, 168 150', { color: C.sun, dur: 1.2, dots: 1, delay: .5 })}${at(160, 138, cross(), { d: .9 })}
          ${arr.map(([p, slot], k) => at(296, 32 + slot * 42, packet({ color: cols[p], label: String(p + 1) }), { s: 1.3, d: .9 + k * .12 })).join('')}
          ${pill(176, 124, 'lost', { bg: C.coral, size: 10, d: 1.1 })}${pill(250, 78, 'out of order', { bg: C.lilac, size: 10, d: 1.3 })}${pill(258, 170, 'duplicate', { bg: C.mint, size: 10, d: 1.5 })}
        `, { label: 'Five datagrams sent in order arrive as 1, 3, 2, 2, 5: one lost, two swapped, one doubled' });
      },
    },
    {
      tag: 'Try it',
      title: 'A live video call',
      body: `<p>A video call sends a stream of picture frames. Choose TCP or UDP, then lose frame 4 and watch what you’d see.</p>
             <p>In a live call, a frame that comes late is useless: the moment has passed.</p>`,
      key: 'For live media, a small glitch beats a freeze.',
      mount(el) {
        let t = 'udp', loss = true;
        const cols = [C.sky, C.mint, C.lilac, C.sun, C.pink, C.coral, '#5FB7FF', '#A27BF2'];
        const frame = (x, y, n, { dim = false, glitch = false, frozen = false } = {}) => {
          if (glitch) return `<rect x="${x}" y="${y}" width="36" height="40" rx="7" fill="#D9DDEF"/><path d="M${x + 4} ${y + 14} l6 6 l6 -8 l6 9 l6 -7 l4 5" stroke="#9AA2C8" stroke-width="2" fill="none" stroke-linejoin="round"/>${tx(x + 18, y + 34, 'skip', { size: 9.5, color: C.muted })}`;
          const c = cols[n - 1];
          return `<rect x="${x}" y="${y}" width="36" height="40" rx="7" fill="${dim ? tone(c, 26) : c}"/><circle cx="${x + 18}" cy="${y + 15}" r="6" fill="#fff" opacity="${dim ? .6 : .95}"/><path d="M${x + 8} ${y + 32} a10 8 0 0 1 20 0z" fill="#fff" opacity="${dim ? .6 : .95}"/>${frozen ? `<rect x="${x + 22}" y="${y + 3}" width="3" height="9" rx="1" fill="${C.ink}"/><rect x="${x + 28}" y="${y + 3}" width="3" height="9" rx="1" fill="${C.ink}"/>` : tx(x + 30, y + 11, String(n), { size: 9.5, color: '#fff' })}`;
        };
        const paint = widget(el, {
          view: '0 0 360 196', label: 'Frames of a live video call, with frame 4 lost, sent over TCP or UDP',
          controls: `${pills([['udp', 'UDP'], ['tcp', 'TCP']], t, 'data-t')}${pills([['1', 'Lose frame 4'], ['0', 'No loss']], '1', 'data-k')}`,
        }, (sv, ro) => {
          let o = `${tx(8, 38, 'sent', { size: 10.5, anchor: 'start', color: C.muted })}${tx(8, 128, 'you see', { size: 10.5, anchor: 'start', color: C.muted })}`;
          for (let i = 0; i < 8; i++) {
            const x = 58 + i * 37;
            o += frame(x, 14, i + 1);
            if (loss && i === 3) o += `<path d="M${x + 18} 58 V 72" stroke="${C.coral}" stroke-width="2.2" stroke-dasharray="3 3"/><g transform="translate(${x + 7} 70) scale(.95)">${cross()}</g>`;
            else o += `<path d="M${x + 18} 58 V 96" stroke="#C3CBEB" stroke-width="2" stroke-linecap="round"/>`;
            // what is on screen in this time slot
            let show;
            if (!loss) show = frame(x, 104, i + 1);
            else if (t === 'udp') show = i === 3 ? frame(x, 104, 0, { glitch: true }) : frame(x, 104, i + 1);
            else show = i < 3 ? frame(x, 104, i + 1) : i < 6 ? frame(x, 104, 3, { dim: true, frozen: true }) : frame(x, 104, i - 2);
            o += show;
          }
          o += `<path d="M58 160 H 344" stroke="${C.ink2}" stroke-width="2" stroke-linecap="round"/><path d="M338 155 l7 5 l-7 5" stroke="${C.ink2}" stroke-width="2" fill="none" stroke-linecap="round"/>${tx(60, 176, 'time', { size: 10.5, anchor: 'start', color: C.muted })}`;
          if (loss && t === 'tcp') o += `<rect x="168" y="150" width="104" height="20" rx="10" fill="${C.coral}"/>${tx(220, 164, 'frozen: resending 4', { size: 9.5, color: '#fff' })}${tx(344, 190, 'now 3 frames late', { size: 10.5, anchor: 'end', color: '#B5321E' })}`;
          if (loss && t === 'udp') o += `${tx(344, 190, 'still live', { size: 10.5, anchor: 'end', color: '#0B7A60' })}`;
          sv.innerHTML = o;
          ro.innerHTML = !loss ? good('Nothing lost: smooth either way')
            : t === 'udp' ? good('One tiny glitch, then the call carries on live')
            : bad('Picture freezes until 4 is resent, then runs late');
          press(el, t, 'data-t'); press(el, loss ? '1' : '0', 'data-k');
        });
        el.onclick = (e) => {
          const a = e.target.closest('[data-t]'), b = e.target.closest('[data-k]');
          if (a) t = a.dataset.t; if (b) loss = b.dataset.k === '1';
          if (a || b) paint();
        };
      },
    },
    {
      tag: 'Try it',
      title: 'TCP or UDP?',
      body: `<p>Sort each job. Ask: does every byte matter, or does arriving <b>right now</b> matter more?</p>`,
      key: 'Every byte must arrive: TCP. Speed now, small loss OK: UDP.',
      mount: (el) => sortGame(el, {
        prompt: 'Which transport?',
        bins: [{ id: 't', name: 'TCP', sub: 'complete, in order' }, { id: 'u', name: 'UDP', sub: 'quick, no promises' }],
        items: [
          ['Downloading an app', 't', 'One missing byte would break the file, so every byte must arrive.'],
          ['Asking DNS for an address (usually)', 'u', 'One short question and one short answer. If it’s lost, the app asks again.'],
          ['A live voice call', 'u', 'Late sound is useless. Better to skip a tiny piece than to pause.'],
          ['A web page over HTTP/2', 't', 'HTTP/2 runs over a TCP connection.'],
          ['A web page over HTTP/3', 'u', 'HTTP/3 runs on QUIC, and QUIC is carried in UDP datagrams.'],
          ['Logging in to a server with SSH', 't', 'Every keystroke and every line of output must arrive, in order.'],
        ],
      }),
    },
    {
      tag: 'Careful',
      title: 'UDP leaves the hard parts to the app',
      body: `<p>UDP isn’t “broken TCP”. It’s a plain base. Apps build only what they need on top.</p>
             <p><b>[[QUIC|quic]]</b>, used by HTTP/3, adds reliability, ordering and encryption on top of UDP. But UDP also has no built-in brake for busy networks, so the standards ask every UDP app to <b>slow down when the network is congested</b>.</p>`,
      key: 'With UDP, reliability and politeness are the app’s job.',
      scene: () => svg(`${ground(232)}
        ${at(40, 186, `<rect width="220" height="34" rx="10" fill="${C.mint}"/>${tx(110, 22, 'UDP', { size: 14, color: '#fff', weight: 800 })}`, { d: 0, anim: 'rise' })}
        ${[['reliability', C.sky], ['ordering', C.lilac], ['encryption', C.coral]].map(([l, c], i) => at(56, 146 - i * 40, `<rect width="188" height="34" rx="10" fill="${c}"/>${tx(94, 22, l, { size: 12, color: '#fff' })}`, { d: .3 + i * .25, anim: 'rise' })).join('')}
        <path d="M258 66 h8 v114 h-8" stroke="${C.ink2}" stroke-width="2.4" fill="none" stroke-linecap="round" class="fadein" style="--d:1.1s"/>
        ${pill(300, 122, 'QUIC', { bg: C.ink, size: 12, d: 1.2 })}
        ${at(284, 152, robot({ color: C.lilac, mood: 'happy' }), { s: .9, d: 1.3 })}
        ${at(20, 24, `<rect width="150" height="30" rx="15" fill="#fff" stroke="${C.sun}" stroke-width="2"/>${tx(75, 20, 'slow down when busy', { size: 10.5, color: '#9A6A00' })}`, { d: 1.5 })}
      `, { label: 'QUIC stacks reliability, ordering and encryption on top of a UDP base' }),
    },
    {
      tag: 'Recap',
      title: 'Fast and loose',
      body: `<ul><li>UDP sends each <b>datagram</b> on its own: no handshake.</li><li>Its header is only <b>8 bytes</b>.</li><li>No promises: datagrams can be <b>lost, jumbled or doubled</b>.</li><li>Great for DNS, live calls and QUIC, which build what they need on top.</li></ul>`,
      scene: () => svg(versus(
        { title: 'TCP', color: C.coral, icon: `<g transform="translate(-4 2) scale(1.15)">${envelope({ seal: C.coral })}</g>`, lines: ['handshake first', 'numbered, ACKed', 'resends what’s lost', 'complete, in order'] },
        { title: 'UDP', color: C.mint, icon: `<g transform="translate(8 0) scale(1.3)">${bolt()}</g>`, lines: ['send at once', '8-byte header', 'no promises', 'app decides'] },
        { y: 18, h: 224 }), { label: 'Recap: TCP is careful and complete, UDP is immediate with no promises' }),
    },
  ],
  quiz: [
    { q: 'A UDP datagram is lost. What does UDP do about it?', options: ['Resends it after a timer', 'Nothing: the app must notice if it cares', 'Asks for a new handshake', 'Slows everything down'], answer: 1, why: '[[UDP|udp]] has no ACKs and no resending. Any recovery is the app’s job.' },
    { q: 'Why do live calls usually prefer UDP?', options: ['UDP encrypts calls', 'UDP never loses data', 'Late sound is useless, so skipping beats waiting', 'TCP can’t carry sound'], answer: 2, why: 'With TCP, a lost piece makes everything after it wait. In a live call, that’s a freeze.' },
    { q: 'How big is a UDP header?', options: ['8 bytes', '20 bytes', '1 byte', '64 bytes'], answer: 0, why: 'Four fields of 2 bytes: from port, to port, length and [[checksum]].' },
    { q: 'HTTP/3 runs on QUIC. What does QUIC run on?', options: ['TCP', 'Its own cable', 'DNS', 'UDP'], answer: 3, why: '[[QUIC|quic]] packets travel inside UDP datagrams and add reliability on top.' },
  ],
  recap: '<b>UDP</b> sends each <b>datagram</b> straight away with an 8-byte header and no promises. Apps like DNS, live calls and <b>QUIC</b> use it and handle loss themselves.',
  sources: [
    { label: 'IETF RFC 768: User Datagram Protocol', url: 'https://www.rfc-editor.org/rfc/rfc768.html' },
    { label: 'IETF RFC 8085: UDP Usage Guidelines', url: 'https://www.rfc-editor.org/rfc/rfc8085.html' },
    { label: 'IETF RFC 9000: QUIC (carried in UDP datagrams)', url: 'https://www.rfc-editor.org/rfc/rfc9000.html' },
    { label: 'IETF RFC 9114: HTTP/3', url: 'https://www.rfc-editor.org/rfc/rfc9114.html' },
    { label: 'IETF RFC 9293: TCP (header size and handshake)', url: 'https://www.rfc-editor.org/rfc/rfc9293.html' },
  ],
};
