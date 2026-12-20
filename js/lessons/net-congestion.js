import { svg, at, C, server, laptop, cross, flow, pill, txt, nimbus, ground, drawLine, bubble } from '../art.js';
import { router, packet, queue, stopwatch, token } from '../art2.js';
import { tx, widget, good, bad, note, versus, F } from '../kit.js';

// A stack of little packets, used as a bar in charts. n blocks, pitch p.
const stackBar = (x, base, n, color, { w = 40, p = 9.2, d = 0 } = {}) =>
  [...Array(n)].map((_, i) => `<rect x="${x}" y="${(base - (i + 1) * p).toFixed(1)}" width="${w}" height="${(p - 1.6).toFixed(1)}" rx="2.6" fill="${color}" class="pop" style="--d:${(d + i * 0.03).toFixed(2)}s"/>`).join('');

// Mini chart axes, w x h, origin top-left.
const axes = (w, h, c = C.ink2) => `<path d="M0 0 V${h} H${w}" stroke="${c}" stroke-width="2" fill="none" stroke-linecap="round"/>`;

export default {
  id: 'net-congestion',
  title: 'Congestion control',
  steps: [
    {
      tag: 'Story',
      title: 'The narrow bridge',
      body: `<p>Picture vans from many towns heading for one narrow bridge. Nobody can see the whole road. When too many arrive, a queue builds and some vans are turned away.</p>
             <p>The internet is the same. Routers have a waiting room, a <b>[[queue|packet-queue]]</b>. When it fills, packets are dropped. <b>[[Congestion control|congestion-control]]</b> is how each sender decides how fast to go, so the bridge keeps moving.</p>`,
      key: 'Too many packets at one narrow link means queues, then losses.',
      scene: () => svg(`${ground()}
        ${[30, 102, 174].map((y, i) => `${at(12, y, laptop(), { s: .72, d: i * .12 })}${flow(`M66 ${y + 20} C 100 ${y + 20}, 104 128, 128 128`, { color: [C.sky, C.coral, C.lilac][i], dur: 1, dots: 2, delay: .4 + i * .15 })}`).join('')}
        ${at(130, 104, router(), { s: 1.1, d: .3 })}
        ${at(128, 58, queue({ n: 5, k: 5, color: C.sun }), { s: .68, d: .5 })}
        ${pill(166, 40, 'waiting room full', { bg: C.coral, size: 10, d: .8 })}
        ${flow('M202 130 L 290 130', { color: C.mint, dur: 1.6, dots: 1, width: 1.4, r: 3.6, delay: .6 })}
        ${pill(246, 112, 'narrow link', { bg: C.ink, size: 10, d: .7 })}
        ${at(294, 98, server(), { s: 1, d: .4 })}
        ${at(146, 166, packet({ color: C.coral, label: 'lost' }), { s: 1.3, anim: 'rise', d: 1.1 })}${at(184, 160, cross(), { s: .8, d: 1.3 })}
        ${txt(166, 218, 'one packet dropped', { size: 10.5, color: C.ink2, d: 1.3 })}
      `, { label: 'Three laptops send into one router; its queue is full, the outgoing link is narrow, and one packet is dropped' }),
    },
    {
      tag: 'Big idea',
      title: 'The congestion window',
      body: `<p>A [[TCP|tcp]] sender keeps a number called the <b>[[congestion window|congestion-window]]</b> (cwnd). It is the most data the sender lets be “on the road” without an answer yet.</p>
             <p>Each <b>[[ACK|ack]]</b> that comes back says “got it”, which makes room for more. The receiver also sets a limit, and the sender obeys whichever is smaller.</p>`,
      key: 'cwnd = how much may be in flight before the sender must wait.',
      scene: () => svg(`
        ${at(8, 52, packet({ color: C.muted, label: '5' }), { s: 1.3, d: .2 })}${at(50, 52, packet({ color: C.muted, label: '6' }), { s: 1.3, d: .25 })}
        ${pill(48, 36, 'must wait', { bg: C.muted, size: 10, d: .3 })}
        ${at(10, 100, laptop(), { s: .9 })}
        ${drawLine('M82 108 H296', { color: '#B8C4EE', width: 2, len: 220, d: .1 })}
        ${[0, 1, 2, 3].map((i) => at(104 + i * 44, 80, packet({ color: C.sky, label: String(i + 1) }), { s: 1.3, anim: 'rise', d: .4 + i * .15 })).join('')}
        <path d="M100 74 V68 H279 V74" stroke="${C.lilac}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round" class="fadein" style="--d:1s"/>
        ${pill(190, 52, 'window = 4 packets', { bg: C.lilac, size: 10.5, d: 1.1 })}
        ${at(304, 84, server(), { s: .95, d: .2 })}
        ${pill(44, 164, 'sender', { bg: C.ink2, size: 10, d: .3 })}${pill(326, 164, 'receiver', { bg: C.ink2, size: 10, d: .3 })}
        ${flow('M300 140 H 86', { color: C.mint, dur: 1.6, dots: 2, delay: 1 })}
        ${pill(186, 172, 'ACKs come back: “got it”', { bg: C.mint, size: 10, d: 1.2 })}
        ${txt(180, 222, 'Each ACK frees room for one more packet', { size: 11, color: C.ink2, d: 1.4 })}
      `, { label: 'A laptop has four packets in flight inside its congestion window; two more must wait until ACKs come back' }),
    },
    {
      tag: 'Big idea',
      title: 'Slow start is not slow',
      body: `<p>A new connection doesn’t know how wide the road is, so it starts with a few packets. In <b>[[slow start|slow-start]]</b>, every ACK grows the window by about one packet.</p>
             <p>One packet sent means one ACK, so two can go next time, then four, then eight. The window roughly <b>doubles every [[round trip|rtt]]</b>, until a loss or a set limit stops it.</p>`,
      key: 'Slow start doubles the window each round trip.',
      scene: () => svg(`
        ${[1, 2, 4, 8, 16].map((n, i) => `${stackBar(62 + i * 56, 214, n, [C.sky, C.sky, C.lilac, C.lilac, C.coral][i], { w: 38, d: .2 + i * .2 })}${txt(81 + i * 56, 214 - n * 9.2 - 8, String(n), { size: 13, weight: 800, d: .4 + i * .2, head: true })}${txt(81 + i * 56, 234, `trip ${i + 1}`, { size: 10, color: C.muted, d: .1 })}`).join('')}
        ${drawLine('M44 216 H344', { color: C.ink2, width: 2, len: 310 })}
        ${at(14, 20, nimbus({ mood: 'wow' }), { s: .7, anim: 'float', d: .2 })}
        ${bubble(76, 18, ['Doubles every', 'round trip'], { w: 110, tail: 'l', d: .5 })}
        ${pill(290, 24, 'packets in flight', { bg: C.ink, size: 10, d: .3 })}
      `, { label: 'Bar chart: the window grows 1, 2, 4, 8, 16 packets over five round trips' }),
    },
    {
      tag: 'Fact',
      title: 'A lost packet means “slow down”',
      body: `<p>Classic TCP can’t see the queue. It treats a <b>lost packet</b> as the sign that the road is full. It notices in two ways:</p>
             <ul><li><b>Three duplicate ACKs</b>: later packets arrived but one is missing. The sender resends it at once and halves its window.</li>
             <li><b>A timeout</b>: no answer at all. That’s worse, so the window drops to one packet and slow start begins again.</li></ul>`,
      key: 'Loss is the signal: halve on duplicate ACKs, restart on timeout.',
      scene: () => svg(`
        <rect x="12" y="16" width="166" height="228" rx="16" fill="#fff" stroke="${C.mint}" stroke-width="1.8" class="fadein"/>
        ${tx(95, 38, '3 duplicate ACKs', { size: 12, color: '#0B7A60', weight: 800 })}
        ${[1, 2, 3, 4, 5].map((n, i) => n === 3 ? `${tx(36 + i * 30, 50, '3', { size: 10.5, color: C.coral })}<rect x="${24 + i * 30}" y="56" width="24" height="18" rx="4" fill="none" stroke="${C.coral}" stroke-width="1.6" stroke-dasharray="3 3" class="pop" style="--d:.3s"/>${tx(36 + i * 30, 69, '?', { size: 11, color: C.coral, weight: 800 })}` : `${tx(36 + i * 30, 50, String(n), { size: 10.5, color: C.ink2 })}${at(24 + i * 30, 56, packet({ color: C.sky }), { s: .8, d: .1 + i * .08 })}`).join('')}
        ${[0, 1, 2].map((i) => token(20 + i * 52, 96, 'ACK 3', { color: C.mint, d: .6 + i * .2, size: 10.5 })).join('')}
        ${txt(95, 146, 'still waiting for 3', { size: 10.5, color: C.muted, d: 1.2 })}
        ${pill(95, 180, 'resend 3 now', { bg: C.mint, size: 10.5, d: 1.3 })}
        ${pill(95, 214, 'window cut in half', { bg: C.ink, size: 10.5, d: 1.4 })}
        <rect x="186" y="16" width="162" height="228" rx="16" fill="#fff" stroke="${C.coral}" stroke-width="1.8" class="fadein" style="--d:.2s"/>
        ${tx(267, 38, 'Timer runs out', { size: 12, color: '#B5321E', weight: 800 })}
        ${at(218, 56, stopwatch(C.coral), { s: 1.4, d: .4 })}${at(282, 70, packet({ color: C.coral }), { s: 1, d: .5 })}${at(300, 60, cross(), { s: .75, d: .7 })}
        ${txt(267, 146, 'no answer at all', { size: 10.5, color: C.muted, d: 1 })}
        ${pill(267, 180, 'back to 1 packet', { bg: C.coral, size: 10.5, d: 1.2 })}
        ${pill(267, 214, 'slow start again', { bg: C.ink, size: 10.5, d: 1.4 })}
      `, { label: 'Two ways to notice loss: three duplicate ACKs halve the window; a timeout drops it to one packet' }),
    },
    {
      tag: 'Big idea',
      title: 'AIMD: the sawtooth',
      body: `<p>After the first loss, TCP grows carefully: <b>add about one packet per round trip</b>. When a loss comes, it <b>cuts the window in half</b>.</p>
             <p>This is <b>[[AIMD|aimd]]</b>: additive increase, multiplicative decrease. Gentle up, sharp down. Draw the window over time and you get a sawtooth that hovers near what the bridge can carry.</p>`,
      key: 'Add one per round trip; halve on loss.',
      scene: () => svg(`
        <g transform="translate(30 30)">${axes(312, 184)}</g>
        ${txt(40, 24, 'window size', { size: 10.5, color: C.muted, anchor: 'start' })}${txt(342, 236, 'time', { size: 10.5, color: C.muted, anchor: 'end' })}
        <path d="M30 80 H340" stroke="${C.coral}" stroke-width="1.6" stroke-dasharray="5 5" opacity=".8"/>
        ${pill(300, 64, 'link full', { bg: C.coral, size: 10, d: .2 })}
        ${drawLine('M32 212 C 64 208, 84 150, 96 82 L98 148 L176 82 L178 148 L256 82 L258 148 L334 84', { color: C.sky, width: 3.2, len: 640, d: .3 })}
        ${[[96, 82], [176, 82], [256, 82]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="5" fill="${C.coral}" stroke="#fff" stroke-width="1.6" class="pop" style="--d:${(.8 + i * .3).toFixed(1)}s"/>`).join('')}
        ${pill(84, 46, 'slow start', { bg: C.sky, size: 10, d: .5 })}
        ${pill(184, 46, 'halve on loss', { bg: C.coral, size: 10, d: 1 })}
        ${pill(218, 188, 'add 1 each round trip', { bg: C.mint, size: 10, d: 1.3 })}
      `, { label: 'A sawtooth graph: the window climbs fast in slow start, then climbs slowly and is halved at each loss' }),
    },
    {
      tag: 'Try it',
      title: 'Drive the window',
      body: `<p>This road carries about <b>20 packets</b> per round trip. Tap <b>Next round trip</b> and watch the window. Go past 20 and a packet is lost. Try a <b>Timeout</b> too.</p>`,
      key: 'Fast start, then a sawtooth around the limit.',
      mount(el) {
        const CAP = 20, MAX = 22;
        let cwnd, ss, hist, last;
        const reset = () => { cwnd = 2; ss = Infinity; hist = [{ v: 2, e: 'ss' }]; last = note('Starts with 2 packets. Tap Next round trip.'); };
        reset();
        const paint = widget(el, {
          view: '0 0 360 220', label: 'Graph of the congestion window over round trips, with the link limit at 20 packets',
          controls: `<div class="w-row"><button class="w-pill" data-a="next">Next round trip</button><button class="w-pill" data-a="timeout">Timeout</button><button class="w-pill" data-a="reset">Restart</button></div>`,
        }, (sv, ro) => {
          const X0 = 36, Y0 = 190, H = 160, W = 312, top = 28, y = (v) => Y0 - (v / top) * H, bw = W / MAX;
          const col = { ss: C.sky, ca: C.mint, loss: C.coral, to: C.coral };
          let o = `<path d="M${X0} ${Y0 - H - 4} V${Y0} H${X0 + W}" stroke="${C.ink2}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
          o += `<path d="M${X0} ${y(CAP)} H${X0 + W}" stroke="${C.coral}" stroke-width="1.6" stroke-dasharray="5 5"/>${tx(X0 + W, y(CAP) - 6, 'link limit 20', { size: 10.5, color: '#B5321E', anchor: 'end' })}`;
          if (ss !== Infinity) o += `<path d="M${X0} ${y(ss)} H${X0 + W}" stroke="${C.lilac}" stroke-width="1.6" stroke-dasharray="2 4"/>${tx(X0 + 4, y(ss) - 5, `slow start ends at ${ss}`, { size: 10.5, color: '#5638C9', anchor: 'start' })}`;
          hist.forEach((h, i) => { const hh = Math.max(3, (h.v / top) * H); o += `<rect x="${(X0 + 3 + i * bw).toFixed(1)}" y="${(Y0 - hh).toFixed(1)}" width="${(bw - 3).toFixed(1)}" height="${hh.toFixed(1)}" rx="3" fill="${col[h.e]}"/>`; });
          o += `${tx(X0, 16, `window: ${cwnd} packet${cwnd === 1 ? '' : 's'}`, { size: 14, anchor: 'start', weight: 800 })}`;
          o += `<g transform="translate(212 6)"><rect width="10" height="10" rx="2" fill="${C.sky}"/>${tx(14, 9.5, 'slow start', { size: 10.5, anchor: 'start', color: C.ink2 })}<rect x="80" width="10" height="10" rx="2" fill="${C.mint}"/>${tx(94, 9.5, '+1', { size: 10.5, anchor: 'start', color: C.ink2 })}<rect x="116" width="10" height="10" rx="2" fill="${C.coral}"/>${tx(130, 9.5, 'cut', { size: 10.5, anchor: 'start', color: C.ink2 })}</g>`;
          o += tx(X0 + W, 208, 'round trips', { size: 10.5, color: C.muted, anchor: 'end' });
          sv.innerHTML = o;
          ro.innerHTML = last;
        });
        const push = (v, e) => { hist.push({ v, e }); if (hist.length > MAX) hist.shift(); };
        el.onclick = (e) => {
          const a = e.target.closest('[data-a]')?.dataset.a;
          if (!a) return;
          if (a === 'reset') reset();
          else if (a === 'timeout') {
            ss = Math.max(Math.floor(cwnd / 2), 2); cwnd = 1; push(1, 'to');
            last = bad(`Timeout! Window back to 1. Slow start will stop at ${ss}.`);
          } else if ((cwnd < ss ? Math.min(cwnd * 2, ss) : cwnd + 1) > CAP) {
            const tried = cwnd < ss ? Math.min(cwnd * 2, ss) : cwnd + 1;
            ss = Math.max(Math.floor(tried / 2), 2); cwnd = ss; push(cwnd, 'loss');
            last = bad(`Tried ${tried}: more than the road holds, a packet was lost. Halved to ${cwnd}.`);
          } else if (cwnd < ss) {
            const n = Math.min(cwnd * 2, ss); cwnd = n; push(n, 'ss');
            last = good(`Slow start: doubled to ${n}.`) + (n >= ss ? note('Reached the limit: now +1 each trip') : '');
          } else {
            cwnd += 1; push(cwnd, 'ca');
            last = note(`Careful growth: +1, now ${cwnd}.`);
          }
          paint();
        };
      },
    },
    {
      tag: 'Fact',
      title: 'Newer recipes: CUBIC and BBR',
      body: `<ul><li><b>[[CUBIC|cubic]]</b> (RFC 9438, 2023) grows the window by a curve based on time since the last loss: fast at first, gently near the old maximum, then faster again. On loss it cuts to 70%, not 50%. The RFC says Linux, Windows and Apple use it by default.</li>
             <li><b>[[BBR|bbr]]</b> (from Google, 2016) doesn’t wait mainly for loss. It measures the path’s bandwidth and round-trip time, and paces packets to match. As of December 2026 the IETF version is still a draft.</li></ul>`,
      key: 'CUBIC is loss-based with a smarter curve; BBR models the path.',
      scene: () => svg(versus(
        { title: 'CUBIC', color: C.sky, icon: `<g transform="translate(-40 -2)"><path d="M0 0 V60 H120" stroke="${C.ink2}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M0 18 H120" stroke="${C.coral}" stroke-width="1.4" stroke-dasharray="4 4"/><path d="M4 58 C 18 24, 40 18, 62 18 C 84 18, 100 16, 116 2" stroke="${C.sky}" stroke-width="3" fill="none" stroke-linecap="round"/></g>`, lines: ['RFC 9438 (2023)', 'grows fast, then eases', 'near the old maximum', 'cuts to 70% on loss'] },
        { title: 'BBR', color: C.lilac, icon: `<g transform="translate(-40 -2)"><path d="M0 0 V60 H120" stroke="${C.ink2}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M0 20 H120" stroke="${C.mint}" stroke-width="1.4" stroke-dasharray="4 4"/><path d="M4 58 C 12 22, 16 20, 22 20 H42 l4 -9 l4 15 l4 -6 H78 l4 -9 l4 15 l4 -6 H116" stroke="${C.lilac}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`, lines: ['from Google (2016)', 'measures bandwidth', 'and round-trip time', 'paces to match them'] },
        { y: 20, h: 214 }), { label: 'CUBIC grows by a curve that flattens near the old maximum; BBR paces close to the measured bandwidth with small probes' }),
    },
    {
      tag: 'Careful',
      title: 'A huge waiting room adds lag',
      body: `<p>Bigger router queues sound helpful, but a loss-based sender keeps pushing until the queue is full. Every packet then waits in line, so replies get slow. This is called <b>[[bufferbloat|bufferbloat]]</b>.</p>
             <p>BBR’s authors pointed to this problem. Fewer losses don’t always mean a better network: watch the delay too.</p>`,
      key: 'A full queue means fewer drops but much more delay.',
      scene: () => svg(`
        ${txt(20, 30, 'Short queue', { size: 12, anchor: 'start', d: .1 })}
        ${at(22, 46, queue({ n: 8, k: 2, color: C.mint }), { s: .88, d: .2 })}
        ${flow('M178 62 L 214 62', { color: C.mint, dur: .6, dots: 1, delay: .5 })}
        ${at(216, 40, router({ color: C.mint }), { s: .85, d: .3 })}
        ${at(286, 32, stopwatch(C.mint), { s: 1.1, d: .5 })}${pill(304, 88, 'quick replies', { bg: C.mint, size: 10, d: .6 })}
        ${txt(20, 140, 'Huge, full queue', { size: 12, anchor: 'start', d: .6 })}
        ${at(22, 156, queue({ n: 8, k: 8, color: C.coral }), { s: .88, d: .7 })}
        ${flow('M178 172 L 214 172', { color: C.coral, dur: 1.6, dots: 1, delay: 1 })}
        ${at(216, 150, router({ color: C.coral }), { s: .85, d: .8 })}
        ${at(286, 142, stopwatch(C.coral), { s: 1.1, d: 1 })}${pill(304, 198, 'slow replies', { bg: C.coral, size: 10, d: 1.1 })}
        ${txt(180, 240, 'Every packet waits behind the whole line', { size: 10.5, color: C.ink2, d: 1.3 })}
      `, { label: 'Top: a short queue gives quick replies. Bottom: a huge full queue gives slow replies' }),
    },
    {
      tag: 'Recap',
      title: 'Sharing the bridge',
      body: `<ul><li>The <b>congestion window</b> limits data in flight.</li><li><b>Slow start</b> doubles it each round trip.</li><li>A <b>loss</b> says “slow down”: halve, or restart after a timeout.</li><li><b>AIMD</b> makes the sawtooth. CUBIC and BBR are newer recipes.</li></ul>`,
      scene: () => svg(`${ground()}
        ${at(22, 140, nimbus({ mood: 'wink' }), { s: 1.05, anim: 'float' })}
        <rect x="132" y="24" width="210" height="140" rx="18" fill="#fff" stroke="#D5DCF7" stroke-width="1.8" class="rise"/>
        <g transform="translate(150 40)">${axes(176, 106)}</g>
        <path d="M150 74 H326" stroke="${C.coral}" stroke-width="1.4" stroke-dasharray="4 4"/>
        ${drawLine('M152 144 C 168 140, 178 110, 184 76 L186 110 L228 76 L230 110 L272 76 L274 110 L316 76', { color: C.sky, width: 3, len: 420, d: .3 })}
        ${pill(166, 194, 'window', { bg: C.lilac, size: 10.5, d: .6 })}${pill(244, 194, 'slow start', { bg: C.sky, size: 10.5, d: .75 })}${pill(318, 194, 'AIMD', { bg: C.mint, size: 10.5, d: .9 })}
      `, { label: 'Recap: Nimbus beside a sawtooth graph, with the words window, slow start and AIMD' }),
    },
  ],
  quiz: [
    { q: 'A sender in slow start has a window of 10 packets. Nothing is lost. Roughly how big is it one round trip later?', options: ['11 packets', 'About 20 packets', '5 packets', 'Still 10 packets'], answer: 1, why: 'In [[slow start|slow-start]] each ACK adds about one packet, so the window roughly doubles each round trip.' },
    { q: 'Three duplicate ACKs arrive. What does classic TCP do?', options: ['Resends the missing packet and halves its window', 'Doubles its window', 'Closes the connection', 'Ignores them'], answer: 0, why: 'Duplicate ACKs mean one packet is missing but later ones got through. TCP resends it at once and cuts the window in half (RFC 5681).' },
    { q: 'After a loss, why does TCP grow by only about one packet per round trip?', options: ['To save battery', 'Because ACKs are slow', 'To look for spare room gently, without causing another jam', 'Because the receiver orders it'], answer: 2, why: 'That is the “additive increase” in [[AIMD|aimd]]: gentle up, sharp down.' },
    { q: 'A router has a huge buffer, and loss-based senders keep it full. What do users notice?', options: ['Faster pages', 'No difference', 'Data lost forever', 'Longer delays'], answer: 3, why: 'Packets wait behind a long line. That is [[bufferbloat|bufferbloat]].' },
  ],
  recap: 'The <b>congestion window</b> limits data in flight. <b>Slow start</b> doubles it each round trip; a <b>lost packet</b> means slow down, and <b>AIMD</b> (add one, halve on loss) gives the sawtooth. <b>CUBIC</b> and <b>BBR</b> are newer recipes.',
  sources: [
    { label: 'IETF RFC 5681: TCP Congestion Control', url: 'https://www.rfc-editor.org/rfc/rfc5681' },
    { label: 'IETF RFC 9438: CUBIC for Fast and Long-Distance Networks (2023)', url: 'https://www.rfc-editor.org/rfc/rfc9438' },
    { label: 'Google Research: BBR, Congestion-Based Congestion Control (ACM Queue, 2016)', url: 'https://research.google/pubs/bbr-congestion-based-congestion-control-2/' },
    { label: 'IETF draft: BBR Congestion Control (draft-ietf-ccwg-bbr)', url: 'https://datatracker.ietf.org/doc/draft-ietf-ccwg-bbr/' },
  ],
};
