import { svg, at, C, server, phone, laptop, person, check, cross, globe, flow, pill, txt, bubble, nimbus, ground, drawLine } from '../art.js';
import { router, robot, token, tokenW, stat, doc } from '../art2.js';
import { card, area, tx, widget, good, note } from '../kit.js';

// ---- local pieces (flat fills; light.js shades them) ----
/** Open phone book, ~92 x 62. */
const book = (c = C.coral) => `<ellipse cx="46" cy="64" rx="50" ry="6" fill="#1B1F5B" opacity=".12"/>
  <rect x="-2" y="6" width="96" height="56" rx="9" fill="${c}"/>
  <path d="M4 8 Q24 0 46 9 V58 Q24 50 4 56z" fill="#FFFFFF"/><path d="M88 8 Q68 0 46 9 V58 Q68 50 88 56z" fill="#F3F6FF"/>
  <path d="M46 9 V58" stroke="#CBD3F1" stroke-width="1.4"/>
  ${[0, 1, 2, 3, 4].map((i) => `<rect x="11" y="${15 + i * 8}" width="${i % 2 ? 18 : 26}" height="3" rx="1.5" fill="${i === 1 ? c : '#C6CDEA'}"/><rect x="54" y="${15 + i * 8}" width="${i % 2 ? 26 : 20}" height="3" rx="1.5" fill="${i === 3 ? C.sky : '#C6CDEA'}"/>`).join('')}`;

/** A name broken into coloured parts, left to right. */
const nameChips = (x, y, parts, { size = 15, d = 0 } = {}) => {
  let cx = x;
  return parts.map(([t, c], i) => {
    const out = c ? token(cx, y, t, { color: c, size, d: d + i * 0.15 }) : txt(cx + 5, y + size + 5, t, { size: size + 4, color: C.ink, weight: 800, d: d + i * 0.15 });
    cx += c ? tokenW(t, size) + 4 : 14;
    return out;
  }).join('');
};

const IP = '203.0.113.10';

