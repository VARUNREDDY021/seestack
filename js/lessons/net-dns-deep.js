import { svg, at, C, server, laptop, phone, person, check, cross, lock, flow, pill, txt, bubble, nimbus, ground, worldMap, pin, office } from '../art.js';
import { onMap } from '../geo.js';
import { robot, doc } from '../art2.js';
import { tx, widget, good, bad, note } from '../kit.js';
import { eye } from '../icons.js';

const MONO = 'font-family="ui-monospace, Menlo, monospace"';
const mono = (x, y, s, { size = 11, color = C.ink, anchor = 'middle' } = {}) => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="700" fill="${color}" ${MONO}>${s}</text>`;

// A library desk with a little sign.
const deskSign = (c, label) => `<rect x="0" y="22" width="84" height="30" rx="7" fill="${c}"/><rect x="-4" y="16" width="92" height="9" rx="4.5" fill="${C.ink2}"/><rect x="${42 - (label.length * 3.4 + 9)}" y="0" width="${label.length * 6.8 + 18}" height="17" rx="5" fill="#fff" stroke="${c}" stroke-width="1.6"/>${tx(42, 12.5, label, { size: 9.5, color: C.ink, weight: 800 })}<path d="M10 34 h24 M10 42 h16" stroke="#fff" stroke-opacity=".7" stroke-width="2.4" stroke-linecap="round"/>`;

// Tree node.
const node = (x, y, label, on, d) => `<g class="pop" style="--d:${d}s"><rect x="${x - 34}" y="${y - 13}" width="68" height="26" rx="13" fill="${on ? C.sky : '#fff'}" stroke="${on ? C.sky : '#D5DCF7'}" stroke-width="1.6"/>${tx(x, y + 4, label, { size: 11, color: on ? '#fff' : C.muted, weight: 800 })}</g>`;

export default {
  id: 'net-dns-deep',
  title: 'DNS in depth',
  steps: [
    {
      tag: 'Story',
      title: 'The librarian who fetches answers',
      body: `<p>In Beginner, DNS was a phone book. Now look behind the counter. You ask a <b>librarian</b> for one book. The librarian asks the <b>main desk</b> which floor, then the <b>floor desk</b> which shelf, then fetches it, and remembers the way for next time.</p>
             <p>In DNS the librarian is a <b>[[recursive resolver|dns-resolver]]</b>. The desks are the <b>root</b>, <b>[[TLD|tld]]</b> and <b>[[authoritative|authoritative-server]]</b> servers.</p>`,
      key: 'Your resolver does the running around for you.',
      scene: () => svg(`${ground()}
        ${at(12, 150, person({ color: C.pink }), { s: 1.3 })}${bubble(4, 84, ['www.example.com?'], { w: 112, d: .2, size: 10.5 })}
        ${at(96, 140, robot({ color: C.lilac }), { s: 1.2, d: .3 })}${pill(125, 230, 'resolver', { bg: C.lilac, size: 10, d: .4 })}
        ${[['root', C.sun, 24], ['.com', C.coral, 100], ['example.com', C.mint, 176]].map(([l, c, y], i) => `${at(254, y, deskSign(c, l), { d: .5 + i * .2 })}${flow(`M160 ${160 + (i - 1) * 8} C 200 ${160 + (i - 1) * 8}, 214 ${y + 36}, 248 ${y + 36}`, { color: c, dur: 1.3, dots: 1, delay: .8 + i * .35 })}${pill(232, y + 10, `${i + 1}`, { bg: c, size: 10, d: .7 + i * .2 })}`).join('')}
      `, { label: 'A person asks a resolver robot for www.example.com; it visits the root desk, the .com desk and example.com’s desk in turn' }),
    },
    {
      tag: 'Big idea',
      title: 'Names are a tree, read right to left',
      body: `<p>DNS names form an upside-down tree. At the top is the <b>root</b>, written as a dot. Below it are top-level domains like <code>com</code>, <code>org</code> and <code>in</code>. Below those, names like <code>example</code>, then <code>www</code>.</p>
             <p>So <code>www.example.com</code> is read from the <b>right</b>: root, then com, then example, then www.</p>`,
      key: 'Right to left: root → com → example → www.',
      scene: () => svg(`
        <g stroke-width="2.2" fill="none" class="fadein" style="--d:.2s"><path d="M180 44 L90 84" stroke="${C.sky}"/><path d="M180 44 L180 84 M180 44 L270 84" stroke="#D5DCF7"/><path d="M90 110 L60 142" stroke="${C.sky}"/><path d="M90 110 L130 142 M180 110 L210 142" stroke="#D5DCF7"/><path d="M60 168 L40 196" stroke="${C.sky}"/><path d="M60 168 L100 196" stroke="#D5DCF7"/></g>
        ${node(180, 32, '.  root', true, 0)}
        ${node(90, 97, 'com', true, .2)}${node(180, 97, 'org', false, .25)}${node(270, 97, 'in', false, .3)}
        ${node(60, 155, 'example', true, .4)}${node(140, 155, 'shop', false, .45)}${node(220, 155, 'wikipedia', false, .5)}
        ${node(40, 209, 'www', true, .6)}${node(110, 209, 'mail', false, .65)}
        <g class="rise" style="--d:.8s"><rect x="168" y="190" width="180" height="56" rx="16" fill="${C.ink}"/>
        ${mono(258, 214, 'www.example.com.', { size: 13, color: '#F4F6FF' })}${tx(258, 236, '← read from the right', { size: 10.5, color: '#A9BEFF' })}</g>
      `, { label: 'The DNS tree: root at the top, then com, then example, then www, highlighted as the path for www.example.com' }),
    },
    {
      tag: 'Try it',
      title: 'Referrals, step by step',
      body: `<p>Your phone asks its resolver once. The resolver asks each level in turn. Each server either answers or says <b>“I don’t know, but ask them”</b> (a <b>referral</b>).</p>
             <p>Step through it, then ask again. (<code>192.0.2.10</code> is a made-up example address.)</p>`,
      key: 'Root and TLD only point the way. The authoritative server answers.',
      mount(el) {
        const S = [
          { n: 'Ask', p: 'M52 124 L 106 124', c: C.pink, say: 'Where is www.example.com?', ro: () => note('Your phone asks its resolver, often run by your internet provider') },
          { n: 'Root', p: 'M156 112 C 210 100, 240 44, 286 40', c: C.sun, say: 'Ask the .com servers', ro: () => note('Root servers don’t know the answer. They know who runs each TLD') },
          { n: '.com', p: 'M156 124 C 210 124, 240 112, 286 112', c: C.coral, say: 'Ask example.com’s own servers', ro: () => note('The .com servers know which servers hold example.com') },
          { n: 'example', p: 'M156 136 C 210 150, 240 184, 286 184', c: C.mint, say: 'It’s 192.0.2.10', ro: () => good('The authoritative server gives the real answer') },
          { n: 'Answer', p: 'M106 124 L 52 124', c: C.mint, say: '192.0.2.10 (and I’ll remember it)', ro: () => good('Resolver hands back the answer and keeps a copy') },
          { n: 'Again', p: 'M52 124 L 106 124', c: C.sky, say: 'Already know: 192.0.2.10', ro: () => good('Answered from cache: no trips to root, .com or example.com') },
        ];
        let i = 0;
        const paint = widget(el, {
          view: '0 0 360 224', label: 'A DNS lookup going from phone to resolver to root, TLD and authoritative servers',
          controls: `<div class="w-row">${S.map((s, k) => `<button class="w-pill" data-i="${k}">${k + 1}. ${s.n}</button>`).join('')}</div>`,
        }, (sv, ro) => {
          const s = S[i], cached = i === 5;
          sv.innerHTML = `
            <g transform="translate(14 96)">${phone()}</g>
            <g transform="translate(108 92)">${robot({ color: C.lilac, mood: i === 5 ? 'happy' : 'think' })}</g>${tx(132, 168, 'resolver', { size: 10.5, color: C.muted })}
            ${i >= 4 ? `<rect x="96" y="176" width="72" height="22" rx="11" fill="${C.mint2}" stroke="${C.mint}" stroke-width="1.4"/>${tx(132, 191, 'cached', { size: 10.5, color: '#0B6B54' })}` : ''}
            ${[['root', C.sun, 14], ['.com TLD', C.coral, 86], ['example.com', C.mint, 158]].map(([l, c, y], k) => `<g opacity="${cached ? .35 : 1}"><g transform="translate(290 ${y}) scale(.8)">${server({ led: c })}</g><rect x="232" y="${y + 52}" width="0" height="0"/>${tx(330, y + 62, l, { size: 9.5, color: C.ink2, anchor: 'end' })}</g>`).join('')}
            ${flow(s.p, { color: s.c, dur: 1.3, dots: 1 })}
            <rect x="60" y="8" width="210" height="30" rx="12" fill="#fff" stroke="${s.c}" stroke-width="1.8"/>${tx(165, 27.5, s.say, { size: 11 })}
            <circle cx="60" cy="23" r="11" fill="${s.c}"/>${tx(60, 27.5, `${i + 1}`, { size: 11, color: '#fff', weight: 800 })}`;
          ro.innerHTML = s.ro();
          el.querySelectorAll('[data-i]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.i === i)));
        });
        el.onclick = (e) => { const b = e.target.closest('[data-i]'); if (b) { i = +b.dataset.i; paint(); } };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Fact',
      title: 'Where the resolver starts: root hints',
      body: `<p>You met the 13 root names in the beginner level. But how does a resolver find the root before it can look anything up?</p>
             <p>It ships with a small file, the <b>root hints</b>, published by IANA. It lists the 13 names with their IP addresses. Each address is answered by many copies worldwide: about <b>2,060</b> as of December 2026.</p>`,
      key: 'The resolver starts from a built-in list of 13 root addresses.',
      scene: () => {
        const W = 336, cities = [[19.1, 72.9], [50.1, 8.7], [35.7, 139.7], [-23.5, -46.6], [-33.9, 151.2], [40.7, -74], [-26.2, 28], [1.35, 103.8], [34, -118.2], [51.5, -0.1], [55.8, 37.6], [-1.3, 36.8], [6.5, 3.4], [37.6, 127], [-36.8, 174.8], [49.3, -123.1]];
        return svg(`
          ${at(12, 60, worldMap(W), { anim: 'fadein' })}
          ${cities.map((c, k) => { const p = onMap(c, W); return at(12 + p.x, 60 + p.y, pin([C.coral, C.sun, C.lilac][k % 3]), { s: .7, d: .3 + k * .06 }); }).join('')}
          ${pill(180, 30, 'root hints: 13 names, 13 addresses', { bg: C.ink, size: 10.5, d: .1 })}
          ${pill(180, 222, '12 organisations · ~2,060 copies · Dec 2026', { bg: C.sun, fg: C.ink, size: 10.5, d: 1.3 })}
        `, { label: 'World map with root server copies in many cities; the root hints list 13 names and addresses, answered by about 2,060 copies in December 2026' });
      },
    },
    {
      tag: 'Big idea',
      title: 'Record types',
      body: `<p>A zone holds <b>[[records|dns-record]]</b>, each with a type:</p>
             <ul><li><b>A</b> / <b>AAAA</b>: the IPv4 / IPv6 address.</li><li><b>CNAME</b>: “this name is another name for…”.</li><li><b>MX</b>: where to deliver email.</li><li><b>NS</b>: which servers hold this zone.</li><li><b>TXT</b>: free text, often proof for other services.</li></ul>
             <p>Try <code>dig example.com AAAA</code> in a terminal to ask for one type.</p>`,
      key: 'Ask for a name and a type; get records back.',
      scene: () => svg(`
        ${[['A', 'IPv4 address', '192.0.2.10', C.sky], ['AAAA', 'IPv6 address', '2001:db8::10', C.lilac], ['CNAME', 'alias of', 'example.com.', C.pink], ['MX', 'mail goes to', 'mail.example.com.', C.coral], ['NS', 'zone held by', 'ns1.example.net.', C.sun], ['TXT', 'a note', '"k9Xq…"', C.mint]].map(([t, m, v, c], i) => `<g transform="translate(12 ${14 + i * 39})"><g class="rise" style="--d:${.1 + i * .12}s"><rect width="336" height="33" rx="11" fill="#fff" stroke="#D5DCF7" stroke-width="1.5"/><rect x="6" y="5" width="58" height="23" rx="8" fill="${c}"/>${tx(35, 21, t, { size: 11, color: c === C.sun ? C.ink : '#fff', weight: 800 })}${tx(76, 21, m, { size: 10.5, anchor: 'start', color: C.muted, weight: 700 })}${mono(326, 21, v, { size: 10.5, anchor: 'end' })}</g></g>`).join('')}
      `, { label: 'Six DNS record types: A, AAAA, CNAME, MX, NS and TXT with example values' }),
    },
    {
      tag: 'Try it',
      title: 'You moved servers. Who knows yet?',
      body: `<p>Every record has a <b>[[TTL|ttl]]</b>: how many seconds resolvers may keep it in their cache. You just moved your site to a new server. Resolvers that cached the old address keep using it until their copy expires.</p>
             <p>Pick a TTL and move time forward. A short TTL spreads changes fast but means more lookups, so teams often lower it a day before a planned move.</p>`,
      key: 'A change can take up to one TTL to reach everyone.',
      mount(el) {
        const TT = [[300, '5 min'], [3600, '1 hour'], [86400, '1 day']];
        const T = [[0, 'just now'], [60, '1 min'], [300, '5 min'], [1800, '30 min'], [3600, '1 hour'], [21600, '6 hours'], [86400, '1 day']];
        const F = [0.05, 0.22, 0.38, 0.57, 0.76, 0.97];
        let ttl = 1, t = 2;
        const paint = widget(el, {
          view: '0 0 360 200', label: 'Six resolvers switching from the old server to the new one as their cached copies expire',
          controls: `<div class="w-row">${TT.map(([, l], k) => `<button class="w-pill" data-t="${k}">TTL ${l}</button>`).join('')}</div><label class="w-ctrl">Time since the move <input type="range" data-s min="0" max="6" value="${t}"></label>`,
        }, (sv, ro) => {
          const L = TT[ttl][0], now = T[t][0];
          const upd = F.map((f) => now >= f * L);
          const n = upd.filter(Boolean).length;
          sv.innerHTML = `
            ${tx(180, 18, `TTL ${TT[ttl][1]} · ${T[t][1]} after the move`, { size: 12.5, weight: 800 })}
            <g transform="translate(40 34) scale(.85)">${server({ led: C.coral, off: n === 6 })}</g>${tx(84, 64, 'old server', { size: 10.5, anchor: 'start', color: '#B5321E' })}
            <g transform="translate(282 34) scale(.85)">${server({ led: C.mint })}</g>${tx(276, 64, 'new server', { size: 10.5, anchor: 'end', color: '#0B6B54' })}
            ${upd.map((u, k) => { const x = 20 + k * 56; return `${flow(`M${x + 15} 140 C ${x + 15} 116, ${u ? 290 : 70} 120, ${u ? 300 : 60} 92`, { color: u ? C.mint : C.coral, dur: 1.4, dots: 1, delay: k * .1 })}<g transform="translate(${x} 140) scale(.62)">${robot({ color: u ? C.mint : C.coral, mood: u ? 'happy' : 'think' })}</g>${tx(x + 15, 194, u ? 'new' : 'old', { size: 10.5, color: u ? '#0B6B54' : '#B5321E' })}`; }).join('')}`;
          ro.innerHTML = n === 6 ? good('Every resolver now sends visitors to the new server') : n === 0 ? bad('All 6 resolvers still send visitors to the old server') : note(`${6 - n} of 6 resolvers still use the old address`);
          el.querySelectorAll('[data-t]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.t === ttl)));
        });
        el.onclick = (e) => { const b = e.target.closest('[data-t]'); if (b) { ttl = +b.dataset.t; paint(); } };
        el.oninput = (e) => { t = +e.target.value; paint(); };
        return () => { el.onclick = null; el.oninput = null; };
      },
    },
    {
      tag: 'Careful',
      title: 'Plain DNS is a postcard',
      body: `<p>By default, DNS questions travel <b>unencrypted</b>. Anyone on the path, like the Wi-Fi owner, can see which names you look up, even when the pages themselves use HTTPS.</p>
             <p>Newer options wrap DNS in encryption: <b>DNS over HTTPS</b> (DoH) and <b>DNS over TLS</b> (DoT). Many browsers and phones can switch them on.</p>`,
      key: 'HTTPS hides the page, not always the lookup.',
      scene: () => svg(`
        ${at(36, 186, phone(), { s: 1.05 })}${at(282, 182, phone(), { s: 1.05, d: .1 })}
        ${pill(53, 172, 'plain DNS', { bg: C.coral, size: 10, d: .2 })}${pill(299, 168, 'DoH / DoT', { bg: C.mint, size: 10, d: .3 })}
        ${at(144, 18, robot({ color: C.lilac }), { s: 1.1, d: .2 })}${txt(170, 98, 'resolver', { size: 10.5, color: C.muted, d: .3 })}
        ${flow('M56 184 C 56 120, 100 60, 140 50', { color: C.coral, dur: 1.6, dots: 1, delay: .5 })}${flow('M300 180 C 300 120, 260 60, 202 50', { color: C.mint, dur: 1.6, dots: 1, delay: .7 })}
        <path d="M300 180 C 300 120, 260 60, 202 50" fill="none" stroke="${C.mint}" stroke-width="12" stroke-opacity=".18" stroke-linecap="round"/>
        ${at(268, 104, lock(), { s: .8, d: 1 })}
        ${at(110, 136, eye(C.coral), { s: 1.2, d: .8 })}${bubble(130, 176, ['clinic.example?', 'I saw that'], { w: 110, tail: 'l', size: 10.5, d: 1.1 })}
      `, { label: 'A plain DNS question is seen by an eavesdropper; a DoH or DoT question travels in a locked tube' }),
    },
    {
      tag: 'Recap',
      title: 'Behind the phone book',
      body: `<ul><li>Your <b>resolver</b> asks the <b>root</b>, then the <b>TLD</b>, then the <b>authoritative</b> server.</li><li>Names are a tree, read right to left.</li><li>Records have types: A, AAAA, CNAME, MX, NS, TXT.</li><li>Answers are cached for the <b>TTL</b>, so changes take time.</li></ul>`,
      scene: () => svg(`${ground()}
        ${at(36, 150, phone(), { s: 1.2 })}${at(110, 140, robot({ color: C.lilac }), { s: 1.15, d: .2 })}
        ${flow('M78 180 L 106 180', { color: C.pink, dur: .9, dots: 1, delay: .4 })}
        ${[['.', C.sun], ['com', C.coral], ['example', C.mint]].map(([l, c], k) => `${at(196 + k * 50, 52 + k * 46, `<circle cx="24" cy="24" r="24" fill="${c}"/>${tx(24, 28, l, { size: k === 0 ? 18 : 10, color: k === 0 ? C.ink : '#fff', weight: 800 })}`, { d: .4 + k * .2 })}${flow(`M168 ${160 - k * 6} C ${190 + k * 30} ${150 - k * 20}, ${200 + k * 50} ${110 + k * 40}, ${206 + k * 50} ${100 + k * 46}`, { color: c, dur: 1.2, dots: 1, delay: .8 + k * .3 })}`).join('')}
        ${at(20, 22, nimbus({ mood: 'wink' }), { s: .9, anim: 'float', d: 1 })}
      `, { label: 'Recap: a phone asks a resolver, which visits the root, com and example servers' }),
    },
  ],
  quiz: [
    { q: 'A brand-new resolver has nothing cached. How does it know where the root servers are?', options: ['It asks your phone', 'From its built-in root hints list', 'The .com servers tell it', 'It searches the web'], answer: 1, why: 'Resolvers ship with the [[root hints|root-server]]: the 13 root names and their IP addresses, published by IANA.' },
    { q: 'What does a .com TLD server reply when asked for www.example.com?', options: ['The final IP address', 'A referral: which servers hold example.com', 'An error', 'The web page'], answer: 1, why: 'TLD servers point the way. Only the [[authoritative server|authoritative-server]] for example.com has the real record.' },
    { q: 'You change your site’s A record. The TTL was 1 day. What may happen?', options: ['Everyone sees the change at once', 'Some visitors reach the old server for up to a day', 'The site goes offline for a day', 'The record is deleted'], answer: 1, why: 'Resolvers may keep the old answer until its [[TTL|ttl]] runs out.' },
    { q: 'Which record type tells the world where to deliver email for a domain?', options: ['AAAA', 'CNAME', 'TXT', 'MX'], answer: 3, why: 'MX means “mail exchange”: the server that accepts mail for the domain.' },
  ],
  recap: 'A <b>resolver</b> walks the DNS tree from the <b>root</b> to the <b>TLD</b> to the <b>authoritative</b> server, then caches each answer for its <b>TTL</b>. Record types like A, AAAA, MX and CNAME say what kind of answer you get.',
  sources: [
    { label: 'RFC 1034: Domain Names, Concepts and Facilities (tree, resolvers, referrals, TTL)', url: 'https://www.rfc-editor.org/rfc/rfc1034' },
    { label: 'RFC 1035: Domain Names, Implementation and Specification (record types)', url: 'https://www.rfc-editor.org/rfc/rfc1035' },
    { label: 'IANA: Root Servers (13 names, 12 operators)', url: 'https://www.iana.org/domains/root/servers' },
    { label: 'InterNIC/IANA: root hints file (named.root)', url: 'https://www.internic.net/domain/named.root' },
    { label: 'root-servers.org: root server instances (checked December 2026)', url: 'https://root-servers.org/' },
    { label: 'RFC 9076: DNS Privacy Considerations (unencrypted DNS, DoT, DoH)', url: 'https://www.rfc-editor.org/rfc/rfc9076' },
  ],
};
