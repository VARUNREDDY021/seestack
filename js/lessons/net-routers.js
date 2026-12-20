import { svg, at, C, server, laptop, phone, globe, office, check, cross, flow, pill, txt, bubble, nimbus, ground, shadow } from '../art.js';
import { router, switchBox, packet, envelope, wifi, terminal } from '../art2.js';
import { area, tx, widget, good, bad, note } from '../kit.js';
import { lit, round, tone, glow, ball } from '../light.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
const mono = (x, y, s, { size = 12, color = C.ink, anchor = 'middle', weight = 800 } = {}) => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${color}" ${MONO}>${s}</text>`;

/** Little house, ~56 x 52. */
const house = (c = C.coral) => `${shadow(60, 28, 52)}
  <rect x="7" y="20" width="42" height="32" rx="4" fill="${lit('#F4F6FF')}"/>
  <path d="M1 24 L28 3 L55 24" fill="none" stroke="${tone(c, -8)}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M28 6 L52 24 H4z" fill="${round(c)}"/>
  <rect x="13" y="29" width="11" height="9" rx="2" fill="${lit(C.sun2)}"/><rect x="11" y="27" width="15" height="13" rx="4" fill="${glow(C.sun, 0.35)}"/>
  <rect x="31" y="33" width="11" height="19" rx="2.5" fill="${lit(C.ink2)}"/><circle cx="39" cy="43" r="1" fill="${C.sun}"/>`;
/** Post office, ~70 x 60. */
const postOffice = (c = C.coral) => `${shadow(78, 35, 60)}<rect x="4" y="16" width="62" height="44" rx="5" fill="${lit('#F4F6FF')}"/>
  <path d="M0 18 L35 2 L70 18z" fill="${round(c)}"/><rect x="-1" y="16" width="72" height="6" rx="3" fill="${lit(tone(c, -10))}"/>
  <rect x="13" y="28" width="20" height="14" rx="3" fill="${lit(C.sky2)}"/><rect x="40" y="34" width="17" height="26" rx="3" fill="${lit(C.ink2)}"/>
  <rect x="14" y="46" width="18" height="8" rx="2" fill="${lit(C.sun)}"/><path d="M14 46 l9 5 l9 -5" fill="none" stroke="#B97C0B" stroke-width="1.2"/>`;
/** Signpost with arrows. */
const signpost = (a, b) => `${shadow(24, 12, 62)}<rect x="10" y="4" width="4" height="58" rx="2" fill="${lit(C.ink2)}"/>
  <path d="M14 8 h44 l8 7 l-8 7 h-44z" fill="${round(C.mint)}"/><text x="38" y="19" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff" font-family="DM Sans, sans-serif">${a}</text>
  <path d="M10 28 h-44 l-8 7 l8 7 h44z" fill="${round(C.sky)}"/><text x="-14" y="39" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff" font-family="DM Sans, sans-serif">${b}</text>`;
/** Little numbered counter badge. */
const counter = (n, c = C.sun) => `<circle r="15" fill="${glow(c, 0.4)}"/><circle r="12" fill="${ball(c)}" stroke="#fff" stroke-width="2"/><text y="4.5" text-anchor="middle" font-size="12" font-weight="800" fill="${c === C.sun ? C.ink : '#fff'}" font-family="DM Sans, sans-serif">${n}</text>`;

