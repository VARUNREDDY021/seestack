import { svg, at, C, person, nimbus, check, cross, flow, pill, txt, bubble, ground, lock, warn, panel, gear } from '../art.js';
import { envelope, shield, key, gauge, helm, stopwatch, robot } from '../art2.js';
import { tone } from '../light.js';
import { tx, widget, good, bad, note, pills, press } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
const mono = (x, y, s, { size = 10, color = C.ink2, weight = 700, anchor = 'start' } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${color}" ${MONO}>${s}</text>`;

/** A desk with a monitor. ~70 x 44. */
const desk = (c = C.sky) => `<rect x="18" y="0" width="34" height="22" rx="4" fill="${C.ink2}"/><rect x="21" y="3" width="28" height="16" rx="2" fill="${tone(c, 40)}"/><rect x="32" y="22" width="6" height="6" fill="${C.ink2}"/>
  <rect y="28" width="70" height="8" rx="3" fill="#C9A27A"/><rect x="6" y="36" width="5" height="16" fill="#A98460"/><rect x="59" y="36" width="5" height="16" fill="#A98460"/>`;

/** A meshed pod: app container plus a small proxy box. ~92 x 64. */
const meshPod = (name, c = C.sky, { proxy = true, pc = C.lilac } = {}) => `<rect width="92" height="64" rx="20" fill="#F2F5FF" stroke="${C.lilac}" stroke-width="1.8" stroke-dasharray="5 4"/>
  <rect x="10" y="12" width="44" height="40" rx="9" fill="${c}"/><rect x="13" y="15" width="38" height="10" rx="5" fill="#fff" opacity=".22"/>${mono(32, 41, name, { size: 11, color: '#fff', weight: 800, anchor: 'middle' })}
  ${proxy ? `<rect x="60" y="16" width="24" height="32" rx="8" fill="${pc}"/><path d="M66 28 h12 M66 34 h12" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>` : ''}`;

/** Little request dot row for the traffic widget. */
const SPLITS = [0, 10, 25, 50, 100];

export default {
  id: 'ct-mesh',
  title: 'Service mesh',
  steps: [
    {
      tag: 'Story',
      title: 'An assistant at every desk',
      body: `<p>Picture an office where every worker has a personal <b>assistant</b>. Workers never post letters themselves. The assistant <b>seals</b> each letter, checks who it is really from, <b>re-sends</b> it if it is lost, and keeps a log.</p>
             <p>A <b>[[service mesh|service-mesh]]</b> gives every service in a cluster a helper like that: a small <b>proxy</b> that handles its network traffic.</p>`,
      key: 'The workers do the work; the assistants handle the post.',
      scene: () => svg(`${ground(230)}
        ${at(20, 162, desk(C.sky), { s: 1.1, d: 0 })}${at(46, 128, person({ color: C.sky }), { s: 1.05, d: .1 })}
        ${at(266, 162, desk(C.mint), { s: 1.1, d: .1 })}${at(292, 128, person({ color: C.mint, hair: '#4A2E22' }), { s: 1.05, d: .2 })}
        ${at(104, 150, person({ color: C.lilac, hair: '#1D1B2E' }), { s: .95, d: .3 })}${at(228, 150, person({ color: C.lilac, hair: '#3B2A1E' }), { s: .95, d: .35 })}
        ${pill(118, 222, 'assistant', { bg: C.lilac, size: 9.5, d: .5 })}${pill(242, 222, 'assistant', { bg: C.lilac, size: 9.5, d: .55 })}
        ${flow('M138 168 C 170 150, 194 150, 226 168', { color: C.lilac, dur: 1.4, dots: 2, delay: .7 })}
        ${at(162, 122, envelope({ seal: C.coral }), { s: 1.1, d: .8 })}
        ${at(190, 112, lock(C.ink), { s: .7, d: 1 })}
        ${at(144, 18, robot({ color: C.ink2, mood: 'happy' }), { s: .9, d: .9 })}
        ${bubble(196, 24, ['seal every letter,', 'retry if lost'], { w: 124, tail: 'l', d: 1.1 })}
        ${pill(70, 40, 'manager', { bg: C.ink2, size: 10, d: 1 })}
      `, { label: 'Two workers at desks; their assistants pass a sealed letter between them, following rules from a manager' }),
    },
    {
      tag: 'Big idea',
      title: 'Data plane and control plane',
      body: `<p>The proxies sit in the path of every request between services. Together they are the mesh’s <b>[[data plane|data-plane]]</b>.</p>
             <p>A separate <b>[[control plane|control-plane]]</b> tells all the proxies what to do: which certificates to use, how to route, when to retry. Your app code doesn’t change.</p>`,
      key: 'Proxies carry the traffic; the control plane configures them.',
      scene: () => svg(`
        ${at(110, 10, `<rect width="140" height="48" rx="16" fill="${C.ink}"/>`, { d: 0, anim: 'rise' })}
        ${at(120, 15, helm(C.lilac), { s: .85, d: .2 })}${txt(204, 32, 'control', { size: 11, color: '#fff', d: .2 })}${txt(204, 47, 'plane', { size: 11, color: '#fff', d: .2 })}
        ${[[16, 120, 'web', C.sky], [134, 168, 'cart', C.mint], [252, 120, 'pay', C.coral]].map(([x, y, n, c], i) => `${at(x, y, meshPod(n, c), { d: .3 + i * .15 })}
          <path d="M180 58 C 180 ${y - 20}, ${x + 72} ${y - 30}, ${x + 72} ${y + 14}" fill="none" stroke="${C.lilac}" stroke-opacity=".5" stroke-width="1.8" stroke-dasharray="3 5" class="fadein" style="--d:${.6 + i * .1}s"/>`).join('')}
        ${flow('M100 150 C 120 170, 140 190, 194 190', { color: C.sky, dur: 1.3, dots: 2, delay: 1 })}
        ${flow('M218 190 C 250 190, 270 170, 312 168', { color: C.mint, dur: 1.3, dots: 2, delay: 1.3 })}
        ${pill(64, 246, 'proxy = data plane', { bg: C.lilac, size: 10, d: 1.4 })}
        ${pill(268, 246, 'config from above', { bg: C.ink, size: 10, d: 1.5 })}
      `, { label: 'Three pods, web, cart and pay, each with a small proxy; traffic flows proxy to proxy while the control plane above configures them' }),
    },
    {
      tag: 'Fact',
      title: 'mTLS: both sides show ID',
      body: `<p>Normal <b>[[TLS|tls]]</b> proves the server’s identity. <b>[[Mutual TLS|mtls]]</b> (mTLS) proves <b>both</b> sides, and encrypts the traffic.</p>
             <p>In Linkerd, mTLS is on by default for TCP traffic between meshed pods. Each proxy’s certificate is tied to its pod’s <b>[[service account|service-account]]</b>, lasts 24 hours and is renewed automatically. Traffic from pods outside the mesh is not covered.</p>`,
      key: 'Both sides prove who they are; nobody can read the traffic.',
      scene: () => svg(`
        ${at(12, 76, meshPod('web', C.sky), { s: 1.05, d: 0 })}${at(250, 76, meshPod('cart', C.mint), { s: 1.05, d: .1 })}
        ${at(30, 20, `<rect width="92" height="44" rx="10" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/><rect width="8" height="44" rx="4" fill="${C.sky}"/>${tx(50, 19, 'I am web', { size: 10.5, color: C.ink })}${tx(50, 34, 'cert, 24 h', { size: 9.5, color: C.muted })}`, { d: .3, anim: 'rise' })}
        ${at(238, 20, `<rect width="92" height="44" rx="10" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/><rect width="8" height="44" rx="4" fill="${C.mint}"/>${tx(50, 19, 'I am cart', { size: 10.5, color: C.ink })}${tx(50, 34, 'cert, 24 h', { size: 9.5, color: C.muted })}`, { d: .45, anim: 'rise' })}
        <rect x="110" y="98" width="140" height="24" rx="12" fill="${C.ink}" class="fadein" style="--d:.6s"/>
        ${flow('M112 110 H 248', { color: C.mint, dur: 1.2, dots: 3, delay: .8 })}
        ${at(166, 70, lock(C.ink), { s: 1, d: 1 })}
        ${at(30, 164, shield(C.sky), { s: 1, d: 1.1 })}${at(290, 164, shield(C.mint), { s: 1, d: 1.2 })}
        ${txt(47, 222, 'checks cart', { size: 10, color: C.ink2, d: 1.2 })}${txt(307, 222, 'checks web', { size: 10, color: C.ink2, d: 1.3 })}
        ${pill(180, 160, 'encrypted', { bg: C.mint, size: 10.5, d: 1.3 })}
        ${pill(180, 196, 'identity = service account', { bg: C.ink2, size: 9.5, d: 1.4 })}
      `, { label: 'The web and cart proxies each show a certificate, check the other, and send encrypted traffic between them' }),
    },
    {
      tag: 'Big idea',
      title: 'Retries and timeouts, for free',
      body: `<p>Networks hiccup. A proxy can <b>retry</b> a failed request and give up after a <b>timeout</b>, without any change to the app.</p>
             <p>In Istio, the default for HTTP requests is to retry <b>twice</b> before returning the error. Its HTTP timeout is off by default; you set one per route.</p>`,
      key: 'The proxy retries so the app doesn’t have to.',
      scene: () => svg(`
        ${at(14, 92, meshPod('web', C.sky), { d: 0 })}${at(254, 92, meshPod('cart', C.mint), { d: .1 })}
        ${[0, 1, 2].map((i) => {
          const y = 40 + i * 64, ok = i === 2;
          return `<path d="M108 ${y + 8} H ${ok ? 250 : 190}" stroke="${ok ? C.mint : C.coral}" stroke-width="3" stroke-linecap="round" ${ok ? '' : 'stroke-dasharray="6 5"'} class="fadein" style="--d:${.3 + i * .35}s"/>
            ${at(ok ? 238 : 186, y - 3, ok ? check() : cross(), { s: .9, d: .5 + i * .35 })}
            ${pill(150, y - 8, ['try 1', 'retry 1', 'retry 2'][i], { bg: ok ? C.mint : C.coral, size: 9.5, d: .4 + i * .35 })}`;
        }).join('')}
        ${at(318, 26, stopwatch(C.sun), { s: .9, d: 1.3 })}
        ${pill(180, 246, 'Istio default: retry twice', { bg: C.ink, size: 10.5, d: 1.5 })}
      `, { label: 'The web proxy tries a request, it fails, retries once and fails, retries again and succeeds' }),
    },
    {
      tag: 'Try it',
      title: 'Split the traffic',
      body: `<p>Version 2 of the cart is out. The mesh can send a <b>share of requests</b> to it, a <b>[[canary release|canary]]</b>. Pick a share, and switch on a bug in v2 to see how many requests it would hurt.</p>`,
      key: 'Start small: a bug in v2 only hits the share you send it.',
      mount(el) {
        let pct = 10, bug = false;
        const paint = widget(el, {
          view: '0 0 360 200', label: 'Twenty requests split between cart v1 and cart v2 by percentage',
          controls: `${pills(SPLITS.map((p) => [String(p), `${p}% to v2`]), '10', 'data-s')}<div class="w-row"><button class="w-pill" data-b>v2 has a bug</button></div>`,
        }, (sv, ro) => {
          const n = 20, k = Math.round((n * pct) / 100);
          let o = `<g transform="translate(8 66)">${meshPod('web', C.sky)}</g>`;
          o += `<g transform="translate(258 14)">${meshPod('v1', C.mint)}</g><g transform="translate(258 116)">${meshPod('v2', bug ? C.coral : C.lilac)}</g>`;
          o += `<path d="M102 98 C 170 98, 190 46, 256 46" fill="none" stroke="${C.mint}" stroke-opacity="${pct < 100 ? .6 : .15}" stroke-width="${2 + (100 - pct) / 14}" stroke-linecap="round"/>`;
          o += `<path d="M102 98 C 170 98, 190 148, 256 148" fill="none" stroke="${bug ? C.coral : C.lilac}" stroke-opacity="${pct > 0 ? .6 : .15}" stroke-width="${2 + pct / 14}" stroke-linecap="round"/>`;
          for (let i = 0; i < n; i++) {
            const v2 = i < k, x = 108 + (i % 10) * 14, y = v2 ? 176 : 8;
            const r = Math.floor(i / 10);
            o += `<circle cx="${x}" cy="${y + r * 12}" r="5" fill="${v2 ? (bug ? C.coral : C.lilac) : C.mint}"/>`;
          }
          o += tx(178, 166, `${k} of 20`, { size: 10.5, color: bug && k ? '#B5321E' : '#5638C9' });
          o += tx(178, 42, `${n - k} of 20`, { size: 10.5, color: '#0B7A60' });
          o += tx(54, 152, 'weights', { size: 10.5, color: C.muted });
          o += tx(54, 166, `${100 - pct} / ${pct}`, { size: 11, color: C.ink, weight: 800 });
          sv.innerHTML = o;
          if (!bug) ro.innerHTML = pct === 0 ? note('All requests stay on v1') : pct === 100 ? good('Everyone is on v2 now') : good(`${k} of every 20 requests try v2`);
          else ro.innerHTML = pct === 0 ? good('The bug hurts no one yet') : pct <= 10 ? bad(`${k} of 20 requests fail. Small: roll back fast`) : bad(`${k} of 20 requests fail: too many people hit the bug`);
          press(el, String(pct), 'data-s');
          el.querySelector('[data-b]').setAttribute('aria-pressed', String(bug));
        });
        el.onclick = (e) => {
          const sb = e.target.closest('[data-s]'), b = e.target.closest('[data-b]');
          if (sb) pct = +sb.dataset.s;
          if (b) bug = !bug;
          paint();
        };
      },
    },
    {
      tag: 'Fact',
      title: 'Sidecar or sidecarless',
      body: `<p><b>Sidecar</b> meshes put a proxy in every pod, as a <b>[[sidecar|sidecar]]</b> container. Linkerd does this with small proxies written in Rust; Istio’s sidecar mode uses the Envoy proxy.</p>
             <p>Istio’s <b>ambient mode</b> is sidecarless: one <b>ztunnel</b> per node handles mTLS, and an optional <b>waypoint</b> proxy adds features like HTTP routing only where needed.</p>`,
      key: 'A proxy per pod, or a shared proxy per node.',
      scene: () => svg(`
        ${[0, 1].map((i) => `${panel(10 + i * 176, 12, 164, 236, { fill: '#fff', d: i * .15, anim: 'rise' })}
          <path d="M${10 + i * 176} 30 a18 18 0 0 1 18 -18 h128 a18 18 0 0 1 18 18 v10 h-164z" fill="${i ? C.mint : C.lilac}" class="fadein" style="--d:${.1 + i * .15}s"/>`).join('')}
        ${txt(92, 35, 'sidecar', { size: 12, color: '#fff', d: .2 })}${txt(268, 35, 'ambient (Istio)', { size: 12, color: '#fff', d: .35 })}
        ${[0, 1, 2].map((i) => at(50, 54 + i * 64, meshPod(['web', 'cart', 'pay'][i], [C.sky, C.mint, C.coral][i]), { s: .9, d: .3 + i * .12 })).join('')}
        ${[0, 1, 2].map((i) => at(196, 54 + i * 46, `<rect width="74" height="36" rx="12" fill="#F2F5FF" stroke="${C.lilac}" stroke-width="1.6" stroke-dasharray="4 4"/><rect x="8" y="6" width="58" height="24" rx="7" fill="${[C.sky, C.mint, C.coral][i]}"/>${mono(37, 22, ['web', 'cart', 'pay'][i], { size: 10, color: '#fff', weight: 800, anchor: 'middle' })}`, { d: .4 + i * .12 })).join('')}
        ${[0, 1, 2].map((i) => `<path d="M270 ${72 + i * 46} C 278 ${72 + i * 46}, 278 118, 286 118" fill="none" stroke="${C.mint}" stroke-opacity=".6" stroke-width="2" class="fadein" style="--d:${.8 + i * .1}s"/>`).join('')}
        ${at(284, 100, `<rect width="62" height="36" rx="12" fill="${C.mint}"/>${tx(31, 23, 'ztunnel', { size: 10.5, color: '#fff', weight: 800 })}`, { d: 1, anim: 'rise' })}
        ${txt(315, 152, 'one per', { size: 10, color: '#0B7A60', d: 1.1 })}${txt(315, 165, 'node', { size: 10, color: '#0B7A60', d: 1.1 })}
        ${at(212, 198, `<rect width="110" height="30" rx="12" fill="none" stroke="${C.lilac}" stroke-width="1.8" stroke-dasharray="4 4"/>${tx(55, 19.5, 'waypoint', { size: 10.5, color: C.lilac, weight: 800 })}`, { d: 1.2 })}
        ${txt(267, 242, 'optional, for HTTP features', { size: 9.5, color: C.muted, d: 1.3 })}
      `, { label: 'Left: every pod has its own sidecar proxy. Right: Istio ambient mode, pods without sidecars share a ztunnel per node, plus an optional waypoint' }),
    },
    {
      tag: 'Careful',
      title: 'When not to use a mesh',
      body: `<p>Every proxy uses CPU and memory, and every feature adds a little to each request’s path. Istio’s performance page (as of December 2026 it still quotes tests on Istio 1.24) measured one sidecar at about <b>0.20 vCPU and 60 MB</b> while handling 1,000 requests a second. Across hundreds of pods that adds up.</p>
             <p>A mesh is also one more system to learn, upgrade and debug. With a few services and no need for mTLS or traffic splitting, plain Kubernetes may be enough.</p>`,
      key: 'A mesh costs CPU, memory and attention. Make sure you need it.',
      scene: () => svg(`
        ${[...Array(12)].map((_, i) => at(16 + (i % 4) * 46, 24 + Math.floor(i / 4) * 50, `<rect width="38" height="40" rx="10" fill="#F2F5FF" stroke="#C9D1F0" stroke-dasharray="3 3"/><rect x="6" y="8" width="16" height="24" rx="5" fill="${C.sky}"/><rect x="24" y="10" width="9" height="20" rx="4" fill="${C.lilac}"/>`, { d: i * .05 })).join('')}
        ${pill(100, 192, 'a proxy in every pod', { bg: C.lilac, size: 10, d: .8 })}
        ${at(226, 30, gauge(.78, { label: 'CPU' }), { s: 1.2, d: .6 })}
        ${at(226, 110, gauge(.66, { label: 'memory' }), { s: 1.2, d: .8 })}
        ${at(216, 196, warn(), { s: .9, d: 1.1 })}${txt(246, 214, 'one more thing', { size: 10.5, color: C.ink2, anchor: 'start', d: 1.2 })}${txt(246, 230, 'to run', { size: 10.5, color: C.ink2, anchor: 'start', d: 1.2 })}
      `, { label: 'Twelve pods each carrying a proxy, with CPU and memory gauges running high' }),
    },
    {
      tag: 'Recap',
      title: 'Assistants for every service',
      body: `<ul><li>A <b>service mesh</b> puts a <b>proxy</b> beside services (the data plane), run by a <b>control plane</b>.</li><li>It adds <b>mTLS</b>, <b>retries</b>, timeouts and <b>traffic splitting</b> without code changes.</li><li><b>Istio</b> and <b>Linkerd</b> are examples; Istio also has a <b>sidecarless</b> ambient mode.</li><li>It costs resources and effort, so use it when you need it.</li></ul>`,
      scene: () => svg(`${ground(228)}
        ${at(20, 140, meshPod('web', C.sky), { s: 1, d: 0 })}${at(248, 140, meshPod('cart', C.mint), { s: 1, d: .15 })}
        ${flow('M114 172 H 246', { color: C.lilac, dur: 1.3, dots: 3, delay: .4 })}
        ${at(166, 138, lock(C.ink), { s: .85, d: .7 })}
        ${pill(70, 40, 'mTLS', { bg: C.mint, size: 11, d: .8 })}${pill(180, 40, 'retries', { bg: C.sky, size: 11, d: .95 })}${pill(290, 40, 'traffic split', { bg: C.lilac, size: 11, d: 1.1 })}
        ${at(150, 60, robot({ color: C.ink2 }), { s: .9, d: .5 })}
        ${at(2, 76, nimbus({ mood: 'wink' }), { s: .6, anim: 'float', d: 1.3 })}
      `, { label: 'Recap: two pods with proxies send locked traffic; labels for mTLS, retries and traffic split' }),
    },
  ],
  quiz: [
    { q: 'In a service mesh, what is the data plane?', options: ['The database that stores mesh settings', 'The proxies that carry the traffic', 'The scheduler that places proxy pods', 'The Git repo that holds route rules'], answer: 1, why: 'The proxies sit in the request path; the control plane configures them.' },
    { q: 'What does mTLS add over ordinary TLS?', options: ['Faster downloads through compression', 'Certificates that never expire', 'The client proves who it is too', 'It skips encryption inside the cluster'], answer: 2, why: 'In [[mutual TLS|mtls]], both sides present certificates and check each other.' },
    { q: 'You send 10% of traffic to a new version and it has a bug. Roughly how many of 200 requests fail?', options: ['20', '0', '100', '200'], answer: 0, why: '10% of 200 is 20. A small [[canary|canary]] keeps the [[blast radius|blast-radius]] small.' },
    { q: 'Which is a good reason NOT to add a service mesh?', options: ['You need mTLS between many services', 'You want canary traffic splitting', 'You want retries without code changes', 'A few services that need none of it'], answer: 3, why: 'Every proxy costs CPU and memory, and the mesh is one more system to run.' },
  ],
  recap: 'A <b>service mesh</b> puts a <b>proxy</b> beside every service and a <b>control plane</b> above them, adding <b>mTLS</b>, <b>retries</b> and <b>traffic splitting</b> without code changes. <b>Istio</b> and <b>Linkerd</b> are examples, but a mesh has real costs.',
  sources: [
    { label: 'Istio: What is a service mesh?', url: 'https://istio.io/latest/about/service-mesh/' },
    { label: 'Istio docs: Traffic Management', url: 'https://istio.io/latest/docs/concepts/traffic-management/' },
    { label: 'Istio docs: Ambient mode overview', url: 'https://istio.io/latest/docs/ambient/overview/' },
    { label: 'Istio docs: Performance and Scalability', url: 'https://istio.io/latest/docs/ops/deployment/performance-and-scalability/' },
    { label: 'Linkerd docs: Overview', url: 'https://linkerd.io/2/overview/' },
    { label: 'Linkerd docs: Automatic mTLS', url: 'https://linkerd.io/2-edge/features/automatic-mtls/' },
    { label: 'Linkerd: What is a service mesh?', url: 'https://linkerd.io/what-is-a-service-mesh/' },
  ],
};
