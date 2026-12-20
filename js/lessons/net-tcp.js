import { svg, at, C, laptop, server, person, nimbus, truck, check, cross, flow, pill, txt, bubble, ground } from '../art.js';
import { packet, envelope, stopwatch } from '../art2.js';
import { tone } from '../light.js';
import { tx, widget, good, bad, note, pills, press } from '../kit.js';

/** Straight arrow with a head, from (x1,y1) to (x2,y2). */
const arrow = (x1, y1, x2, y2, c = C.ink2, d = 0, w = 2.6) => {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
  const bx = x2 - ux * 10, by = y2 - uy * 10;
  return `<g class="fadein" style="--d:${d}s"><path d="M${x1} ${y1} L${bx.toFixed(1)} ${by.toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>
    <path d="M${x2} ${y2} L${(bx - uy * 5.5).toFixed(1)} ${(by + ux * 5.5).toFixed(1)} L${(bx + uy * 5.5).toFixed(1)} ${(by - ux * 5.5).toFixed(1)}z" fill="${c}" data-flat=""/></g>`;
};

/** A wide TCP segment: coloured header block with its sequence number, then the data. */
const seg = (seq, bytes, c = C.sky) => `<rect width="160" height="42" rx="10" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>
  <rect width="58" height="42" rx="10" fill="${c}"/>${tx(29, 17, 'seq', { size: 9.5, color: '#fff', weight: 700 })}${tx(29, 33, seq, { size: 13, color: '#fff', weight: 800 })}
  ${tx(109, 26, bytes, { size: 11, color: C.ink2 })}`;

