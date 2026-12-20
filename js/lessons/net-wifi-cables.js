import { svg, at, C, phone, laptop, globe, check, flow, pill, txt, nimbus, ground, panel } from '../art.js';
import { router, wifi, switchBox } from '../art2.js';
import { tx, widget, pills, press, good, bad, note } from '../kit.js';

// ---- local pieces (flat fills; light.js shades them) ----
/** Radio rings spreading out from a point. */
const rings = (x, y, { r0 = 26, n = 3, gap = 26, color = C.sky, d = 0 } = {}) => [...Array(n)].map((_, i) =>
  `<circle cx="${x}" cy="${y}" r="${r0 + i * gap}" fill="none" stroke="${color}" stroke-width="2" stroke-opacity="${(0.55 - i * 0.14).toFixed(2)}" stroke-dasharray="2 6" class="fadein" style="--d:${(d + i * 0.2).toFixed(1)}s"/>`).join('');

/** House cut-away outline, w x h, origin top-left of the walls. */
const house = (w, h, { color = '#fff' } = {}) => `<path d="M-10 0 L${w / 2} ${-h * 0.32} L${w + 10} 0z" fill="${C.coral}"/>
  <rect width="${w}" height="${h}" rx="6" fill="${color}" fill-opacity=".85" stroke="#C9D2F3" stroke-width="1.8"/>`;

/** One twisted pair: two wires wound round each other, length L. */
const pair = (L, c, y, d = 0) => {
  const wave = (ph) => { let p = `M0 ${y}`; for (let x = 0; x <= L; x += 6) p += ` L${x} ${(y + Math.sin((x / 18) * Math.PI + ph) * 5).toFixed(1)}`; return p; };
  return `<g class="fadein" style="--d:${d}s"><path d="${wave(0)}" fill="none" stroke="${c}" stroke-width="3.6" stroke-linecap="round"/><path d="${wave(Math.PI)}" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round"/><path d="${wave(Math.PI)}" fill="none" stroke="${c}" stroke-width="1.2" stroke-dasharray="3 4" stroke-linecap="round"/></g>`;
};

