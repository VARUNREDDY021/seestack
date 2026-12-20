import { svg, at, C, server, rack, globe, datacenter, check, cross, warn, flow, pill, txt, nimbus, ground, panel } from '../art.js';
import { packet, stat, gauge } from '../art2.js';
import { tx, widget, good, bad, note, bar, press } from '../kit.js';

// Small pieces for this lesson (flat fills; light.js shades them).
/** Switch tile, ~w x 26. */
const sw = (w = 44, c = C.steel) => `<rect width="${w}" height="26" rx="8" fill="${c}"/>${[...Array(Math.max(2, Math.floor((w - 10) / 9)))].map((_, i) => `<rect x="${7 + i * 9}" y="8" width="6" height="5" rx="1" fill="#0C1033"/><circle cx="${10 + i * 9}" cy="19" r="1.5" fill="${i % 3 ? C.mint : C.sun}"/>`).join('')}`;
/** Metro station dot. */
const stn = (c, r = 9) => `<circle r="${r + 4}" fill="#fff"/><circle r="${r}" fill="${c}"/><circle r="${r * .42}" fill="#fff"/>`;
/** Mesh of lines from every top point to every bottom point. */
const mesh = (tops, bots, { color = '#C3CBEA', w = 2.2, d = .2 } = {}) => `<g class="fadein" style="--d:${d}s">${tops.map(([x1, y1]) => bots.map(([x2, y2]) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${color}" stroke-width="${w}"/>`).join('')).join('')}</g>`;

// Fixed pseudo-random "hash" values for the ECMP game, so it looks the same every time.
const mkFlows = (seed) => { let n = seed; return Array.from({ length: 8 }, () => { n = (n * 1103515245 + 12345) >>> 0; return (n >>> 8) % 997; }); };
const FCOL = [C.coral, C.sky, C.mint, C.lilac, C.sun, C.pink, '#2BB3C0', '#E0884A'];

export default {
  id: 'net-datacenter',
  title: 'Data centre networks',
  steps: [
    {
      tag: 'Story',
      title: 'A metro where every line meets every hub',
      body: `<p>Imagine a metro where every local station has a direct line to <b>every</b> big interchange. Any trip is: ride to an interchange, change once, ride to your stop.</p>
             <p>Lots of interchanges means lots of equally good routes, and if one closes, you take another. Big [[data centres|data-center]] wire their switches exactly like this.</p>`,
      key: 'Every local stop links to every hub: one change gets you anywhere.',
      scene: () => {
        const H = [[90, 54], [180, 54], [270, 54]], L = [[34, 196], [107, 196], [180, 196], [253, 196], [326, 196]];
        return svg(`
          ${H.map(([x, y], i) => L.map(([a, b], k) => `<path d="M${x} ${y} L${a} ${b}" stroke="${[C.coral, C.sky, C.mint][i]}" stroke-opacity=".55" stroke-width="4" stroke-linecap="round" class="fadein" style="--d:${.2 + k * .05}s"/>`).join('')).join('')}
          ${flow('M34 196 L 180 54 L 326 196', { color: C.sun, dur: 2.2, dots: 1, delay: .9, r: 6, width: .1 })}
          ${H.map(([x, y], i) => at(x, y, stn(C.ink, 12), { d: .1 + i * .1 })).join('')}
          ${L.map(([x, y], i) => at(x, y, stn([C.coral, C.sky, C.mint, C.lilac, C.pink][i]), { d: .4 + i * .08 })).join('')}
          ${pill(180, 22, 'interchanges', { bg: C.ink, size: 10.5, d: .6 })}${txt(180, 236, 'local stations', { size: 11, color: C.ink2, d: .8 })}
          ${pill(268, 120, 'any trip: one change', { bg: C.sun, fg: C.ink, size: 10, d: 1.2 })}
        `, { label: 'A metro map where every local station connects to each of three interchanges; a train rides up to one and down to another stop' });
      },
    },
    {
      tag: 'Big idea',
      title: 'Most traffic never leaves the building',
      body: `<p>When you open an app, one request from you can set off many requests <b>between servers</b>: databases, caches, search, ads. This server-to-server traffic is <b>[[east-west|east-west-traffic]]</b>.</p>
             <p>Meta reported in 2014 that its machine-to-machine traffic was <b>several orders of magnitude larger</b> than traffic out to the internet (north-south).</p>`,
      key: 'Design for servers talking to servers.',
      scene: () => svg(`${ground()}
        ${at(180, 34, globe(22), { anim: 'fadein' })}${flow('M178 126 L 178 64', { color: C.sky, dur: 1.4, dots: 1, delay: .6, width: 1.6, r: 3.4 })}${pill(258, 34, 'north-south', { bg: C.sky, size: 10, d: .7 })}
        ${[30, 148, 266].map((x, i) => at(x, 128, rack({ units: 5 }), { s: .92, d: .2 + i * .1 })).join('')}
        ${[[92, 146], [210, 264]].map(([a, b], i) => `${flow(`M${a} 160 L ${b} 160`, { color: C.mint, dur: .7, dots: 3, delay: .4 + i * .1, width: 4 })}${flow(`M${b} 196 L ${a} 196`, { color: C.mint, dur: .7, dots: 3, delay: .6 + i * .1, width: 4 })}`).join('')}
        ${pill(119, 112, 'east-west', { bg: C.mint, size: 10.5, d: .8 })}
      `, { label: 'Four server racks send heavy east-west traffic to each other, and only a thin stream goes up to the internet' }),
    },
    {
      tag: 'Big idea',
      title: 'The old way: a tree with a narrow top',
      body: `<p>Older networks were built like a <b>tree</b>: racks join a middle layer, which joins a few huge <b>core</b> switches at the top. Traffic between far branches had to squeeze through the top.</p>
             <p>Meta found its clusters were limited by how many ports a big switch had, and links between clusters were overloaded. Bigger boxes got very expensive.</p>`,
      key: 'A tree’s top becomes the bottleneck.',
      scene: () => {
        const mid = [[96, 104], [264, 104]], low = [[40, 166], [130, 166], [230, 166], [320, 166]];
        return svg(`
          <path d="M180 56 L96 104 M180 56 L264 104 M96 104 L40 166 M96 104 L130 166 M264 104 L230 166 M264 104 L320 166" stroke="#C3CBEA" stroke-width="3" class="fadein"/>
          ${flow('M40 170 L 96 108 L 180 60 L 264 108 L 320 170', { color: C.coral, dur: 1.6, dots: 3, delay: .6 })}
          ${flow('M130 170 L 96 108 L 180 60 L 264 108 L 230 170', { color: C.sun, dur: 1.6, dots: 3, delay: .9 })}
          ${at(140, 40, sw(80, C.ink), { d: .1 })}${pill(180, 24, 'core', { bg: C.ink, size: 10.5, d: .3 })}
          ${mid.map(([x, y], i) => at(x - 26, y - 12, sw(52), { d: .3 + i * .1 })).join('')}
          ${low.map(([x, y], i) => `${at(x - 22, y - 12, sw(44, C.steel3), { d: .5 + i * .1 })}${at(x - 20, y + 18, server(), { s: .68, d: .6 + i * .1 })}`).join('')}
          ${at(236, 30, warn(), { d: 1.2 })}${txt(296, 64, 'everyone squeezes', { size: 10.5, color: '#B5321E', d: 1.3 })}${txt(296, 78, 'through here', { size: 10.5, color: '#B5321E', d: 1.3 })}
        `, { label: 'A tree network: traffic between far racks must climb to one core switch at the top, which becomes a bottleneck' });
      },
    },
    {
      tag: 'Big idea',
      title: 'Leaf-spine: everyone two hops apart',
      body: `<p>Modern data centres use <b>[[leaf-spine|leaf-spine]]</b>, a kind of <b>[[Clos network|clos-network]]</b>. Servers plug into a <b>leaf</b> (the [[top-of-rack|top-of-rack]] switch). Every leaf connects to <b>every spine</b>.</p>
             <p>So any server reaches any other by leaf → spine → leaf. Distance is the same everywhere, and there are as many paths as spines.</p>`,
      key: 'Every leaf to every spine: many equal paths.',
      scene: () => {
        const S = [[66, 46], [142, 46], [218, 46], [294, 46]], L = [[36, 150], [108, 150], [180, 150], [252, 150], [324, 150]];
        return svg(`
          ${mesh(S.map(([x, y]) => [x, y + 13]), L.map(([x, y]) => [x, y - 13]))}
          ${flow('M36 137 L 218 59 L 324 137', { color: C.coral, dur: 1.6, dots: 2, delay: .9, width: 3 })}
          ${S.map(([x, y], i) => at(x - 26, y - 13, sw(52, C.ink), { d: .1 + i * .08 })).join('')}
          ${L.map(([x, y], i) => `${at(x - 22, y - 13, sw(44, C.lilac), { d: .4 + i * .08 })}${at(x - 15, y + 22, server({ led: i === 0 || i === 4 ? C.coral : C.mint }), { s: .68, d: .5 + i * .08 })}`).join('')}
          ${pill(180, 16, 'spines', { bg: C.ink, size: 10.5, d: .6 })}${txt(180, 232, 'leaves, with servers below', { size: 10.5, color: C.ink2, d: .7 })}
          ${pill(180, 104, 'leaf → spine → leaf', { bg: C.coral, size: 10, d: 1.2 })}
        `, { label: 'Four spine switches above five leaf switches, every leaf wired to every spine; a path goes leaf to spine to leaf' });
      },
    },
    {
      tag: 'Try it',
      title: 'ECMP: share the paths',
      body: `<p><b>[[ECMP|ecmp]]</b> (equal-cost multi-path) spreads traffic over all the spines. For each <b>flow</b> (one connection), the leaf <b>hashes</b> its addresses and ports to pick a spine, so its packets always take the same path and stay in order.</p>
             <p>Each path here fits <b>3 flows</b>. Change the spines, fail one, or start new flows.</p>`,
      key: 'More spines, more paths; losing one only trims capacity.',
      mount(el) {
        let n = 4, fail = false, seed = 7;
        const paint = widget(el, {
          view: '0 0 360 214', label: 'Eight flows from leaf A to leaf B hashed over two or four spines',
          controls: `<div class="w-row"><button class="w-pill" data-n="2">2 spines</button><button class="w-pill" data-n="4">4 spines</button></div><div class="w-row"><button class="w-pill" data-f>💥 Fail spine 1</button><button class="w-pill" data-s>🔀 New flows</button></div>`,
        }, (sv, ro) => {
          const hs = mkFlows(seed), live = [...Array(n).keys()].filter((i) => !(fail && i === 0));
          const pick = hs.map((h) => live[h % live.length]);
          const count = [...Array(n)].map((_, i) => pick.filter((p) => p === i).length);
          const gap = 300 / n, sx = (i) => 30 + gap * i + gap / 2;
          sv.innerHTML = `
            ${[...Array(n)].map((_, i) => { const x = sx(i), dead = fail && i === 0, over = count[i] > 3; return `<path d="M60 150 L ${x} 52 L 300 150" stroke="${dead ? '#E3E7F6' : over ? C.coral2 : '#DCE3F7'}" stroke-width="${dead ? 3 : 6}" fill="none" stroke-linejoin="round"/>
              <g transform="translate(${x - 24} 26)">${sw(48, dead ? '#9AA1C8' : C.ink)}</g>${dead ? `<g transform="translate(${x + 14} 14)">${cross()}</g>` : ''}
              ${tx(x, 18, dead ? 'down' : `${count[i]} flow${count[i] === 1 ? '' : 's'}`, { size: 10.5, weight: 800, color: dead ? C.muted : over ? '#B5321E' : '#0B7A60' })}`; }).join('')}
            ${pick.map((p, k) => flow(`M60 ${150} L ${sx(p) + (k % 3 - 1) * 4} 52 L 300 150`, { color: FCOL[k], dur: 2, dots: 1, delay: k * .22, r: 3.6, width: .1 })).join('')}
            <g transform="translate(34 140)">${sw(52, C.lilac)}</g>${tx(60, 184, 'leaf A', { size: 11, weight: 800 })}
            <g transform="translate(274 140)">${sw(52, C.lilac)}</g>${tx(300, 184, 'leaf B', { size: 11, weight: 800 })}
            ${FCOL.map((c, k) => `<circle cx="${106 + k * 21}" cy="204" r="6" fill="${c}"/>`).join('')}${tx(180, 186, '8 flows', { size: 10.5, color: C.muted })}`;
          const worst = Math.max(...count);
          ro.innerHTML = worst > 3 ? bad(`One path has ${worst} flows but fits 3: congestion`) + (n === 2 ? note('Add spines') : note('Hashing isn’t perfectly even'))
            : good(`${live.length} paths in use, busiest has ${worst} flows`) + (fail ? note('Lost a spine, kept going') : '');
          press(el, n, 'data-n'); el.querySelector('[data-f]').setAttribute('aria-pressed', String(fail));
        });
        el.onclick = (e) => {
          const b = e.target.closest('[data-n]');
          if (b) n = +b.dataset.n; else if (e.target.closest('[data-f]')) fail = !fail; else if (e.target.closest('[data-s]')) seed = (seed * 31 + 17) % 9973; else return;
          paint();
        };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Fact',
      title: 'How big real fabrics get',
      body: `<ul><li><b>Meta, 2014</b>: “pods” of <b>48 racks</b>, each pod with 4 fabric switches, tied together by <b>4 planes of spines</b>. It gave 10 times the capacity inside the building of its old cluster design. Only <b>[[BGP|bgp]]</b> was used for routing.</li>
             <li><b>Google, 2015</b>: its Jupiter Clos networks grew 100 times in ten years, to over <b>1 petabit per second</b> between the two halves of the network.</li></ul>`,
      key: 'Same simple pattern, repeated at huge scale.',
      scene: () => svg(`
        ${at(114, 22, datacenter(), { s: 1 })}
        ${stat(14, 120, '48', 'racks per pod', { color: C.lilac, d: .4, w: 106 })}${stat(127, 120, '4', 'spine planes', { color: C.sky, d: .55, w: 106 })}${stat(240, 120, '10×', 'more capacity', { color: C.mint, d: .7, w: 106 })}
        ${txt(180, 202, 'Meta Altoona fabric, 2014', { size: 10, color: C.muted, d: .8 })}
        ${pill(180, 232, 'Google Jupiter, 2015: over 1 Pbps', { bg: C.ink, size: 10.5, d: 1 })}
      `, { label: 'A data centre with stats: 48 racks per pod, 4 spine planes, 10 times more capacity, and Google Jupiter over 1 petabit per second' }),
    },
    {
      tag: 'Big idea',
      title: 'Grow by adding spines',
      body: `<p>If a leaf has more bandwidth down to its servers than up to the spines, it is <b>[[oversubscribed|oversubscription]]</b>. 80 Gbps below and 20 Gbps above is <b>4:1</b>.</p>
             <p>Need more? Add spines and uplinks, no forklift upgrade. Meta started at 4:1 rack-to-rack, using 12 of 48 possible spines per plane, with room to grow towards 1:1.</p>`,
      key: 'Scale out with more of the same box.',
      scene: () => svg(`
        ${[[0, 2, '4:1', C.coral], [180, 4, '2:1', C.mint]].map(([ox, k, r, c], j) => `<g class="rise" style="--d:${j * .3}s">${panel(ox + 10, 14, 160, 232, { fill: '#fff', anim: 'none' })}
          ${[...Array(k)].map((_, i) => { const x = ox + 90 + (i - (k - 1) / 2) * 34; return `<path d="M${x} 66 L ${ox + 90} 122" stroke="${c}" stroke-width="3"/><g transform="translate(${x - 14} 44)">${sw(28, C.ink)}</g>`; }).join('')}
          <g transform="translate(${ox + 62} 118)">${sw(56, C.lilac)}</g>
          ${[...Array(8)].map((_, i) => `<path d="M${ox + 90} 144 L ${ox + 27 + i * 18} 176" stroke="#C3CBEA" stroke-width="1.8"/><rect x="${ox + 20 + i * 18}" y="176" width="14" height="22" rx="3" fill="${C.steel2}"/>`).join('')}
          ${tx(ox + 90, 32, `${k} × 10 up = ${k * 10} Gbps`, { size: 10.5, color: C.ink2 })}${tx(ox + 90, 214, '8 × 10 down = 80 Gbps', { size: 10.5, color: C.ink2 })}
          <rect x="${ox + 62}" y="222" width="56" height="20" rx="10" fill="${c}"/>${tx(ox + 90, 236, r, { size: 12, color: '#fff', weight: 800 })}</g>`).join('')}
      `, { label: 'A leaf with two uplinks is 4 to 1 oversubscribed; with four uplinks it is 2 to 1' }),
    },
    {
      tag: 'Careful',
      title: 'Hashing can’t see elephants',
      body: `<p>ECMP picks a path by hashing each flow’s addresses and ports. It doesn’t know how <b>big</b> a flow is. Two huge “elephant” flows, like backups, can land on the same spine while others sit idle.</p>
             <p>Engineers watch link use and design for it. Meta, for example, connected servers at 10G and fabric links at 40G, partly to limit the effect of elephant flows.</p>`,
      key: 'Even spreading of flows is not even spreading of bytes.',
      scene: () => svg(`
        ${[60, 140, 220, 300].map((x, i) => `<path d="M40 210 L ${x} 60 L 320 210" stroke="${i === 1 ? C.coral2 : '#DCE3F7'}" stroke-width="${i === 1 ? 10 : 6}" fill="none" stroke-linejoin="round" class="fadein" style="--d:${i * .1}s"/><g class="pop" style="--d:${.2 + i * .1}s"><g transform="translate(${x - 22} 46)">${sw(44, C.ink)}</g></g>`).join('')}
        ${flow('M40 210 L 140 60 L 320 210', { color: C.coral, dur: 2.4, dots: 2, delay: .6, r: 9, width: .1 })}
        ${flow('M40 210 L 220 60 L 320 210', { color: C.mint, dur: 2, dots: 1, delay: .9, r: 3.2, width: .1 })}
        ${flow('M40 210 L 300 60 L 320 210', { color: C.mint, dur: 2, dots: 1, delay: 1.1, r: 3.2, width: .1 })}
        ${pill(140, 24, 'two elephants here', { bg: C.coral, size: 10, d: 1 })}${pill(264, 24, 'mice', { bg: C.mint, size: 10, d: 1.1 })}
        ${at(18, 200, sw(44, C.lilac), { d: .3 })}${at(298, 200, sw(44, C.lilac), { d: .3 })}
      `, { label: 'Four spine paths: two big elephant flows crowd one path while small flows use others' }),
    },
    {
      tag: 'Recap',
      title: 'Wide, flat and repeatable',
      body: `<ul><li>Inside a data centre, <b>east-west</b> traffic dominates.</li><li><b>Leaf-spine</b> (a Clos network) wires every leaf to every spine: two hops between any servers.</li><li><b>ECMP</b> spreads flows over the spines. Add spines to grow and to lower <b>oversubscription</b>.</li></ul>`,
      scene: () => {
        const S = [[100, 70], [180, 70], [260, 70]], L = [[60, 170], [140, 170], [220, 170], [300, 170]];
        return svg(`${ground()}
          ${mesh(S.map(([x, y]) => [x, y + 13]), L.map(([x, y]) => [x, y - 13]))}
          ${S.map(([x, y], i) => at(x - 24, y - 13, sw(48, C.ink), { d: .1 + i * .1 })).join('')}
          ${L.map(([x, y], i) => at(x - 22, y - 13, sw(44, C.lilac), { d: .3 + i * .1 })).join('')}
          ${flow('M60 157 L 180 83 L 300 157', { color: C.mint, dur: 1.6, dots: 2, delay: .8 })}
          ${at(282, 196, nimbus({ mood: 'wink' }), { s: .72, anim: 'float', d: 1 })}
        `, { label: 'Recap: a small leaf-spine network with traffic going leaf to spine to leaf' });
      },
    },
  ],
  quiz: [
    { q: 'In a big data centre, which traffic is usually much larger?', options: ['North-south, to users', 'Both are always equal', 'East-west, server to server', 'Traffic to printers'], answer: 2, why: 'Meta reported machine-to-machine traffic was orders of magnitude larger than traffic to the internet.' },
    { q: 'In leaf-spine, what is each leaf connected to?', options: ['Only the next leaf', 'One core router', 'The internet directly', 'Every spine'], answer: 3, why: 'Every leaf links to every spine, so any two servers are leaf → spine → leaf apart.' },
    { q: 'One of four spines fails. What happens?', options: ['Traffic shares the other three spines', 'The whole data centre stops', 'Leaves connect to each other', 'All flows must restart on the internet'], answer: 0, why: '[[ECMP|ecmp]] uses the remaining equal paths, so you lose some capacity, not the network.' },
    { q: 'Why does ECMP hash per flow instead of spraying each packet on a random path?', options: ['It is cheaper', 'So one connection’s packets take the same path and stay in order', 'To use fewer spines', 'Hashing is a legal rule'], answer: 1, why: 'RFC 2992: the same flow keeps the same next hop, which TCP prefers.' },
  ],
  recap: 'Data centres carry mostly <b>east-west</b> traffic. A <b>leaf-spine</b> (Clos) fabric links every leaf to every spine, and <b>ECMP</b> spreads flows across them; add spines to grow.',
  sources: [
    { label: 'RFC 7938: Use of BGP for Routing in Large-Scale Data Centers (Clos, ECMP)', url: 'https://www.rfc-editor.org/rfc/rfc7938.html' },
    { label: 'Meta Engineering (2014): Introducing data center fabric', url: 'https://engineering.fb.com/2014/11/14/production-engineering/introducing-data-center-fabric-the-next-generation-facebook-data-center-network/' },
    { label: 'Google, SIGCOMM 2015: Jupiter Rising, a decade of Clos topologies', url: 'https://research.google/pubs/jupiter-rising-a-decade-of-clos-topologies-and-centralized-control-in-googles-datacenter-network/' },
    { label: 'Cisco: Massively Scalable Data Center network fabric white paper (leaf-spine)', url: 'https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/white-paper-c11-743245.html' },
    { label: 'RFC 2992: Analysis of an Equal-Cost Multi-Path Algorithm', url: 'https://www.rfc-editor.org/rfc/rfc2992.html' },
  ],
};