export default {
  id: 'net-tcp',
  title: 'TCP: the careful courier',
  steps: [
    {
      tag: 'Story',
      title: 'A courier who numbers every parcel',
      body: `<p>You’re sending a whole book to a friend, a few pages per parcel. A careful courier <b>numbers every parcel</b>, waits for your friend to <b>sign</b> for them, and <b>brings another copy</b> of any that go missing.</p>
             <p>That courier is <b>[[TCP|tcp]]</b>, the Transmission Control Protocol. File downloads, remote logins and many web pages travel with it.</p>`,
      key: 'TCP numbers the data, gets receipts and resends what’s lost.',
      scene: () => svg(`${ground(222)}
        ${at(14, 152, laptop(), { s: .85, d: .1 })}
        ${[[100, 168, 1], [132, 168, 2], [116, 146, 3]].map(([x, y, n], i) => at(x, y, packet({ color: [C.sky, C.mint, C.lilac][i], label: String(n) }), { s: 1.05, d: .3 + i * .15 })).join('')}
        ${at(186, 146, person({ color: C.sun, hair: '#3B2A1E' }), { s: 1.25, d: .6 })}${at(210, 170, packet({ color: C.coral, label: '4' }), { s: 1, d: .8 })}
        ${flow('M240 196 H 286', { color: C.coral, dur: 1, dots: 2, delay: 1.1 })}
        ${at(290, 146, person({ color: C.lilac }), { s: 1.25, d: .5 })}
        ${bubble(196, 66, ['got 1, 2 and 3', 'signed!'], { w: 116, tail: 'br', d: 1.2 })}
        ${at(330, 40, check(), { d: 1.4 })}
      `, { label: 'Numbered parcels leave a laptop; a courier carries parcel 4; the friend has signed for 1, 2 and 3' }),
    },
    {
      tag: 'Big idea',
      title: 'First, a handshake',
      body: `<p>Before any data moves, TCP opens a <b>connection</b> with three short messages, the <b>[[three-way handshake|three-way-handshake]]</b>:</p>
             <ul><li><b>SYN</b>: “Can we talk?”</li><li><b>SYN-ACK</b>: “Yes. Can I talk to you too?”</li><li><b>ACK</b>: “Yes.”</li></ul>
             <p>Both sides also share the number they will start counting from.</p>`,
      key: 'SYN → SYN-ACK → ACK, then data.',
      scene: () => svg(`
        ${at(22, 16, laptop(), { s: .62, d: 0 })}${at(298, 8, server(), { s: .72, d: .1 })}
        ${txt(46, 66, 'you', { size: 11, color: C.muted, d: .1 })}${txt(314, 66, 'server', { size: 11, color: C.muted, d: .1 })}
        <path d="M46 72 V 230" stroke="#C8D1F0" stroke-width="2.4" stroke-dasharray="5 5"/><path d="M314 72 V 230" stroke="#C8D1F0" stroke-width="2.4" stroke-dasharray="5 5"/>
        ${arrow(50, 84, 310, 114, C.sky, .3)}${arrow(310, 130, 50, 160, C.lilac, .8)}${arrow(50, 176, 310, 206, C.mint, 1.3)}
        ${pill(180, 99, 'SYN', { bg: C.sky, d: .4 })}${pill(180, 145, 'SYN-ACK', { bg: C.lilac, d: .9 })}${pill(180, 191, 'ACK', { bg: C.mint, d: 1.4 })}
        ${txt(110, 128, '“can we talk?”', { size: 10.5, color: C.ink2, d: .5 })}${txt(256, 174, '“yes, and you?”', { size: 10.5, color: C.ink2, d: 1 })}${txt(110, 220, '“yes!”', { size: 10.5, color: C.ink2, d: 1.5 })}
        ${pill(180, 240, 'connected: data can flow', { bg: C.ink, size: 10, d: 1.7 })}
      `, { label: 'A timeline: your laptop sends SYN, the server answers SYN-ACK, your laptop sends ACK, and the connection is open' }),
    },
    {
      tag: 'Big idea',
      title: 'Every byte gets a number',
      body: `<p>TCP gives every byte it sends a <b>[[sequence number|sequence-number]]</b>. It cuts the data into pieces called <b>[[segments|segment]]</b>, and each one carries the number of its first byte.</p>
             <p>Then the receiver can put pieces back in order and spot gaps. (Real connections start from a hard-to-guess number. We start at 1 to keep it simple.)</p>`,
      key: 'Sequence numbers count bytes, not parcels.',
      scene: () => svg(`
        ${at(16, 96, `<rect width="70" height="86" rx="10" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>${[0, 1, 2, 3, 4].map((i) => `<rect x="12" y="${16 + i * 13}" width="${[46, 38, 46, 30, 42][i]}" height="5" rx="2.5" fill="${i < 2 ? C.sky : i < 4 ? C.mint : C.lilac}" opacity=".7"/>`).join('')}`, { d: .1 })}
        ${txt(51, 198, '3,000 bytes', { size: 11, color: C.ink2, d: .2 })}
        ${[[C.sky, '1', 'bytes 1–1000'], [C.mint, '1001', 'bytes 1001–2000'], [C.lilac, '2001', 'bytes 2001–3000']].map(([c, s, b], i) => at(146 + i * 10, 34 + i * 70, seg(s, b, c), { d: .5 + i * .3 })).join('')}
        ${[0, 1, 2].map((i) => flow(`M90 ${139} C 116 139, 116 ${55 + i * 70}, ${142 + i * 10} ${55 + i * 70}`, { color: [C.sky, C.mint, C.lilac][i], dur: 1.2, dots: 1, delay: .6 + i * .3 })).join('')}
      `, { label: 'A 3,000-byte file cut into three segments with sequence numbers 1, 1001 and 2001' }),
    },
    {
      tag: 'Big idea',
      title: 'ACK: “send me this byte next”',
      body: `<p>The receiver answers with an <b>[[ACK|ack]]</b> carrying the number of the <b>next byte it expects</b>. “ACK 2001” means “I have everything up to byte 2000. Send 2001 next.”</p>
             <p>One ACK can confirm many segments at once.</p>`,
      key: 'The ACK number is the next byte wanted.',
      scene: () => svg(`
        ${at(12, 96, laptop(), { s: .85, d: 0 })}${at(300, 86, server(), { s: .95, d: .1 })}
        ${[0, 1, 2].map((i) => {
          const got = i < 2, c = [C.sky, C.mint, C.lilac][i];
          return at(100 + i * 56, 28, `<rect width="50" height="44" rx="10" fill="${got ? c : '#fff'}" ${got ? '' : 'stroke="#B8C2EA" stroke-width="2" stroke-dasharray="5 4"'}/>${tx(25, 19, ['1–1000', '1001–', '2001–'][i], { size: 9.5, color: got ? '#fff' : C.muted })}${tx(25, 33, ['', '2000', '3000'][i], { size: 9.5, color: got ? '#fff' : C.muted })}`, { d: .3 + i * .15 });
        }).join('')}
        ${at(118, 64, check(), { s: .8, d: .9 })}${at(174, 64, check(), { s: .8, d: 1 })}
        ${txt(178, 18, 'what the server has', { size: 10.5, color: C.muted, d: .2 })}
        ${flow('M96 118 C 160 100, 230 100, 296 112', { color: C.sky, dur: 1.4, dots: 2, delay: .4 })}
        ${flow('M296 160 C 230 190, 160 190, 96 160', { color: C.coral, dur: 1.4, dots: 1, delay: 1.1 })}
        ${at(162, 168, envelope({ seal: C.coral }), { s: 1.1, d: 1.2 })}${pill(182, 222, 'ACK 2001', { bg: C.coral, size: 12, d: 1.3 })}
      `, { label: 'The server has bytes 1 to 2000 and sends back ACK 2001, asking for byte 2001 next' }),
    },
    {
      tag: 'Try it',
      title: 'Lose a segment',
      body: `<p>Five segments of 100 bytes leave the sender. Tap to <b>lose</b> any of them on the way. Then see what happens after the sender’s timer runs out.</p>`,
      key: 'A gap freezes the ACK number until the missing piece is resent.',
      mount(el) {
        const lost = [false, false, true, false, false];
        let phase = 0;
        const segC = [C.sky, C.mint, C.lilac, C.sun, C.pink];
        const paint = widget(el, {
          view: '0 0 360 206', label: 'Five TCP segments, some lost, and the ACK the receiver sends back',
          controls: `<div class="w-row"><span style="align-self:center;font-size:13px;font-weight:800">Lose:</span>${lost.map((_, i) => `<button class="w-pill" data-l="${i}" aria-label="Lose segment ${i + 1}">#${i + 1}</button>`).join('')}</div>${pills([['0', 'First try'], ['1', 'After the timer']], '0', 'data-p')}`,
        }, (sv, ro) => {
          const any = lost.some(Boolean);
          const has = lost.map((l) => !l || phase === 1);
          const firstGap = has.indexOf(false);
          const ackNo = firstGap === -1 ? 501 : firstGap * 100 + 1;
          let o = `${tx(8, 33, 'sender', { size: 10.5, anchor: 'start', color: C.muted })}${tx(8, 125, 'receiver', { size: 10.5, anchor: 'start', color: C.muted })}`;
          lost.forEach((l, i) => {
            const x = 68 + i * 57;
            o += `<rect x="${x}" y="12" width="50" height="34" rx="8" fill="${segC[i]}"/>${tx(x + 25, 27, `#${i + 1}`, { size: 11, color: '#fff' })}${tx(x + 25, 40, `${i * 100 + 1}–${i * 100 + 100}`, { size: 9.5, color: '#fff', weight: 600 })}`;
            if (l && phase === 0) {
              o += `<path d="M${x + 25} 50 V 70" stroke="${C.coral}" stroke-width="2.4" stroke-dasharray="4 4" stroke-linecap="round"/><g transform="translate(${x + 14} 68)">${cross()}</g>`;
            } else {
              o += `<path d="M${x + 25} 50 V 96" stroke="${l ? C.coral : '#B8C2EA'}" stroke-width="2.4" stroke-linecap="round"/><path d="M${x + 20} 91 L${x + 25} 98 L${x + 30} 91" stroke="${l ? C.coral : '#B8C2EA'}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
              if (l) o += `<rect x="${x + 2}" y="62" width="46" height="18" rx="9" fill="${C.coral}"/>${tx(x + 25, 75, 'resent', { size: 9.5, color: '#fff' })}`;
            }
            const inOrder = has[i] && (firstGap === -1 || i < firstGap);
            const held = has[i] && !inOrder;
            o += `<rect x="${x}" y="104" width="50" height="34" rx="8" fill="${has[i] ? (held ? tone(segC[i], 22) : segC[i]) : '#fff'}" ${has[i] ? '' : 'stroke="#C3CBEB" stroke-width="2" stroke-dasharray="5 4"'}/>`;
            o += tx(x + 25, 125, has[i] ? (held ? 'held' : `#${i + 1}`) : '?', { size: 11, color: has[i] ? (held ? C.ink2 : '#fff') : C.muted });
          });
          o += `<rect x="68" y="152" width="278" height="44" rx="14" fill="${firstGap === -1 ? C.mint2 : C.coral2}"/>
            ${tx(80, 179, 'receiver replies', { size: 11, anchor: 'start', color: C.ink2 })}
            <rect x="196" y="161" width="136" height="26" rx="13" fill="${firstGap === -1 ? C.mint : C.coral}"/>${tx(264, 179, `ACK ${ackNo}`, { size: 13, color: '#fff', weight: 800 })}`;
          if (phase === 1 && any) o += `<g transform="translate(14 154) scale(.9)">${stopwatch(C.coral)}</g>`;
          sv.innerHTML = o;
          const missing = lost.map((l, i) => (l ? i + 1 : 0)).filter(Boolean);
          if (!any) ro.innerHTML = good('All five arrived: one ACK 501 confirms bytes 1–500');
          else if (phase === 0) ro.innerHTML = bad(`#${missing[0]} lost: receiver keeps asking for byte ${ackNo}`) + (has.slice(firstGap + 1).some(Boolean) ? note('Later ones are held') : '');
          else ro.innerHTML = good(`Timer ran out, ${missing.map((m) => `#${m}`).join(', ')} resent: all 500 bytes, in order`);
          el.querySelectorAll('[data-l]').forEach((b) => b.setAttribute('aria-pressed', String(lost[+b.dataset.l])));
          press(el, String(phase), 'data-p');
        });
        el.onclick = (e) => {
          const l = e.target.closest('[data-l]'), p = e.target.closest('[data-p]');
          if (l) { lost[+l.dataset.l] = !lost[+l.dataset.l]; phase = 0; paint(); }
          if (p) { phase = +p.dataset.p; paint(); }
        };
      },
    },
    {
      tag: 'Fact',
      title: 'The wait doubles each time',
      body: `<p>TCP keeps a <b>timer</b>. It learns how long replies usually take and sets the timer from that. Before it has measured anything, the standard says to start at <b>1 second</b>.</p>
             <p>If the timer runs out, TCP <b>resends</b> (a <b>[[retransmission]]</b>) and <b>doubles</b> the wait: 1, 2, 4, 8 seconds. A struggling network isn’t flooded with copies.</p>`,
      key: 'No ACK in time: resend, then wait twice as long.',
      scene: () => svg(`
        ${at(18, 80, stopwatch(C.coral), { s: 2.3, d: 0 })}
        ${[1, 2, 4, 8].map((s, i) => {
          const y = 30 + i * 52, w = 24 * s;
          return `${at(118, y, `<rect width="${Math.max(w, 30)}" height="30" rx="10" fill="${[C.sky, C.lilac, C.sun, C.coral][i]}"/>${tx(Math.max(w, 30) / 2, 19.5, `${s} s`, { size: 11.5, color: '#fff', weight: 800 })}`, { d: .3 + i * .25, anim: 'rise' })}
            ${at(Math.min(124 + Math.max(w, 30), 316), y + 4, i < 3 ? cross() : check(), { d: .5 + i * .25 })}`;
        }).join('')}
        ${txt(66, 186, 'timer', { size: 12, color: C.ink2, d: .2 })}
        ${pill(66, 214, 'resend + double', { bg: C.ink, size: 10, d: 1.4 })}
      `, { label: 'Waits of 1, 2, 4 and 8 seconds; the first three run out, the last gets an answer' }),
    },
    {
      tag: 'Careful',
      title: 'One gap holds up the line',
      body: `<p>TCP hands data to your app <b>only in order</b>. If segment 3 is lost, segments 4 and 5 may already be there, but the app can’t have them until 3 is resent.</p>
             <p>For a download, that’s fine. For a live call, waiting is worse than a small glitch. That’s one reason some apps use UDP instead (next lesson).</p>`,
      key: 'In order means later data waits for a lost piece.',
      scene: () => svg(`${ground(226)}
        <rect x="14" y="150" width="236" height="18" rx="9" fill="${C.steel2}"/>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<circle cx="${28 + i * 35}" cy="159" r="4" fill="${C.steel3}"/>`).join('')}
        ${at(26, 110, packet({ color: C.pink, label: '5' }), { s: 1.3, d: .2 })}${at(88, 110, packet({ color: C.sun, label: '4' }), { s: 1.3, d: .35 })}
        ${at(152, 106, `<rect width="42" height="34" rx="6" fill="#fff" fill-opacity=".6" stroke="${C.coral}" stroke-width="2.2" stroke-dasharray="5 4"/>${tx(21, 23, '3?', { size: 13, color: C.coral, weight: 800 })}`, { d: .5 })}
        ${at(262, 120, laptop(), { s: 1.05, d: .6 })}
        ${bubble(226, 44, ['still waiting', 'for 3'], { w: 106, tail: 'br', d: .9 })}
        ${pill(70, 192, '4 and 5 must wait', { bg: C.ink, size: 10.5, d: 1.1 })}
        ${pill(300, 196, 'your app', { bg: C.sky, size: 10, d: .7 })}
      `, { label: 'Segments 4 and 5 wait on a belt behind the missing segment 3 before reaching the app' }),
    },
    {
      tag: 'Fact',
      title: 'Saying goodbye: FIN',
      body: `<p>When one side has nothing more to send, it sends a <b>FIN</b> (“I’m finished”). The other side ACKs it. Then the other side does the same when it’s done.</p>
             <p>Each direction closes on its own. If something goes badly wrong, either side can cut the connection at once with a <b>RST</b> (reset).</p>`,
      key: 'FIN and ACK in each direction close the connection.',
      scene: () => svg(`${ground(228)}
        ${at(18, 150, person({ color: C.sky }), { s: 1.2, d: 0 })}${at(306, 150, person({ color: C.coral, hair: '#6B3B1F' }), { s: 1.2, d: .1 })}
        ${pill(36, 232, 'you', { bg: C.sky, size: 10, d: .2 })}${pill(324, 232, 'server', { bg: C.coral, size: 10, d: .2 })}
        ${[['FIN', 1, C.sky], ['ACK', -1, C.coral], ['FIN', -1, C.coral], ['ACK', 1, C.sky]].map(([l, dir, c], i) => {
          const y = 40 + i * 44, a = dir > 0 ? [78, 290] : [290, 78];
          return `${arrow(a[0], y, a[1], y, c, .3 + i * .35)}${pill(184, y, l, { bg: c, size: 11, d: .35 + i * .35 })}`;
        }).join('')}
        ${txt(130, 30, 'I’m done', { size: 10, color: C.muted, d: .4 })}${txt(240, 118, 'me too', { size: 10, color: C.muted, d: 1.1 })}
      `, { label: 'You send FIN, the server ACKs; the server sends FIN, you ACK; the connection closes' }),
    },
    {
      tag: 'Recap',
      title: 'The careful courier',
      body: `<ul><li>A <b>three-way handshake</b> opens the connection.</li><li><b>Sequence numbers</b> count every byte.</li><li>The <b>ACK</b> says which byte is wanted next.</li><li>No ACK in time: <b>resend</b> and wait twice as long.</li><li>Data reaches the app complete and <b>in order</b>.</li></ul>`,
      scene: () => svg(`${ground(226)}
        ${at(14, 150, laptop(), { s: .9, d: 0 })}${at(300, 138, server(), { s: 1, d: .1 })}
        <path d="M92 198 H 296" stroke="#CBD3F0" stroke-width="16" stroke-linecap="round"/>
        ${at(150, 152, truck(), { s: 1.05, d: .3, anim: 'rise' })}${[0, 1, 2].map((i) => at(152 + i * 15, 138 - i * 3, packet({ color: [C.sky, C.mint, C.lilac][i], label: String(i + 1) }), { s: .6, d: .5 + i * .1 })).join('')}
        ${flow('M92 198 H 296', { color: C.mint, dur: 1.6, dots: 3, delay: .6 })}
        ${pill(70, 50, 'numbered', { bg: C.sky, d: .8 })}${pill(180, 34, 'acknowledged', { bg: C.mint, d: 1 })}${pill(290, 50, 'resent if lost', { bg: C.coral, d: 1.2 })}
        ${at(144, 64, nimbus({ mood: 'happy' }), { s: .9, anim: 'float', d: 1.3 })}
      `, { label: 'Recap: a courier truck carries numbered parcels from a laptop to a server' }),
    },
  ],
  quiz: [
    { q: 'The receiver has bytes 1 to 3000, with no gaps. What ACK number does it send?', options: ['3000', '1', '3001', '2999'], answer: 2, why: 'The [[ACK|ack]] number is the <b>next</b> byte it wants: 3001.' },
    { q: 'Segment 2 of 4 is lost, but 3 and 4 arrive. What does the receiver keep asking for?', options: ['The first byte of segment 2', 'Segment 4 again', 'Nothing, it gives up', 'A new handshake'], answer: 0, why: 'The ACK number stays at the gap until the missing bytes are [[resent|retransmission]].' },
    { q: 'Why does TCP start with SYN, SYN-ACK, ACK?', options: ['To encrypt the data', 'So both sides agree to talk and share starting numbers', 'To find the IP address', 'To pick a port'], answer: 1, why: 'The [[three-way handshake|three-way-handshake]] sets up the connection before any data moves.' },
    { q: 'TCP’s timer runs out twice in a row. What happens to the wait?', options: ['It stays the same', 'It gets shorter', 'It is cancelled', 'It doubles each time'], answer: 3, why: 'TCP backs off: 1 s, then 2 s, then 4 s, so it doesn’t pile copies onto a busy network.' },
  ],
  recap: '<b>TCP</b> opens a connection with a <b>three-way handshake</b>, numbers every byte, uses <b>ACKs</b> to say what it needs next, and <b>resends</b> anything lost, so data arrives complete and in order.',
  sources: [
    { label: 'IETF RFC 9293: Transmission Control Protocol (TCP)', url: 'https://www.rfc-editor.org/rfc/rfc9293.html' },
    { label: 'IETF RFC 6298: Computing TCP’s Retransmission Timer', url: 'https://www.rfc-editor.org/rfc/rfc6298.html' },
    { label: 'IETF RFC 1122: Requirements for Internet Hosts (TCP and UDP at the transport layer)', url: 'https://www.rfc-editor.org/rfc/rfc1122.html' },
  ],
};
