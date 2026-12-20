import { svg, at, C, server, crowd, check, cross, warn, globe, flow, pill, txt, bubble, nimbus, ground, panel, truck, drawLine } from '../art.js';
import { router, doc, key, shield } from '../art2.js';
import { tone, glow } from '../light.js';
import { tx, widget, good, bad, note, code } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';

/** One autonomous system: a glowing island with its border router. Centred on the origin, radius r. */
const isle = (c = C.sky, r = 28) => `<circle r="${r + 7}" fill="${glow(c, 0.32)}"/><circle r="${r}" fill="${tone(c, 34)}" stroke="${c}" stroke-width="2.4"/>
  <g transform="translate(${-r * 0.62} ${-r * 0.42}) scale(${(r / 51).toFixed(3)})">${router({ color: c })}</g>`;

/** An island with its AS number in a pill underneath and an optional name below that. */
const asNode = (x, y, c, num, name = '', { r = 28, d = 0 } = {}) =>
  `${at(x, y, isle(c, r), { d })}${pill(x, y + r + 9, num, { bg: tone(c, -14), size: 10, d: d + 0.1 })}${name ? txt(x, y + r + 32, name, { size: 10, color: C.ink2, d: d + 0.15 }) : ''}`;

/** Small route card: a prefix and the AS path heard so far (mono text). */
const routeCard = (x, y, top, bottom, { w = 112, c = C.sky, d = 0 } = {}) => `<g transform="translate(${x} ${y})"><g class="rise" style="--d:${d}s">
  <rect width="${w}" height="44" rx="11" fill="#fff" stroke="${c}" stroke-width="1.8"/><rect x="0" y="0" width="6" height="44" rx="3" fill="${c}"/>
  <text x="${w / 2 + 3}" y="18" text-anchor="middle" font-size="10" font-weight="700" fill="${C.ink}" ${MONO}>${top}</text>
  <text x="${w / 2 + 3}" y="34" text-anchor="middle" font-size="9.5" font-weight="700" fill="${tone(c, -22)}" ${MONO}>${bottom}</text></g></g>`;

