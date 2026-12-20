import { svg, at, C, server, person, phone, laptop, cross, flow, pill, txt, bubble, nimbus, ground, panel, worldMap, pin, globe } from '../art.js';
import { onMap } from '../geo.js';
import { router, terminal, stat, gauge } from '../art2.js';
import { tx, widget, good, bad, note } from '../kit.js';

// Small pieces for this lesson.
const ADDR = '203.0.113.53'; // documentation address (RFC 5737), safe for examples
/** Pizza shop front, ~60 x 56. */
const shop = (c = C.coral) => `<rect y="14" width="60" height="42" rx="5" fill="#FFF4EA"/><path d="M-3 14 h66 l-5 -14 h-56z" fill="${c}"/>${[0, 1, 2, 3, 4].map((i) => `<path d="M${-3 + i * 13.2} 14 a6.6 6.6 0 0 0 13.2 0" fill="${i % 2 ? '#fff' : c}"/>`).join('')}<rect x="8" y="28" width="20" height="16" rx="3" fill="${C.sky2}"/><rect x="34" y="28" width="18" height="28" rx="3" fill="${C.ink2}"/><circle cx="18" cy="36" r="5" fill="${C.sun}"/><circle cx="16.5" cy="35" r="1" fill="${C.coral}"/><circle cx="19.5" cy="37.5" r="1" fill="${C.coral}"/>`;
/** Address tag. */
const tag = (x, y, t, { bg = C.ink, d = 0, size = 9.5 } = {}) => pill(x, y, t, { bg, size, d });
const SITES = [['Virginia', [39, -77.5]], ['São Paulo', [-23.5, -46.6]], ['London', [51.5, -0.1]], ['Mumbai', [19.1, 72.9]], ['Singapore', [1.35, 103.8]], ['Sydney', [-33.9, 151.2]]];
const USERS = [['Delhi', [28.6, 77.2]], ['Lagos', [6.5, 3.4]], ['Tokyo', [35.7, 139.7]], ['Lima', [-12, -77]]];
const km = ([a, b], [c, d]) => { const r = Math.PI / 180, h = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(h)); };

