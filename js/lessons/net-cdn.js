import { svg, at, C, server, rack, person, crowd, phone, laptop, office, datacenter, check, cross, clock, flow, pill, txt, bubble, nimbus, ground, worldMap, pin, drawLine, panel } from '../art.js';
import { doc } from '../art2.js';
import { onMap } from '../geo.js';
import { tone, glow } from '../light.js';
import { tx, widget, good, bad, note, code } from '../kit.js';

/** An edge server with a little shelf of cached copies in front of it. items: colours of the copies. */
const edge = (items = [C.sun, C.coral, C.lilac], c = C.mint) => `${server({ led: c })}
  <rect x="-8" y="66" width="60" height="16" rx="6" fill="${tone(c, 30)}" stroke="${c}" stroke-width="1.6"/>
  ${items.map((ic, i) => `<rect x="${-2 + i * 17}" y="58" width="13" height="16" rx="3" fill="${ic}"/>`).join('')}`;

export default {
  id: 'net-cdn',
  title: 'CDNs: copies near you',
  steps: [
    {
      tag: 'Story',
      title: 'One library, very far away',
      body: `<p>Imagine your town has no library. The only one is in another country. Every book you want has to travel all the way to you, and so does everyone else’s.</p>
             <p>A website with a single server is like that. Every visitor’s request crosses the world and back, and that trip takes time, called <b>[[latency]]</b>.</p>`,
      key: 'Distance means waiting.',
      scene: () => svg(`${ground()}
        ${at(10, 168, crowd(5), { s: 1.05 })}
        ${flow('M92 196 C140 120, 180 236, 226 150 S 262 120, 276 168', { color: C.coral, dur: 3, dots: 2, delay: 0.5, width: 3 })}
        ${at(276, 112, office({ accent: C.lilac }), { s: 1, d: 0.2 })}${pill(300, 92, 'the only server', { bg: C.ink, size: 10, d: 0.4 })}
        ${at(100, 14, clock(C.coral), { s: 1.3, d: 0.7 })}${pill(210, 32, 'a long trip, every time', { bg: C.coral, size: 10, d: 0.9 })}
        ${bubble(16, 104, ['still loading…'], { w: 98, d: 1.2, size: 10.5 })}
      `, { label: 'A crowd waits while requests travel a long winding road to one far-away server' }),
    },
    {
      tag: 'Big idea',
      title: 'Branch libraries everywhere',
      body: `<p>A <b>[[CDN|cdn]]</b> (content delivery network) is a group of servers spread over many places. Each keeps copies of your files. The main copy stays on your own server, called the <b>[[origin|origin-server]]</b>.</p>
             <p>When someone visits, DNS sends them to a CDN site close to them, often called a <b>[[PoP|pop]]</b> or [[edge location|edge-location]]. Shorter trip, faster page, and less work for the origin.</p>`,
      key: 'Origin keeps the original. Edges keep copies near people.',
      scene: () => {
        const W = 336, X = 12, Y = 50;
        const P = (c) => { const p = onMap(c, W); return [X + p.x, Y + p.y]; };
        const o = P([39, -77.5]);
        const edges = [[51.5, -0.1], [19.1, 72.9], [1.35, 103.8], [-23.5, -46.6], [-33.9, 151.2], [35.7, 139.7], [6.5, 3.4]].map(P);
        return svg(`
          ${at(X, Y, worldMap(W), { anim: 'fadein' })}
          ${edges.map(([x, y], i) => flow(`M${o[0]} ${o[1]} Q ${(o[0] + x) / 2} ${Math.min(o[1], y) - 40} ${x} ${y}`, { color: C.mint, dur: 2.2, dots: 1, delay: 0.6 + i * 0.12, r: 3.2, width: 1.6 })).join('')}
          ${edges.map(([x, y], i) => at(x, y, pin(C.mint), { s: 0.8, d: 0.4 + i * 0.1 })).join('')}
          ${at(o[0], o[1], pin(C.coral), { s: 1.1, d: 0.2 })}
          ${pill(o[0] - 6, o[1] + 26, 'origin', { bg: C.coral, size: 10.5, d: 0.3 })}
          ${pill(edges[1][0] + 4, edges[1][1] + 24, 'edge copy', { bg: tone(C.mint, -16), size: 10.5, d: 0.9 })}
          ${pill(180, 218, 'one original, copies near people', { bg: C.ink, size: 10.5, d: 1.3 })}
        `, { label: 'A world map: one origin server in the USA sends copies to edge sites in Europe, India, Asia, Africa, South America and Australia' });
      },
    },
    {
      tag: 'Big idea',
      title: 'Hit or miss',
      body: `<p>The edge checks its shelf. If it already has the file, that is a <b>[[cache hit|cache-hit]]</b>: it answers straight away.</p>
             <p>If not, that is a <b>[[cache miss|cache-miss]]</b>. The edge asks the origin, sends the file on, and keeps a copy so the <b>next</b> visitor gets a hit.</p>`,
      key: 'The first visitor waits for the origin. The next ones don’t.',
      scene: () => svg(`
        ${at(14, 34, person({ color: C.coral }), { d: 0 })}${at(14, 168, person({ color: C.sky }), { d: 0.2 })}
        ${pill(48, 102, 'first visitor', { bg: C.ink2, size: 10, d: 0.1 })}${pill(48, 236, 'next visitor', { bg: C.ink2, size: 10, d: 0.3 })}
        ${at(150, 96, edge(), { s: 1, d: 0.1 })}${pill(172, 192, 'edge', { bg: tone(C.mint, -16), size: 10.5, d: 0.2 })}
        ${at(268, 100, datacenter(), { s: 0.62, d: 0.2 })}${pill(308, 160, 'origin', { bg: C.coral, size: 10.5, d: 0.3 })}
        ${flow('M50 58 C100 58, 120 110, 148 118', { color: C.coral, dur: 1.2, dots: 1, delay: 0.5 })}
        ${flow('M200 120 L266 128', { color: C.coral, dur: 0.9, dots: 1, delay: 0.9 })}
        ${pill(232, 52, 'miss: ask origin', { bg: C.coral, size: 10, d: 0.8 })}
        ${flow('M50 192 C96 192, 120 170, 148 154', { color: C.mint, dur: 0.8, dots: 2, delay: 1.1 })}
        ${pill(104, 212, 'hit!', { bg: C.mint, size: 10.5, d: 1.3 })}${at(120, 160, check(), { s: 0.8, d: 1.4 })}
      `, { label: 'The first visitor misses and the edge fetches from the origin; the next visitor gets a fast hit from the edge' }),
    },
    {
      tag: 'Try it',
      title: 'Run an edge server',
      body: `<p>The origin says the photo may be kept for <b>24 hours</b> and the news page for <b>1 hour</b>. Send requests, let time pass, or <b>purge</b> a copy (delete it early, for example after you change the file).</p>
             <p>Watch how many requests the origin has to answer.</p>`,
      key: 'More hits means a faster site and a quieter origin.',
      mount(el) {
        const ttl = { photo: 24, news: 1 }, name = { photo: 'photo.jpg', news: 'news.html' }, col = { photo: C.sun, news: C.lilac };
        const st = { t: 0, exp: {}, hits: 0, total: 0, last: null };
        const paint = widget(el, {
          view: '0 0 360 200', label: 'An edge server with a shelf of cached files, a visitor and the origin',
          controls: `<div class="w-row"><button class="w-pill" data-a="photo">Ask for photo</button><button class="w-pill" data-a="news">Ask for news</button></div>
                     <div class="w-row"><button class="w-pill" data-a="wait">Wait 1 hour</button><button class="w-pill" data-a="purge">Purge photo</button></div>`,
        }, (sv, ro) => {
          const fresh = (k) => st.exp[k] != null && st.exp[k] > st.t;
          const l = st.last;
          sv.innerHTML = `<g transform="translate(14 64)">${person({ color: C.sky })}</g>
            <g transform="translate(140 50)">${server({ led: C.mint })}</g>${tx(162, 128, 'edge', { size: 11, weight: 800, color: '#0B7A60' })}
            <g transform="translate(272 70) scale(.6)">${datacenter()}</g>${tx(311, 128, 'origin', { size: 11, weight: 800, color: '#B5321E' })}
            ${l && l.kind === 'hit' ? flow('M50 90 L136 84', { color: C.mint, dur: 0.6, dots: 2 }) : ''}
            ${l && l.kind === 'miss' ? `${flow('M50 90 L136 84', { color: C.coral, dur: 0.9, dots: 1 })}${flow('M188 84 L270 92', { color: C.coral, dur: 0.9, dots: 1, delay: 0.3 })}` : ''}
            <rect x="40" y="142" width="280" height="50" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>
            ${tx(54, 160, 'shelf', { size: 10.5, anchor: 'start', color: C.muted })}
            ${['photo', 'news'].map((k, i) => {
              const x = 54 + i * 132, on = fresh(k), left = on ? st.exp[k] - st.t : 0, frac = on ? left / ttl[k] : 0;
              return `<rect x="${x}" y="166" width="16" height="18" rx="4" fill="${on ? col[k] : '#E3E7F6'}" ${on ? '' : 'stroke="#C3CAEA" stroke-dasharray="3 3"'}/>
                ${tx(x + 22, 175, name[k], { size: 10.5, anchor: 'start', color: on ? C.ink : C.muted })}
                <rect x="${x + 22}" y="179" width="92" height="5" rx="2.5" fill="#E3E7F6"/><rect x="${x + 22}" y="179" width="${Math.max(0, 92 * frac).toFixed(1)}" height="5" rx="2.5" fill="${on ? C.mint : '#E3E7F6'}"/>
                ${tx(x + 114, 160, on ? `${left} h left` : 'empty', { size: 10.5, anchor: 'end', color: on ? '#0B7A60' : C.muted })}`;
            }).join('')}
            ${tx(180, 22, `Time: ${st.t} h   ·   ${st.total} requests   ·   ${st.total - st.hits} reached origin`, { size: 11, color: C.ink2 })}`;
          const pct = st.total ? Math.round((st.hits / st.total) * 100) : 0;
          ro.innerHTML = !l ? note('Send a request to start.')
            : l.kind === 'hit' ? good(`Hit: ${name[l.k]} came from the edge. Hit rate ${pct}%.`)
            : l.kind === 'miss' ? bad(`Miss: ${name[l.k]} fetched from the origin, now copied. Hit rate ${pct}%.`)
            : note(l.msg);
        });
        el.onclick = (e) => {
          const b = e.target.closest('[data-a]'); if (!b) return;
          const a = b.dataset.a;
          if (a === 'wait') { st.t += 1; st.last = { kind: 'info', msg: `One hour later. ${st.exp.news != null && st.exp.news <= st.t ? 'The news copy has expired.' : 'Copies age.'}` }; }
          else if (a === 'purge') { delete st.exp.photo; st.last = { kind: 'info', msg: 'Photo purged. The next request must go to the origin.' }; }
          else {
            st.total++;
            if (st.exp[a] != null && st.exp[a] > st.t) { st.hits++; st.last = { kind: 'hit', k: a }; }
            else { st.exp[a] = st.t + ttl[a]; st.last = { kind: 'miss', k: a }; }
          }
          paint();
        };
      },
    },
    {
      tag: 'Fact',
      title: 'The origin sets the rules',
      body: `<p>The origin says how long a copy may be kept with the <b>[[Cache-Control|cache-control]]</b> header. <code>max-age=604800</code> means fresh for 604,800 seconds: one week.</p>
             <p>A cache adds an <code>Age</code> header saying how old its copy is. After that the copy is <b>stale</b>: the cache checks with the origin, which may reply <code>304 Not Modified</code>. See headers with <code>curl -I https://example.com</code>.</p>`,
      key: 'max-age says how long a copy stays fresh.',
      scene: () => svg(`
        ${code(14, 18, 332, [['$ curl -I https://cdn.example/photo.jpg', '#5BE3B5'], 'HTTP/2 200', ['cache-control: max-age=604800', '#FFD98A'], ['age: 86400', '#A9BEFF']], { size: 11 })}
        <g class="fadein" style="--d:.6s"><rect x="30" y="160" width="300" height="14" rx="7" fill="#E3E7F6"/>
        <rect x="30" y="160" width="300" height="14" rx="7" fill="${C.mint}" class="grow-x" style="--d:.8s;transform-origin:30px 0"/>
        <rect x="30" y="160" width="43" height="14" rx="7" fill="${tone(C.mint, -14)}"/>
        <circle cx="73" cy="167" r="9" fill="#fff" stroke="${C.ink}" stroke-width="2.4"/></g>
        ${pill(73, 196, 'Age: 1 day', { bg: C.sky, size: 10.5, d: 1 })}${pill(286, 196, 'stale after 7 days', { bg: C.coral, size: 10.5, d: 1.1 })}
        ${txt(180, 236, 'fresh for one week, then check again', { size: 11, color: C.ink2, d: 1.3 })}
      `, { label: 'curl on an example photo shows Cache-Control max-age of one week and Age of one day; a bar shows the copy is one day into its fresh week' }),
    },
    {
      tag: 'Careful',
      title: 'Never share a private page',
      body: `<p>A CDN is a <b>shared</b> cache: one copy serves many people. If your “My account” page is cached there, the next visitor could see someone else’s details.</p>
             <p>Pages made for one person should say <code>Cache-Control: private</code> (only the person’s own browser may keep it) or <code>no-store</code> (nobody keeps it).</p>`,
      key: 'Personal pages must be marked private or no-store.',
      scene: () => svg(`
        ${at(22, 60, person({ color: C.lilac }), { s: 1.2 })}${pill(40, 136, 'Asha', { bg: C.lilac, size: 10.5, d: 0.1 })}
        ${at(298, 60, person({ color: C.sun }), { s: 1.2, d: 0.2 })}${pill(316, 136, 'Ravi', { bg: tone(C.sun, -16), size: 10.5, d: 0.3 })}
        ${at(158, 50, server({ led: C.coral }), { s: 1, d: 0.1 })}${pill(180, 34, 'shared edge', { bg: C.ink2, size: 10, d: 0.2 })}
        ${flow('M66 92 L152 82', { color: C.lilac, dur: 1, dots: 1, delay: 0.5 })}
        ${flow('M208 82 L292 92', { color: C.coral, dur: 1, dots: 1, delay: 1 })}
        ${at(222, 96, doc({ accent: C.lilac, lines: 3 }), { s: 0.8, d: 1.1 })}${pill(232, 152, 'Asha’s page', { bg: C.lilac, size: 10, d: 1.2 })}${at(276, 30, cross(), { d: 1.4 })}
        ${code(30, 168, 300, [['Cache-Control: private', '#5BE3B5'], ['Cache-Control: no-store', '#5BE3B5']], { size: 11, d: 1.3 })}
      `, { label: 'A shared edge server wrongly hands Asha’s account page to Ravi; the fix is Cache-Control private or no-store' }),
    },
    {
      tag: 'Fact',
      title: 'Caches behind caches',
      body: `<p>Big CDNs add a middle layer. In Amazon CloudFront, many edge sites share a larger <b>regional edge cache</b>. A miss at the edge asks the regional cache first, and only then the origin.</p>
             <p>Some requests skip the copies: sending a form (<code>POST</code>) or a page built fresh for each request goes to the origin.</p>`,
      key: 'Layers of caches protect the origin.',
      scene: () => svg(`
        <g transform="translate(0 8)">
        ${[30, 112, 194, 276].map((x, i) => at(x + 10, 10, phone(), { s: 0.7, d: i * 0.08 })).join('')}
        ${[40, 140, 240].map((x, i) => `${at(x + 26, 72, server({ led: C.mint }), { s: 0.62, d: 0.3 + i * 0.1 })}`).join('')}
        ${[[51, 66], [133, 76], [215, 176], [297, 276]].map(([a, b], i) => flow(`M${a} 54 L${b + 14} 72`, { color: C.sky, dur: 0.8, dots: 1, delay: 0.5 + i * 0.1, r: 3 })).join('')}
        ${pill(330, 98, 'edges', { bg: tone(C.mint, -16), size: 10, d: 0.5 })}
        ${[80, 180, 280].map((x, i) => flow(`M${x} 114 L180 ${150}`, { color: C.mint, dur: 0.9, dots: 1, delay: 0.9 + i * 0.1, r: 3 })).join('')}
        <g class="pop" style="--d:.8s"><rect x="128" y="146" width="104" height="34" rx="12" fill="${C.lilac}"/></g>${txt(180, 168, 'regional cache', { size: 11, color: '#fff', d: 0.9 })}
        ${flow('M180 182 L180 206', { color: C.coral, dur: 0.7, dots: 1, delay: 1.3, r: 3 })}
        ${pill(180, 222, 'origin', { bg: C.coral, size: 11, d: 1.2 })}
        ${flow('M30 56 C4 130, 40 222, 150 222', { color: C.coral, dur: 1.6, dots: 1, delay: 1.4, r: 3 })}${pill(46, 150, 'POST', { bg: C.coral, size: 10, d: 1.4 })}
        </g>
      `, { label: 'Phones reach three edge servers, which share one regional cache, which asks the origin only when needed' }),
    },
    {
      tag: 'Recap',
      title: 'Copies near you',
      body: `<ul><li>A <b>CDN</b> keeps copies of files close to people.</li><li><b>Hit</b>: answered from the copy. <b>Miss</b>: fetched from the <b>origin</b> and kept.</li><li><b>Cache-Control</b> says how long copies stay fresh.</li><li>Mark personal pages <b>private</b> or <b>no-store</b>.</li></ul>`,
      scene: () => svg(`${ground()}
        ${at(26, 150, laptop(), { s: 0.95 })}${at(270, 146, phone(), { s: 1.1, d: 0.2 })}
        ${at(158, 118, edge([C.sun, C.lilac, C.coral]), { s: 1.05, d: 0.3 })}
        ${flow('M100 170 L152 168', { color: C.mint, dur: 0.7, dots: 2, delay: 0.7 })}${flow('M264 172 L212 168', { color: C.mint, dur: 0.7, dots: 2, delay: 0.9 })}
        ${at(144, 14, nimbus({ mood: 'wink' }), { s: 1, anim: 'float', d: 0.8 })}
      `, { label: 'Recap: a laptop and a phone both get fast copies from a nearby edge server' }),
    },
  ],
  quiz: [
    { q: 'The first visitor today asks an edge for a photo it does not have. What happens?', options: ['The visitor gets an error', 'The edge fetches it from the origin, sends it on and keeps a copy', 'The edge makes up a photo', 'The visitor is sent to another country'], answer: 1, why: 'That is a [[cache miss|cache-miss]]. The copy it keeps turns the next request into a hit.' },
    { q: 'A response says “Cache-Control: max-age=3600”. How long is a copy fresh?', options: ['One hour', 'One day', 'One week', 'Forever'], answer: 0, why: 'max-age counts seconds: 3,600 seconds is one hour.' },
    { q: 'You fixed a typo in a file the CDN caches for a week. Visitors still see the old one. What helps?', options: ['Restart your laptop', 'Wait for DNS', 'Purge (invalidate) the file at the CDN', 'Make the file bigger'], answer: 2, why: 'Purging removes the old copies early, so the next request fetches the new file from the origin.' },
    { q: 'Which response should a CDN never share between visitors?', options: ['The site logo', 'A public news article', 'A style sheet', 'A user’s account page'], answer: 3, why: 'Personal pages should be sent with <code>private</code> or <code>no-store</code>, so shared caches don’t keep them.' },
  ],
  recap: 'A <b>CDN</b> keeps copies near people. A <b>hit</b> is served from the copy; a <b>miss</b> goes to the <b>origin</b>. <b>Cache-Control</b> sets how long copies stay fresh, and personal pages must be <b>private</b>.',
  sources: [
    { label: 'MDN: CDN (glossary)', url: 'https://developer.mozilla.org/en-US/docs/Glossary/CDN' },
    { label: 'MDN: HTTP caching', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching' },
    { label: 'AWS Docs: How CloudFront delivers content', url: 'https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/HowCloudFrontWorks.html' },
  ],
};
