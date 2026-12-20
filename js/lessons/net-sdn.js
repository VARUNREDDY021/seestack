import { svg, at, C, server, person, office, check, cross, flow, pill, txt, bubble, nimbus, ground, panel, worldMap, pin } from '../art.js';
import { onMap } from '../geo.js';
import { router, switchBox, packet, core, gauge, stat } from '../art2.js';
import { tx, area, widget, good, bad, note } from '../kit.js';

// Small pieces for this lesson (flat fills; light.js shades them).
/** Traffic light, ~14 x 36. */
const light = (on = C.mint) => `<rect x="5" y="22" width="4" height="14" fill="${C.ink2}"/><rect width="14" height="26" rx="5" fill="${C.ink}"/>${[C.coral, C.sun, C.mint].map((c, i) => `<circle cx="7" cy="${6 + i * 7}" r="2.6" fill="${c === on ? c : '#4A507C'}"/>`).join('')}`;
/** Control-room screen with a little map, ~84 x 62. */
const screen = () => `<rect width="84" height="54" rx="8" fill="${C.ink}"/><rect x="5" y="5" width="74" height="44" rx="4" fill="#26305E"/>
  <path d="M10 18 H74 M10 36 H74 M26 9 V46 M56 9 V46" stroke="#7F8FD6" stroke-width="2"/>${[[26, 18], [56, 18], [26, 36], [56, 36]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="3" fill="${[C.mint, C.mint, C.sun, C.mint][i]}" class="blink" style="--d:${i * .3}s"/>`).join('')}
  <path d="M36 54 l-4 8 h20 l-4 -8z" fill="${C.ink2}"/>`;
/** Small switch tile used in diagrams, ~44 x 30. */
const sw = (c = C.steel) => `<rect width="44" height="30" rx="8" fill="${c}"/>${[0, 1, 2, 3].map((i) => `<rect x="${7 + i * 8}" y="9" width="6" height="5" rx="1" fill="#0C1033"/><circle cx="${10 + i * 8}" cy="21" r="1.6" fill="${i === 2 ? C.sun : C.mint}"/>`).join('')}`;

const ROW = (x, y, w, cells, { fill = '#fff', d = 0, bold = false } = {}) => `<g class="rise" style="--d:${d}s"><rect x="${x}" y="${y}" width="${w}" height="30" rx="9" fill="${fill}" stroke="#D5DCF7" stroke-width="1.4"/>${cells.map(([t, cx, col]) => `<text x="${x + cx}" y="${y + 19.5}" font-size="10.5" font-weight="${bold ? 800 : 700}" fill="${col || C.ink}" font-family="ui-monospace, Menlo, monospace">${t}</text>`).join('')}</g>`;

export default {
  id: 'net-sdn',
  title: 'Software-defined networking',
  steps: [
    {
      tag: 'Story',
      title: 'One control room for the whole city',
      body: `<p>In an old town, a police officer stands at every junction and decides on their own when cars may go. Nobody sees the whole picture.</p>
             <p>A modern city has a <b>traffic control room</b>. It watches every road and sets every light at once. <b>[[Software-defined networking|sdn]]</b> brings that control room to networks.</p>`,
      key: 'See everything, set everything, from one place.',
      scene: () => svg(`
        <g class="fadein"><path d="M0 120 H360 M0 206 H360 M90 70 V260 M250 70 V260" stroke="#C9D3F5" stroke-width="22"/><path d="M0 120 H360 M0 206 H360 M90 70 V260 M250 70 V260" stroke="#fff" stroke-width="2" stroke-dasharray="8 9"/></g>
        ${[[96, 82], [256, 82], [96, 168], [256, 168]].map(([x, y], i) => `<path d="M180 62 C 180 ${y - 8}, ${x + 7} ${y - 20}, ${x + 7} ${y}" stroke="${C.lilac}" stroke-width="2" fill="none" stroke-dasharray="4 5" class="dash"/>${at(x, y, light(i === 1 ? C.coral : C.mint), { d: .3 + i * .1 })}`).join('')}
        ${at(138, 8, screen(), { d: .1 })}${pill(278, 22, 'control room', { bg: C.lilac, size: 10.5, d: .4 })}
        ${flow('M0 120 L 360 120', { color: C.sky, dur: 2.4, dots: 3, delay: .5, width: 0.1 })}
        ${flow('M90 260 L 90 70', { color: C.coral, dur: 2, dots: 2, delay: .8, width: 0.1 })}
        ${flow('M360 206 L 0 206', { color: C.mint, dur: 2.6, dots: 3, delay: .6, width: 0.1 })}
        ${txt(176, 250, 'every light set from one place', { size: 10.5, color: C.ink2, d: 1 })}
      `, { label: 'A city grid of roads whose traffic lights are all set from one control room screen' }),
    },
    {
      tag: 'Big idea',
      title: 'Every router has a brain and muscles',
      body: `<ul><li>The <b>[[control plane|control-plane]]</b> is the brain. It talks with neighbours (for example with [[BGP|bgp]]) and decides the routes, building a [[routing table|routing-table]].</li>
             <li>The <b>[[data plane|data-plane]]</b> is the muscle. It moves each [[packet|packet]] very fast by looking it up in that table.</li></ul>
             <p>In a classic network, every box has both, and every box decides on its own.</p>`,
      key: 'Control plane decides. Data plane does.',
      scene: () => svg(`
        ${panel(44, 26, 272, 196, { fill: '#fff', r: 22, d: 0 })}
        <rect x="44" y="26" width="272" height="96" rx="22" fill="${C.lilac2}" class="fadein" style="--d:.1s"/><path d="M44 122 H316" stroke="#D5DCF7" stroke-width="2"/>
        ${pill(96, 42, 'control plane', { bg: C.lilac, size: 10.5, d: .2 })}${pill(92, 140, 'data plane', { bg: C.sky, size: 10.5, d: .3 })}
        ${at(62, 56, core(C.lilac), { s: .9, d: .3 })}
        ${ROW(136, 58, 168, [['10.1.0.0/16', 10], ['→ port 1', 104, '#5638C9']], { d: .5 })}${ROW(136, 90, 168, [['10.2.0.0/16', 10], ['→ port 3', 104, '#5638C9']], { d: .6 })}
        ${flow('M10 186 L 350 186', { color: C.sky, dur: .9, dots: 5, delay: .6 })}
        ${txt(180, 214, 'a quick lookup for every packet', { size: 10.5, color: C.muted, d: .8 })}
        ${at(4, 52, router({ color: C.steel3 }), { s: .5, d: .4 })}${at(326, 52, router({ color: C.steel3 }), { s: .5, d: .4 })}
        ${txt(180, 248, 'smart but slower above, simple and fast below', { size: 10.5, color: C.ink2, d: 1 })}
      `, { label: 'Inside a router: the control plane brain builds a table above, and the data plane moves packets quickly below' }),
    },
    {
      tag: 'Big idea',
      title: 'SDN: move the brain out',
      body: `<p>The Open Networking Foundation defines SDN as the <b>physical separation</b> of the control plane from the forwarding (data) plane, where one control plane controls several devices.</p>
             <p>That brain is the <b>[[SDN controller|sdn-controller]]</b>: software with a view of the whole network. The [[switches|switch]] keep only the fast job: forwarding.</p>`,
      key: 'One logical brain, many simple switches.',
      scene: () => svg(`
        ${at(150, 14, core(C.lilac), { d: .1 })}${pill(276, 44, 'controller', { bg: C.lilac, size: 11, d: .3 })}${txt(276, 72, 'sees the whole network', { size: 10, color: C.muted, d: .4 })}
        ${[[30, 150], [118, 120], [198, 120], [286, 150]].map(([x, y], i) => `<path d="M180 74 C 180 100, ${x + 22} ${y - 30}, ${x + 22} ${y}" stroke="${C.lilac}" stroke-width="2.2" fill="none" stroke-dasharray="5 5" class="dash"/>`).join('')}
        <path d="M52 166 L 140 136 L 220 136 L 308 166 M140 136 L 308 166 M52 166 L 220 136" stroke="#C3CBEA" stroke-width="3" fill="none" class="fadein" style="--d:.3s"/>
        ${[[30, 150], [118, 120], [198, 120], [286, 150]].map(([x, y], i) => at(x, y, sw(), { d: .3 + i * .1 })).join('')}
        ${flow('M52 166 L 140 136 L 220 136 L 308 166', { color: C.sky, dur: 1.8, dots: 2, delay: .8 })}
        ${txt(180, 214, 'switches only forward', { size: 10.5, color: C.ink2, d: .9 })}

      `, { label: 'A controller above sends instructions to four simple switches that forward packets between them' }),
    },
    {
      tag: 'Big idea',
      title: 'Flow tables: match, then act',
      body: `<p>With <b>[[OpenFlow|openflow]]</b>, the controller can add, update and delete rules in each switch’s <b>[[flow table|flow-table]]</b>. Each rule has a <b>match</b>, a <b>priority</b>, <b>counters</b> and <b>instructions</b>.</p>
             <p>A packet that matches nothing hits the lowest rule, the <b>table-miss</b> entry. It often says: “ask the controller”.</p>`,
      key: 'Match fields in, instruction out.',
      scene: () => svg(`
        ${at(14, 22, packet({ color: C.coral, label: 'packet' }), { s: 1.3 })}
        ${pill(150, 36, 'flow table in the switch', { bg: C.ink, size: 10.5, d: .2 })}
        ${ROW(14, 64, 332, [['MATCH', 12, C.muted], ['ACTION', 182, C.muted], ['HITS', 288, C.muted]], { fill: '#F2F5FF', d: .3, bold: true })}
        ${ROW(14, 100, 332, [['to 10.2.0.0/16', 12], ['out port 3', 182, '#0B6B54'], ['1,204', 288]], { d: .45 })}
        ${ROW(14, 136, 332, [['TCP port 22, guest', 12], ['drop', 182, '#B5321E'], ['37', 288]], { d: .6 })}
        ${ROW(14, 172, 332, [['anything else', 12], ['ask controller', 182, '#5638C9'], ['5', 288]], { fill: C.lilac2, d: .75 })}
        ${txt(92, 222, 'table-miss: lowest priority', { size: 10, color: C.muted, d: .9 })}
        ${at(280, 206, core(C.lilac), { s: .7, d: 1 })}
        ${flow('M250 202 C 262 214, 270 226, 282 232', { color: C.lilac, dur: 1.1, dots: 1, delay: 1.1, r: 3.6, width: 1.8 })}
      `, { label: 'A flow table with rules: send to port 3, drop, and a table-miss rule that asks the controller' }),
    },
    {
      tag: 'Try it',
      title: 'Be the controller',
      body: `<p>Two flows go from site A to site B: <b>video, 8 Gbps</b> (urgent) and <b>backup, 6 Gbps</b> (can wait). Each path carries 10 Gbps. The top path is shorter.</p>
             <p>Compare switches deciding alone with a controller that sees everything. Then cut the top link.</p>`,
      key: 'A whole-network view can use every path and protect what matters.',
      mount(el) {
        let ctl = false, cut = false;
        const paint = widget(el, {
          view: '0 0 360 210', label: 'Two flows between two sites over a short top path and a longer bottom path',
          controls: `<div class="w-row"><button class="w-pill" data-c="0">Switches alone</button><button class="w-pill" data-c="1">Controller</button></div><div class="w-row"><button class="w-pill" data-x>✂️ Cut top link</button></div>`,
        }, (sv, ro) => {
          // Gbps on each path, and what each flow gets.
          let top = 0, bot = 0, vid = 8, bak = 6;
          if (cut) { bot = ctl ? 10 : 14; if (ctl) { vid = 8; bak = 2; } else { vid = 8 * 10 / 14; bak = 6 * 10 / 14; } }
          else if (ctl) { top = 8; bot = 6; }
          else { top = 14; vid = 8 * 10 / 14; bak = 6 * 10 / 14; }
          const col = (u) => (u > 10 ? C.coral : u > 0 ? C.mint : '#C9D0EC');
          const lab = (u, x, y) => tx(x, y, cut && u === top ? 'cut' : `${Math.round(u * 10)}%`, { size: 11, weight: 800, color: u > 10 ? '#B5321E' : u > 0 ? '#0B7A60' : C.muted });
          const vTop = !cut, bTop = !cut && !ctl;
          sv.innerHTML = `
            ${ctl ? `<g transform="translate(160 0) scale(.62)">${core(C.lilac)}</g>${[[110, 56], [250, 56], [180, 150]].map(([x, y]) => `<path d="M180 38 L ${x} ${y}" stroke="${C.lilac}" stroke-width="1.8" stroke-dasharray="4 5"/>`).join('')}` : ''}
            <path d="M74 104 L 160 64 L 202 64 L 288 104" stroke="${cut ? '#E3E7F6' : col(top)}" stroke-width="8" fill="none" stroke-linecap="round" opacity=".55"/>
            <path d="M74 122 L 140 166 L 220 166 L 288 122" stroke="${col(bot)}" stroke-width="8" fill="none" stroke-linecap="round" opacity=".55"/>
            ${cut ? `<g transform="translate(117 64)">${cross()}</g>` : ''}
            ${vTop ? flow('M74 100 L 160 60 L 202 60 L 288 100', { color: C.coral, dur: 1.4, dots: 2 }) : flow('M74 118 L 140 162 L 220 162 L 288 118', { color: C.coral, dur: 1.6, dots: 2 })}
            ${bTop ? flow('M74 108 L 160 68 L 202 68 L 288 108', { color: C.sky, dur: 1.4, dots: 2, delay: .3 }) : flow('M74 126 L 140 170 L 220 170 L 288 126', { color: C.sky, dur: 1.6, dots: bak < 6 ? 1 : 2, delay: .3 })}
            <g transform="translate(159 50)">${sw()}</g><g transform="translate(118 152)">${sw()}</g><g transform="translate(198 152)">${sw()}</g>
            <g transform="translate(10 76) scale(.75)">${office({ accent: C.sky })}</g>${tx(37, 154, 'site A', { size: 11, weight: 800 })}
            <g transform="translate(296 76) scale(.75)">${office({ accent: C.mint })}</g>${tx(323, 154, 'site B', { size: 11, weight: 800 })}
            ${lab(top, 181, 44)}${lab(bot, 180, 202)}
            <circle cx="20" cy="18" r="6" fill="${C.coral}"/>${tx(32, 22, `video ${vid.toFixed(1)} of 8`, { size: 10.5, anchor: 'start' })}
            <circle cx="20" cy="38" r="6" fill="${C.sky}"/>${tx(32, 42, `backup ${bak.toFixed(1)} of 6`, { size: 10.5, anchor: 'start' })}`;
          ro.innerHTML = cut
            ? (ctl ? good('Video keeps all 8 Gbps; backup slows to 2 and catches up later') : bad('Both squeeze into one path: the urgent video loses about 30%'))
            : (ctl ? good('Video on top, backup below: no path overloaded') : bad('Both take the shortest path: top is 140% full, bottom sits idle'));
          el.querySelectorAll('[data-c]').forEach((b) => b.setAttribute('aria-pressed', String((b.dataset.c === '1') === ctl)));
          el.querySelector('[data-x]').setAttribute('aria-pressed', String(cut));
        });
        el.onclick = (e) => {
          const c = e.target.closest('[data-c]'), x = e.target.closest('[data-x]');
          if (c) ctl = c.dataset.c === '1'; else if (x) cut = !cut; else return;
          paint();
        };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Fact',
      title: 'Google’s B4: SDN at planet scale',
      body: `<p>In a 2013 paper, Google described <b>B4</b>, the private network linking its data centres around the world. It uses OpenFlow to control fairly simple switches.</p>
             <p>Its central traffic engineering drives links to <b>near 100%</b> use. The paper says wide-area links are usually run at only <b>30–40%</b> on average, to leave room for failures.</p>`,
      key: 'Seeing the whole network lets you use all of it.',
      scene: () => {
        const W = 336, P = (c) => { const p = onMap(c, W); return [12 + p.x, 14 + p.y]; };
        const S = [[37.4, -122], [33.7, -84.4], [53.3, -6.3], [1.35, 103.8], [50.1, 8.7]].map(P);
        return svg(`
          ${at(12, 14, worldMap(W), { anim: 'fadein' })}
          ${[[0, 1], [1, 2], [2, 4], [4, 3], [0, 3]].map(([a, b], i) => { const [x1, y1] = S[a], [x2, y2] = S[b]; return flow(`M${x1} ${y1} Q ${(x1 + x2) / 2} ${Math.min(y1, y2) - 26} ${x2} ${y2}`, { color: C.lilac, dur: 1.6, dots: 1, delay: .3 + i * .15, r: 3.6, width: 2 }); }).join('')}
          ${S.map(([x, y], i) => at(x, y, pin(C.coral), { s: .8, d: .2 + i * .1 })).join('')}
          ${at(40, 170, gauge(.35, { color: C.sun }), { s: 1.1, d: .6 })}${txt(78, 246, 'typical: 30–40%', { size: 10.5, d: .7 })}
          ${at(214, 170, gauge(.97, { color: C.mint }), { s: 1.1, d: .8 })}${txt(252, 246, 'B4: near 100%', { size: 10.5, d: .9 })}
        `, { label: 'Google data centres linked across a world map; link use near 100 percent compared with a typical 30 to 40 percent' });
      },
    },
    {
      tag: 'Careful',
      title: 'Don’t make one brain a single point of failure',
      body: `<p>If everything depends on one controller, losing it is a disaster. B4 runs several copies on different servers, and an election picks the one in charge.</p>
             <p>OpenFlow switches that lose all controllers keep using the flow rules they already have (or fall back to normal switching), so traffic keeps moving. Only changes stop.</p>`,
      key: 'Logically one brain, physically several copies.',
      scene: () => svg(`
        ${[0, 1, 2].map((i) => `${at(44 + i * 100, 18, core([C.lilac, C.lilac, '#B7BEDF'][i]), { s: .9, d: i * .15 })}${i === 2 ? at(98 + i * 100, 18, cross(), { d: .8 }) : ''}`).join('')}
        ${pill(71, 92, 'in charge', { bg: C.mint, size: 10, d: .6 })}${pill(171, 92, 'standby', { bg: C.ink2, size: 10, d: .7 })}${pill(271, 92, 'crashed', { bg: C.coral, size: 10, d: .9 })}
        ${[56, 158, 260].map((x, i) => `<path d="M71 114 C 71 140, ${x + 22} 136, ${x + 22} 160" stroke="${C.lilac}" stroke-width="2" fill="none" stroke-dasharray="4 5" class="dash"/>${at(x, 160, sw(), { d: .4 + i * .1 })}`).join('')}
        ${flow('M78 175 L 158 175 L 260 175', { color: C.sky, dur: 1.6, dots: 3, delay: .8 })}
        ${txt(180, 222, 'traffic keeps flowing on existing rules', { size: 10.5, color: C.ink2, d: 1 })}
      `, { label: 'Three controller copies: one in charge, one on standby, one crashed; switches keep forwarding' }),
    },
    {
      tag: 'Recap',
      title: 'Brain out, muscles stay',
      body: `<ul><li>Every network has a <b>control plane</b> (decides) and a <b>data plane</b> (forwards).</li><li><b>SDN</b> moves the deciding into a <b>controller</b> with a whole-network view.</li><li>The controller writes <b>flow table</b> rules, for example with <b>OpenFlow</b>. Run several copies of it.</li></ul>`,
      scene: () => svg(`${ground()}
        ${at(150, 30, core(C.lilac), { d: .1 })}
        ${[[40, 196], [158, 196], [276, 196]].map(([x, y], i) => `<path d="M180 92 C 180 140, ${x + 22} 150, ${x + 22} ${y}" stroke="${C.lilac}" stroke-width="2.2" fill="none" stroke-dasharray="5 5" class="dash"/>${at(x, y, sw(), { d: .3 + i * .15 })}`).join('')}
        ${flow('M62 210 L 180 210 L 298 210', { color: C.mint, dur: 1.6, dots: 2, delay: .8 })}
        ${at(254, 40, nimbus({ mood: 'wink' }), { s: .9, anim: 'float', d: 1 })}
      `, { label: 'Recap: a controller brain above three simple switches that forward traffic' }),
    },
  ],
  quiz: [
    { q: 'Which part of a switch moves each packet, fast, using a table?', options: ['The control plane', 'The data plane', 'The DNS server', 'The management screen'], answer: 1, why: 'The [[data plane|data-plane]] forwards; the [[control plane|control-plane]] decides what goes in the table.' },
    { q: 'What does SDN move out of each switch?', options: ['The ports', 'The power supply', 'The decision-making (control plane)', 'The cables'], answer: 2, why: 'ONF: SDN physically separates the control plane from the forwarding plane.' },
    { q: 'A packet matches no rule, and the table-miss rule says “send to controller”. What happens next?', options: ['The controller sees it and can add a new rule', 'The switch reboots', 'The packet loops forever', 'The internet goes down'], answer: 0, why: 'With [[OpenFlow|openflow]] the controller can add, update and delete flow entries in response.' },
    { q: 'Why could Google run B4’s links near 100% full?', options: ['Its cables are extra thick', 'It turned off backups', 'It has no users', 'A central view places flows by path and priority'], answer: 3, why: 'Central traffic engineering spreads flows over paths and protects urgent traffic.' },
  ],
  recap: '<b>SDN</b> separates the <b>control plane</b> (deciding) from the <b>data plane</b> (forwarding). A <b>controller</b> with a whole-network view writes <b>flow table</b> rules into simple switches.',
  sources: [
    { label: 'Open Networking Foundation: Software-Defined Networking (SDN) Definition', url: 'https://opennetworking.org/sdn-definition/' },
    { label: 'RFC 7426: SDN Layers and Architecture Terminology (control, forwarding, management planes)', url: 'https://www.rfc-editor.org/rfc/rfc7426.html' },
    { label: 'ONF: OpenFlow Switch Specification 1.5.1 (flow tables, table-miss, fail modes)', url: 'https://opennetworking.org/wp-content/uploads/2014/10/openflow-switch-v1.5.1.pdf' },
    { label: 'Google, SIGCOMM 2013: B4, Experience with a Globally-Deployed Software Defined WAN', url: 'https://research.google/pubs/b4-experience-with-a-globally-deployed-software-defined-wan/' },
  ],
};