export default {
  id: 'net-anycast',
  title: 'Anycast: one address, many places',
  steps: [
    {
      tag: 'Story',
      title: 'One phone number, the nearest shop',
      body: `<p>A pizza chain has one phone number for the whole country. When you call, you reach the branch near <b>you</b>, not head office far away.</p>
             <p><b>[[Anycast|anycast]]</b> does this for the internet: the <b>same [[IP address|ip-address]]</b> lives in many places, and each user reaches one nearby.</p>`,
      key: 'Same address, nearest copy answers.',
      scene: () => svg(`${ground()}
        ${[[28, 64], [150, 132], [278, 70]].map(([x, y], i) => `${at(x, y, shop([C.coral, C.sun, C.mint][i]), { d: .1 + i * .15 })}`).join('')}
        ${[[96, 176, 58, 120], [214, 188, 180, 188], [316, 166, 308, 126]].map(([x, y, tx0, ty0], i) => `${at(x, y, person({ color: [C.sky, C.lilac, C.pink][i] }), { s: .85, d: .5 + i * .15 })}${flow(`M${x + 12} ${y + 6} Q ${(x + tx0) / 2} ${Math.min(y, ty0) - 30} ${tx0} ${ty0}`, { color: [C.coral, C.sun, C.mint][i], dur: 1.2, dots: 1, delay: .9 + i * .2, r: 3.6, width: 1.8 })}`).join('')}
        ${pill(180, 30, 'one number for every branch', { bg: C.ink, size: 10.5, d: .3 })}
      `, { label: 'Three pizza shops share one phone number; each caller reaches the nearest shop' }),
    },
    {
      tag: 'Big idea',
      title: 'Unicast versus anycast',
      body: `<p>Normally an address is <b>[[unicast|unicast]]</b>: one address, one machine, one place. Users far away must travel all the way to it.</p>
             <p>RFC 4786 describes anycast as making one service address available in <b>many separate places</b>. The internet’s routing decides which copy each user reaches.</p>`,
      key: 'Unicast: one place. Anycast: many places, one address.',
      scene: () => svg(`
        ${panel(10, 14, 166, 232, { fill: '#fff', d: 0 })}${panel(184, 14, 166, 232, { fill: '#fff', d: .2 })}
        ${tx(93, 38, 'unicast', { size: 13, weight: 800 })}${tx(267, 38, 'anycast', { size: 13, weight: 800 })}
        ${at(71, 100, server(), { d: .2 })}${tag(93, 180, ADDR, { d: .4 })}
        ${[[22, 60], [130, 60], [22, 212], [130, 212]].map(([x, y], i) => `${at(x, y - 14, phone(), { s: .5, d: .3 + i * .1 })}${flow(`M${x + 8} ${y} Q ${(x + 93) / 2} ${y < 100 ? 90 : 190} 93 ${y < 100 ? 110 : 178}`, { color: C.coral, dur: 1.7, dots: 1, delay: .5 + i * .2, r: 3.4, width: 1.6 })}`).join('')}
        ${[[200, 64], [286, 64], [243, 150]].map(([x, y], i) => `${at(x, y, server({ led: C.mint }), { s: .72, d: .3 + i * .15 })}${tag(x + 16, y + 58, ADDR, { d: .5 + i * .15, size: 8.5 })}`).join('')}
        ${[[200, 50, 216, 62], [330, 50, 312, 62], [202, 236, 236, 214], [334, 236, 276, 214]].map(([x, y, a, b], i) => `${at(x - 6, y - 26, phone(), { s: .45, d: .6 + i * .1 })}${flow(`M${x} ${y} L ${a} ${b}`, { color: C.mint, dur: .7, dots: 1, delay: .9 + i * .15, r: 3.2, width: 1.6 })}`).join('')}
      `, { label: 'Unicast: one server far from users. Anycast: three servers share one address, each user takes a short trip' }),
    },
    {
      tag: 'Big idea',
      title: 'How: every site announces the same route',
      body: `<p>Each site tells its neighbours, using <b>[[BGP|bgp]]</b>: “I can reach <code>203.0.113.0/24</code>.” Routers hear the same route from many places and keep the best path, often the one with the shortest [[AS path|as-path]].</p>
             <p>So “nearest” means nearest by <b>network path</b>. RFC 4786 notes that this is not always the fastest or closest on a map.</p>`,
      key: 'Same route announced everywhere, routers pick one.',
      scene: () => svg(`
        ${[[18, 170, 'site A'], [148, 178, 'site B'], [276, 170, 'site C']].map(([x, y, n], i) => `${at(x, y, server({ led: C.mint }), { s: .9, d: i * .15 })}${txt(x + 20, y + 72, n, { size: 10.5, d: .2 + i * .15 })}`).join('')}
        ${bubble(56, 128, ['203.0.113.0/24'], { w: 104, tail: 'bl', d: .5, size: 10 })}${bubble(190, 136, ['same /24 here'], { w: 92, tail: 'bl', d: .7, size: 10 })}
        ${at(130, 64, router({ color: C.ink2 }), { s: .9, d: .3 })}${at(250, 70, router({ color: C.steel3 }), { s: .75, d: .4 })}${at(40, 70, router({ color: C.steel3 }), { s: .75, d: .4 })}
        <path d="M66 98 L 40 168 M163 102 L 168 176 M278 102 L 296 168 M88 86 L 130 90 M188 90 L 252 92" stroke="#C3CBEA" stroke-width="2.4" fill="none" class="fadein" style="--d:.4s"/>
        ${at(150, 2, person({ color: C.coral }), { s: .7, d: .6 })}${flow('M162 40 L 162 70', { color: C.coral, dur: .6, dots: 1, delay: .9, r: 3.4 })}
        ${flow('M162 104 L 168 176', { color: C.coral, dur: 1, dots: 1, delay: 1.2, r: 3.8 })}
        ${pill(250, 32, 'route via B: shortest', { bg: C.coral, size: 10, d: 1.2 })}
      `, { label: 'Three sites announce the same address range; the router near the user picks the shortest path, to site B' }),
    },
    {
      tag: 'Fact',
      title: '13 root names, over 2,000 machines',
      body: `<p>The DNS <b>[[root servers|root-server]]</b> have just 13 names, <code>a.root-servers.net</code> to <code>m.root-servers.net</code>, run by 12 organisations.</p>
             <p>Thanks to anycast, those 13 names were answered by <b>2,060 instances</b> around the world, as of 20 December 2026 (root-servers.org). Your [[resolver|dns-resolver]] uses the same 13 addresses wherever it is.</p>`,
      key: 'Few addresses, thousands of copies.',
      scene: () => {
        const W = 336, P = (c) => { const p = onMap(c, W); return [12 + p.x, 12 + p.y]; };
        const pts = [[40.7, -74], [37.8, -122.4], [19.4, -99.1], [-23.5, -46.6], [-34.6, -58.4], [4.7, -74.1], [51.5, -0.1], [52.4, 4.9], [59.3, 18.1], [40.4, -3.7], [6.5, 3.4], [-1.3, 36.8], [-26.2, 28], [30, 31.2], [25.2, 55.3], [19.1, 72.9], [13, 80.3], [28.6, 77.2], [1.35, 103.8], [13.8, 100.5], [35.7, 139.7], [37.6, 127], [-33.9, 151.2], [-36.8, 174.8], [55.8, 37.6], [64.1, -21.9], [-6.2, 106.8], [49.3, -123.1]].map(P);
        return svg(`
          ${at(12, 12, worldMap(W), { anim: 'fadein' })}
          ${pts.map(([x, y], i) => at(x, y, `<circle r="7" fill="${C.sun}" opacity=".35"/><circle r="3.4" fill="${C.coral}" stroke="#fff" stroke-width="1.4"/>`, { d: .2 + (i % 9) * .08 })).join('')}
          ${stat(14, 162, '13', 'root names', { color: C.sky, d: .6, w: 104 })}${stat(128, 162, '12', 'operators', { color: C.lilac, d: .75, w: 104 })}${stat(242, 162, '2,060', 'instances', { color: C.coral, d: .9, w: 104 })}
          ${txt(180, 246, 'root-servers.org, 20 December 2026', { size: 10, color: C.muted, d: 1.1 })}
        `, { label: 'A world map dotted with root server copies: 13 names, 12 operators, 2,060 instances' });
      },
    },
    {
      tag: 'Try it',
      title: 'Which copy answers?',
      body: `<p>Six sites share the address <code>${ADDR}</code>. Pick where the user is, then knock out the site that answers.</p>
             <p>In this toy model, “nearest” means shortest distance. Real routing follows network paths, which usually, but not always, match.</p>`,
      key: 'When a site goes, routing quietly moves users to the next one.',
      mount(el) {
        let u = 0; const down = new Set();
        const W = 340, P = (c) => { const p = onMap(c, W); return [10 + p.x, 30 + p.y]; };
        const paint = widget(el, {
          view: '0 0 360 200', label: 'A world map with six anycast sites and a user who reaches the nearest working one',
          controls: `<div class="w-row">${USERS.map(([n], i) => `<button class="w-pill" data-u="${i}">${n}</button>`).join('')}</div><div class="w-row"><button class="w-pill" data-k>💥 Knock out that site</button><button class="w-pill" data-r>↺ Bring all back</button></div>`,
        }, (sv, ro) => {
          const [un, uc] = USERS[u];
          const live = SITES.map((s, i) => [i, km(uc, s[1])]).filter(([i]) => !down.has(i)).sort((a, b) => a[1] - b[1]);
          const best = live[0];
          const [ux, uy] = P(uc);
          sv.innerHTML = `<g transform="translate(10 30)">${worldMap(W)}</g>
            ${SITES.map(([, c], i) => { const [x, y] = P(c); return down.has(i) ? `<g transform="translate(${x - 9} ${y - 9}) scale(.82)">${cross()}</g>` : `<g transform="translate(${x} ${y})">${best && best[0] === i ? pin(C.mint) : `<circle r="5.5" fill="${C.sky}" stroke="#fff" stroke-width="2"/>`}</g>`; }).join('')}
            ${best ? (() => { const [bx, by] = P(SITES[best[0]][1]); return flow(`M${ux} ${uy} Q ${(ux + bx) / 2} ${Math.min(uy, by) - 30} ${bx} ${by}`, { color: C.coral, dur: 1.2, dots: 2 }); })() : ''}
            <g transform="translate(${ux} ${uy})"><circle r="7" fill="${C.coral}" stroke="#fff" stroke-width="2.4"/></g>${tx(ux, uy - 12, un, { size: 11, weight: 800 })}
            ${pill(180, 14, `every site: ${ADDR}`, { bg: C.ink, size: 10, anim: 'none' })}
            ${best ? tx(180, 196, `answered by ${SITES[best[0]][0]}`, { size: 12, weight: 800, color: '#0B7A60' }) : tx(180, 196, 'no site left', { size: 12, weight: 800, color: '#B5321E' })}`;
          ro.innerHTML = best ? good(`${un} → ${SITES[best[0]][0]}, about ${(Math.round(best[1] / 50) * 50).toLocaleString('en-US')} km away`) + (down.size ? note(`${down.size} site${down.size > 1 ? 's' : ''} down, same address still works`) : '') : bad('Every site is down: the service is gone');
          el.querySelectorAll('[data-u]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.u === u)));
        });
        el.onclick = (e) => {
          const b = e.target.closest('[data-u]');
          if (b) u = +b.dataset.u;
          else if (e.target.closest('[data-k]')) { const [, uc] = USERS[u]; const live = SITES.map((s, i) => [i, km(uc, s[1])]).filter(([i]) => !down.has(i)).sort((a, c) => a[1] - c[1]); if (live[0]) down.add(live[0][0]); }
          else if (e.target.closest('[data-r]')) down.clear();
          else return;
          paint();
        };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Fact',
      title: 'See which copy you reached',
      body: `<p>ICANN’s root server FAQ shows how: ask a root server for its <b>NSID</b> (name server ID). The answer names the site that replied.</p>
             <p>For K-root (run by RIPE NCC) the site name holds a country code and a city’s airport code. People in different cities get different names back. Try it from yours.</p>`,
      key: 'dig +nsid tells you which anycast copy answered.',
      scene: () => svg(`
        ${at(12, 16, terminal(['$ dig +nsid @k.root-servers.net', [';; status: NOERROR', '#8C95C8'], ['; NSID: ... ("ns1.xx-abc.k.ripe.net")', '#FFD98A'], ['.  518400  IN  NS  a.root-servers.net.', '#DCE2FF']], { w: 336, h: 118, size: 10 }))}
        ${pill(74, 168, 'xx = country', { bg: C.sky, size: 10.5, d: 1.6 })}${pill(196, 168, 'abc = city airport', { bg: C.coral, size: 10.5, d: 1.8 })}${pill(306, 168, 'k = K-root', { bg: C.lilac, size: 10.5, d: 2 })}
        ${at(136, 190, nimbus({ mood: 'wow' }), { s: 1.1, anim: 'float', d: 2.1 })}
      `, { label: 'A terminal running dig plus nsid against K-root; the reply names the site that answered, as a country and city airport code' }),
    },
    {
      tag: 'Big idea',
      title: 'Anycast soaks up floods',
      body: `<p>A [[DDoS|ddos]] from a worldwide [[botnet|botnet]] hits whichever copy is nearest to each bot. So the flood is split into smaller pieces, each landing near where it started.</p>
             <p>RFC 4786 lists this as a benefit, and Cloudflare explains that each of its data centres absorbs a share of the attack. Cloudflare and other [[CDNs|cdn]] use it this way.</p>`,
      key: 'Split a flood into many small streams.',
      scene: () => svg(`
        ${panel(10, 14, 120, 232, { fill: C.coral2, stroke: '#FFC9BE' })}${tx(70, 38, 'unicast', { size: 12.5, weight: 800 })}
        ${[0, 1, 2, 3, 4].map((i) => flow(`M${20 + i * 22} 60 C ${30 + i * 18} 110, 70 120, 70 150`, { color: C.coral, dur: .7, dots: 2, delay: i * .1, r: 3.4, width: 1.6 })).join('')}
        ${at(48, 140, server({ led: C.coral }), { d: .3 })}${at(45, 208, gauge(1), { s: .7, d: .5 })}
        ${panel(140, 14, 210, 232, { fill: '#fff', d: .2 })}${tx(245, 38, 'anycast', { size: 12.5, weight: 800 })}
        ${[[152, 'small'], [218, 'small'], [284, 'small']].map(([x], i) => `${flow(`M${x + 14} 58 L ${x + 22} 132`, { color: C.coral, dur: .9, dots: 1, delay: .4 + i * .15, r: 3.4, width: 1.6 })}${flow(`M${x + 38} 58 L ${x + 26} 132`, { color: C.coral, dur: .9, dots: 1, delay: .6 + i * .15, r: 3.4, width: 1.6 })}${at(x + 4, 134, server({ led: C.mint }), { s: .9, d: .4 + i * .15 })}${at(x, 200, gauge(.3), { s: .68, d: .6 + i * .15 })}`).join('')}
      `, { label: 'Unicast: the whole flood hits one server, gauge in the red. Anycast: the flood splits across three servers, each gauge low' }),
    },
    {
      tag: 'Careful',
      title: 'Routes can change mid-conversation',
      body: `<p>If routing changes, your next packets may reach a <b>different</b> copy that knows nothing about your connection. RFC 4786 warns that this can break long, stateful sessions such as [[TCP|tcp]] connections.</p>
             <p>That is why anycast fits short exchanges best, like DNS questions, and why big operators keep routes stable and plan carefully.</p>`,
      key: 'Short chats love anycast. Long sessions need care.',
      scene: () => svg(`
        ${at(18, 96, laptop(), { s: 1 })}${txt(56, 166, 'long download', { size: 10.5, d: .2 })}
        ${at(268, 30, server({ led: C.mint }), { s: .95, d: .2 })}${txt(290, 106, 'copy A', { size: 10.5, d: .3 })}
        ${at(268, 150, server({ led: C.sun }), { s: .95, d: .3 })}${txt(290, 226, 'copy B', { size: 10.5, d: .4 })}
        ${flow('M98 114 C 160 100, 200 64, 262 62', { color: C.mint, dur: 1.2, dots: 2, delay: .3 })}
        ${flow('M98 124 C 160 140, 200 180, 262 182', { color: C.coral, dur: 1.2, dots: 1, delay: 1.2 })}
        ${pill(170, 132, 'route changed', { bg: C.ink, size: 10, d: 1.1 })}
        ${bubble(176, 196, ['Who are you?'], { w: 90, tail: 'r', d: 1.5, size: 10.5 })}
      `, { label: 'A laptop’s long download starts with copy A; after a route change its packets reach copy B, which does not know the session' }),
    },
    {
      tag: 'Recap',
      title: 'One address, everywhere',
      body: `<ul><li><b>Anycast</b>: the same address is announced from many sites with <b>BGP</b>.</li><li>Each user reaches a nearby copy, by network path.</li><li>DNS root servers and CDNs use it to be <b>fast</b>, <b>resilient</b> and to <b>soak up floods</b>. Take care with long sessions.</li></ul>`,
      scene: () => svg(`${ground()}
        ${at(180, 70, globe(44), { anim: 'fadein' })}
        ${[[60, 150], [158, 168], [256, 150]].map(([x, y], i) => `${at(x, y, server({ led: C.mint }), { d: .2 + i * .15 })}${tag(x + 22, y - 12, ADDR, { d: .4 + i * .15, size: 8.5 })}`).join('')}
        ${at(252, 14, nimbus({ mood: 'happy' }), { s: .9, anim: 'float', d: .8 })}
      `, { label: 'Recap: three servers on the ground, each labelled with the same address' }),
    },
  ],
  quiz: [
    { q: 'What makes an address “anycast”?', options: ['It is encrypted', 'The same address is announced from many places', 'It changes every hour', 'Only one computer may use it'], answer: 1, why: 'RFC 4786: one service address made available in many separate locations.' },
    { q: 'There are 13 root server names. Roughly how many machines answer for them (December 2026)?', options: ['13', 'About 100', 'Over 2,000', 'Exactly 12'], answer: 2, why: 'root-servers.org listed 2,060 instances on 20 December 2026, thanks to anycast.' },
    { q: 'One anycast site goes offline. What happens to its users?', options: ['Routing sends them to another site with the same address', 'They must type a new address', 'The whole service stops', 'Their DNS cache is deleted'], answer: 0, why: 'The site’s route disappears, so routers pick the next best path to the same address.' },
    { q: 'Why can anycast be tricky for a long download?', options: ['Downloads cannot use anycast addresses', 'It is too slow', 'It needs IPv6', 'A route change can send packets to a copy that doesn’t know the session'], answer: 3, why: 'RFC 4786 warns that stateful sessions such as [[TCP|tcp]] can break when the chosen node changes.' },
  ],
  recap: '<b>Anycast</b> puts one address in many places. <b>BGP</b> sends each user to a nearby copy, which makes services like the <b>DNS root</b> and CDNs fast, resilient and hard to flood.',
  sources: [
    { label: 'RFC 4786 (BCP 126): Operation of Anycast Services', url: 'https://www.rfc-editor.org/rfc/rfc4786.html' },
    { label: 'root-servers.org: Root Server Technical Operations (instance count)', url: 'https://root-servers.org/' },
    { label: 'ICANN RSSAC: Root server system FAQ (anycast, dig +nsid)', url: 'https://www.icann.org/resources/pages/rssac-faq-2018-03-05-en' },
    { label: 'IANA: Root Servers (list of the 13 names and operators)', url: 'https://www.iana.org/domains/root/servers' },
    { label: 'Cloudflare blog: A Brief Primer on Anycast', url: 'https://blog.cloudflare.com/a-brief-anycast-primer/' },
  ],
};
