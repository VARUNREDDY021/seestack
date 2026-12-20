import { svg, at, C, server, person, crowd, check, cross, globe, phone, laptop, bolt, flow, pill, txt, nimbus, ground } from '../art.js';
import { card, list, area, tx, widget, good, bad, note, versus } from '../kit.js';

const lb = (c = C.lilac) => `<rect width="56" height="56" rx="18" fill="${c}"/><path d="M12 28 H24 M24 28 L40 14 M24 28 H42 M24 28 L40 42" stroke="#fff" stroke-width="3.6" fill="none" stroke-linecap="round"/><circle cx="42" cy="13" r="4" fill="#fff"/><circle cx="44" cy="28" r="4" fill="#fff"/><circle cx="42" cy="43" r="4" fill="#fff"/>`;

export default {
  id: 'load-balancers',
  title: 'Load balancers',
  steps: [
    {
      tag: 'Story',
      title: 'One long queue, three free counters',
      body: `<p>A shop has three counters, but everyone queues at the first one. A good manager at the door says: “You, counter two. You, counter three.”</p>
             <p>A <b>[[load balancer|load-balancer]]</b> is that manager. It shares visitors between your servers so none of them is swamped. On AWS the service is called <b>Elastic Load Balancing</b>.</p>`,
      key: 'A load balancer shares the work between servers.',
      scene: () => svg(`${ground()}
        ${at(8, 120, `<g transform="scale(1.3)">${crowd(5)}</g>`)}
        ${at(134, 106, lb(), { s: 1.15, d: .3 })}${pill(166, 92, 'load balancer', { bg: C.ink, size: 10, d: .4 })}
        ${[26, 104, 182].map((y, i) => `${at(284, y, server({ led: [C.mint, C.sun, C.sky][i] }), { s: .95, d: .5 + i * .15 })}${flow(`M200 138 C 230 138, 250 ${y + 28}, 282 ${y + 28}`, { color: [C.coral, C.mint, C.sky][i], dur: 1.1, dots: 2, delay: .8 + i * .2 })}`).join('')}
        ${flow('M104 140 L 132 140', { color: C.ink2, dur: .7, dots: 1, delay: .5 })}
      `, { label: 'A crowd reaches a load balancer, which sends people to three servers' }),
    },
    {
      tag: 'Big idea',
      title: 'Health checks: “are you OK?”',
      body: `<p>Every few seconds the load balancer asks each server for a small page. This is a <b>[[health check|health-check]]</b>.</p>
             <p>If a server fails several in a row, it’s marked <b>unhealthy</b> and gets no new visitors. When it recovers, visitors return. Nobody has to be woken up.</p>`,
      key: 'Only healthy servers get visitors.',
      scene: () => svg(`
        ${at(26, 98, lb(), { s: 1.2 })}
        ${[[24, true], [98, false], [172, true]].map(([y, ok], i) => `${at(176, y, server({ off: !ok }), { s: 1, d: .2 + i * .1 })}${flow(`M94 132 C 120 132, 140 ${y + 30}, 172 ${y + 30}`, { color: ok ? C.mint : C.coral, dur: 1.3, dots: 1, delay: .4 + i * .2 })}${card(234, y + 8, 112, 44, { title: ok ? '“I’m OK”' : 'no answer', lines: [ok ? 'gets visitors' : 'skipped'], fill: ok ? '#fff' : C.coral2, d: .9 + i * .2 })}`).join('')}
        ${pill(60, 84, 'are you OK?', { bg: C.ink, size: 10, d: .3 })}
      `, { label: 'A load balancer checks three servers; the one that doesn’t answer is skipped' }),
    },
    {
      tag: 'Try it',
      title: 'Break some servers',
      body: `<p><b>90 requests a second</b> are arriving. Each server can handle <b>45</b>. Tap servers to break or repair them and see who carries the load.</p>`,
      key: 'Keep spare servers, so the rest can cope when one fails.',
      mount(el) {
        const up = [true, true, true, true];
        const paint = widget(el, {
          view: '0 0 360 220', label: 'Ninety requests per second shared between healthy servers',
          controls: `<div class="w-row">${up.map((_, i) => `<button class="w-pill" data-i="${i}">Server ${i + 1}</button>`).join('')}</div>`,
        }, (sv, ro) => {
          const n = up.filter(Boolean).length, each = n ? 90 / n : 0, over = each > 45;
          sv.innerHTML = `<g transform="translate(122 2)">${crowd(8)}</g>${flow('M180 36 L 180 58', { color: C.ink2, dur: .6, dots: 1 })}<g transform="translate(152 58)">${lb()}</g>
            ${up.map((u, i) => { const x = 26 + i * 86; return `${u ? flow(`M180 114 C 180 130, ${x + 24} 124, ${x + 24} 142`, { color: over ? C.coral : C.mint, dur: over ? .6 : 1.1, dots: over ? 3 : 1 }) : ''}<g transform="translate(${x} 142) scale(.95)">${server({ off: !u, led: over ? C.coral : C.mint })}</g>${u ? '' : `<g transform="translate(${x + 28} 132) scale(.9)">${cross()}</g>`}${tx(x + 21, 215, u ? `${+each.toFixed(1)}/s` : 'down', { size: 11.5, color: u && over ? '#B5321E' : C.ink })}`; }).join('')}`;
          ro.innerHTML = n === 0 ? bad('Nobody left to answer: site is down') : over ? bad(`Too much: ${+each.toFixed(1)} a second each, limit is 45`) : good(`${n} healthy, ${+each.toFixed(1)} a second each`) + (n === 2 ? note('No room to lose another') : '');
          el.querySelectorAll('[data-i]').forEach((b) => { const u = up[+b.dataset.i]; b.setAttribute('aria-pressed', String(!u)); b.textContent = `${u ? '💥 Break' : '🔧 Fix'} ${+b.dataset.i + 1}`; });
        });
        el.onclick = (e) => { const b = e.target.closest('[data-i]'); if (b) { up[+b.dataset.i] = !up[+b.dataset.i]; paint(); } };
      },
    },
    {
      tag: 'Big idea',
      title: 'Two you’ll meet most',
      body: `<ul><li><b>Application Load Balancer (ALB)</b>: understands web requests. It can read the address and choose where to send it. The usual choice for websites.</li>
             <li><b>Network Load Balancer (NLB)</b>: doesn’t read the request, only passes connections on, extremely quickly. For games, live data and very heavy traffic.</li></ul>
             <p>There’s also a Gateway Load Balancer for security appliances. “Classic” is the old generation.</p>`,
      key: 'Website? ALB. Raw speed or non-web traffic? NLB.',
      scene: () => svg(versus({ title: 'ALB', color: C.sky, icon: `<g transform="translate(-8 4) scale(.78)">${laptop()}</g>`, lines: ['reads web requests', 'HTTP and HTTPS', 'for sites and APIs', '“layer 7”'] }, { title: 'NLB', color: C.coral, icon: `<g transform="translate(6 2) scale(1.25)">${bolt()}</g>`, lines: ['passes connections', 'TCP and UDP', 'huge, fast traffic', '“layer 4”'] }, { y: 20, h: 200 }), { label: 'An Application Load Balancer reads web requests; a Network Load Balancer passes connections quickly' }),
    },
    {
      tag: 'Big idea',
      title: 'One address, many teams',
      body: `<p>Because an ALB can read the web address, it can route by <b>path</b>:</p>
             <ul><li><code>/shop</code> goes to the shop servers.</li><li><code>/videos</code> goes to the video servers.</li></ul>
             <p>Each set of servers is a <b>[[target group|target-group]]</b>. Visitors see one website. Behind it, each part can grow by itself.</p>`,
      key: 'Path rules send each request to the right group.',
      scene: () => svg(`
        ${at(12, 98, phone(), { s: 1.05 })}${flow('M50 130 L 92 130', { color: C.ink2, dur: .8, dots: 1, delay: .2 })}${at(94, 100, lb(), { s: 1.1, d: .2 })}
        ${area(228, 18, 120, 100, 'shop servers', { color: C.coral, fill: C.coral2, d: .4 })}${at(242, 46, server(), { s: .9, d: .5 })}${at(294, 46, server(), { s: .9, d: .6 })}
        ${area(228, 134, 120, 100, 'video servers', { color: C.sky, fill: C.sky2, d: .6 })}${at(242, 162, server(), { s: .9, d: .7 })}
        ${flow('M158 122 C 190 120, 200 76, 226 72', { color: C.coral, dur: 1.1, dots: 2, delay: .8 })}${pill(184, 62, '/shop', { bg: C.coral, d: .9 })}
        ${flow('M158 140 C 190 142, 200 186, 226 188', { color: C.sky, dur: 1.1, dots: 2, delay: 1 })}${pill(180, 200, '/videos', { bg: C.sky, d: 1.1 })}
      `, { label: 'An ALB sends /shop requests to shop servers and /videos requests to video servers' }),
    },
    {
      tag: 'Big idea',
      title: 'Spread it over zones',
      body: `<p>Put your servers in at least <b>two [[Availability Zones|az]]</b> and let the load balancer cover both. If a whole zone has trouble, visitors simply go to the other.</p>
             <p>It also means the servers can sit in <b>private [[subnets|subnet]]</b>. Only the load balancer faces the internet.</p>`,
      key: 'Public load balancer in front, private servers behind.',
      scene: () => svg(`
        ${at(160, 24, globe(18), { anim: 'fadein' })}${flow('M160 46 L 160 64', { color: C.ink2, dur: .6, dots: 1, delay: .2 })}${at(134, 66, lb(), { s: .95, d: .2 })}
        ${[0, 1].map((i) => `${area(14 + i * 170, 136, 162, 106, `AZ ${'ab'[i]} · private`, { color: i ? C.muted : C.sky, d: .4 + i * .2 })}${[0, 1].map((j) => at(38 + i * 170 + j * 62, 166, server({ off: !!i }), { s: .95, d: .6 + i * .2 + j * .1 })).join('')}`).join('')}
        ${flow('M158 122 C 156 140, 134 140, 126 162', { color: C.mint, dur: .9, dots: 3, delay: .9 })}
        ${pill(286, 122, 'zone outage', { bg: C.coral, size: 10, d: 1.2 })}${at(204, 118, cross(), { d: 1.3 })}
      `, { label: 'A load balancer over two zones; zone b has an outage, so all traffic goes to zone a' }),
    },
    {
      tag: 'Recap',
      title: 'The traffic manager',
      body: `<ul><li>Shares requests between servers.</li><li><b>Health checks</b> skip broken ones.</li><li><b>ALB</b> for websites, <b>NLB</b> for raw speed.</li><li>Cover at least two AZs.</li></ul>`,
      scene: () => svg(`${ground()}${at(40, 98, lb(), { s: 1.5 })}${[0, 1, 2].map((i) => at(172 + i * 58, 104, server(), { s: 1.05, d: .3 + i * .15 })).join('')}${flow('M128 140 L 166 140', { color: C.mint, dur: .8, dots: 2, delay: .6 })}${at(136, 16, nimbus(), { s: 1.05, anim: 'float', d: .8 })}`, { label: 'Recap: a load balancer in front of three servers' }),
    },
  ],
  quiz: [
    { q: 'One of your three servers crashes. What does the load balancer do?', options: ['Shuts the site', 'Stops sending visitors to it', 'Sends everyone to it', 'Deletes your data'], answer: 1, why: 'It fails its [[health checks|health-check]], so traffic goes only to the healthy servers.' },
    { q: 'You want /shop and /blog handled by different servers under one website. Which one?', options: ['Application Load Balancer', 'Network Load Balancer', 'Internet gateway', 'EBS'], answer: 0, why: 'An ALB can read the path and pick a [[target group|target-group]].' },
    { q: 'You need 2 servers to carry your peak. Why run 3?', options: ['It looks nicer', 'So one can fail and the rest still cope', 'AWS requires it', 'Three are cheaper'], answer: 1, why: 'Spare room means a failure is not a disaster.' },
    { q: 'Which part should face the internet?', options: ['The database', 'The app servers', 'The load balancer', 'All of them'], answer: 2, why: 'Servers and databases can stay in private [[subnets|subnet]] behind it.' },
  ],
  recap: 'A <b>load balancer</b> shares visitors between healthy servers. Use an <b>ALB</b> for websites, and spread servers over two or more AZs.',
  sources: [
    { label: 'AWS Docs: What is Elastic Load Balancing?', url: 'https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html' },
    { label: 'AWS: Elastic Load Balancing features (ALB, NLB, GWLB compared)', url: 'https://aws.amazon.com/elasticloadbalancing/features/' },
    { label: 'AWS Docs: What is an Application Load Balancer?', url: 'https://docs.aws.amazon.com/elasticloadbalancing/latest/application/introduction.html' },
    { label: 'AWS Docs: Target group health checks', url: 'https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html' },
  ],
};
