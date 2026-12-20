import { svg, at, C, server, laptop, office, datacenter, truck, gear, flow, pill, txt, nimbus, ground, drawLine, worldMap, pin } from '../art.js';
import { router, queue, stopwatch, stat, packet } from '../art2.js';
import { onMap } from '../geo.js';
import { tx, widget, good, bad, note, pills, press } from '../kit.js';

const FIBRE = 200000; // km per second, roughly two thirds of light speed in a vacuum
const NY = [40.71, -74.01];
// Great-circle distances from High Performance Browser Networking, table 1-1. The first route is an example.
const ROUTES = [
  { id: 'city', label: '50 km', name: 'a server 50 km away', km: 50, to: null },
  { id: 'sf', label: '→ SF', name: 'New York → San Francisco', km: 4148, to: [37.77, -122.42] },
  { id: 'ldn', label: '→ London', name: 'New York → London', km: 5585, to: [51.51, -0.13] },
  { id: 'syd', label: '→ Sydney', name: 'New York → Sydney', km: 15993, to: [-33.87, 151.21] },
];
const SPEEDS = [[10, '10 Mb/s'], [100, '100 Mb/s'], [1000, '1 Gb/s']];

const fmt = (s) => (s < 1 ? `${+(s * 1000).toFixed(s < 0.01 ? 1 : 0)} ms` : s < 120 ? `${+s.toFixed(1)} s` : `${+(s / 60).toFixed(1)} min`);

/** A pipe segment for the bottleneck scene. */
const pipe = (x, w, y, h, c) => `<rect x="${x}" y="${y - h / 2}" width="${w}" height="${h}" rx="${Math.min(10, h / 2)}" fill="${c}" fill-opacity=".22" stroke="${c}" stroke-width="2"/>`;

