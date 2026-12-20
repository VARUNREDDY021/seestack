import { svg, at, C, laptop, phone, server, person, crowd, office, globe, nimbus, check, cross, warn, flow, pill, txt, bubble, ground } from '../art.js';
import { router, envelope, stat } from '../art2.js';
import { tone } from '../light.js';
import { tx, card, area, widget, good, bad, note } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
const mono = (x, y, s, { size = 10.5, color = C.ink, anchor = 'start', weight = 700 } = {}) => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${color}" ${MONO}>${s}</text>`;
/** Flat-screen TV, ~48 x 40. */
const tv = () => `<rect width="48" height="32" rx="5" fill="${C.ink2}"/><rect x="3.5" y="3.5" width="41" height="25" rx="3" fill="${C.sky2}"/><path d="M24 32 v5 M15 39 h18" stroke="${C.ink2}" stroke-width="3" stroke-linecap="round"/>`;

export default {
  id: 'net-nat',
  title: 'NAT: many devices, one address',
  steps: [
    {
      tag: 'Story',
      title: 'One office, one phone number',
      body: `<p>An office has one public phone number. Inside, every desk has its own extension. When someone calls out, the receptionist notes <b>who called whom</b>, so the reply call reaches the right desk.</p>
             <p>Your home router does the same with addresses. It’s called <b>[[NAT|nat]]</b>: Network Address Translation.</p>`,
      key: 'Many private addresses inside, one public address outside.',
      scene: () => svg(`${ground(204)}
        ${at(18, 50, office({ accent: C.lilac }), { s: 1.6, d: 0 })}
        ${at(150, 140, person({ color: C.mint }), { s: 1.05, d: .3 })}
        ${at(318, 100, globe(28), { d: .2 })}
        ${flow('M184 150 C 230 120, 260 104, 290 100', { color: C.sky, dur: 1.4, dots: 2, delay: .6 })}
        ${flow('M290 116 C 260 140, 230 168, 186 176', { color: C.mint, dur: 1.4, dots: 1, delay: 1.2 })}
        ${at(222, 126, envelope({ seal: C.mint }), { s: .8, d: 1.3 })}
        ${pill(78, 34, 'one public number', { bg: C.ink, size: 11, d: .5 })}
        ${pill(240, 212, 'reply goes to the right desk', { bg: C.mint, size: 10, d: 1.4 })}
      `, { label: 'An office building with a receptionist; calls go out to the world and replies come back to the right desk' }),
    },
    {
      tag: 'Fact',
      title: 'Private addresses are reused everywhere',
      body: `<p>Three ranges are set aside for use <b>inside</b> networks (<b>[[private addresses|private-ip]]</b>):</p>
             <ul><li><code>10.0.0.0/8</code></li><li><code>172.16.0.0/12</code></li><li><code>192.168.0.0/16</code></li></ul>
             <p>Anyone can use them without asking, so millions of homes do. Internet routers don’t carry them, so the same address in two homes never clashes.</p>`,
      key: 'Private ranges: free to reuse, never routed on the internet.',
      scene: () => svg(`
        ${at(184, 30, globe(22), { anim: 'fadein' })}
        ${[0, 1, 2].map((i) => {
          const x = 10 + i * 116, pub = ['203.0.113.7', '198.51.100.9', '192.0.2.44'][i], c = [C.sky, C.lilac, C.coral][i];
          return `${area(x, 92, 108, 156, 'home ' + (i + 1), { color: c, d: .2 + i * .15 })}
            <path d="M184 ${54} C 184 70, ${x + 54} 64, ${x + 54} 96" stroke="${c}" stroke-width="2" fill="none" stroke-dasharray="4 4" class="fadein" style="--d:${.4 + i * .15}s"/>
            ${pill(x + 54, 80, pub, { bg: c, size: 9.5, d: .5 + i * .15 })}
            ${at(x + 22, 122, router({ color: c }), { d: .5 + i * .15 })}
            ${at(x + 16, 174, laptop(), { s: .9, d: .7 + i * .15 })}
            ${pill(x + 54, 234, '192.168.1.10', { bg: C.ink2, size: 9.5, d: .9 + i * .15 })}`;
        }).join('')}
      `, { label: 'Three homes each have a laptop at 192.168.1.10, but each home has a different public address' }),
    },
    {
      tag: 'Big idea',
      title: 'NAT rewrites the return address',
      body: `<p>Your phone sends a packet from its private address. On the way out, the router swaps the sender’s address for its own <b>[[public address|public-ip]]</b>, and usually picks a new port number too.</p>
             <p>The website only ever sees the router. Its reply comes back to the router, which swaps the address back.</p>`,
      key: 'Out: private → public. Back: public → private.',
      scene: () => svg(`
        ${at(14, 104, phone(), { s: 1.05, d: 0 })}${at(146, 120, router(), { s: 1.05, d: .1 })}${at(304, 100, server(), { s: .95, d: .2 })}
        ${card(10, 18, 150, 50, { title: 'from 192.168.1.10', lines: ['port 51000'], d: .4, size: 12 })}
        ${card(200, 18, 150, 50, { title: 'from 203.0.113.7', lines: ['port 40001'], d: .9, fill: C.mint2, size: 12 })}
        <path d="M160 43 H 196" stroke="${C.mint}" stroke-width="2.4" stroke-linecap="round" class="fadein" style="--d:.8s"/><path d="M190 37 l7 6 l-7 6" stroke="${C.mint}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round" class="fadein" style="--d:.8s"/>
        ${pill(178, 98, 'router swaps it', { bg: C.ink, size: 10, d: .7 })}
        ${flow('M52 128 C 90 128, 110 140, 144 140', { color: C.sky, dur: 1.1, dots: 1, delay: .5 })}${flow('M214 140 C 250 140, 270 130, 300 130', { color: C.mint, dur: 1.1, dots: 1, delay: .9 })}
        ${flow('M300 172 C 260 200, 220 196, 190 172', { color: C.lilac, dur: 1.2, dots: 1, delay: 1.3 })}${flow('M156 172 C 120 200, 80 196, 50 172', { color: C.lilac, dur: 1.2, dots: 1, delay: 1.6 })}
        ${pill(180, 226, 'the reply is swapped back to .10', { bg: C.lilac, size: 10, d: 1.7 })}
      `, { label: 'A packet from 192.168.1.10 port 51000 leaves the router as 203.0.113.7 port 40001; the reply is swapped back' }),
    },
    {
      tag: 'Big idea',
      title: 'The table that remembers',
      body: `<p>For each conversation, the router writes a line in its <b>[[NAT table|nat-table]]</b>: which device and port inside, which port outside.</p>
             <p>When a reply arrives on outside port 40003, the router looks it up and knows it’s for the TV. Two devices can even use the same inside port, because each gets its own outside port.</p>`,
      key: 'The outside port number tells the router which device to send the reply to.',
      scene: () => {
        const rows = [['phone', '192.168.1.10:51000', '40001', C.sky], ['laptop', '192.168.1.11:52000', '40002', C.mint], ['TV', '192.168.1.12:51000', '40003', C.lilac]];
        return svg(`
          ${at(18, 12, router({ color: C.ink2 }), { s: .9, d: 0 })}${txt(84, 42, 'NAT table', { size: 15, head: true, anchor: 'start', d: .1 })}
          <g class="rise" style="--d:.2s"><rect x="14" y="64" width="332" height="150" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/>
          <path d="M14 78 a14 14 0 0 1 14 -14 h304 a14 14 0 0 1 14 14 v12 h-332z" fill="${C.ink2}"/>
          ${tx(30, 84, 'inside: address : port', { size: 10.5, color: '#fff', anchor: 'start' })}${tx(330, 84, 'outside port', { size: 10.5, color: '#fff', anchor: 'end' })}</g>
          ${rows.map(([dev, inside, out, c], i) => `<g class="fadein" style="--d:${.5 + i * .25}s">
            <rect x="24" y="${102 + i * 36}" width="8" height="24" rx="4" fill="${c}"/>${tx(40, 118 + i * 36, dev, { size: 10.5, anchor: 'start', color: C.muted })}
            ${mono(90, 118 + i * 36, inside, { size: 10.5 })}
            <path d="M260 ${114 + i * 36} H 282" stroke="${c}" stroke-width="2" stroke-linecap="round"/><path d="M278 ${110 + i * 36} l5 4 l-5 4" stroke="${c}" stroke-width="2" fill="none" stroke-linecap="round"/>
            <rect x="288" y="${103 + i * 36}" width="48" height="22" rx="11" fill="${c}"/>${mono(312, 118 + i * 36, out, { size: 10.5, color: '#fff', anchor: 'middle' })}
            ${i < 2 ? `<path d="M24 ${132 + i * 36} H 336" stroke="#EEF1FA" stroke-width="1.5"/>` : ''}</g>`).join('')}
          ${pill(180, 238, 'outside address for all: 203.0.113.7', { bg: C.ink, size: 10, d: 1.3 })}
        `, { label: 'A NAT table: phone, laptop and TV each get their own outside port, 40001, 40002 and 40003' });
      },
    },
    {
      tag: 'Try it',
      title: 'Fill the NAT table',
      body: `<p>Send each device to a website and watch the table fill. Then let a <b>stranger</b> knock on your public address out of the blue.</p>`,
      key: 'No table entry, no way in.',
      mount(el) {
        const devs = [{ n: 'Phone', ip: '.10', port: 51000, c: C.sky, art: phone(), s: .62, y: 14 }, { n: 'Laptop', ip: '.11', port: 52000, c: C.mint, art: laptop(), s: .5, y: 70 }, { n: 'TV', ip: '.12', port: 51000, c: C.lilac, art: tv(), s: .78, y: 116 }];
        const table = []; let ev = null;
        const paint = widget(el, {
          view: '0 0 360 228', label: 'A home router filling its NAT table as devices visit websites',
          controls: `<div class="w-row"><span style="align-self:center;font-size:13px;font-weight:800">Visit a site:</span>${devs.map((d, i) => `<button class="w-pill" data-d="${i}">${d.n}</button>`).join('')}</div><div class="w-row"><button class="w-pill" data-x="s">Stranger knocks</button><button class="w-pill" data-x="c">Clear</button></div>`,
        }, (sv, ro) => {
          let o = '';
          devs.forEach((d, i) => { o += `<g transform="translate(14 ${d.y}) scale(${d.s})">${d.art}</g>${tx(74, d.y + 24, d.ip, { size: 11, anchor: 'start', color: d.c, weight: 800 })}`; });
          o += `<g transform="translate(142 56)">${router({ color: C.ink2 })}</g>${tx(174, 112, '203.0.113.7', { size: 10.5, color: C.ink2 })}`;
          o += `<g transform="translate(318 74)">${globe(22)}</g>${tx(318, 112, 'website', { size: 10.5, color: C.muted })}`;
          // table
          o += `<rect x="10" y="152" width="340" height="70" rx="12" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>${tx(22, 167, 'NAT table', { size: 10.5, anchor: 'start', color: C.muted })}`;
          if (!table.length) o += tx(180, 196, 'empty', { size: 11, color: C.muted });
          table.forEach((t, k) => {
            const d = devs[t.dev], y = 184 + k * 15, hi = ev && ev.type === 'out' && ev.dev === t.dev;
            o += `${hi ? `<rect x="16" y="${y - 11.5}" width="328" height="15" rx="5" fill="${tone(d.c, 30)}"/>` : ''}${mono(24, y, `192.168.1${d.ip}:${d.port}`, { size: 10.5, color: C.ink })}${mono(212, y, '→', { size: 10.5, color: d.c })}${mono(234, y, `outside :${t.out}`, { size: 10.5, color: C.ink })}`;
          });
          if (ev && ev.type === 'out') {
            const d = devs[ev.dev], y0 = d.y + 20;
            o += `<path d="M66 ${y0} C 100 ${y0}, 110 84, 140 84" stroke="${d.c}" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M208 80 C 240 74, 270 70, 294 74" stroke="${d.c}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-dasharray="1 0"/>
              <path d="M294 96 C 270 104, 240 104, 208 96" stroke="${d.c}" stroke-width="2.6" fill="none" stroke-dasharray="5 4" stroke-linecap="round"/>
              <rect x="210" y="118" width="96" height="20" rx="10" fill="${d.c}"/>${tx(258, 132, `reply :${ev.out} → ${d.ip}`, { size: 9.5, color: '#fff' })}`;
          }
          if (ev && ev.type === 'stranger') {
            o += `<g transform="translate(250 14) scale(.7)">${person({ color: C.coral, hair: '#3B2A1E' })}</g><path d="M266 58 C 250 70, 230 76, 212 78" stroke="${C.coral}" stroke-width="2.6" fill="none" stroke-dasharray="5 4" stroke-linecap="round"/><g transform="translate(200 60)">${cross()}</g>
              <rect x="210" y="118" width="96" height="20" rx="10" fill="${C.coral}"/>${tx(258, 132, 'to :40999 · dropped', { size: 9.5, color: '#fff' })}`;
          }
          sv.innerHTML = o;
          if (!ev) ro.innerHTML = note('Pick a device to visit a website');
          else if (ev.type === 'stranger') ro.innerHTML = bad('No entry for port 40999, so the router drops it');
          else ro.innerHTML = ev.fresh ? good(`New line: ${devs[ev.dev].ip} gets outside port ${ev.out}`) : note(`Already in the table: replies to ${ev.out} go to ${devs[ev.dev].ip}`);
        });
        el.onclick = (e) => {
          const b = e.target.closest('[data-d]'), x = e.target.closest('[data-x]');
          if (b) {
            const dev = +b.dataset.d; let t = table.find((r) => r.dev === dev), fresh = false;
            if (!t) { t = { dev, out: 40001 + table.length }; table.push(t); fresh = true; }
            ev = { type: 'out', dev, out: t.out, fresh }; paint();
          }
          if (x) { if (x.dataset.x === 'c') { table.length = 0; ev = null; } else ev = { type: 'stranger' }; paint(); }
        };
      },
    },
    {
      tag: 'Big idea',
      title: 'Letting someone in on purpose',
      body: `<p>Because strangers find no table entry, they can’t start a conversation with a device inside. That’s usually what you want.</p>
             <p>If you run a server at home, you add a fixed rule called <b>[[port forwarding|port-forwarding]]</b>: “anything arriving on outside port 8080 goes to 192.168.1.20, port 80.”</p>`,
      key: 'Port forwarding is a fixed table entry you add yourself.',
      scene: () => svg(`${ground(232)}
        ${area(150, 40, 198, 180, 'your home', { color: C.sky, d: 0 })}
        ${at(132, 112, router({ color: C.ink2 }), { d: .1 })}
        ${at(278, 140, server(), { s: .95, d: .3 })}${pill(300, 214, '192.168.1.20', { bg: C.sky, size: 9.5, d: .4 })}
        ${at(26, 60, person({ color: C.coral, hair: '#3B2A1E' }), { s: 1.1, d: .5 })}${at(26, 160, person({ color: C.mint }), { s: 1.1, d: .6 })}
        ${flow('M66 90 C 96 92, 110 110, 128 120', { color: C.coral, dur: 1.1, dots: 1, delay: .8 })}${at(108, 84, cross(), { d: 1.1 })}
        ${flow('M66 190 C 120 190, 140 150, 160 140', { color: C.mint, dur: 1.2, dots: 1, delay: 1 })}${flow('M198 136 C 230 136, 250 160, 274 166', { color: C.mint, dur: 1.2, dots: 1, delay: 1.3 })}
        ${card(176, 62, 162, 50, { title: 'forward rule', lines: [':8080 → .20 port 80'], d: 1.4, size: 12, fill: C.mint2 })}
        ${pill(46, 46, 'no entry', { bg: C.coral, size: 10, d: 1.2 })}
      `, { label: 'A stranger is stopped at the router, but traffic to port 8080 is forwarded by a rule to the home server at 192.168.1.20' }),
    },
    {
      tag: 'Careful',
      title: 'NAT changes the address, and that breaks some things',
      body: `<p>Because the router rewrites addresses, a few things get harder:</p>
             <ul><li>Apps that write their <b>own address inside the message</b> send a private address nobody outside can use. Some need special help in the router.</li>
             <li>Two devices that are <b>both behind NAT</b> can’t easily start a direct connection to each other.</li></ul>`,
      key: 'Inside addresses mean nothing outside.',
      scene: () => svg(`${ground(232)}
        ${[0, 1].map((i) => `${area(14 + i * 196, 60, 136, 150, i ? 'home B' : 'home A', { color: i ? C.lilac : C.sky, d: i * .15 })}
          ${at(52 + i * 196, 78, router({ color: i ? C.lilac : C.sky }), { s: .95, d: .2 + i * .15 })}${at(44 + i * 196, 140, laptop(), { s: .98, d: .3 + i * .15 })}`).join('')}
        <path d="M150 112 C 170 96, 190 96, 210 112" stroke="${C.coral}" stroke-width="2.6" fill="none" stroke-dasharray="6 5" class="fadein" style="--d:.7s"/>
        ${at(167, 112, warn(), { d: .9 })}
        ${bubble(30, 6, ['“reach me at 192.168.1.10”'], { w: 178, tail: 'bl', d: 1.1, size: 10.5 })}
        ${at(212, 12, cross(), { s: .9, d: 1.3 })}
      `, { label: 'Two homes, both behind NAT, can’t easily connect directly; a private address given out is useless outside' }),
    },
    {
      tag: 'Fact',
      title: 'Why NAT is everywhere',
      body: `<p>An IPv4 address is 32 bits, so there are only <b>4,294,967,296</b> possible addresses, and some ranges are kept for special uses. That isn’t enough for every phone, laptop and TV on Earth.</p>
             <p>NAT lets a whole home or office <b>share one public address</b>. [[IPv6|ipv6]], later in this level, fixes the shortage with far more addresses.</p>`,
      key: 'IPv4 is too small for every device, so NAT shares addresses.',
      scene: () => svg(`${ground(232)}
        ${stat(110, 14, '4,294,967,296', 'every possible IPv4 address', { color: C.sky, d: 0, w: 160 })}
        ${[0, 1, 2, 3, 4, 5].map((i) => { const lap = (i + Math.floor(i / 3)) % 2 === 0; return at(22 + (i % 3) * 58 + (lap ? 0 : 10), 112 + Math.floor(i / 3) * 56, lap ? laptop() : phone(), { s: lap ? .56 : .66, d: .3 + i * .08 }); }).join('')}
        ${flow('M190 158 H 238', { color: C.mint, dur: .9, dots: 2, delay: .8 })}
        ${at(240, 138, router({ color: C.mint }), { d: .9 })}
        ${pill(272, 206, '1 public address', { bg: C.mint, size: 10.5, d: 1.1 })}
      `, { label: 'Only about 4.3 billion IPv4 addresses exist, so many devices share one public address through a router' }),
    },
    {
      tag: 'Recap',
      title: 'The receptionist',
      body: `<ul><li>Homes and offices use <b>private addresses</b> inside.</li><li>The router’s <b>NAT</b> swaps them for its one <b>public address</b> on the way out.</li><li>Its <b>NAT table</b> sends each reply back to the right device.</li><li>Strangers find no entry, unless you add <b>port forwarding</b>.</li></ul>`,
      scene: () => svg(`${ground(226)}
        ${[[phone(), .9, 22, 40], [`<g transform="scale(.62)">${laptop()}</g>`, 1, 14, 104], [tv(), .85, 20, 160]].map(([a, s, x, y], i) => at(x, y, a, { s, d: i * .12 })).join('')}
        ${[60, 124, 180].map((y, i) => flow(`M70 ${y} C 110 ${y}, 120 120, 146 120`, { color: [C.sky, C.mint, C.lilac][i], dur: 1.2, dots: 1, delay: .4 + i * .2 })).join('')}
        ${at(146, 96, router({ color: C.ink2 }), { s: 1.1, d: .3 })}
        ${flow('M222 118 C 250 110, 270 108, 290 110', { color: C.sun, dur: 1, dots: 2, delay: 1 })}
        ${at(316, 112, globe(24), { d: .5 })}
        ${pill(184, 168, '203.0.113.7', { bg: C.ink, size: 10.5, d: .9 })}
        ${at(150, 18, nimbus({ mood: 'wink' }), { s: .85, anim: 'float', d: 1.2 })}
      `, { label: 'Recap: phone, laptop and TV share one router and one public address to reach the internet' }),
    },
  ],
  quiz: [
    { q: 'Your laptop at 192.168.1.10 opens a website. Which sender address does the website see?', options: ['192.168.1.10', 'The website’s own address', 'Your router’s public address', 'No address at all'], answer: 2, why: '[[NAT|nat]] swaps the private address for the router’s [[public address|public-ip]] on the way out.' },
    { q: 'A reply arrives at the router on outside port 40002. How does the router know where it goes?', options: ['It sends it to every device', 'It asks the website', 'It guesses', 'It looks up port 40002 in its NAT table'], answer: 3, why: 'The [[NAT table|nat-table]] links each outside port to one device and port inside.' },
    { q: 'A stranger sends a packet to your public address on a port with no table entry. What happens?', options: ['The router drops it', 'It reaches your laptop', 'It reaches every device', 'The router replies with your private address'], answer: 0, why: 'No entry means nowhere to send it, unless you set up [[port forwarding|port-forwarding]].' },
    { q: 'Why can millions of homes all use 192.168.1.10 at once?', options: ['Each home pays for it', 'It’s a private address: never routed on the internet, so it never clashes', 'Routers change it every second', 'IPv4 has enough for everyone'], answer: 1, why: '[[Private addresses|private-ip]] only mean something inside their own network.' },
  ],
  recap: 'Inside, devices use <b>private addresses</b>. The router’s <b>NAT</b> swaps them for one <b>public address</b> and keeps a <b>NAT table</b> so replies find the right device. Strangers get in only through <b>port forwarding</b>.',
  sources: [
    { label: 'IETF RFC 3022: Traditional IP Network Address Translator (NAT and NAPT)', url: 'https://www.rfc-editor.org/rfc/rfc3022.html' },
    { label: 'IETF RFC 1918: Address Allocation for Private Internets', url: 'https://www.rfc-editor.org/rfc/rfc1918.html' },
    { label: 'IETF RFC 4632: CIDR (the size of the IPv4 address space)', url: 'https://www.rfc-editor.org/rfc/rfc4632.html' },
    { label: 'IETF RFC 5737: IPv4 address blocks for documentation (the example addresses used here)', url: 'https://www.rfc-editor.org/rfc/rfc5737.html' },
  ],
};
