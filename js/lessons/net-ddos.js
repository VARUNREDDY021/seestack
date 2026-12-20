import { svg, at, C, server, person, office, laptop, phone, db, check, cross, flow, pill, txt, bubble, nimbus, ground, panel } from '../art.js';
import { router, packet, robot, gauge, bell, stat, shield, key, queue, token } from '../art2.js';
import { tx, widget, good, bad, note, bar, press } from '../kit.js';

// Small pieces for this lesson (flat fills; light.js shades them).
/** Security camera on a wall arm, ~40 x 34. */
const cam = (c = '#E9EDFB') => `<rect x="0" y="22" width="12" height="12" rx="3" fill="${C.ink2}"/><path d="M6 24 L14 16" stroke="${C.ink2}" stroke-width="4" stroke-linecap="round"/>
  <rect x="10" y="4" width="30" height="16" rx="6" fill="${c}" stroke="#C3CBEA" stroke-width="1.2" transform="rotate(14 25 12)"/><circle cx="36" cy="16" r="4.4" fill="${C.ink}" /><circle cx="35" cy="15" r="1.4" fill="#9FB2FF"/>`;
/** Smart TV on a stand, ~46 x 36. */
const tv = () => `<rect width="46" height="30" rx="4" fill="${C.ink}"/><rect x="3" y="3" width="40" height="22" rx="2" fill="${C.sky2}"/><path d="M5 22 L20 5" stroke="#fff" stroke-opacity=".6" stroke-width="3"/><path d="M17 30 l-4 6 h20 l-4 -6z" fill="${C.ink2}"/>`;
/** Red "infected" badge. */
const bug = () => `<circle r="7.5" fill="${C.coral}" stroke="#fff" stroke-width="2"/><path d="M-3 -3 l6 6 M3 -3 l-6 6" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`;
/** Scrubbing drum, ~78 x 86: water in a glass tank with a filter mesh. */
const scrubber = () => `<rect x="0" y="8" width="78" height="78" rx="18" fill="${C.sky2}" stroke="${C.sky}" stroke-width="2.4"/>
  <path d="M4 44 q10 -7 18 0 t18 0 t18 0 t17 0 V68 a14 14 0 0 1 -14 14 H18 a14 14 0 0 1 -14 -14z" fill="${C.sky}" opacity=".55"/>
  <path d="M4 52 q10 -6 18 0 t18 0 t18 0 t17 0" stroke="#fff" stroke-width="2" fill="none" opacity=".7" class="drift"/>
  ${[0, 1, 2, 3, 4].map((i) => `<path d="M${14 + i * 12.5} 18 V78" stroke="${C.ink2}" stroke-opacity=".35" stroke-width="1.6"/>`).join('')}
  <path d="M10 30 H68" stroke="${C.ink2}" stroke-opacity=".35" stroke-width="1.6"/>
  <rect x="22" y="0" width="34" height="12" rx="6" fill="${C.ink2}"/>`;