export default {
  id: 'net-latency',
  title: 'Latency, bandwidth, throughput',
  steps: [
    {
      tag: 'Story',
      title: 'The road between two towns',
      body: `<p>Picture a road between two towns. How long one lorry takes to drive it is the <b>[[latency]]</b>. How many lanes the road has is the <b>[[bandwidth]]</b>.</p>
             <p>How many lorries really arrive each hour, after jams and roadworks, is the <b>[[throughput]]</b>. Three different words, three different things.</p>`,
      key: 'Latency is time, bandwidth is width, throughput is what you actually get.',
      scene: () => svg(`${ground(236)}
        ${at(4, 140, office(), { s: .9 })}${at(242, 160, datacenter(), { s: .82, d: .1 })}
        <rect x="64" y="172" width="180" height="56" rx="8" fill="${C.steel2}"/>
        ${[190, 209].map((y) => `<path d="M72 ${y} H236" stroke="#fff" stroke-opacity=".7" stroke-width="2" stroke-dasharray="10 9"/>`).join('')}
        ${[[174, 0, 3.4], [193, -1.4, 4.2], [212, -2.6, 3.8]].map(([y, b, dur]) => `<g><g transform="translate(60 ${y - 1}) scale(.4)">${truck()}</g><animateTransform attributeName="transform" type="translate" values="0 0; 158 0" dur="${dur}s" begin="${b}s" repeatCount="indefinite"/></g>`).join('')}
        ${pill(180, 34, 'latency: time for one trip', { bg: C.coral, size: 10.5, d: .3 })}
        ${pill(180, 64, 'bandwidth: number of lanes', { bg: C.sky, size: 10.5, d: .5 })}
        ${pill(180, 94, 'throughput: lorries arriving', { bg: C.mint, size: 10.5, d: .7 })}
        ${drawLine('M64 162 H244', { color: C.coral, width: 2, d: .9, len: 190 })}
      `, { label: 'A three-lane road between an office and a data centre, with lorries driving along it' }),
    },
    {
      tag: 'Big idea',
      title: 'There and back: the round trip',
      body: `<p>Latency is the time for data to get from one place to another. Most tools measure it <b>there and back</b>: the <b>[[round-trip time|rtt]]</b>, or RTT.</p>
             <p>A question cannot be answered faster than one round trip. Setting up a new HTTPS connection costs a few round trips before the first byte of the page arrives.</p>`,
      key: 'Every question costs at least one round trip.',
      scene: () => svg(`
        ${at(14, 96, laptop(), { s: 1 })}${at(298, 88, server(), { s: 1, d: .1 })}
        ${flow('M92 112 C 150 62, 230 62, 292 104', { color: C.sky, dur: 1.6, dots: 1, delay: .3 })}
        ${flow('M292 132 C 230 186, 150 186, 92 140', { color: C.mint, dur: 1.6, dots: 1, delay: 1.1 })}
        ${pill(190, 56, 'request: one way', { bg: C.sky, size: 10.5, d: .4 })}
        ${pill(190, 196, 'reply: back again', { bg: C.mint, size: 10.5, d: .8 })}
        ${at(174, 106, stopwatch(), { s: 1, d: .2 })}
        ${pill(190, 236, 'round trip = there + back', { bg: C.ink, size: 11, d: 1.1 })}
      `, { label: 'A request travels from a laptop to a server and the reply comes back; a stopwatch times the round trip' }),
    },
    {
      tag: 'Fact',
      title: 'Light in glass is slower',
      body: `<p>Signals in fibre-optic cable travel at about <b>200,000 km per second</b>, roughly two thirds of the speed of light in a vacuum.</p>
             <p>That is about <b>5 microseconds per km</b>. So 1,000 km of fibre takes at least 5 ms one way and 10 ms there and back. No upgrade beats physics.</p>`,
      key: 'Distance sets a minimum latency that no money can remove.',
      scene: () => svg(`
        ${[['vacuum', '300,000 km/s', 300, C.sun], ['glass fibre', '200,000 km/s', 200, C.sky]].map(([n, v, w, c], i) => `
          ${tx(18, 36 + i * 50, n, { size: 11, anchor: 'start', color: C.ink2 })}${tx(342, 36 + i * 50, v, { size: 11, anchor: 'end', color: C.ink })}
          <rect x="18" y="${44 + i * 50}" width="324" height="14" rx="7" fill="#fff" stroke="#DCE2F5"/>
          <rect x="18" y="${44 + i * 50}" width="${w * 1.08}" height="14" rx="7" fill="${c}" class="grow-x" style="--d:${.2 + i * .3}s"/>`).join('')}
        <path d="M18 150 C 90 120, 140 176, 200 150 S 300 126, 342 150" fill="none" stroke="#C9D3F5" stroke-width="12" stroke-linecap="round"/>
        ${flow('M18 150 C 90 120, 140 176, 200 150 S 300 126, 342 150', { color: C.sky, dur: 2.2, dots: 3, delay: .6, width: 3 })}
        ${stat(18, 184, '5 µs', 'per km, one way', { color: C.sky, d: .9, w: 100 })}
        ${stat(130, 184, '10 ms', '1,000 km round trip', { color: C.coral, d: 1.1, w: 100 })}
        ${stat(242, 184, '160 ms', 'NY ⇄ Sydney, best', { color: C.lilac, d: 1.3, w: 100 })}
      `, { label: 'Light speed in a vacuum compared with fibre, a glowing fibre cable, and three numbers: 5 µs per km, 10 ms for 1,000 km round trip, 160 ms New York to Sydney' }),
    },
    {
      tag: 'Try it',
      title: 'Distance vs a faster plan',
      body: `<p>Pick a route from New York and an internet speed. We count about <b>3 round trips</b> to start (TCP, TLS, then the request), plus the time to send the file. Red is waiting, blue is sending.</p>
             <p>Does a faster plan help the small page? The big film?</p>`,
      key: 'Small things are slowed by distance; big things by bandwidth.',
      mount(el) {
        let route = 'ldn', mbps = 100;
        const W = 336;
        const paint = widget(el, {
          view: '0 0 360 218', label: 'World map with a route, and two bars splitting load time into waiting and sending',
          controls: pills(ROUTES.map((r) => [r.id, r.label]), route, 'data-r') + pills(SPEEDS.map(([v, l]) => [String(v), l]), String(mbps), 'data-s'),
        }, (sv, ro) => {
          const r = ROUTES.find((x) => x.id === route);
          const rtt = (2 * r.km) / FIBRE, wait = 3 * rtt;
          const a = onMap(NY, W), b = r.to ? onMap(r.to, W) : a;
          const lift = Math.min(60, Math.abs(b.x - a.x) * 0.35 + 14);
          let out = `<g transform="translate(12 2)">${worldMap(W)}
            ${r.to ? `<path d="M${a.x} ${a.y} Q ${(a.x + b.x) / 2} ${Math.min(a.y, b.y) - lift} ${b.x} ${b.y}" fill="none" stroke="${C.coral}" stroke-width="2.6" stroke-dasharray="6 5"/>` : ''}
            <g transform="translate(${a.x} ${a.y})">${pin(C.coral)}</g>${r.to ? `<g transform="translate(${b.x} ${b.y})">${pin(C.sky)}</g>` : ''}</g>
            ${tx(180, 156, `${r.name} · ${r.km.toLocaleString('en-US')} km · round trip ≥ ${fmt(rtt)}`, { size: 10.5 })}`;
          [['1 MB page', 8], ['1 GB film', 8000]].forEach(([n, megabits], i) => {
            const send = megabits / mbps, total = wait + send, y = 166 + i * 30, bw = 216, x = 82;
            const ww = Math.max(2, (wait / total) * bw);
            out += `${tx(x - 6, y + 15, n, { size: 10.5, anchor: 'end', color: C.ink2 })}
              <rect x="${x}" y="${y}" width="${bw}" height="22" rx="8" fill="${C.sky}"/><rect x="${x}" y="${y}" width="${ww}" height="22" rx="8" fill="${C.coral}"/>
              ${ww > 34 ? tx(x + ww / 2, y + 15, 'wait', { size: 10.5, color: '#fff' }) : ''}${bw - ww > 40 ? tx(x + ww + (bw - ww) / 2, y + 15, 'send', { size: 10.5, color: '#fff' }) : ''}
              ${tx(x + bw + 6, y + 15, fmt(total), { size: 11, anchor: 'start', weight: 800 })}`;
          });
          sv.innerHTML = out;
          const page = wait + 8 / mbps;
          ro.innerHTML = (wait > 8 / mbps ? bad(`Page: ${Math.round((wait / page) * 100)}% is waiting`) : good(`Page: mostly sending`))
            + note(route === 'syd' ? 'Real trips: often 200–300 ms' : 'Best case: straight fibre');
          press(el, route, 'data-r'); press(el, String(mbps), 'data-s');
        });
        el.onclick = (e) => {
          const r = e.target.closest('[data-r]'), s = e.target.closest('[data-s]');
          if (r) route = r.dataset.r;
          if (s) mbps = +s.dataset.s;
          if (r || s) paint();
        };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'The narrowest pipe wins',
      body: `<p>Your data crosses many links: Wi-Fi, your home line, your provider, the server’s network. The speed you can get end to end is limited by the <b>slowest link</b> on the way.</p>
             <p>Throughput can drop lower still when a link is shared with others or packets are lost and resent.</p>`,
      key: 'Throughput is capped by the bottleneck, not by your best link.',
      scene: () => svg(`
        ${at(6, 98, laptop(), { s: .78 })}${at(316, 94, server(), { s: .8, d: .1 })}
        ${pipe(66, 80, 124, 44, C.mint)}${pipe(146, 70, 124, 14, C.coral)}${pipe(216, 96, 124, 50, C.sky)}
        ${flow('M70 124 H 312', { color: C.ink2, dur: 2.4, dots: 4, delay: .3, r: 3.6 })}
        ${pill(106, 70, 'Wi-Fi 300', { bg: C.mint, size: 10.5, d: .4 })}
        ${pill(181, 166, 'home line 50', { bg: C.coral, size: 10.5, d: .6 })}
        ${pill(264, 70, 'backbone 10,000', { bg: C.sky, size: 10.5, d: .8 })}
        ${pill(181, 200, 'bottleneck', { bg: C.ink, size: 11, d: 1 })}
        ${txt(180, 240, 'example speeds in Mb/s: you get at most 50', { size: 10.5, color: C.ink2, d: 1.2 })}
      `, { label: 'Three pipes in a row, wide Wi-Fi, a narrow 50 Mb/s home line and a wide backbone; the narrow one limits the flow' }),
    },
    {
      tag: 'Fact',
      title: 'Where the delay comes from',
      body: `<ul><li><b>Propagation</b>: travelling the distance.</li><li><b>Transmission</b>: pushing all the bits onto the wire.</li><li><b>Processing</b>: a router reading the header and choosing the way.</li><li><b>Queuing</b>: waiting in a router’s line when it is busy.</li></ul>`,
      key: 'Four delays add up: distance, sending, thinking and waiting.',
      scene: () => svg(`
        ${at(10, 108, packet({ color: C.sky }), { s: 1.3 })}
        ${drawLine('M52 124 H 136', { color: C.sky, width: 3, d: .3, len: 90 })}
        ${drawLine('M226 124 H 340', { color: C.sky, width: 3, d: .6, len: 120 })}
        ${flow('M226 124 H 340', { color: C.sky, dur: 1.4, dots: 2, delay: .8 })}
        ${at(148, 104, router(), { s: 1.1, d: .2 })}
        ${at(132, 166, queue({ n: 5, k: 3, color: C.lilac }), { s: .82, d: .4 })}
        ${at(170, 54, gear(C.ink2), { s: .9, d: .5 })}
        ${[[36, 84, '1 transmission', C.sky], [180, 34, '2 processing', C.ink2], [180, 224, '3 queuing', C.lilac], [290, 84, '4 propagation', C.mint]].map(([x, y, l, c], i) => pill(x + (i === 0 ? 20 : 0), y, l, { bg: c, size: 10.5, d: .7 + i * .2 })).join('')}
      `, { label: 'A packet is pushed onto a wire, a router thinks and queues it, then it travels the distance' }),
    },
    {
      tag: 'Careful',
      title: 'A bigger pipe won’t move Sydney',
      body: `<p>A faster plan raises bandwidth. It does not shorten the distance, so round trips stay just as long.</p>
             <p>To cut latency, cut round trips (newer protocols like QUIC help), or move the data closer to people, for example with a <b>[[CDN|cdn]]</b> and caching.</p>`,
      key: 'Fix latency by going closer or making fewer trips.',
      scene: () => svg(`
        ${at(10, 34, laptop(), { s: .7 })}${at(310, 24, server(), { s: .8, d: .1 })}
        ${pipe(66, 236, 52, 28, C.sky)}${flow('M70 52 H 300', { color: C.sky, dur: 2.6, dots: 3, delay: .3 })}
        ${pill(180, 92, '1 Gb/s, 16,000 km: still ≥ 160 ms', { bg: C.coral, size: 10.5, d: .5 })}
        <path d="M14 126 H346" stroke="#D5DCF7" stroke-width="1.6" stroke-dasharray="5 5"/>
        ${at(10, 156, laptop(), { s: .7 })}${at(118, 148, server({ led: C.mint }), { s: .8, d: .7 })}
        ${pipe(66, 50, 176, 14, C.mint)}${flow('M70 176 H 114', { color: C.mint, dur: 1, dots: 1, delay: .9 })}
        ${pill(250, 164, 'copy 50 km away', { bg: C.mint, size: 10.5, d: 1 })}
        ${pill(250, 194, 'round trip ≈ 0.5 ms', { bg: C.ink, size: 10.5, d: 1.2 })}
      `, { label: 'A fast but very long pipe still takes 160 ms; a copy of the server 50 km away answers in about half a millisecond' }),
    },
    {
      tag: 'Recap',
      title: 'Three words, three meanings',
      body: `<ul><li><b>Latency</b>: how long one trip takes, set mostly by distance.</li><li><b>Bandwidth</b>: the most a path can carry.</li><li><b>Throughput</b>: what you actually get, capped by the slowest link.</li></ul>`,
      scene: () => svg(`${ground()}
        ${stat(14, 120, 'ms', 'latency', { color: C.coral, d: .1, w: 104 })}
        ${stat(128, 120, 'Mb/s max', 'bandwidth', { color: C.sky, d: .3, w: 104 })}
        ${stat(242, 120, 'Mb/s real', 'throughput', { color: C.mint, d: .5, w: 104 })}
        ${at(156, 26, nimbus(), { s: .9, anim: 'float', d: .8 })}${at(214, 52, stopwatch(), { s: .9, d: 1 })}
      `, { label: 'Recap: three cards for latency in milliseconds, bandwidth and throughput in megabits per second' }),
    },
  ],
  quiz: [
    { q: 'You upgrade from 100 Mb/s to 1 Gb/s. A small web page hosted on another continent loads only a little faster. Why?', options: ['Most of the time was waiting for round trips, which depend on distance', 'The upgrade did not work', 'Web pages cannot use 1 Gb/s', 'The page is cached'], answer: 0, why: 'For small files, [[latency]] (round trips) dominates. More [[bandwidth]] mostly helps big transfers.' },
    { q: 'Roughly what is the best possible round trip over 1,000 km of fibre?', options: ['1 ms', '10 ms', '100 ms', '1 second'], answer: 1, why: 'About 5 µs per km one way: 5 ms there, 5 ms back.' },
    { q: 'Your Wi-Fi does 300 Mb/s, your home line 50 Mb/s. What is the most a download can reach?', options: ['300 Mb/s', '350 Mb/s', '50 Mb/s', '150 Mb/s'], answer: 2, why: 'End-to-end [[throughput]] is capped by the slowest link on the path.' },
    { q: 'Which change lowers latency for users in another country?', options: ['A bigger hard disk', 'Bigger images', 'A faster plan for the server owner only', 'A copy of the content on servers near them'], answer: 3, why: 'Shorter distance means shorter round trips. That is what a [[CDN|cdn]] does.' },
  ],
  recap: '<b>Latency</b> is how long a trip takes, mostly set by distance: fibre costs about 5 µs per km. <b>Bandwidth</b> is the most a path can carry, and <b>throughput</b> is what you actually get. Cut latency with fewer <b>round trips</b> and closer servers.',
  sources: [
    { label: 'High Performance Browser Networking (I. Grigorik): Primer on latency and bandwidth', url: 'https://hpbn.co/primer-on-latency-and-bandwidth/' },
    { label: 'MDN: Understanding latency', url: 'https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Understanding_latency' },
    { label: 'TeleGeography: It’s time to learn about latency', url: 'https://resources.telegeography.com/its-time-to-learn-about-latency' },
  ],
};
