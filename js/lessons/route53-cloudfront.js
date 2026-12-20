import { svg, at, C, server, phone, laptop, bucket, datacenter, globe, lock, check, cross, clock, person, crowd, flow, pill, txt, bubble, nimbus, ground, db } from '../art.js';
import { card, list, grid, area, tx, widget, good, bad, note, pills, press, code } from '../kit.js';

const sign = (c = C.lilac) => `<rect x="22" y="10" width="6" height="58" rx="3" fill="${C.ink2}"/><path d="M4 8 h44 l10 11 -10 11 h-44z" fill="${c}"/><path d="M50 36 h-38 l-9 9 9 9 h38z" fill="${C.sun}"/>`;

export default {
  id: 'route53-cloudfront',
  title: 'Route 53 and CloudFront',
  steps: [
    {
      tag: 'Story',
      title: 'From a name to a page, in a blink',
      body: `<p>Someone types <code>asha-bakery.example</code>. Two things must happen quickly: find <b>where</b> the site is, then bring the page from <b>somewhere close</b>.</p>
             <ul><li><b>[[Route 53|route-53]]</b> answers “where is it?”</li><li><b>[[CloudFront|cloudfront]]</b> answers “here’s a copy near you”.</li></ul>`,
      key: 'Route 53 finds it. CloudFront delivers it fast.',
      scene: () => svg(`
        ${at(22, 92, phone(), { s: 1.4 })}${pill(64, 66, 'asha-bakery.example', { bg: C.ink, size: 9.5, d: .2 })}
        ${at(166, 18, sign(), { s: 1, d: .4 })}${txt(284, 44, 'Route 53', { size: 13, d: .5 })}${txt(284, 60, '“where is it?”', { size: 11, color: C.muted, d: .6 })}
        ${flow('M72 100 C 100 60, 130 48, 164 48', { color: C.lilac, dur: 1.4, dots: 1, delay: .7 })}
        ${at(156, 156, datacenter({ roof: C.mint }), { s: .7, d: .9 })}${txt(308, 178, 'CloudFront', { size: 13, d: 1 })}${txt(308, 194, '“a copy near you”', { size: 11, color: C.muted, d: 1.1 })}
        ${flow('M160 180 C 120 180, 100 160, 74 146', { color: C.mint, dur: 1, dots: 2, delay: 1.2 })}
      `, { label: 'A phone asks Route 53 where a site is, then gets the page from nearby CloudFront' }),
    },
    {
      tag: 'Big idea',
      title: 'Route 53 does three jobs',
      body: `<ul><li><b>Register</b> a domain name, like a shop renting its sign. You renew it each year.</li>
             <li><b>Route</b>: answer [[DNS|dns]] questions, turning names into addresses.</li>
             <li><b>Check health</b>: test that your site responds, and send people elsewhere if not.</li></ul>
             <p>The name comes from <b>port 53</b>, the numbered door DNS uses.</p>`,
      key: 'Register, route, check health.',
      scene: () => svg(list([{ title: 'Register the name', lines: ['asha-bakery.example is yours'], icon: `<g transform="translate(1 -2) scale(.42)">${sign()}</g>`, color: C.lilac }, { title: 'Route visitors', lines: ['name → address'], icon: `<g transform="translate(14 13)">${globe(13).replace(/<ellipse cx[^>]*opacity="\.08"\/>/, '')}</g>`, color: C.sky }, { title: 'Check health', lines: ['is the site answering?'], icon: check(), color: C.mint }], { x: 36, w: 288, y: 34, h: 56, gap: 10, step: .3 }), { label: 'Three jobs: register names, route visitors, check health' }),
    },
    {
      tag: 'Big idea',
      title: 'Records: lines in the address book',
      body: `<p>Each <b>[[DNS record|dns-record]]</b> is one line in the address book:</p>
             <ul><li><b>A</b>: name → IPv4 address. <b>AAAA</b>: the same for IPv6.</li><li><b>CNAME</b>: name → another name.</li><li><b>MX</b>: where email goes.</li></ul>
             <p>AWS adds one extra: an <b>alias</b> record. It points your main name straight at an AWS thing, such as a [[load balancer|load-balancer]] or CloudFront. A CNAME can’t do that for the bare name, like <code>asha-bakery.example</code>.</p>`,
      key: 'For AWS targets, use an alias record.',
      scene: () => svg(`
        <g class="rise"><rect x="18" y="24" width="324" height="186" rx="18" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/>${[['A', 'asha-bakery.example', '203.0.113.10', C.sky], ['CNAME', 'www', 'asha-bakery.example', C.lilac], ['MX', 'email for the domain', 'mail server', C.sun], ['alias', 'shop', 'load balancer', C.mint]].map(([k, a, b, c], i) => `<g transform="translate(30 ${36 + i * 43})"><rect width="54" height="32" rx="10" fill="${c}"/>${tx(27, 21, k, { size: 11.5, color: i === 2 ? C.ink : '#fff' })}${tx(66, 14, a, { size: 11.5, anchor: 'start' })}${tx(66, 28, `→ ${b}`, { size: 11, anchor: 'start', color: C.muted })}</g>`).join('')}</g>
      `, { label: 'DNS records: A to an address, CNAME to a name, MX for email, alias to a load balancer' }),
    },
    {
      tag: 'Try it',
      title: 'Choose a routing policy',
      body: `<p>You have the same site in <b>Mumbai</b> and <b>Frankfurt</b>. A routing policy decides who goes where. Try all three, then switch Mumbai off.</p>`,
      key: 'Latency: fastest. Weighted: a split. Failover: plan B.',
      mount(el) {
        let sel = 'latency', down = false;
        const paint = widget(el, {
          view: '0 0 360 220', label: 'Visitors from India and Europe routed to Mumbai or Frankfurt',
          controls: `${pills([['latency', 'Latency'], ['weighted', 'Weighted 80/20'], ['failover', 'Failover']], sel)}<div class="w-row"><button class="w-pill" data-d></button></div>`,
        }, (sv, ro) => {
          const L = { in: [60, 46], eu: [60, 160] }, M = [276, 46], Fk = [276, 160];
          const line = (a, b, c, dots = 2) => flow(`M${a[0] + 30} ${a[1]} C 170 ${a[1]}, 190 ${b[1]}, ${b[0] - 34} ${b[1]}`, { color: c, dur: 1.4, dots });
          let l = '';
          if (down) l = line(L.in, Fk, C.sky) + line(L.eu, Fk, C.sky);
          else if (sel === 'latency') l = line(L.in, M, C.coral) + line(L.eu, Fk, C.sky);
          else if (sel === 'weighted') l = line(L.in, M, C.coral, 3) + line(L.in, Fk, C.sky, 1) + line(L.eu, M, C.coral, 3) + line(L.eu, Fk, C.sky, 1);
          else l = line(L.in, M, C.coral) + line(L.eu, M, C.coral);
          sv.innerHTML = `${l}${[['in', 'India'], ['eu', 'Europe']].map(([k, n]) => `<g transform="translate(${L[k][0] - 44} ${L[k][1] - 18})">${crowd(4)}</g>${tx(L[k][0] - 10, L[k][1] + 34, n, { size: 11.5 })}`).join('')}
            ${[[M, 'Mumbai', down, C.mint], [Fk, 'Frankfurt', false, C.mint]].map(([p, n, d, c]) => `<g transform="translate(${p[0] - 22} ${p[1] - 32})">${server({ off: d, led: c })}</g>${d ? `<g transform="translate(${p[0] + 8} ${p[1] - 42})">${cross()}</g>` : ''}${tx(p[0], p[1] + 48, n, { size: 11.5 })}`).join('')}`;
          ro.innerHTML = down ? good('Health check failed: everyone goes to Frankfurt')
            : note({ latency: 'Each visitor goes to the Region that answers fastest', weighted: '80% to Mumbai, 20% to Frankfurt: good for testing a new version', failover: 'Everyone uses Mumbai. Frankfurt waits as plan B' }[sel]);
          press(el, sel);
          const b = el.querySelector('[data-d]'); b.textContent = down ? '🔧 Fix Mumbai' : '💥 Mumbai goes down'; b.setAttribute('aria-pressed', String(down));
        });
        el.onclick = (e) => {
          const b = e.target.closest('[data-v]'); if (b) { sel = b.dataset.v; paint(); }
          if (e.target.closest('[data-d]')) { down = !down; paint(); }
        };
      },
    },
    {
      tag: 'Big idea',
      title: 'CloudFront: a shop on every corner',
      body: `<p>CloudFront is AWS’s <b>[[CDN|cdn]]</b>. It keeps copies of your content in [[edge locations|edge-location]] around the world.</p>
             <ul><li><b>Cache miss</b>: the first visitor. CloudFront fetches the file from your <b>origin</b> (S3 or a server) and keeps a copy.</li>
             <li><b>Cache hit</b>: the next visitors get the nearby copy at once.</li></ul>`,
      key: 'Miss once, then hit, hit, hit.',
      scene: () => svg(`
        ${at(16, 76, bucket(), { s: 1.4 })}${pill(44, 160, 'origin', { bg: C.ink2, size: 10, d: .2 })}
        ${at(142, 74, datacenter({ roof: C.mint }), { s: .72, d: .3 })}${pill(188, 144, 'edge', { bg: C.mint, size: 10, d: .4 })}
        ${[18, 94, 170].map((y, i) => at(304, y, phone(), { s: .95, d: .4 + i * .3 })).join('')}
        ${flow('M78 100 L 140 100', { color: C.coral, dur: 2.2, dots: 1, delay: .6 })}${txt(106, 88, '1 trip', { size: 10.5, color: '#B5321E', d: .7 })}
        ${[46, 122, 198].map((y, i) => flow(`M238 102 C 260 102, 276 ${y}, 300 ${y}`, { color: C.mint, dur: .8, dots: 2, delay: 1 + i * .2 })).join('')}
        ${txt(150, 196, 'one long trip, many short ones', { size: 11, color: C.muted, d: 1.4 })}
      `, { label: 'The origin sends a file once to the edge, which serves three phones quickly' }),
    },
    {
      tag: 'Careful',
      title: 'Old copies and locked doors',
      body: `<ul><li><b>[[TTL|ttl]]</b> is how long a copy may be kept. Change a photo, and some visitors may see the old one until then. The neat fix: give the new file a new name, like <code>logo-v2.png</code>.</li>
             <li><b>Keep the bucket private.</b> With <b>origin access control</b>, only your CloudFront can read it. Visitors use CloudFront, never the bucket.</li></ul>`,
      key: 'New version, new file name. And keep the bucket private.',
      scene: () => svg(`
        ${at(258, 60, bucket(), { s: 1.6 })}${at(276, 34, lock(), { s: 1, d: .3 })}
        ${at(128, 66, datacenter({ roof: C.mint }), { s: .7, d: .4 })}${pill(174, 52, 'CloudFront', { bg: C.mint, size: 10, d: .5 })}
        ${flow('M222 92 L 256 92', { color: C.mint, dur: .8, dots: 1, delay: .7 })}
        ${at(22, 58, phone(), { s: 1.1, d: .2 })}${flow('M60 92 L 124 92', { color: C.mint, dur: 1, dots: 2, delay: .8 })}
        ${flow('M44 128 C 60 200, 220 210, 268 150', { color: C.coral, dur: 1.8, dots: 1, delay: 1.2 })}${at(150, 178, cross(), { d: 1.4 })}${txt(160, 220, 'straight to the bucket: blocked', { size: 11, color: '#B5321E', d: 1.6 })}
      `, { label: 'Visitors reach the private bucket only through CloudFront; going direct is blocked' }),
    },
    {
      tag: 'Big idea',
      title: 'The whole chain',
      body: `<p>You now know every stop on the way:</p>
             <ul><li><b>Route 53</b> finds the address.</li><li><b>CloudFront</b> serves what it already has.</li><li>The <b>[[load balancer|load-balancer]]</b> picks a healthy server.</li><li>The server asks the <b>database</b>.</li></ul>
             <p>A large share of real websites on AWS look a lot like this.</p>`,
      key: 'Name → nearby copy → balancer → server → database.',
      scene: () => svg(`
        ${[['Phone', `<g transform="scale(.62) translate(8 -4)">${phone()}</g>`, C.ink2], ['Route 53', `<g transform="scale(.48) translate(6 0)">${sign()}</g>`, C.lilac], ['CloudFront', `<g transform="translate(17 17)">${globe(14).replace(/<ellipse cx[^>]*opacity="\.08"\/>/, '')}</g>`, C.mint], ['Balancer', `<path d="M6 17 H15 L28 7 M15 17 H30 M15 17 L28 27" stroke="${C.sky}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`, C.sky], ['Servers', `<g transform="scale(.5) translate(12 2)">${server()}</g>`, C.sun], ['Database', `<g transform="scale(.68) translate(6 0)">${db()}</g>`, C.coral]].map(([t, ic, c], i) => { const x = 28 + (i % 3) * 112, y = i < 3 ? 42 : 144; return `<g transform="translate(${x} ${y})"><g class="pop" style="--d:${.1 + i * .3}s"><rect width="80" height="72" rx="18" fill="#fff" stroke="${c}" stroke-width="2.2"/><g transform="translate(23 10)">${ic}</g>${tx(40, 63, t, { size: 11 })}</g></g>`; }).join('')}
        ${flow('M108 78 H140', { color: C.ink2, dur: .8, dots: 1, delay: .6 })}${flow('M220 78 H252', { color: C.ink2, dur: .8, dots: 1, delay: .9 })}${flow('M292 114 C 292 134, 68 124, 68 144', { color: C.ink2, dur: 1.4, dots: 1, delay: 1.2 })}${flow('M108 180 H140', { color: C.ink2, dur: .8, dots: 1, delay: 1.5 })}${flow('M220 180 H252', { color: C.ink2, dur: .8, dots: 1, delay: 1.8 })}
      `, { label: 'The chain from phone to Route 53, CloudFront, load balancer, servers and database' }),
    },
    {
      tag: 'Recap',
      title: 'Found fast, delivered fast',
      body: `<ul><li><b>Route 53</b>: names, routing, health checks.</li><li><b>Alias</b> records point at AWS resources.</li><li><b>CloudFront</b>: copies near your visitors.</li><li>Keep the origin private and give new versions new names.</li></ul>`,
      scene: () => svg(`${ground()}${at(46, 92, sign(), { s: 1.6 })}${at(156, 118, datacenter({ roof: C.mint }), { s: .9, d: .3 })}${at(294, 108, phone(), { s: 1.3, d: .5 })}${flow('M276 150 L 292 150', { color: C.mint, dur: .6, dots: 1, delay: .8 })}${at(176, 22, nimbus({ mood: 'wink' }), { s: 1, anim: 'float', d: .8 })}`, { label: 'Recap: a signpost, an edge location and a phone' }),
    },
  ],
  quiz: [
    { q: 'What does a DNS “A” record do?', options: ['Points a name to an IPv4 address', 'Stores your password', 'Sends email', 'Makes a backup'], answer: 0, why: 'A maps a name to an IPv4 address. AAAA does the same for IPv6.' },
    { q: 'You want 5% of visitors to try a new version of your site. Which routing policy?', options: ['Weighted', 'Latency', 'Failover', 'None'], answer: 0, why: 'Weighted routing splits visitors in the proportions you choose.' },
    { q: 'What is a “cache hit” in CloudFront?', options: ['An error', 'The file was already at the edge, so it’s served at once', 'A hacker attack', 'The origin is down'], answer: 1, why: 'A hit comes from the nearby [[cache]]. A miss means a trip to the origin first.' },
    { q: 'You changed logo.png but some visitors still see the old one. Best habit?', options: ['Wait a year', 'Give the new file a new name', 'Delete the website', 'Call each visitor'], answer: 1, why: 'A new name has no old copies anywhere, so everyone gets the new file.' },
  ],
  recap: '<b>Route 53</b> turns names into addresses and steers visitors. <b>CloudFront</b> serves copies from close by.',
  sources: [
    { label: 'AWS Docs: What is Amazon Route 53?', url: 'https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/Welcome.html' },
    { label: 'AWS Docs: Choosing a routing policy', url: 'https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html' },
    { label: 'AWS Docs: Alias and non-alias records', url: 'https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html' },
    { label: 'AWS Docs: What is Amazon CloudFront?', url: 'https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html' },
    { label: 'AWS Docs: Restrict access to an S3 origin', url: 'https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html' },
  ],
};