/** Layered flood wave, ~150 x 120. */
const wave = () => `<path d="M0 120 V70 C20 30 60 6 104 14 C130 18 146 34 150 52 C136 40 118 40 108 52 C100 62 112 74 126 72 C110 90 90 104 60 120z" fill="${C.sky}"/>
  <path d="M0 120 V88 C24 58 56 44 88 52 C74 60 72 78 88 86 C70 100 46 112 20 120z" fill="#8FAAFF"/>
  <path d="M30 40 C56 22 88 18 112 26" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".75"/>
  ${[[112, 10], [132, 20], [146, 38], [96, 4]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${4 - i * .6}" fill="#fff" class="bob" style="--d:-${i * .4}s"/>`).join('')}`;
/** A thin filter disc seen side-on, ~22 x 96. */
const disc = (c) => `<rect width="22" height="96" rx="11" fill="${c}"/><rect x="6" y="8" width="10" height="80" rx="5" fill="#fff" opacity=".35"/>`;

const fmt = (n) => Math.round(n).toLocaleString('en-US');

export default {
  id: 'net-ddos',
  title: 'DDoS: flood defence',
  steps: [
    {
      tag: 'Story',
      title: 'A fake crowd blocks the shop',
      body: `<p>Picture a small bakery. One morning a prankster pays a thousand strangers to squeeze inside and ask silly questions. Nobody buys anything, but real customers can’t get through the door.</p>
             <p>That is a <b>[[DDoS attack|ddos]]</b> (distributed denial of service): so much fake traffic that real visitors are shut out.</p>`,
      key: 'A DDoS doesn’t break in. It crowds out.',
      scene: () => svg(`${ground()}
        ${at(246, 118, office({ color: '#FFE9D6', accent: C.coral }), { s: 1.33 })}
        ${[[110, 150], [140, 146], [170, 152], [200, 148], [96, 184], [126, 180], [156, 186], [186, 182], [216, 186]].map(([x, y], i) => at(x, y, robot({ color: [C.lilac, C.steel3, C.lilac][i % 3], mood: 'oops' }), { s: .56, d: .2 + i * .07 })).join('')}
        ${flow('M150 140 C 190 120, 230 150, 280 190', { color: C.coral, dur: 1.1, dots: 3, delay: .8 })}
        ${pill(160, 128, 'fake visitors', { bg: C.coral, size: 10.5, d: 1 })}
        ${at(26, 176, person({ color: C.sky }), { s: 1.05, d: .4 })}
        ${bubble(8, 112, ['I can’t get in!'], { w: 96, d: 1.2 })}
        ${txt(288, 108, 'the website', { size: 10.5, color: C.ink2, d: .6 })}
      `, { label: 'A crowd of fake robot visitors fills a small shop while a real customer is stuck outside' }),
    },
    {
      tag: 'Big idea',
      title: 'Thousands of hijacked helpers',
      body: `<p>One computer can’t make a big enough crowd. So attackers take over thousands of badly protected devices: cameras, routers, smart TVs. That army is a <b>[[botnet|botnet]]</b>.</p>
             <p>The US cyber agency CISA warns that many such devices still use <b>default passwords</b>, and owners rarely notice. Botnets are even rented out as “attack-for-hire”.</p>`,
      key: 'Distributed = the flood comes from everywhere at once.',
      scene: () => svg(`
        ${at(16, 92, person({ color: C.ink2, hair: '#1D1B2E' }), { s: 1.2 })}${at(6, 158, laptop(), { s: .72, d: .1 })}${txt(42, 210, 'attacker', { size: 10.5, color: C.muted, d: .3 })}
        ${[[132, 22, cam()], [124, 84, router({ color: C.steel3 })], [132, 140, tv()], [132, 196, cam()]].map(([x, y, p], i) => `${flow(`M64 ${130} C 96 ${130}, 100 ${y + 18}, ${x - 4} ${y + 18}`, { color: C.lilac, dur: 1.4, dots: 1, delay: .3 + i * .15, r: 3.4, width: 1.8 })}${at(x, y, p, { d: .3 + i * .15 })}${at(x + 46, y + 4, bug(), { d: .7 + i * .15 })}`).join('')}
        ${[[40], [100], [158], [214]].map(([y], i) => flow(`M196 ${y} C 236 ${y}, 250 120, 284 122`, { color: C.coral, dur: .9, dots: 2, delay: 1 + i * .12 })).join('')}
        ${at(286, 86, server({ led: C.coral }), { s: 1.15, d: .5 })}${txt(311, 176, 'target', { size: 10.5, color: C.muted, d: .7 })}
        ${pill(300, 52, 'botnet attack', { bg: C.lilac, size: 10.5, d: .9 })}
      `, { label: 'An attacker controls hijacked cameras, routers and TVs, which all flood one server' }),
    },
    {
      tag: 'Big idea',
      title: 'Three ways to flood',
      body: `<ul><li><b>Volumetric</b>: fill the internet pipe with junk, like a road jammed with lorries. Often uses <b>[[amplification|amplification-attack]]</b>.</li>
             <li><b>Protocol</b>: use up the server’s connection slots, for example a <b>[[SYN flood|syn-flood]]</b>.</li>
             <li><b>Application</b>: send real-looking requests that are costly to answer, such as searches. Called an <b>HTTP flood</b>.</li></ul>`,
      key: 'Pipe, door or kitchen: each needs a different defence.',
      scene: () => svg(`
        ${[['volumetric', 'fill the pipe', C.sky], ['protocol', 'jam the handshakes', C.lilac], ['application', 'tire the app', C.coral]].map(([t, s, c], i) => `<g class="rise" style="--d:${i * .3}s">${panel(10, 12 + i * 82, 340, 72, { fill: '#fff', anim: 'none' })}<rect x="10" y="${12 + i * 82}" width="8" height="72" rx="4" fill="${c}"/>${tx(30, 42 + i * 82, t, { size: 13, anchor: 'start', weight: 800, color: C.ink })}${tx(30, 60 + i * 82, s, { size: 10.5, anchor: 'start', color: C.muted })}</g>`).join('')}
        <rect x="150" y="34" width="134" height="28" rx="14" fill="${C.sky2}" stroke="${C.sky}" stroke-width="2"/>
        ${flow('M156 48 L 280 48', { color: C.sky, dur: .7, dots: 6, r: 4.6, dashed: false, delay: .3 })}
        ${at(296, 22, server({ led: C.coral }), { s: .78, d: .3 })}
        ${at(152, 116, queue({ n: 6, k: 6, color: C.lilac }), { s: .92, d: .5 })}${txt(214, 168, 'every slot half-open', { size: 9.5, color: C.muted, d: .9 })}
        ${at(296, 104, server({ led: C.coral }), { s: .78, d: .6 })}
        ${[0, 1, 2].map((k) => token(146 + (k % 2) * 8, 182 + k * 20, 'GET /search', { color: C.coral, size: 9.5, d: .8 + k * .12 })).join('')}
        ${flow('M246 214 L 288 214', { color: C.coral, dur: .7, dots: 3, delay: 1 })}
        ${at(292, 188, gauge(.96), { s: .72, d: .9 })}
      `, { label: 'Three attack types: fill the network pipe, jam connection slots, or overload the app with costly requests' }),
    },
    {
      tag: 'Fact',
      title: 'How big do floods get?',
      body: `<p>In a report published on <b>5 February 2026</b>, Cloudflare said one attack in 2025 peaked at <b>31.4 terabits per second</b> and lasted only <b>35 seconds</b>. That is as much data as about 31,000 home fibre lines of 1 Gbps, all full at once.</p>
             <p>In its August 2026 report, Cloudflare counted <b>805</b> attacks above 1 Tbps in April to June 2026 alone. Records keep breaking, so always check the date.</p>`,
      key: 'Floods are short and enormous. Defence must be automatic.',
      scene: () => svg(`
        ${at(14, 34, wave(), { s: 1.12, anim: 'rise' })}
        ${at(196, 76, server({ led: C.coral }), { s: 1.05, d: .3 })}${at(250, 58, bell({ color: C.sun }), { s: .9, d: .5 })}
        ${stat(14, 186, '31.4 Tbps', 'peak, 2025', { color: C.sky, d: .6, w: 106 })}
        ${stat(127, 186, '35 s', 'how long it lasted', { color: C.coral, d: .8, w: 106 })}
        ${stat(240, 186, '805', '1 Tbps+ in Q2 2026', { color: C.lilac, d: 1, w: 106 })}
        ${pill(300, 140, 'reported Feb 2026', { bg: C.ink, size: 9.5, d: 1.2 })}
      `, { label: 'A huge wave hits a server: 31.4 terabits per second for 35 seconds, and 805 attacks over 1 Tbps in one quarter' }),
    },
    {
      tag: 'Big idea',
      title: 'Scrubbing: wash the traffic',
      body: `<p>A small site can’t make its pipe bigger than the flood. So a protection service uses [[BGP|bgp]], the internet’s route map, to make the internet send the site’s traffic to <b>its</b> huge network first.</p>
             <p>There, <b>[[scrubbing|scrubbing-center]]</b> drops the attack and sends only clean traffic on, often through a private tunnel. The customer barely notices.</p>`,
      key: 'Divert, clean, deliver.',
      scene: () => svg(`
        ${[0, 1, 2, 3, 4, 5].map((i) => at(12 + (i % 3) * 30, 84 + Math.floor(i / 3) * 30, packet({ color: i % 3 === 1 ? C.mint : C.coral }), { s: .8, d: i * .08 })).join('')}
        ${flow('M104 112 L 136 112', { color: C.coral, dur: .7, dots: 3, delay: .4 })}
        ${at(140, 64, scrubber(), { d: .3 })}${txt(179, 168, 'scrubbing centre', { size: 10.5, d: .6 })}
        ${flow('M179 152 C 179 196, 160 210, 140 222', { color: C.coral, dur: 1, dots: 2, delay: .9, width: 1.8 })}${txt(118, 236, 'attack dropped', { size: 10, color: '#B5321E', d: 1 })}
        <path d="M222 110 H286" stroke="${C.mint}" stroke-opacity=".25" stroke-width="18" stroke-linecap="round" class="fadein" style="--d:.8s"/>
        ${flow('M222 110 L 286 110', { color: C.mint, dur: .9, dots: 2, delay: .9 })}${txt(254, 92, 'tunnel', { size: 10, color: '#0B7A60', d: 1 })}
        ${at(292, 70, server({ led: C.mint }), { s: 1.1, d: .7 })}${at(320, 56, check(), { d: 1.2 })}
        ${pill(180, 30, 'send my traffic here first', { bg: C.ink, size: 10, d: .2 })}
      `, { label: 'Mixed traffic goes into a scrubbing centre; attack packets are dropped and clean traffic travels through a tunnel to the server' }),
    },
    {
      tag: 'Try it',
      title: 'Set a rate limit',
      body: `<p>A <b>[[rate limit|throttling]]</b> says: each address may send only so many requests a minute. Your server can answer <b>5,000 a minute</b>. 50 real people send 20 each.</p>
             <p>Try both attackers. Which one can a rate limit stop?</p>`,
      key: 'Rate limits stop loud bots, not huge quiet botnets.',
      mount(el) {
        let atk = 'loud', lim = 0;
        const LIMS = [[0, 'No limit'], [100, '100/min'], [30, '30/min'], [10, '10/min']];
        const A = { loud: { n: 5, r: 3000, name: '5 loud bots' }, swarm: { n: 5000, r: 15, name: '5,000 quiet bots' } };
        const paint = widget(el, {
          view: '0 0 360 222', label: 'Real users and bots pass a rate-limit gate on their way to a server',
          controls: `<div class="w-row">${Object.entries(A).map(([k, a]) => `<button class="w-pill" data-a="${k}">${a.name}</button>`).join('')}</div><div class="w-row">${LIMS.map(([v, l]) => `<button class="w-pill" data-l="${v}">${l}</button>`).join('')}</div>`,
        }, (sv, ro) => {
          const a = A[atk], L = lim || Infinity, cap = 5000;
          const uIn = 50 * Math.min(20, L), bIn = a.n * Math.min(a.r, L), total = uIn + bIn;
          const served = total > cap ? uIn * cap / total : uIn, pct = Math.round(served / 1000 * 100), load = total / cap;
          sv.innerHTML = `
            <g transform="translate(12 10)">${[0, 1, 2, 3].map((i) => `<g transform="translate(${i * 22} ${i % 2 ? 4 : 0}) scale(.72)">${person({ color: [C.sky, C.mint, C.sun, C.pink][i] })}</g>`).join('')}</g>
            ${tx(56, 66, '50 people', { size: 11, weight: 800 })}${tx(56, 79, '20 a minute each', { size: 10.5, color: C.muted })}
            <g transform="translate(14 92)">${[0, 1, 2].map((i) => `<g transform="translate(${i * 26} 0) scale(.55)">${robot({ color: atk === 'loud' ? C.coral : C.lilac, mood: 'oops' })}</g>`).join('')}</g>
            ${tx(56, 140, a.name, { size: 11, weight: 800 })}${tx(56, 153, `${fmt(a.r)} a minute each`, { size: 10.5, color: C.muted })}
            ${flow('M108 40 C 130 40, 136 62, 152 66', { color: C.mint, dur: 1, dots: Math.min(3, Math.max(1, Math.round(uIn / 400))) })}
            ${flow('M108 114 C 130 114, 136 96, 152 92', { color: C.coral, dur: atk === 'loud' ? .6 : .9, dots: atk === 'loud' ? 3 : 4 })}
            <rect x="154" y="34" width="22" height="88" rx="9" fill="${lim ? C.ink : '#C9D0EC'}"/>${[0, 1, 2, 3].map((i) => `<rect x="159" y="${42 + i * 19}" width="12" height="11" rx="3" fill="${lim ? C.sun : '#E6EAF8'}"/>`).join('')}
            ${tx(165, 26, lim ? `${lim}/min each` : 'no limit', { size: 10.5, weight: 800, color: lim ? C.ink : C.muted })}
            ${flow('M178 78 L 270 78', { color: load > 1 ? C.coral : C.mint, dur: load > 1 ? .5 : 1, dots: load > 1 ? 4 : 2 })}
            <g transform="translate(274 50)">${server({ led: load > 1 ? C.coral : C.mint })}</g>
            <g transform="translate(262 6) scale(.9)">${gauge(Math.min(1, load))}</g>
            ${tx(296, 132, `load ${Math.round(load * 100)}%`, { size: 11, weight: 800, color: load > 1 ? '#B5321E' : '#0B7A60' })}
            ${bar(164, 'real requests answered', `${pct}%`, pct / 100, pct >= 99 ? C.mint : C.coral, { x: 138, w: 150, hi: pct >= 99 })}
            ${bar(194, 'bot requests let in', `${fmt(bIn)}/min`, Math.min(1, bIn / 20000), C.lilac, { x: 138, w: 150 })}`;
          ro.innerHTML = pct >= 99 ? good('Bots slowed, every real visitor served')
            : total <= cap ? bad(`Limit too tight: real people blocked, only ${pct}% served`)
            : atk === 'swarm' && lim && a.r <= L ? bad(`Each bot stays under the limit: only ${pct}% served`) + note('Needs scrubbing and bot detection')
            : bad(`Server swamped: ${pct}% of real requests answered`);
          press(el, atk, 'data-a'); press(el, lim, 'data-l');
        });
        el.onclick = (e) => {
          const a = e.target.closest('[data-a]'), l = e.target.closest('[data-l]');
          if (a) atk = a.dataset.a; else if (l) lim = +l.dataset.l; else return;
          paint();
        };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Careful',
      title: 'The flood can be a smokescreen',
      body: `<p>CISA warns that attackers sometimes start a DDoS to <b>pull attention away</b> from their real target.</p>
             <p>While everyone watches the front door, someone may be trying a back door to steal data. During an attack, keep watching your other systems and [[logs|log]] too.</p>`,
      key: 'Loud at the front, quiet at the back.',
      scene: () => svg(`${ground()}
        ${at(8, 104, wave(), { s: .85, anim: 'rise' })}
        ${at(132, 118, office({ color: '#E7EBFB', accent: C.sky }), { s: 1.33 })}
        ${at(102, 186, person({ color: C.mint }), { s: .9, d: .3 })}${at(70, 60, bell({ color: C.sun }), { d: .4 })}
        ${pill(80, 44, 'everyone looks here', { bg: C.coral, size: 10, d: .6 })}
        ${at(300, 168, db(C.lilac), { s: 1.15, d: .5 })}
        ${at(254, 176, person({ color: C.ink2, hair: '#1D1B2E' }), { s: .95, d: .8 })}${at(254, 152, key(), { s: .6, d: 1 })}
        ${flow('M240 206 C 260 230, 284 226, 296 210', { color: C.ink2, dur: 1.4, dots: 1, delay: 1, width: 1.6, r: 3.4 })}
        ${pill(300, 136, 'the real target', { bg: C.ink, size: 10, d: 1.1 })}
      `, { label: 'A flood hits the front of a building while a quiet intruder heads for the database at the back' }),
    },
    {
      tag: 'Recap',
      title: 'Layers of defence',
      body: `<ul><li>A <b>DDoS</b> crowds out real users, usually with a <b>botnet</b>.</li><li>Floods hit the pipe, the connection slots or the app.</li><li>Defend in layers: a big network absorbs, <b>scrubbing</b> cleans, <b>rate limits</b> and a [[WAF|waf]] trim the rest.</li></ul>`,
      scene: () => svg(`
        ${flow('M20 130 L 80 130', { color: C.coral, dur: .5, dots: 6, delay: .1 })}
        ${[[84, C.sky, 'absorb'], [150, C.lilac, 'scrub'], [216, C.sun, 'rate limit']].map(([x, c, t], i) => `${at(x, 82, disc(c), { d: .2 + i * .2 })}${txt(x + 11, 196, t, { size: 10.5, d: .4 + i * .2 })}`).join('')}
        ${flow('M108 130 L 148 130', { color: C.coral, dur: .7, dots: 4, delay: .5 })}
        ${flow('M174 130 L 214 130', { color: C.sun, dur: .9, dots: 2, delay: .7 })}
        ${flow('M240 130 L 278 130', { color: C.mint, dur: 1.1, dots: 1, delay: .9 })}
        ${at(282, 98, server({ led: C.mint }), { s: 1.05, d: .9 })}${at(310, 84, shield(C.mint), { s: .7, d: 1.1 })}
        ${at(144, 10, nimbus({ mood: 'wink' }), { s: .95, anim: 'float', d: 1 })}
      `, { label: 'Recap: a flood passes absorb, scrub and rate-limit layers and only clean traffic reaches the server' }),
    },
  ],
  quiz: [
    { q: 'Thousands of home cameras suddenly send traffic to one shop’s website. What is most likely happening?', options: ['A software update', 'A DNS change', 'A DDoS attack from a botnet', 'A normal sale day'], answer: 2, why: 'Hijacked devices acting together are a [[botnet|botnet]], and the flood is a distributed denial of service.' },
    { q: 'An attacker opens millions of connections and never finishes the handshake. Which kind of attack is that?', options: ['Protocol (SYN flood)', 'Volumetric', 'Application layer', 'Phishing'], answer: 0, why: 'A [[SYN flood|syn-flood]] uses up the server’s slots for half-open connections.' },
    { q: 'Your limit is 30 requests a minute per address. A botnet of 100,000 devices sends 10 a minute each. What happens?', options: ['Real users get more speed', 'The limit blocks the whole botnet', 'The bots slow down by themselves', 'Every bot request passes the limit'], answer: 3, why: 'Each address stays under the limit, so wide botnets need scrubbing and bot detection as well.' },
    { q: 'A DDoS has started. Why keep watching your other systems too?', options: ['They will speed up', 'The flood may hide a second, quieter attack', 'Rules say so', 'To save money'], answer: 1, why: 'CISA warns attackers may use a DDoS to distract you from their real target.' },
  ],
  recap: 'A <b>DDoS</b> uses a <b>botnet</b> to crowd out real users. Defend in layers: absorb with a big network, <b>scrub</b> the attack away, and <b>rate limit</b> what is left.',
  sources: [
    { label: 'CISA: Understanding Denial-of-Service Attacks', url: 'https://www.cisa.gov/news-events/news/understanding-denial-service-attacks' },
    { label: 'Cloudflare: DDoS threat report for 2025 Q4 (published 5 Feb 2026)', url: 'https://blog.cloudflare.com/ddos-threat-report-2025-q4/' },
    { label: 'Cloudflare: DDoS threat report H1 2026 (published 11 Aug 2026)', url: 'https://blog.cloudflare.com/ddos-threat-report-2026-h1/' },
    { label: 'Cloudflare Docs: How Magic Transit works (BGP, scrubbing, tunnels)', url: 'https://developers.cloudflare.com/magic-transit/about/' },
    { label: 'Cloudflare Docs: Rate limiting rules', url: 'https://developers.cloudflare.com/waf/rate-limiting-rules/' },
  ],
};
