import { svg, at, C, person, crowd, nimbus, check, cross, flow, pill, txt, bubble, ground, panel } from '../art.js';
import { doc, terminal, robot, helm } from '../art2.js';
import { tx, widget, good, bad, note, pills, press, code, versus } from '../kit.js';

/** Straight arrow with a head, from (x1,y1) to (x2,y2). */
const arrow = (x1, y1, x2, y2, c = C.ink2, d = 0, w = 2.4) => {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
  const bx = x2 - ux * 9, by = y2 - uy * 9;
  return `<g class="fadein" style="--d:${d}s"><path d="M${x1} ${y1} L${bx.toFixed(1)} ${by.toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>
    <path d="M${x2} ${y2} L${(bx - uy * 5).toFixed(1)} ${(by + ux * 5).toFixed(1)} L${(bx + uy * 5).toFixed(1)} ${(by - ux * 5).toFixed(1)}z" fill="${c}" data-flat=""/></g>`;
};

/** A Service chip, 100 x 36: coloured badge, then the name. */
const svc = (name, c, w = 100) => `<rect width="${w}" height="36" rx="12" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>
  <rect x="6" y="6" width="24" height="24" rx="8" fill="${c}"/><circle cx="18" cy="18" r="4.6" fill="#fff" opacity=".9"/>
  ${tx(34 + (w - 34) / 2, 22.5, name, { size: 11, color: C.ink })}`;

/** The cluster's front door: an arch, ~80 x 100. */
const gate = (c = C.coral) => `<path d="M0 100 V40 a40 38 0 0 1 80 0 V100z" fill="${c}"/>
  <path d="M13 100 V44 a27 26 0 0 1 54 0 V100z" fill="${C.steel}"/>
  <path d="M6 40 a34 32 0 0 1 22 -28" stroke="#fff" stroke-opacity=".45" stroke-width="2" fill="none" stroke-linecap="round"/>`;

/** A block of ice around something, ~120 x 110. */
const ice = (inner) => `<rect width="120" height="110" rx="18" fill="#DDF3FF" stroke="#9FD6F5" stroke-width="2"/>
  <path d="M14 12 H60 M12 22 V54" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".9"/>
  <path d="M96 84 l10 -10 M86 96 l18 -18" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>
  <g opacity=".75">${inner}</g>`;

// The routing rules used in the Try it step (Prefix paths, as in the Kubernetes docs).
const RULES = [
  { host: 'shop.example.com', path: '/', to: 0 },
  { host: 'shop.example.com', path: '/cart', to: 1 },
  { host: 'blog.example.com', path: '/', to: 2 },
];
const DEST = [['shop-web', 'shop  /', C.sky], ['cart', 'shop  /cart', C.mint], ['blog', 'blog  /', C.lilac], ['default backend', 'nothing matched', C.muted]];
/** Prefix matching works on whole path parts split by “/”. */
const prefixMatch = (p, r) => r === '/' || p === r || p.startsWith(`${r}/`);