/** Ethernet (RJ45) plug, ~44 x 30, facing left. */
const plug = () => `<ellipse cx="24" cy="33" rx="26" ry="4" fill="#1B1F5B" opacity=".12"/><rect x="0" y="0" width="34" height="30" rx="4" fill="#DDE6FF" stroke="#AFC0F0" stroke-width="1.4"/>
  ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<rect x="3" y="${3 + i * 3.1}" width="7" height="1.8" rx=".9" fill="${C.sun}"/>`).join('')}<rect x="10" y="-5" width="16" height="6" rx="2" fill="#C9D6FF"/><rect x="30" y="6" width="16" height="18" rx="5" fill="${C.sky}"/>`;

/** Signal bars, n of 4 lit. */
const bars = (x, y, n, c) => [0, 1, 2, 3].map((i) => `<rect x="${x + i * 12}" y="${y - 8 - i * 8}" width="9" height="${8 + i * 8}" rx="2.5" fill="${i < n ? c : '#D5DCF0'}"/>`).join('');

export default {
  id: 'net-wifi-cables',
  title: 'Wi-Fi, cables and fibre',
  steps: [
    {
      tag: 'Story',
      title: 'Three ways to pass a message',
      body: `<p>To get a message across a busy hall you could <b>call out</b>, push it down a <b>private tube</b>, or <b>flash a torch</b> down a long glass pipe.</p>
             <p>Networks use all three: <b>[[Wi-Fi|wi-fi]]</b> sends radio waves through the air, <b>[[Ethernet|ethernet]] cables</b> carry electricity along copper, and <b>[[fibre|fibre-optic]]</b> carries light through glass.</p>`,
      key: 'Air, copper, glass: three roads for the same data.',
      scene: () => svg(`${ground()}
        ${at(96, 88, house(178, 140), { anim: 'rise' })}
        ${rings(190, 190, { r0: 30, gap: 20, n: 2, d: .5 })}
        ${at(158, 172, router(), { s: 1, d: .2 })}
        ${at(238, 120, phone(), { s: .95, d: .5 })}
        ${at(110, 128, laptop(), { s: .72, d: .4 })}
        <path d="M132 165 C 132 196, 146 202, 160 202" fill="none" stroke="${C.ink2}" stroke-width="3.4" stroke-linecap="round" class="fadein" style="--d:.5s"/>
        <path d="M20 214 H160" stroke="#FFC23D" stroke-width="6" stroke-linecap="round" opacity=".35"/>
        ${flow('M20 214 H160', { color: C.sun, dur: .8, dots: 3, delay: .8, r: 3.5 })}
        ${pill(300, 122, 'radio', { bg: C.sky, size: 10.5, d: .8 })}${pill(138, 105, 'copper', { bg: C.ink2, size: 10.5, d: .9 })}${pill(48, 194, 'light', { bg: '#D08E10', size: 10.5, d: 1 })}
        ${at(276, 24, nimbus(), { s: .78, anim: 'float', d: 1 })}
      `, { label: 'A house where a phone uses Wi-Fi radio, a laptop uses a copper cable, and light arrives through a fibre from the street' }),
    },
    {
      tag: 'Big idea',
      title: 'Wi-Fi is radio',
      body: `<p>Your router and your devices talk with <b>radio waves</b>, like a tiny radio station. The rules come from the IEEE <b>802.11</b> standards; the Wi-Fi Alliance gives each generation a simple name, such as <b>Wi-Fi 6</b> or <b>Wi-Fi 7</b>.</p>
             <p>Every device nearby shares the same air. Many devices, or many neighbours, make a band crowded and slower.</p>`,
      key: 'Wi-Fi is shared radio: freedom to move, but everyone shares the air.',
      scene: () => svg(`
        ${rings(150, 132, { r0: 30, gap: 30, n: 4, color: C.sky })}
        ${rings(312, 92, { r0: 22, gap: 24, n: 3, color: C.coral, d: .6 })}
        ${at(118, 112, router(), { s: 1.05 })}
        ${at(36, 40, phone(), { s: .9, d: .3 })}${at(220, 196, laptop(), { s: .65, d: .4 })}${at(40, 188, phone({ screen: C.mint2 }), { s: .8, d: .5 })}${at(214, 40, phone({ screen: C.lilac2 }), { s: .8, d: .45 })}
        ${flow('M68 70 L 130 116', { color: C.sky, dur: 1, dots: 1, delay: .6 })}${flow('M232 210 L 176 150', { color: C.sky, dur: 1, dots: 1, delay: .8 })}
        ${at(290, 74, router({ color: C.coral }), { s: .7, d: .6 })}${pill(312, 132, 'neighbour', { bg: C.coral, size: 10, d: .9 })}
        ${pill(150, 180, 'your router', { bg: C.sky, size: 10.5, d: .4 })}
      `, { label: 'A router’s radio rings reach four devices; a neighbour’s router rings overlap in the same air' }),
    },
    {
      tag: 'Fact',
      title: 'Three radio bands',
      body: `<p>Wi-Fi uses three <b>[[radio bands|radio-band]]</b>: <b>2.4 GHz</b>, <b>5 GHz</b> and <b>6 GHz</b>.</p>
             <ul><li><b>Wi-Fi 5</b> routers are mostly dual-band: 2.4 and 5 GHz.</li><li><b>Wi-Fi 6</b> added the 6 GHz band.</li><li><b>Wi-Fi 7</b> uses all three, with extra-wide channels in 6 GHz.</li></ul>
             <p>6 GHz is not allowed in every country yet, so check before you buy.</p>`,
      key: 'Newer generations add bands; 6 GHz is the newest.',
      scene: () => {
        const G = [['Wi-Fi 5', [1, 1, 0], C.sky], ['Wi-Fi 6', [1, 1, 1], C.lilac], ['Wi-Fi 7', [1, 1, 1], C.mint]];
        const B = ['2.4 GHz', '5 GHz', '6 GHz'];
        return svg(`
          ${B.map((b, j) => pill(150 + j * 74, 34, b, { bg: [C.coral, C.sun, C.pink][j], fg: j === 1 ? C.ink : '#fff', size: 11, d: .1 + j * .1 })).join('')}
          ${G.map(([g, on, c], i) => `<g class="rise" style="--d:${(.3 + i * .2).toFixed(1)}s"><rect x="16" y="${60 + i * 58}" width="328" height="48" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/>
            <rect x="24" y="${68 + i * 58}" width="84" height="32" rx="10" fill="${c}"/>${tx(66, 89 + i * 58, g, { size: 12.5, color: '#fff', weight: 800 })}
            ${on.map((v, j) => v ? `<g transform="translate(${139 + j * 74} ${73 + i * 58})">${check(c)}</g>` : `<circle cx="${150 + j * 74}" cy="${84 + i * 58}" r="9" fill="none" stroke="#C3CAEA" stroke-width="2" stroke-dasharray="3 3"/>`).join('')}</g>`).join('')}
          ${txt(180, 248, 'Wi-Fi 6 on 6 GHz is sold as “Wi-Fi 6E”', { size: 10.5, color: C.muted, d: 1 })}
        `, { label: 'Wi-Fi 5 uses 2.4 and 5 GHz; Wi-Fi 6 and Wi-Fi 7 can also use 6 GHz' });
      },
    },
    {
      tag: 'Try it',
      title: 'Walls versus bands',
      body: `<p>Higher bands carry data faster, but they <b>struggle through walls and floors</b>. 2.4 GHz is slower but reaches further.</p>
             <p>Pick a band and add walls between the router and the phone.</p>`,
      key: 'Close by: 5 or 6 GHz. Far away, through walls: 2.4 GHz.',
      mount(el) {
        let band = '5', walls = 1;
        const B = { '2.4': { loss: 0.8, top: 2, c: C.coral }, '5': { loss: 1.3, top: 3, c: C.sun }, '6': { loss: 1.7, top: 4, c: C.pink } };
        const paint = widget(el, {
          view: '0 0 360 196', label: 'A router and a phone with walls between them; signal and speed change with the band',
          controls: `${pills([['2.4', '2.4 GHz'], ['5', '5 GHz'], ['6', '6 GHz']], band, 'data-b')}${pills([[0, 'No walls'], [1, '1 wall'], [2, '2 walls'], [3, '3 walls']], walls, 'data-w')}`,
        }, (sv, ro) => {
          const b = B[band];
          const sig = Math.max(0, Math.round(4 - walls * b.loss));
          const spd = sig === 0 ? 0 : Math.max(1, Math.min(b.top, sig));
          const W = [...Array(walls)].map((_, i) => { const x = 118 + (i + 1) * (124 / (walls + 1)); return `<rect x="${x - 6}" y="36" width="12" height="118" rx="3" fill="#C9B79C"/><rect x="${x - 6}" y="36" width="12" height="118" rx="3" fill="none" stroke="#A8916F" stroke-width="1"/>`; }).join('');
          const reach = 40 + sig * 34;
          sv.innerHTML = `<rect x="10" y="156" width="340" height="6" rx="3" fill="#D5DCF0"/>
            ${[0, 1, 2].map((i) => `<path d="M${76 + 26 + i * 24} ${112 - 18 - i * 14} a${24 + i * 24} ${24 + i * 24} 0 0 1 0 ${36 + i * 28}" fill="none" stroke="${b.c}" stroke-width="3" stroke-linecap="round" opacity="${(reach > 60 + i * 40 ? .9 : .2)}"/>`).join('')}
            <g transform="translate(36 98)">${router({ color: b.c })}</g>${W}
            <g transform="translate(276 90) scale(1.1)">${phone({ screen: sig ? C.sky2 : '#E3E6F2' })}</g>
            ${tx(70, 182, `${band} GHz router`, { size: 11, color: C.ink2 })}
            ${tx(152, 24, 'signal', { size: 10.5, color: C.muted, anchor: 'start' })}
            <g transform="translate(200 0)">${bars(0, 32, sig, C.sky)}</g>
            ${tx(260, 24, 'speed', { size: 10.5, color: C.muted, anchor: 'start' })}<g transform="translate(300 0)">${bars(0, 32, spd, C.mint)}</g>`;
          ro.innerHTML = sig === 0 ? bad('No signal: too many walls for this band')
            : sig <= 1 ? bad('Weak signal: the walls eat it up')
            : spd >= 3 ? good('Fast: high band, nothing much in the way')
            : band === '2.4' && walls >= 2 ? good('Slower, but it still gets through the walls')
            : note('Usable: some signal lost to the walls');
          ro.innerHTML += note('Picture only, not measured');
          press(el, band, 'data-b'); press(el, walls, 'data-w');
        });
        el.onclick = (e) => {
          const b = e.target.closest('[data-b]'); if (b) { band = b.dataset.b; paint(); return; }
          const w = e.target.closest('[data-w]'); if (w) { walls = +w.dataset.w; paint(); }
        };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'Ethernet: a private wire',
      body: `<p>An <b>[[Ethernet|ethernet]]</b> cable holds pairs of copper wires, each pair <b>twisted</b> together. Data travels as electrical signals. The rules are the IEEE <b>802.3</b> standards.</p>
             <p>The cable doesn’t share the air with anyone, so it is usually steadier than Wi-Fi. Common copper Ethernet runs up to <b>100 metres</b>.</p>`,
      key: 'A cable is steady and private, up to about 100 m.',
      scene: () => svg(`
        ${at(22, 40, laptop(), { s: 1.1 })}
        <path d="M70 96 C 70 140, 100 146, 136 146" fill="none" stroke="${C.sky}" stroke-width="7" stroke-linecap="round" class="fadein" style="--d:.2s"/>
        <g class="pop" style="--d:.3s"><circle cx="200" cy="146" r="66" fill="#fff" stroke="#C9D2F3" stroke-width="2"/></g>
        <g transform="translate(150 113)"><g class="fadein" style="--d:.5s">${pair(100, '#FF8A3D', 0)}${pair(100, '#1FBF9A', 22, .1)}${pair(100, '#4D7CFE', 44, .2)}${pair(100, '#9C6A3A', 66, .3)}</g></g>
        ${txt(200, 236, 'twisted pairs of copper', { size: 11, color: C.ink2, d: .8 })}
        ${at(270, 30, switchBox(), { s: .9, d: .4 })}${txt(310, 70, 'switch or router', { size: 10, color: C.muted, d: .5 })}
        ${pill(306, 112, 'up to 100 m', { bg: C.ink, size: 11, d: .9 })}
        ${at(150, 26, plug(), { s: 1.2, d: .6 })}${txt(176, 18, 'RJ45 plug', { size: 10, color: C.muted, d: .7 })}
      `, { label: 'An Ethernet cable from a laptop, zoomed in to show four twisted pairs of copper wire, reaching up to 100 metres' }),
    },
    {
      tag: 'Big idea',
      title: 'Fibre: messages made of light',
      body: `<p>A <b>[[fibre-optic|fibre-optic]]</b> cable has thin threads of very pure glass. A light, usually a laser, turns data into <b>pulses of light</b>. The light stays trapped inside the glass core, bouncing off its walls, even round bends.</p>
             <p>Light can travel a very long way in fibre, and electrical interference doesn’t disturb it. The [[cables under the oceans|undersea-cable]] are fibre too.</p>`,
      key: 'Fibre carries pulses of light, very far and very fast.',
      scene: () => svg(`
        <g class="rise"><rect x="10" y="72" width="340" height="112" rx="56" fill="${C.steel2}"/><rect x="22" y="88" width="316" height="80" rx="40" fill="#BFD0FF"/><rect x="34" y="104" width="292" height="48" rx="24" fill="#F2F6FF"/></g>
        <path d="M34 128 L 70 106 L 112 150 L 154 106 L 196 150 L 238 106 L 280 150 L 326 122" fill="none" stroke="${C.sun}" stroke-width="2.4" stroke-opacity=".5" stroke-linejoin="round"/>
        ${flow('M34 128 L 70 106 L 112 150 L 154 106 L 196 150 L 238 106 L 280 150 L 326 122', { color: C.sun, dur: 1.6, dots: 3, delay: .4, dashed: false, r: 4 })}
        ${pill(70, 44, 'glass core', { bg: C.sky, size: 10.5, d: .6 })}<path d="M70 56 V 104" stroke="${C.sky}" stroke-width="1.6" stroke-dasharray="3 3"/>
        ${pill(196, 44, 'cladding', { bg: C.lilac, size: 10.5, d: .7 })}<path d="M196 56 V 90" stroke="${C.lilac}" stroke-width="1.6" stroke-dasharray="3 3"/>
        ${pill(300, 44, 'jacket', { bg: C.ink2, size: 10.5, d: .8 })}<path d="M300 56 V 74" stroke="${C.ink2}" stroke-width="1.6" stroke-dasharray="3 3"/>
        ${txt(180, 210, 'light bounces along inside the core', { size: 11.5, color: C.ink2, d: 1 })}
        ${at(108, 236, globe(10), { anim: 'fadein', d: 1.1 })}${txt(126, 240, 'the same inside undersea cables', { size: 10.5, anchor: 'start', color: C.muted, d: 1.2 })}
      `, { label: 'A fibre cable cut open: light pulses bounce along inside the glass core, wrapped by cladding and a jacket' }),
    },
    {
      tag: 'Big idea',
      title: 'Which one, when?',
      body: `<ul><li><b>Wi-Fi</b>: move around freely. Walls, distance and crowding slow it down.</li>
             <li><b>Ethernet cable</b>: steady and fast for a desk, a TV or a games console. Needs a wire, up to 100 m.</li>
             <li><b>Fibre</b>: the long roads. It brings fast internet to streets and homes, and joins buildings, cities and continents.</li></ul>`,
      key: 'Wi-Fi for freedom, cable for steadiness, fibre for distance.',
      scene: () => {
        const K = [['Wi-Fi', C.sky, `<g transform="translate(-2 0) scale(1.5)">${wifi(C.sky)}</g>`, ['moves with you', 'shares the air', 'walls hurt']],
          ['Cable', C.ink2, `<g transform="translate(-6 6) scale(.95)">${plug()}</g>`, ['steady', 'private wire', 'up to 100 m']],
          ['Fibre', '#D08E10', `<circle cx="26" cy="22" r="20" fill="#F2F6FF" stroke="#BFD0FF" stroke-width="6"/><circle cx="26" cy="22" r="6" fill="${C.sun}" class="throb"/>`, ['light in glass', 'very long reach', 'internet backbone']]];
        return svg(K.map(([t, c, icon, lines], i) => `<g transform="translate(${12 + i * 114} 20)"><g class="rise" style="--d:${(.1 + i * .2).toFixed(1)}s">
          <rect width="108" height="220" rx="18" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><path d="M0 18 a18 18 0 0 1 18 -18 h72 a18 18 0 0 1 18 18 v18 h-108z" fill="${c}"/>
          ${tx(54, 24, t, { size: 13, color: '#fff', weight: 800 })}<g transform="translate(28 58)">${icon}</g>
          ${lines.map((l, k) => tx(54, 140 + k * 22, l, { size: 11, color: C.ink2 })).join('')}</g></g>`).join(''), { label: 'Three columns: Wi-Fi moves with you, cable is steady up to 100 metres, fibre reaches very far' });
      },
    },
    {
      tag: 'Careful',
      title: 'Full bars, slow internet?',
      body: `<p>Wi-Fi bars only show the link between your device and the <b>router</b>. Behind the router is your line to the internet provider, which may be the slow part.</p>
             <p>So full bars don’t promise a fast internet. And no bars at all doesn’t mean the internet is down: maybe you are only too far from the router.</p>`,
      key: 'Wi-Fi is your home link. The internet is beyond the router.',
      scene: () => svg(`${ground()}
        ${at(24, 136, phone(), { s: 1.4 })}${at(24, 104, `<rect width="56" height="30" rx="9" fill="#fff" stroke="#D5DCF7" stroke-width="1.4"/><g transform="translate(5 2)">${bars(0, 26, 4, C.mint)}</g>`, { d: .3 })}
        ${flow('M78 178 L 132 178', { color: C.mint, dur: .6, dots: 3, delay: .4 })}
        ${at(134, 156, router(), { d: .2 })}${pill(166, 140, 'strong Wi-Fi', { bg: C.mint, size: 10.5, d: .6 })}
        <path d="M204 184 C 236 184, 250 140, 282 120" fill="none" stroke="${C.coral}" stroke-width="2" stroke-opacity=".4" stroke-dasharray="3 4"/>
        ${flow('M204 184 C 236 184, 250 140, 282 120', { color: C.coral, dur: 2.6, dots: 1, delay: .8, r: 3 })}
        ${pill(240, 206, 'slow line?', { bg: C.coral, size: 10.5, d: 1 })}
        ${at(300, 96, globe(24), { anim: 'fadein', d: .5 })}${txt(300, 140, 'internet', { size: 10.5, color: C.ink2, d: .6 })}
        ${at(130, 30, nimbus({ mood: 'worried' }), { s: .85, anim: 'float', d: .8 })}
      `, { label: 'A phone with full Wi-Fi bars to the router, but a slow line from the router to the internet' }),
    },
    {
      tag: 'Recap',
      title: 'Air, copper, glass',
      body: `<ul><li><b>Wi-Fi</b> is radio in the 2.4, 5 and 6 GHz bands. Higher is faster but shorter.</li><li><b>Ethernet</b> cables carry electrical signals over twisted copper pairs, up to 100 m.</li><li><b>Fibre</b> carries light through glass over long distances.</li><li>Wi-Fi bars measure the link to your router, not the internet.</li></ul>`,
      scene: () => svg(`${ground()}
        ${at(20, 150, phone(), { s: 1.2 })}${at(56, 128, wifi(C.sky), { s: .9, d: .2 })}
        ${flow('M66 180 L 112 180', { color: C.sky, dur: .8, dots: 2, delay: .3 })}
        ${at(114, 158, router(), { d: .2 })}
        <path d="M180 186 H232" stroke="${C.ink2}" stroke-width="6" stroke-linecap="round"/>
        ${at(232, 172, switchBox(), { s: .7, d: .4 })}
        <path d="M296 182 C 320 182, 330 160, 336 120" fill="none" stroke="#FFC23D" stroke-width="6" stroke-linecap="round" opacity=".35"/>
        ${flow('M296 182 C 320 182, 330 160, 336 120', { color: C.sun, dur: .8, dots: 2, delay: .8, r: 3.2 })}
        ${pill(60, 226, 'air', { bg: C.sky, size: 10.5, d: .6 })}${pill(206, 226, 'copper', { bg: C.ink2, size: 10.5, d: .7 })}${pill(320, 226, 'glass', { bg: '#D08E10', size: 10.5, d: .8 })}
        ${at(146, 30, nimbus({ mood: 'wink' }), { s: .95, anim: 'float', d: .9 })}
      `, { label: 'Recap: a phone on Wi-Fi, a router, a copper cable to a switch and a fibre line onwards' }),
    },
  ],
  quiz: [
    { q: 'Your phone is two floors and three walls away from the router. Which band will probably still reach it?', options: ['2.4 GHz', '5 GHz', '6 GHz', 'None of them can go through walls'], answer: 0, why: '2.4 GHz is slower but passes through walls and floors better than 5 or 6 GHz.' },
    { q: 'Why is a games console often plugged in with a cable instead of Wi-Fi?', options: ['Cables are wireless', 'A cable doesn’t share the air, so the connection is steadier', 'Wi-Fi can’t carry games', 'Cables have no length limit'], answer: 1, why: 'An [[Ethernet|ethernet]] cable is a private wire, so neighbours and walls don’t disturb it.' },
    { q: 'What travels inside a fibre-optic cable?', options: ['Water', 'Radio waves', 'Electricity', 'Pulses of light'], answer: 3, why: '[[Fibre|fibre-optic]] turns data into light that bounces along a glass core.' },
    { q: 'Your phone shows full Wi-Fi bars, but websites load slowly. What is a likely cause?', options: ['The phone has too many bars', 'The line from the router to the internet is slow or busy', 'Fibre stops working in the evening', 'Wi-Fi only works with cables plugged in'], answer: 1, why: 'Bars only measure the link to the router. The internet line behind it may be the slow part.' },
  ],
  recap: '<b>Wi-Fi</b> is shared radio (2.4, 5 and 6 GHz), <b>Ethernet</b> is a steady copper wire up to 100 m, and <b>fibre</b> carries light over long distances. Wi-Fi bars show the link to your router, not the internet.',
  sources: [
    { label: 'Wi-Fi Alliance: Wi-Fi CERTIFIED 7 (bands and generations)', url: 'https://www.wi-fi.org/discover-wi-fi/wi-fi-certified-7' },
    { label: 'NETGEAR Support: 2.4 GHz, 5 GHz and 6 GHz compared', url: 'https://kb.netgear.com/29396/What-is-the-difference-between-2-4-GHz-5-GHz-and-6-GHz-wireless-frequencies' },
    { label: 'Cisco: Troubleshoot switch port problems (copper Ethernet up to 100 m)', url: 'https://www.cisco.com/c/en/us/support/docs/switches/catalyst-6500-series-switches/12027-53.html' },
    { label: 'Cisco Networking Academy: Fibre-optic media (light pulses, no electrical interference)', url: 'https://www.cisco.com/E-Learning/bulk/guest/celc/fwl/ch1/1_2_5/content.html' },
    { label: 'TeleGeography: Submarine cable FAQs (undersea cables are fibre)', url: 'https://www2.telegeography.com/submarine-cable-faqs-frequently-asked-questions' },
  ],
};