export default {
  id: 'net-bgp',
  title: 'BGP: the internet’s map',
  steps: [
    {
      tag: 'Story',
      title: 'Many courier companies, one delivery map',
      body: `<p>Imagine a country with many courier companies. Each one covers its own area, and they hand parcels to each other at the borders. To do that, each company must tell its neighbours: “I can deliver to <b>these</b> addresses.”</p>
             <p>The internet works the same way. It is not one network but many, run by different organisations. They share “who can reach what” with <b>[[BGP|bgp]]</b>, the Border Gateway Protocol.</p>`,
      key: 'The internet is many networks that tell each other what they can reach.',
      scene: () => {
        const n = [[58, 66, C.sky, 'ISP'], [180, 44, C.lilac, 'cloud'], [302, 66, C.mint, 'telecom'], [92, 172, C.sun, 'university'], [268, 172, C.coral, 'bank']];
        const links = [[0, 1], [1, 2], [0, 3], [3, 4], [4, 2]];
        return svg(`
          ${links.map(([a, b], i) => flow(`M${n[a][0]} ${n[a][1]} L${n[b][0]} ${n[b][1]}`, { color: [C.sky, C.lilac, C.sun, C.coral, C.mint][i], dur: 1.6 + (i % 3) * 0.3, dots: 1, delay: 0.6 + i * 0.15, r: 3.6 })).join('')}
          ${n.map(([x, y, c, name], i) => `${at(x, y, isle(c, 26), { d: i * 0.12 })}${pill(x, y + 38, name, { bg: tone(c, -14), size: 10, d: 0.2 + i * 0.12 })}`).join('')}
          ${at(148, 94, truck(), { s: 0.95, d: 0.9, anim: 'rise' })}
          ${pill(180, 146, 'hand-offs at the borders', { bg: C.ink, size: 10, d: 1.1 })}
        `, { label: 'Five networks, an ISP, a cloud, a telecom, a university and a bank, linked to each other with traffic flowing between them' });
      },
    },
    {
      tag: 'Big idea',
      title: 'Autonomous systems and their numbers',
      body: `<p>Each of those networks is an <b>[[autonomous system|autonomous-system]]</b> (AS): a set of routers run by one organisation with one routing policy. Internet providers, clouds, big companies and universities each run one or more.</p>
             <p>Every AS has a unique <b>[[ASN|asn]]</b> (AS number). IANA hands out blocks of numbers to five regional registries, which give them to networks. ASNs are 32-bit numbers today.</p>`,
      key: 'An AS is one organisation’s network. Its ASN is its ID.',
      scene: () => {
        const rir = [['ARIN', 52], ['RIPE NCC', 114], ['APNIC', 180], ['LACNIC', 242], ['AFRINIC', 306]];
        return svg(`
          ${panel(118, 14, 124, 40, { fill: C.ink, stroke: C.ink, r: 20 })}${txt(180, 39, 'IANA', { size: 15, color: '#fff', head: true })}
          ${rir.map(([nm, x], i) => `${drawLine(`M180 54 C180 72, ${x} 70, ${x} 88`, { color: '#AEB9E8', width: 2, d: 0.2 + i * 0.08, len: 160 })}${pill(x, 98, nm, { bg: [C.sky, C.lilac, C.coral, C.sun, C.mint][i], size: 10, d: 0.3 + i * 0.1 })}`).join('')}
          ${drawLine('M180 110 C180 130, 96 130, 96 150', { color: C.coral, width: 2, d: 0.9, len: 160 })}${drawLine('M180 110 L180 150', { color: C.coral, width: 2, d: 0.95, len: 60 })}${drawLine('M180 110 C180 130, 264 130, 264 150', { color: C.coral, width: 2, d: 1, len: 160 })}
          ${asNode(96, 176, C.sky, 'AS64496', '', { r: 22, d: 1.05 })}${asNode(180, 176, C.lilac, 'AS64497', '', { r: 22, d: 1.15 })}${asNode(264, 176, C.mint, 'AS64498', '', { r: 22, d: 1.25 })}
          ${txt(180, 248, 'example numbers, kept for teaching', { size: 10, color: C.muted, d: 1.4 })}
        `, { label: 'IANA at the top hands number blocks to five regional registries, which give AS numbers to networks' });
      },
    },
    {
      tag: 'Big idea',
      title: 'Announcing a route',
      body: `<p>An AS tells its neighbours which address blocks it can reach. This is a <b>route announcement</b>, for example “<code>203.0.113.0/24</code> is here”.</p>
             <p>Each AS that passes the news on adds its own number to the front of a list called the <b>[[AS path|as-path]]</b>. If a router sees its <b>own</b> number in the path, the route has gone in a circle, so it ignores it.</p>`,
      key: 'Routes travel from AS to AS, collecting a path of AS numbers.',
      scene: () => svg(`
        ${flow('M282 186 L206 186', { color: C.mint, dur: 1.1, dots: 1, delay: 0.7, r: 4 })}${flow('M154 186 L78 186', { color: C.lilac, dur: 1.1, dots: 1, delay: 1.1, r: 4 })}
        ${asNode(52, 186, C.sky, 'AS64498', '', { r: 24, d: 0.2 })}${asNode(180, 186, C.lilac, 'AS64497', '', { r: 24, d: 0.1 })}${asNode(308, 186, C.mint, 'AS64496', '', { r: 24 })}
        ${routeCard(244, 44, '203.0.113.0/24', 'I am the origin', { c: C.mint, d: 0.3 })}
        ${routeCard(124, 92, '203.0.113.0/24', 'path: 64496', { c: C.lilac, d: 0.8 })}
        ${routeCard(4, 44, '203.0.113.0/24', 'path: 64497 64496', { c: C.sky, d: 1.2 })}
        ${drawLine('M300 88 L304 150', { color: C.mint, width: 1.6, d: 0.4, len: 70 })}${drawLine('M180 136 L180 152', { color: C.lilac, width: 1.6, d: 0.9, len: 30 })}${drawLine('M60 88 L54 152', { color: C.sky, width: 1.6, d: 1.3, len: 70 })}
      `, { label: 'AS64496 announces 203.0.113.0/24. AS64497 hears path 64496 and passes it on. AS64498 hears path 64497 64496' }),
    },
    {
      tag: 'Try it',
      title: 'Pick the best route',
      body: `<p>Your network hears two routes to a website. By default BGP prefers the one that passes through <b>fewer networks</b>. But a network’s own <b>policy</b> comes first: it can prefer a cheaper or more trusted neighbour.</p>
             <p>Cut a link, or set a preference, and watch the chosen path change.</p>`,
      key: 'Policy first, then the shortest AS path.',
      mount(el) {
        const st = { cut: false, pref: false };
        const N = { you: [42, 104, C.sky, 'you'], a: [160, 42, C.lilac, 'A'], b: [126, 162, C.sun, 'B'], c: [232, 162, C.coral, 'C'], site: [318, 104, C.mint, 'site'] };
        const nums = { you: '64500', a: '64501', b: '64502', c: '64503', site: '64496' };
        const paint = widget(el, {
          view: '0 0 360 210', label: 'Your network chooses between a route through A and a longer route through B and C',
          controls: `<div class="w-row"><button class="w-pill" data-k="cut">Cut A to site</button><button class="w-pill" data-k="pref">Prefer B (policy)</button></div>`,
        }, (sv, ro) => {
          const viaA = !st.cut && !st.pref;
          const on = viaA ? [['you', 'a'], ['a', 'site']] : [['you', 'b'], ['b', 'c'], ['c', 'site']];
          const all = [['you', 'a'], ['a', 'site'], ['you', 'b'], ['b', 'c'], ['c', 'site']];
          const seg = (p, q) => `M${N[p][0]} ${N[p][1]} L${N[q][0]} ${N[q][1]}`;
          const isOn = (p, q) => on.some(([x, y]) => x === p && y === q);
          sv.innerHTML = `${all.map(([p, q]) => {
            const dead = st.cut && p === 'a' && q === 'site';
            if (isOn(p, q)) return flow(seg(p, q), { color: C.mint, dur: 0.9, dots: 1, r: 4.2, width: 3 });
            return `<path d="${seg(p, q)}" stroke="${dead ? C.coral : '#B9C2E6'}" stroke-width="2.4" stroke-dasharray="${dead ? '3 5' : '6 5'}" fill="none"/>`;
          }).join('')}
          ${st.cut ? `<g transform="translate(${(N.a[0] + N.site[0]) / 2 - 11} ${(N.a[1] + N.site[1]) / 2 - 11})">${cross()}</g>` : ''}
          ${Object.entries(N).map(([k, [x, y, c, nm]]) => `<g transform="translate(${x} ${y})">${isle(c, 21)}</g>${tx(x, y + 36, nm, { size: 11.5, weight: 800 })}${tx(x, y + 50, `AS${nums[k]}`, { size: 10.5, color: C.muted, weight: 700 })}`).join('')}`;
          const path = viaA ? '64501 64496' : '64502 64503 64496';
          ro.innerHTML = viaA ? good(`Via A: path ${path}, 2 networks. Shortest wins.`)
            : st.pref ? note(`Via B: path ${path}. Longer, but your policy says prefer B.`)
            : bad(`A’s link is down. Only route left: ${path}.`);
          el.querySelectorAll('[data-k]').forEach((b) => b.setAttribute('aria-pressed', String(st[b.dataset.k])));
        });
        el.onclick = (e) => { const b = e.target.closest('[data-k]'); if (b) { st[b.dataset.k] = !st[b.dataset.k]; paint(); } };
      },
    },
    {
      tag: 'Fact',
      title: 'How two networks talk',
      body: `<p>Two neighbouring networks connect a <b>border router</b> each and open a normal TCP connection on <b>port 179</b>. BGP then uses four kinds of message:</p>
             <ul><li><b>OPEN</b>: start the session.</li><li><b>UPDATE</b>: announce new routes or withdraw old ones.</li><li><b>KEEPALIVE</b>: “I’m still here.”</li><li><b>NOTIFICATION</b>: an error, then the session closes.</li></ul>`,
      key: 'BGP runs over TCP port 179 between border routers.',
      scene: () => svg(`${ground(236)}
        ${at(18, 160, router({ color: C.sky }), { s: 1.3 })}${at(258, 160, router({ color: C.mint }), { s: 1.3, d: 0.15 })}
        ${pill(60, 228, 'AS64496 border', { bg: tone(C.sky, -14), size: 10, d: 0.2 })}${pill(300, 228, 'AS64497 border', { bg: tone(C.mint, -14), size: 10, d: 0.3 })}
        <rect x="104" y="183" width="152" height="14" rx="7" fill="${C.ink2}" class="fadein" style="--d:.3s"/>
        ${flow('M106 190 L254 190', { color: C.sun, dur: 1.2, dots: 2, delay: 0.5, r: 3.6, width: 1 })}
        ${pill(180, 168, 'TCP port 179', { bg: C.ink, size: 10.5, d: 0.4 })}
        ${[['OPEN', 'start', C.sky], ['UPDATE', 'routes', C.lilac], ['KEEPALIVE', 'still here', C.mint], ['NOTIFICATION', 'error', C.coral]].map(([m, s, c], i) => `${pill(180, 24 + i * 32, `${m} · ${s}`, { bg: c, size: 10.5, d: 0.7 + i * 0.18 })}`).join('')}
      `, { label: 'Two border routers joined by a TCP connection on port 179, exchanging OPEN, UPDATE, KEEPALIVE and NOTIFICATION messages' }),
    },
    {
      tag: 'Careful',
      title: 'BGP believes what it hears',
      body: `<p>Routers prefer the <b>most specific</b> route: a <code>/24</code> beats a <code>/22</code> that covers the same addresses.</p>
             <p>On <b>24 February 2008</b>, Pakistan Telecom (AS17557) announced <code>208.65.153.0/24</code>, part of YouTube’s <code>208.65.152.0/22</code>. Its upstream passed it on, and much of the world’s YouTube traffic went to Pakistan for about two hours. This is a <b>[[route hijack|route-hijack]]</b>.</p>`,
      key: 'A wrong announcement can pull other people’s traffic away.',
      scene: () => svg(`
        ${at(6, 116, crowd(4), { s: 1.05 })}${flow('M70 136 L104 136', { color: C.ink2, dur: 0.7, dots: 1, delay: 0.3 })}
        ${at(106, 116, router({ color: C.sky }), { s: 1, d: 0.1 })}
        <path d="M172 128 C214 128, 214 66, 250 66" stroke="#B9C2E6" stroke-width="2.6" stroke-dasharray="6 5" fill="none" class="fadein" style="--d:.5s"/>
        ${flow('M172 142 C214 142, 214 196, 250 196', { color: C.coral, dur: 1, dots: 2, delay: 0.9, width: 3 })}
        ${at(258, 34, server({ led: C.mint }), { s: 0.95, d: 0.3 })}${pill(282, 112, 'YouTube /22', { bg: C.ink2, size: 10, d: 0.4 })}
        ${at(258, 160, server({ led: C.coral }), { s: 0.95, d: 0.5 })}${pill(282, 240, 'AS17557 /24', { bg: C.coral, size: 10, d: 0.6 })}
        ${at(226, 184, warn(), { s: 0.9, d: 1.2 })}
        ${pill(138, 86, 'more specific wins', { bg: C.coral, size: 10, d: 1 })}
        ${pill(70, 24, '24 Feb 2008', { bg: C.ink, size: 10.5, d: 0.1 })}
      `, { label: 'A router picks the more specific /24 route from AS17557 over YouTube’s /22, so traffic goes the wrong way' }),
    },
    {
      tag: 'Fact',
      title: 'When a giant vanished',
      body: `<p>On <b>4 October 2021</b>, a maintenance command at Facebook cut its backbone by mistake. Its DNS servers are built to stop announcing their BGP routes when they lose touch with the data centres, so they did.</p>
             <p>The servers were still running, but no network had a route to them. For several hours, the world could not even look up <code>facebook.com</code>.</p>`,
      key: 'No announcement, no route, no way in.',
      scene: () => svg(`
        ${at(78, 118, globe(46), { anim: 'fadein' })}
        ${bubble(14, 16, ['where is', 'facebook.com?'], { w: 112, d: 0.9, size: 10.5 })}
        ${[[150, 70], [154, 130], [146, 186]].map(([y0, y1], i) => `<path d="M122 ${y0 - 20 + i * 30} C200 ${y0 - 20 + i * 30}, 220 ${y1 - 10}, 266 ${y1 - 10}" stroke="#C3CAEA" stroke-width="2.4" stroke-dasharray="4 6" fill="none" class="fadein" style="--d:${0.3 + i * 0.1}s"/>`).join('')}
        ${[0, 1, 2].map((i) => at(186, 82 + i * 38, cross(), { s: 0.8, d: 0.8 + i * 0.15 })).join('')}
        ${at(276, 62, server(), { s: 1.05, d: 0.2 })}${at(276, 140, server(), { s: 1.05, d: 0.3 })}
        ${pill(299, 228, 'DNS still running', { bg: C.ink2, size: 10, d: 0.5 })}
        ${pill(300, 30, 'routes withdrawn', { bg: C.coral, size: 10, d: 0.7 })}
        ${pill(78, 236, '4 Oct 2021', { bg: C.ink, size: 10.5, d: 0.2 })}
      `, { label: 'Facebook’s DNS servers keep running, but their routes are withdrawn, so the rest of the internet cannot find them' }),
    },
    {
      tag: 'Big idea',
      title: 'Signed permission slips',
      body: `<p>To stop hijacks, the owner of an address block can publish a signed record called a <b>ROA</b> (Route Origin Authorization). It says which AS may announce that block. This system is <b>[[RPKI|rpki]]</b>.</p>
             <p>Routers that check RPKI can drop announcements from any other AS. It only helps where networks have turned it on.</p>`,
      key: 'RPKI lets routers check who may announce a block.',
      scene: () => svg(`
        ${at(22, 70, doc({ lines: 4, accent: C.mint }), { s: 1.9 })}${at(60, 150, key(C.sun), { s: 0.9, d: 0.3 })}
        ${pill(60, 50, 'ROA (signed)', { bg: C.mint, size: 10.5, d: 0.2 })}
        <g class="rise" style="--d:.4s"><rect x="10" y="190" width="104" height="48" rx="12" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>
        <text x="62" y="209" text-anchor="middle" font-size="9.5" font-weight="700" fill="${C.ink}" ${MONO}>203.0.113.0/24</text>
        <text x="62" y="226" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0B7A60" ${MONO}>only AS64496</text></g>
        ${at(150, 112, router({ color: C.lilac }), { s: 1.05, d: 0.5 })}${at(164, 70, shield(C.lilac), { s: 0.85, d: 0.6 })}
        ${drawLine('M118 132 L148 132', { color: C.mint, width: 2, d: 0.6, len: 40 })}
        ${flow('M338 70 C290 70, 260 120, 220 128', { color: C.mint, dur: 1.1, dots: 1, delay: 0.9 })}
        ${flow('M338 196 C290 196, 260 150, 220 144', { color: C.coral, dur: 1.1, dots: 1, delay: 1.1 })}
        ${pill(300, 52, 'from AS64496', { bg: C.mint, size: 10, d: 0.8 })}${pill(300, 216, 'from AS64511', { bg: C.coral, size: 10, d: 1 })}
        ${at(246, 78, check(), { d: 1.2 })}${at(246, 166, cross(), { d: 1.3 })}
      `, { label: 'A signed ROA says only AS64496 may announce 203.0.113.0/24, so a router accepts that announcement and rejects one from AS64511' }),
    },
    {
      tag: 'Recap',
      title: 'The map nobody owns',
      body: `<ul><li>The internet is many <b>autonomous systems</b>, each with an <b>ASN</b>.</li><li>They <b>announce</b> address blocks to neighbours with <b>BGP</b>.</li><li>Routes carry an <b>AS path</b>. Policy comes first, then shorter paths.</li><li>BGP trusts announcements, so mistakes spread. <b>RPKI</b> helps.</li></ul>`,
      scene: () => {
        const ring = [[70, 150, C.sky], [130, 194, C.sun], [230, 194, C.coral], [290, 150, C.mint], [180, 116, C.lilac]];
        return svg(`${ground()}
          ${ring.map(([x, y], i) => flow(`M${x} ${y} L${ring[(i + 1) % 5][0]} ${ring[(i + 1) % 5][1]}`, { color: ring[i][2], dur: 1.4, dots: 1, delay: 0.6 + i * 0.15, r: 3.4 })).join('')}
          ${ring.map(([x, y, c], i) => at(x, y, isle(c, 20), { d: i * 0.1 })).join('')}
          ${at(142, 10, nimbus({ mood: 'happy' }), { s: 1, anim: 'float', d: 0.8 })}
        `, { label: 'Recap: five networks linked in a ring, with Nimbus floating above' });
      },
    },
  ],
  quiz: [
    { q: 'A router receives a route whose AS path already contains its own AS number. What does it do?', options: ['Uses it first', 'Sends it back to the sender', 'Ignores it, because the route has looped', 'Shortens the path'], answer: 2, why: 'Seeing your own number means the route came back round in a circle, so it is left out of the choice.' },
    { q: 'Your network hears a route with path “64501 64496” and another with “64502 64503 64496”. No special policy is set. Which wins?', options: ['The two-network path', 'Neither', 'The three-network path', 'Whichever arrived first'], answer: 0, why: 'With equal preference, BGP picks the shortest [[AS path|as-path]].' },
    { q: 'Someone wrongly announces a /24 inside your /22. Why can it steal your traffic?', options: ['Your /22 expires', 'A /24 is always newer', 'BGP picks routes at random', 'Routers prefer the most specific matching route'], answer: 3, why: 'That is how the 2008 YouTube [[hijack|route-hijack]] worked: the more specific /24 won.' },
    { q: 'What does an RPKI ROA say?', options: ['Which DNS server to use', 'Which AS is allowed to announce an address block', 'How fast a link is', 'Which websites are safe'], answer: 1, why: 'Routers that check [[RPKI|rpki]] can drop announcements from any AS not listed.' },
  ],
  recap: 'The internet is many <b>autonomous systems</b> that <b>announce</b> their address blocks to each other with <b>BGP</b>. Routes carry an <b>AS path</b>; announcements are trusted, so mistakes spread unless networks check them with <b>RPKI</b>.',
  sources: [
    { label: 'RFC 4271: A Border Gateway Protocol 4 (BGP-4)', url: 'https://www.rfc-editor.org/rfc/rfc4271.html' },
    { label: 'IANA: Autonomous System (AS) Numbers registry', url: 'https://www.iana.org/assignments/as-numbers/as-numbers.xhtml' },
    { label: 'RIPE NCC: YouTube hijacking, a RIPE NCC RIS case study', url: 'https://www.ripe.net/about-us/news/youtube-hijacking-a-ripe-ncc-ris-case-study/' },
    { label: 'Meta Engineering: More details about the October 4 outage', url: 'https://engineering.fb.com/2021/10/05/networking-traffic/outage-details/' },
    { label: 'RFC 6480: An Infrastructure to Support Secure Internet Routing (RPKI)', url: 'https://www.rfc-editor.org/rfc/rfc6480.html' },
  ],
};