export default {
  id: 'net-dns',
  title: 'DNS: the phone book',
  steps: [
    {
      tag: 'Story',
      title: 'Names for us, numbers for machines',
      body: `<p>You call a friend by tapping their <b>name</b>, but the phone really dials a <b>number</b>. Your contacts list turns one into the other.</p>
             <p>The internet works the same way. Computers find each other by <b>[[IP address|ip-address]]</b> (a number). People prefer names like <code>example.com</code>. <b>[[DNS|dns]]</b>, the Domain Name System, is the phone book that turns the name into the number.</p>`,
      key: 'DNS turns a name you can remember into an address a computer can use.',
      scene: () => svg(`${ground()}
        ${at(22, 152, person({ color: C.sky }), { s: 1.5 })}
        ${bubble(10, 86, ['example.com?'], { w: 104, size: 12, d: .3 })}
        ${flow('M76 192 C 96 192, 104 178, 122 176', { color: C.sky, dur: 1, dots: 1, delay: .5 })}
        ${at(128, 138, book(), { s: 1.12, d: .2 })}${pill(180, 122, 'DNS', { bg: C.coral, size: 12, d: .4 })}
        ${flow('M236 176 C 254 176, 262 192, 282 192', { color: C.mint, dur: 1, dots: 1, delay: 1 })}
        ${at(288, 150, server({ led: C.mint }), { s: 1.15, d: .6 })}
        ${pill(298, 124, IP, { bg: C.mint, size: 10.5, d: 1.1 })}
        ${at(150, 20, nimbus(), { s: .95, anim: 'float', d: .8 })}
      `, { label: 'A person asks for example.com; the DNS phone book gives back the server’s number' }),
    },
    {
      tag: 'Big idea',
      title: 'A name is read right to left',
      body: `<p>A <b>[[domain name|domain-name]]</b> is a path down a family tree, written backwards.</p>
             <ul><li><b>com</b> is the <b>[[top-level domain|tld]]</b>. Others are <b>org</b>, <b>in</b> or <b>uk</b>.</li>
             <li><b>example</b> is the name someone registered under com.</li>
             <li><b>www</b> is a <b>subdomain</b> the owner made.</li></ul>
             <p>Above them all sits the <b>root</b>, the top of the tree.</p>`,
      key: 'www.example.com = www, inside example, inside com, under the root.',
      scene: () => {
        const node = (x, y, t, c, d, size = 11) => pill(x, y, t, { bg: c, size, d });
        return svg(`
          ${nameChips(92, 14, [['www', C.lilac], ['.', null], ['example', C.sky], ['.', null], ['com', C.coral]], { size: 15, d: .1 })}
          ${drawLine('M180 96 L 110 140', { color: '#B5BEE3', d: .5, len: 120 })}${drawLine('M180 96 L 180 140', { color: C.coral, d: .5, len: 60 })}${drawLine('M180 96 L 250 140', { color: '#B5BEE3', d: .5, len: 120 })}
          ${drawLine('M180 140 L 180 184', { color: C.sky, d: .9, len: 60 })}${drawLine('M180 184 L 180 226', { color: C.lilac, d: 1.2, len: 60 })}
          ${node(180, 94, 'root', C.ink, .3)}
          ${node(110, 140, 'org', C.muted, .6)}${node(180, 140, 'com', C.coral, .6, 12)}${node(250, 140, 'in', C.muted, .6)}
          ${node(180, 184, 'example', C.sky, 1, 12)}${node(180, 228, 'www', C.lilac, 1.3, 12)}
          ${txt(16, 98, 'top of the tree', { size: 10, anchor: 'start', color: C.muted, d: .4 })}
          ${txt(220, 188, 'registered name', { size: 10, anchor: 'start', color: C.muted, d: 1.1 })}
          ${txt(212, 232, 'subdomain', { size: 10, anchor: 'start', color: C.muted, d: 1.4 })}
          ${txt(272, 144, 'top-level', { size: 10, anchor: 'start', color: C.muted, d: .7 })}
          ${txt(180, 70, 'read it right to left', { size: 10.5, color: C.ink2, d: .3 })}
        `, { label: 'The name www.example.com shown as a tree: root, then com, then example, then www' });
      },
    },
    {
      tag: 'Big idea',
      title: 'Your helper: the resolver',
      body: `<p>Your phone doesn’t search the whole tree itself. It asks a <b>[[resolver|dns-resolver]]</b>: a server that does the searching for you and remembers the answers.</p>
             <p>Your home router usually hands your devices the resolver of your internet provider. You can also pick a public one.</p>`,
      key: 'Devices ask one resolver. The resolver does the legwork.',
      scene: () => svg(`
        ${at(18, 46, laptop(), { s: .95, d: .1 })}${at(40, 150, phone(), { s: 1.1, d: .2 })}
        ${flow('M92 76 C 112 80, 114 112, 128 118', { color: C.sky, dur: 1, dots: 1, delay: .5 })}
        ${flow('M80 178 C 104 176, 112 150, 128 142', { color: C.lilac, dur: 1, dots: 1, delay: .7 })}
        ${at(130, 104, router(), { s: .95, d: .3 })}${txt(160, 162, 'home router', { size: 10, color: C.muted, d: .4 })}
        ${flow('M196 128 L 236 128', { color: C.ink2, dur: .8, dots: 1, delay: 1 })}
        ${area(232, 38, 118, 182, 'RESOLVER', { color: C.lilac, fill: C.lilac2, d: .4 })}
        ${at(266, 84, robot({ mood: 'think' }), { s: 1.05, d: .6 })}
        ${at(274, 158, doc({ accent: C.lilac, lines: 3 }), { s: .62, d: .9 })}${txt(291, 206, 'keeps answers', { size: 10, color: C.ink2, d: 1 })}
        ${pill(290, 22, 'ISP or public', { bg: C.lilac, size: 10, d: .8 })}
      `, { label: 'A laptop and a phone send their questions through the home router to one resolver, which keeps the answers' }),
    },
    {
      tag: 'Try it',
      title: 'Follow one lookup',
      body: `<p>Nobody has the whole phone book. The resolver asks three kinds of <b>[[name servers|authoritative-server]]</b>, each one pointing a step further down the tree.</p>
             <p>Tap <b>Next</b> to follow the search for <code>www.example.com</code>. Then tap <b>Ask again</b>.</p>`,
      key: 'Root → com → example.com. Each one points to the next.',
      mount(el) {
        let st = 0;
        const S = [
          { txt: 'Tap Next to start the lookup' },
          { from: 'p', to: 'r', say: 'Where is www.example.com?', txt: 'Your phone asks its resolver' },
          { to: 0, say: 'Ask the .com servers', txt: 'The root servers don’t know, but point to com' },
          { to: 1, say: 'Ask example.com’s servers', txt: 'The com servers point to example.com’s servers' },
          { to: 2, say: `It’s ${IP}`, txt: 'example.com’s own servers know the answer' },
          { from: 'r', to: 'p', say: `${IP} (copy kept)`, txt: 'The resolver answers and keeps a copy', done: true },
          { from: 'p', to: 'r', say: `${IP} (from copy)`, txt: 'Second time: answered from the copy, no trip needed', fast: true },
        ];
        const SV = [{ y: 10, n: 'root', c: C.ink }, { y: 80, n: '.com', c: C.coral }, { y: 150, n: 'example.com', c: C.sky }];
        const paint = widget(el, {
          view: '0 0 360 230', label: 'A step-by-step DNS lookup: phone, resolver, root, com and example.com servers',
          controls: '<div class="w-row"><button class="w-pill" data-a="next">Next ›</button><button class="w-pill" data-a="again">Ask again</button><button class="w-pill" data-a="reset">Start over</button></div>',
        }, (sv, ro) => {
          const s = S[st];
          const ry = 148, rx = 150;
          const path = (i) => `M${rx + 46} ${ry} C 236 ${ry}, 248 ${SV[i].y + 34}, 282 ${SV[i].y + 34}`;
          const back = (i) => `M282 ${SV[i].y + 34} C 248 ${SV[i].y + 34}, 236 ${ry}, ${rx + 46} ${ry}`;
          let lines = SV.map((_, i) => `<path d="${path(i)}" fill="none" stroke="#C3CBEA" stroke-width="2" stroke-dasharray="4 5"/>`).join('');
          lines += `<path d="M58 ${ry} H${rx - 4}" fill="none" stroke="#C3CBEA" stroke-width="2" stroke-dasharray="4 5"/>`;
          let act = '';
          if (typeof s.to === 'number') act = flow(path(s.to), { color: C.sky, dur: 1, dots: 1 }) + flow(back(s.to), { color: C.mint, dur: 1, dots: 1, delay: .5 });
          if (s.from === 'p') act = flow(`M58 ${ry} H${rx - 4}`, { color: C.sky, dur: s.fast ? .5 : .9, dots: 1 });
          if (s.from === 'r') act = flow(`M${rx - 4} ${ry} H58`, { color: C.mint, dur: .9, dots: 1 });
          const lit = (i) => s.to === i;
          sv.innerHTML = `${lines}${act}
            <g transform="translate(18 116) scale(1.15)">${phone()}</g>
            <g transform="translate(${rx} 114) scale(.95)">${robot({ mood: st === 5 || st === 6 ? 'happy' : 'think' })}</g>${tx(rx + 23, 186, 'resolver', { size: 10.5, color: C.ink2 })}
            ${st >= 5 ? `<g transform="translate(${rx + 36} 102)"><rect width="56" height="20" rx="7" fill="${C.sun2}" stroke="${C.sun}" stroke-width="1.4"/>${tx(28, 14, 'copy', { size: 10.5, color: '#8A5A00' })}</g>` : ''}
            ${SV.map((v, i) => `<g opacity="${lit(i) || st === 0 ? 1 : .55}"><g transform="translate(288 ${v.y}) scale(.8)">${server({ led: lit(i) ? C.mint : C.sky })}</g>
              <rect x="${280 - v.n.length * 6.2 - 16}" y="${v.y + 4}" width="${v.n.length * 6.2 + 14}" height="18" rx="9" fill="${v.c}"/>${tx(280 - v.n.length * 3.1 - 9, v.y + 17, v.n, { size: 10.5, color: '#fff' })}</g>`).join('')}
            ${s.say ? `<g transform="translate(14 14)"><rect width="${Math.min(244, s.say.length * 7 + 26)}" height="34" rx="12" fill="#fff" stroke="#CDD7F6" stroke-width="1.4"/>${tx(13, 22, s.say, { size: 12, anchor: 'start' })}</g>` : ''}
            ${tx(16, 220, st === 6 ? 'second lookup' : st ? `step ${st} of 5` : '', { size: 10.5, anchor: 'start', color: C.muted })}`;
          ro.innerHTML = st === 6 ? good(s.txt) : st === 5 ? good(s.txt) : note(s.txt);
          el.querySelector('[data-a="next"]').disabled = st >= 5;
          el.querySelector('[data-a="again"]').disabled = st < 5;
        });
        el.onclick = (e) => {
          const b = e.target.closest('[data-a]'); if (!b) return;
          const a = b.dataset.a;
          if (a === 'next' && st < 5) st++;
          if (a === 'again' && st >= 5) st = 6;
          if (a === 'reset') st = 0;
          paint();
        };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Fact',
      title: '13 names, thousands of machines',
      body: `<p>Every lookup can start at the <b>[[root servers|root-server]]</b>. There are <b>13</b> of them by name, <code>a.root-servers.net</code> to <code>m.root-servers.net</code>, run by <b>12</b> independent organisations.</p>
             <p>Each name is copied to many machines around the world. As of December 2026 there are about <b>2,060</b> of these copies, so the root is never far away.</p>`,
      key: '13 root names, 12 operators, over 2,000 copies worldwide (December 2026).',
      scene: () => {
        const L = 'ABCDEFGHIJKLM'.split('');
        return svg(`
          ${at(180, 94, globe(34), { anim: 'fadein' })}
          ${L.map((l, i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / 13, x = 180 + Math.cos(a) * 74, y = 94 + Math.sin(a) * 70; return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><g class="pop" style="--d:${(.2 + i * .06).toFixed(2)}s"><circle r="12" fill="${[C.sky, C.coral, C.mint, C.lilac][i % 4]}" stroke="#fff" stroke-width="2"/>${tx(0, 4.5, l, { size: 12, color: '#fff', weight: 800 })}</g></g>`; }).join('')}
          ${stat(18, 188, '13', 'root names', { color: C.sky, d: 1, w: 102 })}${stat(129, 188, '12', 'organisations', { color: C.coral, d: 1.15, w: 102 })}${stat(240, 188, '2,060', 'copies (Dec 2026)', { color: C.mint, d: 1.3, w: 102 })}
        `, { label: 'Thirteen root server letters, A to M, around a globe; 12 organisations run about 2,060 copies' });
      },
    },
    {
      tag: 'Big idea',
      title: 'Copies save the trip',
      body: `<p>Every DNS answer comes with a <b>[[TTL|ttl]]</b> (time to live): how long it may be kept. Your browser, your device and the resolver all keep a <b>[[copy|cache]]</b> until the TTL runs out.</p>
             <p>So most lookups never travel to the root at all. They are answered from a copy close by, which is much faster.</p>`,
      key: 'Answers are kept until their TTL runs out.',
      scene: () => svg(`
        ${at(20, 120, phone(), { s: 1.3 })}
        ${flow('M70 156 L 116 156', { color: C.mint, dur: .6, dots: 2, delay: .3 })}
        ${at(118, 116, robot(), { s: 1.05 , d: .2 })}
        ${card(96, 22, 156, 64, { title: 'example.com', lines: [IP, 'keep for: 1 hour'], fill: C.sun2, d: .5, size: 12.5 })}
        <path d="M150 86 L 144 112" stroke="${C.sun}" stroke-width="2" stroke-dasharray="3 4"/>
        <g opacity=".42">${[30, 102, 174].map((y, i) => at(296, y, server(), { s: .72, d: .6 + i * .1 })).join('')}</g>
        ${drawLine('M176 158 C 230 158, 250 96, 290 70', { color: '#C3CBEA', d: .8, len: 200 })}
        ${at(226, 112, cross(), { d: 1.2 })}
        ${pill(258, 232, 'long trip skipped', { bg: C.muted, size: 10, d: 1.3 })}
        ${pill(92, 232, 'answered nearby', { bg: C.mint, size: 10, d: .9 })}
      `, { label: 'The resolver answers from a saved copy that is kept for one hour, so the trip to the far servers is skipped' }),
    },
    {
      tag: 'Careful',
      title: 'When DNS fails, the web looks broken',
      body: `<p>If your resolver stops answering, websites won’t open, even though the sites and your connection are fine. The browser says it <b>can’t find the server</b>.</p>
             <p>Also: when a site moves to a new address, old copies can linger until their TTL runs out. You can ask DNS yourself with <code>nslookup example.com</code> on Windows, macOS or Linux.</p>`,
      key: 'No answer from DNS means no website, even when the site is up.',
      scene: () => svg(`${ground()}
        ${at(26, 150, phone({ screen: C.coral2 }), { s: 1.35 })}
        ${bubble(10, 80, ['can’t find', 'the server'], { w: 96, size: 11.5, d: .5 })}
        ${flow('M76 196 C 100 196, 110 180, 130 178', { color: C.coral, dur: 1, dots: 1, delay: .3 })}
        ${at(134, 140, robot({ mood: 'oops' }), { s: 1.2, d: .2 })}${at(176, 128, cross(), { d: .8 })}
        ${pill(162, 118, 'no answer', { bg: C.coral, size: 10.5, d: .9 })}
        <path d="M200 182 H272" stroke="#C3CBEA" stroke-width="2.4" stroke-dasharray="5 6"/>
        ${at(280, 150, server({ led: C.mint }), { s: 1.15, d: .4 })}${at(318, 140, check(), { d: 1 })}
        ${pill(308, 120, 'site is fine', { bg: C.mint, size: 10.5, d: 1.1 })}
        ${at(150, 20, nimbus({ mood: 'worried' }), { s: .85, anim: 'float', d: .6 })}
      `, { label: 'A phone shows “can’t find the server” because the resolver gives no answer, while the website’s server is fine' }),
    },
    {
      tag: 'Recap',
      title: 'The internet’s phone book',
      body: `<ul><li><b>DNS</b> turns names into IP addresses.</li><li>Names are read right to left: root, <b>top-level domain</b>, name, subdomain.</li><li>A <b>resolver</b> asks root, then com, then the site’s own servers.</li><li>Answers are kept as copies until their <b>TTL</b> runs out.</li></ul>`,
      scene: () => svg(`${ground()}
        ${at(132, 128, book(C.coral), { s: 1.05 })}
        ${nameChips(16, 64, [['example', C.sky], ['.', null], ['com', C.coral]], { size: 12, d: .3 })}
        ${flow('M70 98 C 90 120, 110 140, 130 156', { color: C.sky, dur: 1, dots: 1, delay: .5 })}
        ${flow('M232 156 C 254 140, 270 120, 290 104', { color: C.mint, dur: 1, dots: 1, delay: 1 })}
        ${pill(296, 80, IP, { bg: C.mint, size: 10.5, d: 1.1 })}
        ${at(144, 18, nimbus({ mood: 'wink' }), { s: .95, anim: 'float', d: .8 })}
      `, { label: 'Recap: the name example.com goes into the DNS phone book and comes out as an IP address' }),
    },
  ],
  quiz: [
    { q: 'Why do we need DNS at all?', options: ['To make the internet faster', 'Computers connect by IP address, but people remember names', 'To encrypt websites', 'To stop viruses'], answer: 1, why: 'DNS turns a name like example.com into the [[IP address|ip-address]] a computer needs.' },
    { q: 'In www.shop.example.org, which part is the top-level domain?', options: ['www', 'shop', 'example', 'org'], answer: 3, why: 'Names are read right to left. The rightmost part is the [[top-level domain|tld]].' },
    { q: 'You visited a site a minute ago. You open it again. What usually happens with DNS?', options: ['The answer comes from a saved copy', 'The resolver asks the root servers again', 'The browser asks you for the IP address', 'Nothing: DNS is only used once a year'], answer: 0, why: 'Answers are [[cached|cache]] until their [[TTL|ttl]] runs out, so a repeat visit is answered nearby.' },
    { q: 'Every website says “can’t find the server”. Your Wi-Fi is connected, and the same sites open fine on a friend’s phone. What is the likely problem?', options: ['Every website is down', 'Your screen is broken', 'Your DNS resolver is not answering', 'Your IP address is too long'], answer: 2, why: 'Without a DNS answer the browser has no address to connect to, even though the sites themselves are up.' },
  ],
  recap: '<b>DNS</b> is the internet’s phone book. A <b>resolver</b> walks the tree (root, top-level domain, the site’s own servers) and keeps copies until their <b>TTL</b> runs out.',
  sources: [
    { label: 'MDN: What is a domain name? (structure and how a DNS request works)', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name' },
    { label: 'RFC 9499: DNS Terminology (resolver, authoritative server, TLD, TTL)', url: 'https://www.rfc-editor.org/rfc/rfc9499.html' },
    { label: 'IANA: Root Servers (the 13 named root servers)', url: 'https://www.iana.org/domains/root/servers' },
    { label: 'root-servers.org: Root Server Technical Operations (12 operators, instance count)', url: 'https://root-servers.org/' },
    { label: 'RFC 5737: IPv4 address blocks reserved for documentation (203.0.113.0/24)', url: 'https://www.rfc-editor.org/rfc/rfc5737.html' },
  ],
};