export default {
  id: 'net-routers',
  title: 'Routers: the post office',
  steps: [
    {
      tag: 'Story',
      title: 'One step closer each time',
      body: `<p>You post a letter in Hyderabad to a village in Kerala. Your local post office doesn’t know that village’s lanes. It only knows: “Kerala mail goes to the big sorting hub.”</p>
             <p>The hub sends it to a smaller office, and that office delivers it. Nobody knows the whole route; each one moves it <b>one step closer</b>. A <b>[[router]]</b> works the same way.</p>`,
      key: 'Each router only picks the next step.',
      scene: () => svg(`${ground(232)}
        ${at(10, 160, postOffice(C.coral), { s: .95 })}${pill(43, 236, 'local office', { bg: C.coral, size: 9.5, d: .2 })}
        ${at(132, 132, postOffice(C.lilac), { s: 1.3, d: .2 })}${pill(178, 236, 'sorting hub', { bg: C.lilac, size: 9.5, d: .4 })}
        ${at(290, 170, house(C.mint), { s: 1.05, d: .4 })}${pill(320, 236, 'the village', { bg: C.mint, size: 9.5, d: .6 })}
        ${flow('M76 180 C 96 150, 116 150, 134 160', { color: C.coral, dur: 1.2, dots: 1, delay: .7 })}
        ${flow('M226 170 C 250 150, 272 160, 292 186', { color: C.lilac, dur: 1.2, dots: 1, delay: 1.1 })}
        ${at(80, 98, envelope(), { anim: 'float', d: .8 })}
        ${bubble(170, 30, ['Kerala? Next stop:', 'the Kochi office'], { w: 136, d: 1, tail: 'bl', size: 10.5 })}
      `, { label: 'A letter goes from a local post office to a sorting hub and on to a village house, one step at a time' }),
    },
    {
      tag: 'Big idea',
      title: 'Routers join networks',
      body: `<p>A [[switch]] moves data <b>inside</b> one network. A <b>[[router]]</b> moves data <b>between</b> networks: from your home LAN to your ISP, from one office to another, and onward across the internet.</p>
             <p>To choose the way, a router reads the destination <b>IP address</b> on each [[packet]].</p>`,
      key: 'Switch: inside a network. Router: between networks.',
      scene: () => svg(`
        ${area(10, 30, 128, 160, 'NETWORK 1', { color: C.sky, fill: C.sky2, size: 9.5 })}${at(22, 62, laptop(), { s: .75, d: .1 })}${at(96, 58, phone(), { s: .75, d: .15 })}${at(30, 142, switchBox(), { s: .8, d: .2 })}
        ${area(222, 30, 128, 160, 'NETWORK 2', { color: C.coral, fill: C.coral2, size: 9.5 })}${at(238, 58, server(), { s: .8, d: .25 })}${at(290, 58, server({ led: C.sky }), { s: .8, d: .3 })}${at(242, 142, switchBox({ color: C.steel2 }), { s: .8, d: .35 })}
        ${at(148, 128, router(), { s: 1 })}${pill(180, 112, 'router', { bg: C.ink, size: 10.5, d: .4 })}
        ${flow('M104 152 L 146 152', { color: C.mint, dur: .9, dots: 2, delay: .6 })}${flow('M214 152 L 240 152', { color: C.mint, dur: .9, dots: 2, delay: .9 })}
        ${pill(74, 214, 'switch: inside', { bg: C.sky, size: 10, d: .9 })}${pill(286, 214, 'switch: inside', { bg: C.coral, size: 10, d: 1 })}${pill(180, 238, 'router: between', { bg: C.mint, size: 10.5, d: 1.1 })}
      `, { label: 'Two networks, each with its own switch, joined by a router in the middle' }),
    },
    {
      tag: 'Big idea',
      title: 'The routing table',
      body: `<p>Every router keeps a <b>[[routing table|routing-table]]</b>: a list of rules saying “addresses that start like this go that way”.</p>
             <p>The last rule is the <b>[[default route|default-route]]</b>: “for everything else, go this way”. Your home router’s table is tiny: home addresses stay inside, everything else goes to the ISP. On Linux, <code>ip route</code> shows your device’s table.</p>`,
      key: 'Find the matching rule; if none, use the default.',
      scene: () => svg(`
        <g class="rise"><rect x="16" y="22" width="328" height="128" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><path d="M16 38 a16 16 0 0 1 16 -16 h296 a16 16 0 0 1 16 16 v10 h-328z" fill="${C.ink2}"/>
          ${tx(32, 42, 'Going to…', { color: '#fff', anchor: 'start', size: 11.5 })}${tx(190, 42, 'Send it to…', { color: '#fff', anchor: 'start', size: 11.5 })}
          ${mono(32, 80, '192.168.1.x', { size: 12.5, anchor: 'start' })}${tx(190, 80, 'home LAN, directly', { anchor: 'start', size: 12, color: '#2448B8' })}
          <path d="M32 96 H328" stroke="#E2E5F6" stroke-width="1.5"/>
          ${mono(32, 124, 'anything else', { size: 12.5, anchor: 'start' })}${tx(190, 124, 'ISP (default route)', { anchor: 'start', size: 12, color: '#0B7A60' })}</g>
        ${at(20, 180, laptop(), { s: .8, d: .5 })}${flow('M86 200 L 138 200', { color: C.sky, dur: .9, dots: 2, delay: .7 })}
        ${at(142, 176, router(), { s: .9, d: .6 })}${flow('M206 200 L 268 200', { color: C.mint, dur: .9, dots: 2, delay: 1 })}${at(300, 204, globe(24), { anim: 'fadein', d: .8 })}
      `, { label: 'A home router’s routing table: 192.168.1 addresses go to the home LAN; anything else goes to the ISP by the default route' }),
    },
    {
      tag: 'Try it',
      title: 'Be the router',
      body: `<p>You are a company’s router. Read each packet’s destination, check your table, and pick the exit.</p>`,
      key: 'Match the start of the address; no match means default.',
      mount(el) {
        const Q = [['10.2.7.4', 'mum'], ['8.8.8.8', 'isp'], ['10.1.0.9', 'hyd'], ['10.3.5.5', 'isp'], ['10.2.200.1', 'mum']];
        const EX = { hyd: ['Hyderabad', C.sky, 70], mum: ['Mumbai', C.coral, 180], isp: ['ISP', C.mint, 290] };
        let i = 0, score = 0, pick = null;
        const paint = widget(el, {
          view: '0 0 360 220', label: 'Pick the exit for each packet using the routing table',
          controls: `<div class="w-row">${Object.entries(EX).map(([k, [n]]) => `<button class="w-pill" data-x="${k}">${n}</button>`).join('')}<button class="w-pill" data-next>Next packet →</button></div>`,
        }, (sv, ro) => {
          const done = i >= Q.length;
          const [dst, ans] = done ? ['', ''] : Q[i];
          sv.innerHTML = `
            <g><rect x="10" y="8" width="168" height="98" rx="12" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/><rect x="10" y="8" width="168" height="24" rx="12" fill="${C.ink2}"/><rect x="10" y="20" width="168" height="12" fill="${C.ink2}"/>
              ${tx(94, 25, 'routing table', { size: 11, color: '#fff' })}
              ${[['10.1.x.x', 'Hyderabad', C.sky], ['10.2.x.x', 'Mumbai', C.coral], ['anything else', 'ISP', C.mint]].map(([a, b, c], k) => `${mono(20, 52 + k * 20, a, { size: 10.5, anchor: 'start' })}<circle cx="${124}" cy="${48 + k * 20}" r="4" fill="${c}"/>${tx(132, 52 + k * 20, b, { size: 10.5, anchor: 'start', color: C.ink2 })}`).join('')}</g>
            ${done ? '' : `<g transform="translate(214 30)">${packet({ color: C.lilac })}</g><rect x="196" y="58" width="150" height="26" rx="8" fill="${C.ink}"/>${mono(271, 76, dst, { size: 13, color: '#fff' })}${tx(271, 18, 'packet to:', { size: 11, color: C.muted })}`}
            <g transform="translate(148 112)">${router()}</g>
            ${Object.entries(EX).map(([k, [n, c, x]]) => `<path d="M180 152 C 180 170, ${x} 168, ${x} 186" fill="none" stroke="${pick === k ? c : '#CBD3F1'}" stroke-width="${pick === k ? 3 : 2}" stroke-dasharray="${pick === k ? '0' : '4 4'}"/>
              <rect x="${x - 44}" y="186" width="88" height="26" rx="13" fill="${c}" opacity="${pick && pick !== k ? .4 : 1}"/>${tx(x, 203, n, { size: 11.5, color: '#fff' })}`).join('')}
            ${pick ? flow(`M180 152 C 180 170, ${EX[pick][2]} 168, ${EX[pick][2]} 186`, { color: EX[pick][1], dur: .8, dots: 1 }) : ''}`;
          if (done) ro.innerHTML = good(`Done: ${score} of ${Q.length} right.`) + note(' Tap Next to play again.');
          else if (!pick) ro.innerHTML = note(`Packet ${i + 1} of ${Q.length}: where should ${dst} go?`);
          else if (pick === ans) ro.innerHTML = good(`Right: ${dst} ${ans === 'isp' ? 'matches no rule, so it takes the default route' : `starts with ${dst.split('.').slice(0, 2).join('.')}`}.`);
          else ro.innerHTML = bad(`Not quite: ${dst} goes to ${EX[ans][0]}${ans === 'isp' ? ' (no rule matches, so default)' : ''}.`);
          el.querySelectorAll('[data-x]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.x === pick)));
        });
        el.onclick = (e) => {
          const x = e.target.closest('[data-x]'), n = e.target.closest('[data-next]');
          if (x && !pick && i < Q.length) { pick = x.dataset.x; if (pick === Q[i][1]) score++; paint(); }
          else if (n) { if (i >= Q.length) { i = 0; score = 0; } else if (pick) i++; pick = null; paint(); }
        };
      },
    },
    {
      tag: 'Big idea',
      title: 'Hop by hop across the world',
      body: `<p>On the internet, a packet passes through many routers. Each pass is a <b>hop</b>, and each router only chooses the <b>[[next hop|next-hop]]</b>.</p>
             <p>Every packet is handled on its own, so two packets from the same photo can take different paths and arrive in a different order.</p>`,
      key: 'Many hops; each router decides only the next one.',
      scene: () => {
        const R = [[90, 60], [96, 180], [180, 110], [258, 50], [262, 178]];
        return svg(`
          ${[[0, 2], [1, 2], [0, 3], [2, 3], [2, 4], [1, 4], [3, 4]].map(([a, b]) => `<path d="M${R[a][0]} ${R[a][1]} L${R[b][0]} ${R[b][1]}" stroke="#CBD3F1" stroke-width="2" stroke-dasharray="4 5"/>`).join('')}
          ${flow('M44 124 L 90 60 L 258 50 L 318 120', { color: C.coral, dur: 2.4, dots: 1, delay: .6 })}
          ${flow('M44 132 L 96 180 L 180 110 L 262 178 L 318 132', { color: C.sky, dur: 2.8, dots: 1, delay: 1 })}
          ${R.map(([x, y], i) => at(x - 22, y - 16, router({ color: C.steel3 }), { s: .7, d: .1 + i * .1 })).join('')}
          ${at(4, 104, laptop(), { s: .62, d: 0 })}${at(312, 96, server(), { s: .75, d: .2 })}
          ${pill(150, 224, 'packet 1', { bg: C.coral, size: 10, d: 1 })}${pill(228, 224, 'packet 2', { bg: C.sky, size: 10, d: 1.1 })}
          ${txt(180, 24, 'same start, same end, different paths', { size: 10.5, color: C.ink2, d: 1.2 })}
        `, { label: 'Two packets go from a laptop to a server through a mesh of five routers by different paths' });
      },
    },
    {
      tag: 'Fact',
      title: 'The countdown that stops lost packets',
      body: `<p>What if routers pass a packet round in a circle by mistake? Every IP packet carries a countdown called <b>[[TTL|hop-limit]]</b> (time to live; “hop limit” in IPv6).</p>
             <p>Each router lowers it by at least one. At zero, the packet is thrown away. Linux starts it at 64 by default.</p>`,
      key: 'TTL drops by one per hop; at zero the packet is discarded.',
      scene: () => svg(`${ground(234)}
        ${[0, 1, 2].map((i) => at(30 + i * 104, 162, router(), { s: .9, d: i * .15 })).join('')}
        ${flow('M86 160 L 128 160', { color: C.sun, dur: .9, dots: 1, delay: .5 })}${flow('M190 160 L 232 160', { color: C.sun, dur: .9, dots: 1, delay: .8 })}
        ${[[60, '64'], [164, '63'], [268, '62']].map(([x, n], i) => `${at(x, 122, counter(n), { d: .4 + i * .25 })}`).join('')}
        ${txt(180, 104, 'TTL on the packet', { size: 10.5, color: C.ink2, d: .5 })}
        <g class="fadein" style="--d:1.1s"><rect x="100" y="20" width="160" height="62" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/></g>
        ${flow('M134 52 C 134 34, 162 30, 180 30 C 198 30, 226 34, 226 52', { color: C.coral, dur: 1.2, dots: 1, delay: 1.2, r: 3.6 })}
        ${at(180, 58, counter('0', C.coral), { d: 1.4 })}${at(212, 46, cross(), { s: .8, d: 1.6 })}
        ${tx(132, 76, 'loop?', { size: 10, color: '#B5321E' })}${txt(296, 52, 'dropped', { size: 10.5, color: '#B5321E', d: 1.7 })}
      `, { label: 'A packet’s TTL counts down 64, 63, 62 as it passes routers; a looping packet reaches zero and is dropped' }),
    },
    {
      tag: 'Big idea',
      title: 'Your home router is several boxes in one',
      body: `<p>The box you call “the Wi-Fi” usually combines a <b>router</b>, a small <b>switch</b> (the sockets on the back) and a <b>Wi-Fi access point</b>. Some include the modem too.</p>
             <p>Your devices send anything meant for outside the home to it. That makes it their <b>[[default gateway|default-gateway]]</b>, often at an address like <code>192.168.1.1</code>.</p>`,
      key: 'Home router = router + switch + Wi-Fi, and your default gateway.',
      scene: () => svg(`${ground(234)}
        ${at(130, 150, router(), { s: 1.55 })}${pill(180, 228, 'one box', { bg: C.ink, size: 10.5, d: .2 })}
        ${[[56, 50, 'router', C.coral, `<g transform="translate(-24 -16) scale(.75)">${router({ color: C.coral })}</g>`], [180, 40, 'switch', C.sky, `<g transform="translate(-34 -10) scale(.75)">${switchBox()}</g>`], [304, 50, 'Wi-Fi', C.mint, `<g transform="translate(-18 -16)">${wifi(C.mint)}</g>`]].map(([x, y, t, c, art], i) => `
          <g class="pop" style="--d:${(.3 + i * .2).toFixed(2)}s"><circle cx="${x}" cy="${y + 10}" r="38" fill="#fff" stroke="${c}" stroke-width="2"/><g transform="translate(${x} ${y + 6})">${art}</g>${tx(x, y + 38, t, { size: 10.5, color: tone(c, -24) })}</g>
          <path d="M${x} ${y + 50} C ${x} ${y + 80}, 180 ${y + 70}, 180 148" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="4 4" class="fadein" style="--d:${(.6 + i * .2).toFixed(2)}s"/>`).join('')}
        ${pill(296, 196, 'default gateway', { bg: C.mint, size: 10, d: 1.1 })}
      `, { label: 'A home router combines three roles: router, switch and Wi-Fi access point; it is the default gateway' }),
    },
    {
      tag: 'Careful',
      title: 'Routers don’t promise delivery',
      body: `<p>IP is “best effort”. If a router is overloaded, it may drop packets. Packets can also arrive late or out of order. IP itself does not notice or fix this.</p>
             <p>Programs that need every piece, like web pages or file downloads, use another protocol on top, called <b>TCP</b>, which re-sends what is missing. You will meet it later.</p>`,
      key: 'IP may lose packets; TCP on top makes it reliable.',
      scene: () => svg(`${ground(234)}
        ${at(14, 150, laptop(), { s: .95 })}${at(144, 150, router({ color: C.coral }), { s: 1.1, d: .2 })}${at(300, 134, server(), { s: 1, d: .3 })}
        ${flow('M90 176 L 140 176', { color: C.sky, dur: .9, dots: 3, delay: .4 })}${flow('M222 176 L 294 176', { color: C.sky, dur: 1.1, dots: 2, delay: .7 })}
        ${at(150, 66, packet({ color: C.coral, label: '3' }), { s: 1.3, anim: 'float', d: .9 })}${at(180, 56, cross(), { s: .8, d: 1.1 })}
        ${pill(118, 30, 'too busy: packet 3 dropped', { bg: C.coral, size: 10, d: 1 })}
        ${bubble(222, 72, ['Missing 3?', 'TCP asks again'], { w: 118, d: 1.4, tail: 'br', bg: C.mint2, size: 10.5 })}
      `, { label: 'A busy router drops packet 3 on the way to a server; TCP asks for it again' }),
    },
    {
      tag: 'Recap',
      title: 'The internet’s post offices',
      body: `<ul><li>A <b>router</b> joins networks and forwards packets by their destination IP address.</li><li>Its <b>routing table</b> picks the next hop; the <b>default route</b> catches everything else.</li><li><b>TTL</b> stops packets looping forever.</li><li>Your home router is your <b>default gateway</b>.</li></ul>`,
      scene: () => svg(`${at(14, 26, terminal(['$ ip route', ['default via 192.168.1.1 dev wlan0', '#5BE3B5'], ['192.168.1.0/24 dev wlan0 ...', '#A9B2E6']], { w: 250, h: 100, size: 9.5 }), { d: 0 })}
        ${ground(236)}${at(130, 162, router(), { s: 1.2 })}${at(28, 170, house(C.sky), { s: .95, d: .3 })}${at(306, 180, globe(24), { anim: 'fadein', d: .5 })}
        ${flow('M86 196 L 128 196', { color: C.sky, dur: .9, dots: 2, delay: .6 })}${flow('M212 196 L 278 190', { color: C.mint, dur: .9, dots: 2, delay: .8 })}
        ${at(272, 56, nimbus({ mood: 'happy' }), { s: .85, anim: 'float', d: 1 })}
      `, { label: 'Recap: ip route shows the default route via 192.168.1.1; a home router links the house to the world' }),
    },
  ],
  quiz: [
    { q: 'A router’s table has rules for 10.1.x.x and 10.2.x.x, plus a default route to the ISP. A packet for 10.9.4.4 arrives. Where does it go?', options: ['It is thrown away at once', 'To the 10.1 network', 'To the ISP, by the default route', 'Back to the sender'], answer: 2, why: 'No specific rule matches, so the [[default route|default-route]] is used.' },
    { q: 'What is the main difference between a switch and a router?', options: ['A switch connects you to the ISP', 'They are the same thing', 'A router only works with Wi-Fi', 'A switch works inside one network; a router connects different networks'], answer: 3, why: 'A [[switch]] uses MAC addresses inside a LAN; a [[router]] uses IP addresses between networks.' },
    { q: 'Two routers keep passing a packet back and forth by mistake. What stops it going round forever?', options: ['Its TTL drops at every hop and it is discarded at zero', 'The packet gets heavier', 'The ISP phones the owner', 'The switch notices'], answer: 0, why: 'The [[TTL|hop-limit]] countdown guarantees a looping packet dies.' },
    { q: 'Your laptop sends a packet to a website abroad. Which device in your home does it go to first?', options: ['The printer', 'Your home router, the default gateway', 'The nearest phone', 'Straight to the website'], answer: 1, why: 'Anything outside your LAN goes to the [[default gateway|default-gateway]].' },
  ],
  recap: 'A <b>router</b> joins networks and forwards each packet one <b>hop</b> closer using its <b>routing table</b>, with a <b>default route</b> for everything else. <b>TTL</b> stops packets looping, and your home router is your <b>default gateway</b>.',
  sources: [
    { label: 'RFC 1812: Requirements for IP Version 4 Routers (next hop, default route, TTL)', url: 'https://www.rfc-editor.org/rfc/rfc1812' },
    { label: 'RFC 791: Internet Protocol (independent datagrams, TTL, no reliability)', url: 'https://www.rfc-editor.org/rfc/rfc791' },
    { label: 'RFC 8200: IPv6 Specification (Hop Limit)', url: 'https://www.rfc-editor.org/rfc/rfc8200' },
    { label: 'Linux kernel docs: IP sysctl (ip_default_ttl = 64)', url: 'https://docs.kernel.org/networking/ip-sysctl.html' },
    { label: 'Cisco: What is a router?', url: 'https://www.cisco.com/site/us/en/learn/topics/small-business/what-is-a-router.html' },
  ],
};