export default {
  id: 'ct-ingress',
  title: 'Ingress and Gateway API',
  steps: [
    {
      tag: 'Story',
      title: 'One front door, many shops',
      body: `<p>A shopping centre has one main entrance. A desk inside reads where you want to go and points you to the right shop.</p>
             <p>A cluster can work the same way. One entrance takes all web traffic, then sends each request to the right <b>Service</b>. Kubernetes has two ways to set this up: <b>[[Ingress|ingress]]</b> and the newer <b>[[Gateway API|gateway-api]]</b>.</p>`,
      key: 'One entrance for web traffic, sorted to many Services.',
      scene: () => svg(`${ground(226)}
        ${at(12, 168, crowd(4), { s: 1.15, d: 0 })}
        ${flow('M80 196 H 132', { color: C.coral, dur: 1.1, dots: 2, delay: .5 })}
        ${at(132, 112, gate(C.coral), { s: 1, d: .2 })}
        ${at(150, 152, robot({ color: C.sky }), { s: .8, d: .4 })}
        ${pill(172, 232, 'one entrance', { bg: C.ink, size: 10, d: .6 })}
        ${[[C.sky, 'shop', 44], [C.mint, 'cart', 104], [C.lilac, 'blog', 164]].map(([c, n, y], i) => `${flow(`M212 ${170 - i * 4} C 236 ${170 - i * 4}, 228 ${y + 18}, 250 ${y + 18}`, { color: c, dur: 1.3, dots: 1, delay: .9 + i * .2 })}${at(250, y, svc(n, c), { d: .7 + i * .15 })}`).join('')}
        ${bubble(16, 40, ['which shop', 'do you need?'], { w: 112, tail: 'br', d: 1.2 })}
      `, { label: 'Visitors enter one archway where a robot sends them on to three Services: shop, cart and blog' }),
    },
    {
      tag: 'Big idea',
      title: 'Rules: host and path',
      body: `<p>An Ingress is a list of <b>rules</b>. Each rule can check the <b>host</b> (the name typed in the address bar) and the <b>path</b> (the part after it), then name a Service.</p>
             <p>This rule sends <code>shop.example.com/cart</code> to the <code>cart</code> Service on port 80. Each path also has a <code>pathType</code>: <code>Prefix</code>, <code>Exact</code> or <code>ImplementationSpecific</code>.</p>`,
      key: 'Host + path in, Service out.',
      scene: () => svg(`
        ${code(12, 22, 196, [
          ['rules:', '#8FB0FF'],
          ['- host: shop.example.com', '#FFD98A'],
          '  http:',
          '    paths:',
          ['    - path: /cart', '#FFD98A'],
          '      pathType: Prefix',
          '      backend:',
          '        service:',
          ['          name: cart', '#5BE3B5'],
          '          port:',
          '            number: 80',
        ], { size: 10, d: .1 })}
        ${pill(284, 34, 'shop.example.com/cart', { bg: C.sky, size: 10, d: .5 })}
        ${arrow(284, 50, 284, 96, C.sky, .7)}
        ${at(262, 98, helm(C.sky), { s: 1, d: .8 })}
        ${txt(284, 156, 'host and path match', { size: 10.5, color: C.muted, d: 1 })}
        ${arrow(284, 164, 284, 188, C.mint, 1.1)}
        ${at(234, 190, svc('cart :80', C.mint), { d: 1.2 })}
      `, { label: 'Ingress YAML with host shop.example.com and path /cart; a request for that address is sent to the cart Service on port 80' }),
    },
    {
      tag: 'Fact',
      title: 'Someone has to read the rules',
      body: `<p>An Ingress on its own does nothing. The Kubernetes docs say you <b>must</b> run an <b>[[Ingress controller|ingress-controller]]</b>: a program that reads the rules and sets up a proxy or load balancer to move the traffic.</p>
             <p>You pick one and set it up in your cluster. Many exist, from cloud providers and open-source projects.</p>`,
      key: 'No controller, no traffic.',
      scene: () => svg(`
        ${versus(
          { title: 'Ingress alone', color: C.coral, icon: doc({ accent: C.coral, lines: 4 }), lines: ['rules on paper', 'nobody reads them', 'no traffic moves'] },
          { title: '+ a controller', color: C.mint, icon: `<g transform="translate(-4 -6)">${robot({ color: C.mint })}</g>`, lines: ['a program reads them', 'sets up a proxy', 'traffic flows'] },
          { y: 20, h: 222 },
        )}
        ${at(132, 52, cross(), { d: .8 })}${at(302, 52, check(), { d: 1.1 })}
      `, { label: 'Comparison: an Ingress alone is rules on paper with no traffic; with a controller the rules are read and traffic flows' }),
    },
    {
      tag: 'Try it',
      title: 'Where does this request go?',
      body: `<p>This Ingress has three <code>Prefix</code> rules. Pick a host and a path and watch where the request lands.</p>
             <p>Try <code>/cart/items</code> and <code>/cartoon</code>. Prefixes match whole parts of the path, and the <b>longest</b> matching path wins.</p>`,
      key: 'Longest matching path wins; no match goes to the default.',
      mount(el) {
        let h = 0, p = 1;
        const HOSTS = ['shop.example.com', 'blog.example.com', 'other.example.com'];
        const PATHS = ['/', '/cart', '/cart/items', '/cartoon'];
        const paint = widget(el, {
          view: '0 0 360 214', label: 'An Ingress controller routing a request to shop-web, cart, blog or the default backend',
          controls: `${pills(HOSTS.map((s, i) => [String(i), s]), '0', 'data-h')}${pills(PATHS.map((s, i) => [String(i), s]), '1', 'data-p')}`,
        }, (sv, ro) => {
          const host = HOSTS[h], path = PATHS[p];
          const hits = RULES.filter((r) => r.host === host && prefixMatch(path, r.path));
          const best = hits.sort((a, b) => b.path.length - a.path.length)[0];
          const to = best ? best.to : 3;
          let o = `<rect x="10" y="8" width="340" height="34" rx="12" fill="${C.ink}"/>
            <text x="24" y="30" font-size="12.5" font-weight="700" fill="#A9B2E6" font-family="ui-monospace, Menlo, Consolas, monospace">http://<tspan fill="#FFD98A">${host}</tspan><tspan fill="#5BE3B5">${path}</tspan></text>
            <path d="M58 42 V 76" stroke="${C.ink2}" stroke-width="2.4" stroke-dasharray="4 4"/>
            <g transform="translate(22 84) scale(1.6)">${helm(C.sky)}</g>
            ${tx(58, 172, 'Ingress', { size: 11, color: C.ink2 })}${tx(58, 186, 'controller', { size: 11, color: C.ink2 })}`;
          DEST.forEach(([name, rule, c], i) => {
            const y = 54 + i * 40, on = i === to;
            o += `<path d="M100 120 C 150 120, 150 ${y + 16}, 196 ${y + 16}" fill="none" stroke="${on ? c : '#D3D9F0'}" stroke-width="${on ? 3.4 : 2}" ${on ? '' : 'stroke-dasharray="4 5"'} stroke-linecap="round"/>
              <rect x="198" y="${y}" width="150" height="32" rx="11" fill="${on ? c : '#fff'}" stroke="${on ? c : '#D5DCF7'}" stroke-width="1.6"/>
              ${tx(210, y + 14, name, { size: 11.5, anchor: 'start', color: on ? '#fff' : C.ink })}
              ${tx(210, y + 27, rule, { size: 10.5, anchor: 'start', color: on ? '#fff' : C.muted, weight: 600 })}`;
            if (on) o += `<circle cx="196" cy="${y + 16}" r="5" fill="${c}" stroke="#fff" stroke-width="2"/>`;
          });
          sv.innerHTML = o;
          if (to === 3) ro.innerHTML = bad(`No rule for ${host}: the default backend gets it (if one is set)`);
          else if (path === '/cartoon') ro.innerHTML = note('“/cartoon” is not inside “/cart”, so the “/” rule wins: ') + good(`→ ${DEST[to][0]}`);
          else if (hits.length > 1) ro.innerHTML = good(`→ ${DEST[to][0]}: “${best.path}” is the longest matching path`);
          else ro.innerHTML = good(`→ ${DEST[to][0]}: host and path “${best.path}” match`);
          press(el, String(h), 'data-h'); press(el, String(p), 'data-p');
        });
        el.onclick = (e) => {
          const a = e.target.closest('[data-h]'), b = e.target.closest('[data-p]');
          if (a) { h = +a.dataset.h; paint(); }
          if (b) { p = +b.dataset.p; paint(); }
        };
      },
    },
    {
      tag: 'Big idea',
      title: 'Gateway API: three jobs, three objects',
      body: `<p><b>[[Gateway API|gateway-api]]</b> splits the job by who does it:</p>
             <ul><li><b>GatewayClass</b>: which kind of gateway, set up by the infrastructure provider.</li><li><b>Gateway</b>: one entrance with its ports, run by the cluster operator.</li><li><b>[[HTTPRoute|httproute]]</b>: the host and path rules, written by app developers.</li></ul>`,
      key: 'Class, Gateway, Route: each owned by a different role.',
      scene: () => svg(`
        ${[['GatewayClass', 'which kind of gateway', 'infra provider', C.sky, '#2C2440'], ['Gateway', 'one entrance, its ports', 'cluster operator', C.lilac, '#4A2E22'], ['HTTPRoute', 'host + path rules', 'app developer', C.mint, '#1D1B2E']].map(([t, s, who, c, hair], i) => {
          const y = 14 + i * 80;
          return `${at(16, y + 2, person({ color: c, hair }), { s: .95, d: .1 + i * .3 })}
            ${at(62, y, `<rect width="262" height="60" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><rect width="8" height="60" rx="4" fill="${c}"/>${tx(22, 25, t, { size: 14, anchor: 'start', weight: 800 })}${tx(22, 45, s, { size: 10.5, anchor: 'start', color: C.muted, weight: 600 })}`, { d: .15 + i * .3, anim: 'rise' })}
            ${pill(312 - Math.round(who.length * 9.5 * .58 + 16), y + 21, who, { bg: c, size: 9.5, align: 'start', d: .3 + i * .3 })}`;
        }).join('')}
        ${arrow(343, 60, 343, 100, C.ink2, .9)}${arrow(343, 140, 343, 180, C.ink2, 1.2)}
      `, { label: 'Three layers: GatewayClass by the infrastructure provider, Gateway by the cluster operator, HTTPRoute by the app developer' }),
    },
    {
      tag: 'Fact',
      title: 'Ingress is frozen; Gateway API grows',
      body: `<p>The Kubernetes docs now <b>recommend Gateway API</b> instead of Ingress. Ingress still works and is not being removed, but it is <b>frozen</b>: no new features.</p>
             <p>Gateway API can match on headers and split traffic by weight; with Ingress those needed controller-specific annotations. Gateway API is itself an add-on: you install its objects, plus a controller that supports them.</p>`,
      key: 'Ingress still works but is frozen; Gateway API is its successor.',
      scene: () => svg(`
        ${at(18, 66, ice(`<g transform="translate(40 26) scale(1.05)">${doc({ accent: C.coral, lines: 4 })}</g>`), { d: .1 })}
        ${txt(78, 50, 'Ingress', { size: 15, d: .1, head: true })}
        ${pill(78, 200, 'frozen: no new features', { bg: C.sky, size: 10, d: .5 })}
        ${pill(78, 228, 'still works', { bg: C.ink2, size: 10, d: .7 })}
        ${txt(266, 50, 'Gateway API', { size: 15, d: .3, head: true })}
        ${at(232, 62, gate(C.mint), { s: .85, d: .3 })}
        ${[['host + path', C.sky], ['header match', C.lilac], ['traffic split', C.coral], ['gRPC routes', C.sun]].map(([l, c], i) => pill(266, 160 + i * 23, l, { bg: c, size: 10.5, d: .6 + i * .2 })).join('')}
        ${at(168, 120, `<path d="M0 0 h20" stroke="${C.ink2}" stroke-width="2.4" stroke-linecap="round"/><path d="M20 -6 l8 6 l-8 6z" fill="${C.ink2}" data-flat=""/>`, { d: .5 })}
      `, { label: 'Ingress frozen in a block of ice beside Gateway API with growing features: host and path, header match, traffic split, gRPC routes' }),
    },
    {
      tag: 'Careful',
      title: 'Ingress NGINX has retired',
      body: `<p><b>Ingress NGINX</b> was one of the most used Ingress controllers. In November 2025 Kubernetes announced its retirement, and it <b>retired in March 2026</b>: its code was made read-only on 24 March 2026. Since then there are no new releases, no bug fixes and <b>no security fixes</b>.</p>
             <p>Old installs keep running, so it is easy to miss. Kubernetes advises moving to Gateway API or another Ingress controller. To check, it suggests:</p>`,
      key: 'Still running Ingress NGINX? It gets no security fixes now.',
      scene: () => svg(`
        <path d="M40 52 H 320" stroke="#CBD3F0" stroke-width="4" stroke-linecap="round"/>
        ${[[54, 'Nov 2025', 'announced', C.sky], [180, 'Mar 2026', 'retired', C.coral], [306, 'since then', 'no fixes', C.ink2]].map(([x, a, b, c], i) => `${at(x - 9, 43, `<circle cx="9" cy="9" r="9" fill="${c}"/><circle cx="9" cy="9" r="3.6" fill="#fff"/>`, { d: .1 + i * .3 })}${txt(x, 26, a, { size: 11, color: c, d: .15 + i * .3 })}${txt(x, 84, b, { size: 11, color: C.ink2, d: .2 + i * .3 })}`).join('')}
        ${at(12, 112, terminal(['$ kubectl get pods \\', '    --all-namespaces \\', '    --selector \\', '    app.kubernetes.io/name=ingress-nginx'], { w: 336, h: 116, title: 'is it in my cluster?', size: 10.5, d: .8 }), { d: .7, anim: 'rise' })}
      `, { label: 'Timeline: announced November 2025, retired March 2026, no fixes since then; a terminal shows the kubectl check for ingress-nginx pods' }),
    },
    {
      tag: 'Recap',
      title: 'The front door, sorted',
      body: `<ul><li>One entrance sends web traffic to many <b>Services</b> by <b>host</b> and <b>path</b>.</li><li><b>Ingress</b> needs an <b>Ingress controller</b> to work.</li><li><b>Gateway API</b> is the successor: GatewayClass, Gateway, HTTPRoute.</li><li>Ingress NGINX is <b>retired</b>: plan a move.</li></ul>`,
      scene: () => svg(`${ground(226)}
        ${at(140, 108, gate(C.mint), { s: 1, d: 0 })}
        ${flow('M30 194 H 140', { color: C.sky, dur: 1.2, dots: 2, delay: .3 })}
        ${at(14, 140, person({ color: C.sun, hair: '#4A2E22' }), { s: 1, d: .1 })}
        ${[[C.sky, 'shop', 120], [C.mint, 'cart', 162]].map(([c, n, y], i) => `${flow(`M220 ${184 - i * 6} C 244 ${184 - i * 6}, 236 ${y + 18}, 252 ${y + 18}`, { color: c, dur: 1.3, dots: 1, delay: .7 + i * .2 })}${at(252, y, svc(n, c), { d: .5 + i * .15 })}`).join('')}
        ${pill(70, 46, 'host + path', { bg: C.sky, d: .8 })}${pill(180, 30, 'controller', { bg: C.lilac, d: 1 })}${pill(290, 46, 'Gateway API', { bg: C.mint, d: 1.2 })}
        ${at(144, 54, nimbus({ mood: 'happy' }), { s: .7, anim: 'float', d: 1.3 })}
      `, { label: 'Recap: a visitor walks through one green archway and is sent on to the shop and cart Services' }),
    },
  ],
  quiz: [
    { q: 'You create an Ingress, but no traffic reaches your app. Nothing else is installed. What is most likely missing?', options: ['A PersistentVolumeClaim', 'An Ingress controller', 'A second Service', 'A NetworkPolicy rule'], answer: 1, why: 'An Ingress is only rules. An [[Ingress controller|ingress-controller]] must run to read them and move traffic.' },
    { q: 'Rules: “/” goes to <code>web</code>, “/api” goes to <code>api</code> (both <code>Prefix</code>). Where does <code>/api/users</code> go?', options: ['api, the longest matching path', 'web, because “/” is listed first', 'Both Services, half and half', 'Nowhere: there is no exact match'], answer: 0, why: 'Both rules match, and the longest matching path wins, so <code>/api</code> takes it.' },
    { q: 'In Gateway API, who usually writes the HTTPRoute with the host and path rules?', options: ['The cloud provider', 'The cluster operator', 'Nobody: it is automatic', 'The app developer'], answer: 3, why: 'The [[HTTPRoute|httproute]] is the app developer’s part. The operator runs the Gateway; the provider offers the GatewayClass.' },
    { q: 'A cluster still runs Ingress NGINX in December 2026. What is the main risk?', options: ['All its traffic stopped in March', 'Its Ingress objects get deleted', 'New security bugs are not fixed', 'New pods can no longer start'], answer: 2, why: 'It retired in March 2026. Existing installs keep working, but get no new releases or security fixes.' },
  ],
  recap: 'An <b>Ingress</b> sends web traffic to <b>Services</b> by <b>host</b> and <b>path</b>, but only an <b>Ingress controller</b> makes it work. <b>Gateway API</b> (GatewayClass, Gateway, HTTPRoute) is the recommended successor, and <b>Ingress NGINX</b> was retired in March 2026.',
  sources: [
    { label: 'Kubernetes docs: Ingress', url: 'https://kubernetes.io/docs/concepts/services-networking/ingress/' },
    { label: 'Kubernetes docs: Ingress controllers', url: 'https://kubernetes.io/docs/concepts/services-networking/ingress-controllers/' },
    { label: 'Kubernetes docs: Gateway API', url: 'https://kubernetes.io/docs/concepts/services-networking/gateway/' },
    { label: 'Gateway API project: Security model (who writes which object)', url: 'https://gateway-api.sigs.k8s.io/docs/concepts/security/' },
    { label: 'Kubernetes blog (11 Nov 2025): Ingress NGINX Retirement', url: 'https://kubernetes.io/blog/2025/11/11/ingress-nginx-retirement/' },
    { label: 'Kubernetes blog (29 Jan 2026): Ingress NGINX statement from Steering and SRC', url: 'https://kubernetes.io/blog/2026/01/29/ingress-nginx-statement/' },
    { label: 'GitHub: kubernetes/ingress-nginx (archived 24 March 2026)', url: 'https://github.com/kubernetes/ingress-nginx' },
  ],
};
