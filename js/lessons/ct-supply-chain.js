import { svg, at, C, person, check, cross, truck, nimbus, flow, pill, txt, bubble, ground, gear, lock, db } from '../art.js';
import { container, ship, shield, key, doc, robot, helm, queue, firewall } from '../art2.js';
import { tx, code, widget, good, bad, note } from '../kit.js';

/** Straight arrow with a head. */
const arrow = (x1, y1, x2, y2, c = C.ink2, d = 0, w = 2.4) => {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
  const bx = x2 - ux * 9, by = y2 - uy * 9;
  return `<g class="fadein" style="--d:${d}s"><path d="M${x1} ${y1} L${bx.toFixed(1)} ${by.toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>
    <path d="M${x2} ${y2} L${(bx - uy * 5).toFixed(1)} ${(by + ux * 5).toFixed(1)} L${(bx + uy * 5).toFixed(1)} ${(by - ux * 5).toFixed(1)}z" fill="${c}" data-flat=""/></g>`;
};

/** Round wax-style seal with a tick, ~26 x 26. */
const seal = (c = C.mint) => `<circle cx="13" cy="13" r="13" fill="${c}"/><circle cx="13" cy="13" r="9.5" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.4" stroke-dasharray="2.5 2"/><path d="M8.5 13.5 l3 3 l6 -6.5" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;

/** Certificate card with a ribbon, ~70 x 50. */
const cert = (c = C.sky) => `<rect width="70" height="50" rx="8" fill="#fff" stroke="#CDD5F2" stroke-width="1.6"/><rect x="8" y="10" width="38" height="4" rx="2" fill="${c}"/><rect x="8" y="20" width="30" height="3" rx="1.5" fill="#C6CDEA"/><rect x="8" y="28" width="34" height="3" rx="1.5" fill="#C6CDEA"/>
  <circle cx="54" cy="30" r="9" fill="${c}"/><path d="M49 37 l-3 10 l5 -2 l3 4 l1 -9z M59 37 l3 10 l-5 -2 l-3 4 l-1 -9z" fill="${c}"/><circle cx="54" cy="30" r="5" fill="#fff" opacity=".85"/>`;

/** Small "bug" mark for a known vulnerability. */
const bug = (c = C.coral) => `<circle cx="7" cy="7" r="7" fill="${c}"/><path d="M7 3.5 v4.5" stroke="#fff" stroke-width="2" stroke-linecap="round"/><circle cx="7" cy="10.6" r="1.2" fill="#fff"/>`;

export default {
  id: 'ct-supply-chain',
  title: 'Image security and supply chain',
  steps: [
    {
      tag: 'Story',
      title: 'Would you cook with an unlabelled jar?',
      body: `<p>A restaurant kitchen checks every delivery at the back door. Who sent it? What’s inside? Is the seal unbroken?</p>
             <p>Your cluster gets “deliveries” too: [[container images|container-image]]. Every step from your code to the running app is the <b>[[software supply chain|software-supply-chain]]</b>. This lesson is about checking it.</p>`,
      key: 'Check every image like a kitchen checks every delivery.',
      scene: () => svg(`${ground(226)}
        ${at(8, 162, truck(), { s: 1, d: 0 })}
        ${at(90, 184, container({ color: C.lilac, label: 'image', w: 60 }), { s: 1, d: .3 })}
        ${flow('M150 204 H 184', { color: C.lilac, dur: .9, dots: 1, delay: .6 })}
        ${at(190, 150, person({ color: C.sky, hair: '#3B2A1E' }), { s: 1.25, d: .5 })}
        ${at(224, 172, shield(C.mint), { s: .8, d: .8 })}
        ${at(254, 182, ship({ cargo: [C.sky, C.coral, C.mint] }), { s: .82, d: .4 })}
        ${txt(303, 240, 'your cluster', { size: 10.5, color: C.ink2, d: .5 })}
        ${bubble(118, 26, ['Who made this?', 'What’s inside?', 'Seal unbroken?'], { w: 128, tail: 'br', d: 1 })}
      `, { label: 'A truck delivers a container image; a guard with a shield checks it before it reaches the cluster ship' }),
    },
    {
      tag: 'Big idea',
      title: 'Four stops, four chances to cheat',
      body: `<p>An image travels: your <b>source code</b> → a <b>build</b> → a <b>[[registry]]</b> → your <b>cluster</b>.</p>
             <p>An attacker can sneak in at any stop: a bad library in the code, a hacked build machine, a swapped image in the registry. So each stop needs its own check.</p>`,
      key: 'Protect every stop, not only the last one.',
      scene: () => svg(`
        ${[
          [18, 'code', C.sky, `<g transform="translate(8 4)">${doc({ accent: C.sky, lines: 4 })}</g>`, 'bad library?'],
          [104, 'build', C.lilac, `<g transform="translate(9 9)">${gear(C.lilac)}</g>`, 'hacked build?'],
          [190, 'registry', C.sun, `<g transform="translate(11 4)">${db(C.sun)}</g>`, 'swapped image?'],
          [276, 'cluster', C.mint, `<g transform="translate(5 6)" class="spin-slow">${helm(C.mint)}</g>`, 'who checks?'],
        ].map(([x, l, c, icon, risk], i) => `
          ${at(x, 76, `<rect width="64" height="64" rx="20" fill="${c}" fill-opacity=".16" stroke="${c}" stroke-width="1.8"/>${icon}`, { d: .1 + i * .25 })}
          ${txt(x + 32, 160, l, { size: 12, color: C.ink, d: .2 + i * .25 })}
          ${at(x + 25, 178, bug(), { d: 1 + i * .15 })}
          ${txt(x + 32, 212, risk, { size: 9.5, color: C.coral, d: 1.1 + i * .15 })}`).join('')}
        ${[82, 168, 254].map((x, i) => flow(`M${x} 108 H ${x + 22}`, { color: C.ink2, dur: .8, dots: 1, delay: .5 + i * .25 })).join('')}
        ${pill(180, 36, 'source → build → store → run', { bg: C.ink, size: 11, d: .1 })}
      `, { label: 'Code, build, registry and cluster in a row; each stop has a possible attack: bad library, hacked build, swapped image, nobody checking' }),
    },
    {
      tag: 'Big idea',
      title: 'Smaller images, fewer holes',
      body: `<p>Every extra package in an image is something that can have a security flaw. Docker’s advice: pick a <b>minimal [[base image|base-image]]</b> and use <b>multi-stage builds</b>, so the final image holds only what the app needs to run.</p>
             <p>Compilers and build tools stay in the build stage. They never ship.</p>`,
      key: 'What isn’t in the image can’t be attacked.',
      scene: () => svg(`${ground(232)}
        ${at(26, 168, container({ color: C.steel3, label: 'shell + tools', w: 120 }), { d: .1 })}
        ${at(26, 130, container({ color: C.coral, label: 'compilers', w: 120 }), { d: .25 })}
        ${at(26, 92, container({ color: C.sun, label: 'full OS', w: 120 }), { d: .4 })}
        ${at(26, 54, container({ color: C.sky, label: 'app', w: 120 }), { d: .55 })}
        ${[[152, 100], [152, 138], [8, 138], [152, 176], [8, 100]].map(([x, y], i) => at(x, y, bug(), { d: 1 + i * .12 })).join('')}
        ${txt(86, 30, 'full base image', { size: 11.5, color: C.ink2, d: .2 })}
        <path d="M178 40 V 214" stroke="#D5DCF7" stroke-width="2" stroke-dasharray="5 5"/>
        ${at(232, 168, container({ color: C.sky, label: 'app', w: 76 }), { d: .7 })}
        ${at(253, 118, shield(C.mint), { s: .95, d: 1.1 })}
        ${txt(270, 30, 'minimal base image', { size: 11.5, color: C.ink2, d: .6 })}
        ${pill(270, 82, 'only what it needs', { bg: C.mint, size: 10.5, d: 1.3 })}
      `, { label: 'A tall image stack with an OS, compilers and tools has many flaw marks; a small image with only the app has a shield' }),
    },
    {
      tag: 'Fact',
      title: 'Scanning: check the ingredients',
      body: `<p>A scanner first lists every package inside the image. That list is an <b>[[SBOM|sbom]]</b>, a software bill of materials: an ingredients label for software.</p>
             <p>Then it matches the list against public databases of known flaws, called <b>[[CVEs|cve]]</b>. With Docker you can run <code>docker scout cves</code> on an image. Images are snapshots, so <b>rebuild often</b> to pick up fixes.</p>`,
      key: 'SBOM = what’s inside. CVE scan = which parts have known holes.',
      scene: () => svg(`
        ${at(14, 96, container({ color: C.lilac, label: 'web:1.4', w: 76 }), { d: 0 })}
        ${flow('M96 114 H 122', { color: C.lilac, dur: .8, dots: 1, delay: .3 })}
        ${at(126, 26, `<rect width="112" height="176" rx="14" fill="#fff" stroke="#CDD5F2" stroke-width="1.6"/><rect width="112" height="30" rx="14" fill="${C.sky}"/><rect y="16" width="112" height="14" fill="${C.sky}"/>
          ${tx(56, 20, 'SBOM', { size: 12, color: '#fff', weight: 800 })}
          ${['library A 3.1', 'library B 1.2', 'library C 8.0', 'library D 2.7', 'library E 0.9', 'your app 1.4'].map((l, i) => `${tx(14, 54 + i * 24, l, { size: 10.5, anchor: 'start', color: C.ink2, weight: 700 })}<path d="M10 ${62 + i * 24} H102" stroke="#EEF1FB"/>`).join('')}`, { d: .4, anim: 'rise' })}
        ${[0, 1, 2, 3, 4, 5].map((i) => at(244, 66 + i * 24, i === 1 || i === 3 ? bug() : check(), { s: i === 1 || i === 3 ? 1 : .64, d: 1 + i * .12 })).join('')}
        ${at(288, 124, db(C.coral), { s: 1, d: .9 })}
        ${txt(306, 192, 'known CVEs', { size: 10.5, color: C.coral, d: 1 })}
        ${flow('M286 148 C 274 148, 270 126, 262 122', { color: C.coral, dur: 1.1, dots: 1, delay: 1.2 })}
        ${pill(306, 92, '2 to fix', { bg: C.coral, size: 10.5, d: 1.6 })}
        ${pill(182, 232, 'docker scout cves web:1.4', { bg: C.ink, size: 10, d: 1.8 })}
      `, { label: 'An image becomes an SBOM list of libraries; matching it against a database of known CVEs flags two libraries' }),
    },
    {
      tag: 'Big idea',
      title: 'Signing: a seal you can check',
      body: `<p><b>[[Sigstore|sigstore]]</b> lets your build pipeline sign an image with no long-lived key to lose. Its tool <b>[[cosign]]</b> makes a one-time key. A service called Fulcio checks <b>who</b> is signing and gives a <b>short-lived certificate</b>. The event goes into a public [[transparency log|transparency-log]], Rekor.</p>
             <p>Sign: <code>cosign sign &lt;image&gt;</code>. Check: <code>cosign verify &lt;image&gt;</code> plus the identity you expect.</p>`,
      key: 'A signature proves who built the image and that it hasn’t changed.',
      scene: () => svg(`
        ${at(14, 30, robot({ color: C.lilac }), { s: 1.2, d: 0 })}
        ${txt(42, 118, 'your build', { size: 10.5, color: C.ink2, d: .1 })}
        ${at(76, 56, key(C.sun), { s: 1, d: .3 })}
        ${txt(98, 92, 'one-time key', { size: 9.5, color: C.muted, d: .4 })}
        ${arrow(124, 64, 158, 64, C.ink2, .5)}
        ${at(164, 38, cert(C.sky), { d: .6 })}
        ${txt(199, 104, 'Fulcio: who?', { size: 10.5, color: C.sky, d: .7 })}
        ${txt(199, 118, 'short-lived certificate', { size: 9.5, color: C.muted, d: .7 })}
        ${arrow(242, 64, 270, 64, C.ink2, .9)}
        ${at(276, 46, `<g transform="rotate(90 0 0) translate(0 -36)">${queue({ n: 4, k: 4, color: C.mint })}</g>`, { s: .8, d: 1 })}
        ${txt(304, 128, 'Rekor: public log', { size: 10.5, color: '#0B7A60', d: 1.1 })}
        ${ground(238)}
        ${flow('M304 136 C 304 170, 250 176, 226 186', { color: C.mint, dur: 1.2, dots: 1, delay: 1.3 })}
        ${at(96, 176, container({ color: C.sky, label: 'web:1.4', w: 110 }), { s: 1.05, d: 1.2 })}
        ${at(196, 160, seal(C.mint), { s: 1.2, d: 1.5 })}
        ${pill(286, 210, 'signed + logged', { bg: C.mint, size: 11, d: 1.6 })}
      `, { label: 'A build robot uses a one-time key; Fulcio issues a short-lived certificate; Rekor records it in a public log; the image gets a seal' }),
    },
    {
      tag: 'Try it',
      title: 'Be the gatekeeper',
      body: `<p>An <b>[[admission controller|admission-controller]]</b> checks every request to create something <b>before</b> the cluster stores it, and can say no. Sigstore’s <b>policy-controller</b> uses this to check signatures. Kubernetes’ built-in <b>Pod Security</b> check can refuse risky pod settings.</p>
             <p>Tap the facts about this image and see if it gets in.</p>`,
      key: 'Admission control is the last door: no proof, no entry.',
      mount(el) {
        const rules = [
          ['signed', 'Signed by our build', 'policy-controller: no valid signature'],
          ['nonroot', 'Runs as non-root', 'Pod Security: runs as root'],
          ['noesc', 'No privilege escalation', 'Pod Security: can gain extra powers'],
        ];
        const on = { signed: false, nonroot: false, noesc: true };
        const paint = widget(el, {
          view: '0 0 360 206', label: 'A pod passes the admission gate only if its image is signed, it runs as non-root and it cannot escalate privileges',
          controls: `<div class="w-row">${rules.map(([k, l]) => `<button class="w-pill" data-k="${k}">${l}</button>`).join('')}</div>`,
        }, (sv, ro) => {
          const fails = rules.filter(([k]) => !on[k]);
          const ok = fails.length === 0;
          let o = `<rect x="6" y="10" width="164" height="132" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>
            ${tx(88, 32, 'new pod: shop/web', { size: 11.5, color: C.ink, weight: 800 })}`;
          rules.forEach(([k, l], i) => {
            const y = 48 + i * 30;
            o += `<g transform="translate(18 ${y}) scale(.82)">${on[k] ? check() : cross()}</g>${tx(42, y + 13, l, { size: 11, anchor: 'start', color: on[k] ? C.ink2 : '#B5321E' })}`;
          });
          // gate
          o += `<rect x="196" y="58" width="10" height="92" rx="4" fill="${C.steel2}"/><rect x="318" y="58" width="10" height="92" rx="4" fill="${C.steel2}"/>
            <g transform="rotate(${ok ? -62 : 0} 201 68)"><rect x="200" y="62" width="122" height="12" rx="6" fill="${ok ? C.mint : C.coral}"/>${[0, 1, 2, 3].map((i) => `<rect x="${216 + i * 26}" y="62" width="12" height="12" fill="#fff" opacity=".7"/>`).join('')}</g>
            ${tx(262, 30, 'admission check', { size: 11, color: C.ink2, weight: 800 })}`;
          o += `<g transform="translate(218 98) scale(1.1)">${container({ color: ok ? C.sky : C.steel3, label: 'web', w: 64 })}</g>`;
          o += ok ? `<g transform="translate(292 84) scale(.8)">${check()}</g>` : `<g transform="translate(292 84) scale(.8)">${cross()}</g>`;
          o += `<rect x="6" y="160" width="348" height="38" rx="14" fill="${ok ? C.mint2 : C.coral2}"/>${tx(180, 184, ok ? 'Admitted: the pod is stored and scheduled' : `Rejected by ${fails[0][2].split(':')[0]}`, { size: 12, color: ok ? '#0B6B54' : '#B5321E', weight: 800 })}`;
          sv.innerHTML = o;
          ro.innerHTML = ok ? good('All checks pass: the pod is created') : bad(fails.map((f) => f[2].split(': ')[1]).join(' · ')) + (fails.length === 1 ? note('One fix left') : '');
          el.querySelectorAll('[data-k]').forEach((b) => b.setAttribute('aria-pressed', String(on[b.dataset.k])));
        });
        el.onclick = (e) => { const b = e.target.closest('[data-k]'); if (b) { on[b.dataset.k] = !on[b.dataset.k]; paint(); } };
      },
    },
    {
      tag: 'Careful',
      title: 'Don’t run as root',
      body: `<p>A container can run as <b>root</b>, the all-powerful user. If an attacker breaks in, they get those powers too.</p>
             <p>Set a non-root <code>USER</code> in the Dockerfile. In Kubernetes, the <b>restricted</b> [[Pod Security Standard|pod-security-standards]] demands: run as non-root, no privilege escalation, drop all Linux capabilities, and set a seccomp profile.</p>`,
      key: 'Give the app the fewest powers it needs.',
      scene: () => svg(`
        ${at(14, 30, `<rect width="124" height="96" rx="16" fill="${C.coral2}"/>`, { d: 0, anim: 'fadein' })}
        ${at(32, 50, person({ color: C.coral }), { s: 1, d: .1 })}
        ${at(36, 38, `<path d="M0 14 L4 0 L11 9 L16 0 L21 9 L28 0 L32 14z" fill="${C.sun}"/>`, { s: .7, d: .3 })}
        ${txt(100, 70, 'root', { size: 13, color: '#B5321E', d: .3 })}
        ${txt(100, 88, 'can do', { size: 9.5, color: C.muted, d: .3 })}${txt(100, 100, 'anything', { size: 9.5, color: C.muted, d: .3 })}
        ${at(14, 140, `<rect width="124" height="96" rx="16" fill="${C.mint2}"/>`, { d: .4, anim: 'fadein' })}
        ${at(32, 160, person({ color: C.mint }), { s: 1, d: .5 })}
        ${txt(100, 180, 'uid 10001', { size: 11.5, color: '#0B6B54', d: .6 })}
        ${txt(100, 198, 'only its', { size: 9.5, color: C.muted, d: .6 })}${txt(100, 210, 'own files', { size: 9.5, color: C.muted, d: .6 })}
        ${txt(250, 44, 'securityContext', { size: 11, color: C.ink2, d: .7 })}
        ${code(148, 56, 204, [
          'runAsNonRoot: true',
          'allowPrivilegeEscalation: false',
          'capabilities:',
          ['  drop: ["ALL"]', '#7FF0CB'],
          'seccompProfile:',
          ['  type: RuntimeDefault', '#7FF0CB'],
        ], { size: 9.5, d: .8 })}
        ${pill(250, 216, 'restricted profile', { bg: C.ink, size: 10.5, d: 1.2 })}
      `, { label: 'A root user with a crown can do anything; a non-root user only its own files; a securityContext snippet sets the restricted settings' }),
    },
    {
      tag: 'Careful',
      title: 'Tags can move. Digests can’t.',
      body: `<p>A tag like <code>web:1.4</code> is a sticky note. Someone can move it to a different image later. A <b>[[digest|image-digest]]</b> (<code>@sha256:…</code>) is a fingerprint of the exact image content.</p>
             <p>Sign, verify and deploy <b>by digest</b> when you need to be sure you run the same bytes you checked.</p>`,
      key: 'Pin the fingerprint, not the sticky note.',
      scene: () => svg(`${ground(232)}
        ${at(30, 150, container({ color: C.sky, label: 'checked', w: 100 }), { d: 0 })}
        ${at(220, 150, container({ color: C.coral, label: 'swapped', w: 100 }), { d: .3 })}
        ${at(66, 76, `<rect width="74" height="28" rx="6" fill="${C.sun}"/><text x="37" y="18.5" text-anchor="middle" font-size="11" font-weight="800" fill="#5A3E00" font-family="ui-monospace, Menlo, monospace">web:1.4</text>`, { d: .2 })}
        <path d="M120 82 C 170 40, 230 44, 256 110" stroke="${C.coral}" stroke-width="2.4" fill="none" stroke-dasharray="6 5" class="fadein" style="--d:.8s"/>
        ${at(232, 112, `<rect width="74" height="28" rx="6" fill="${C.sun}"/><text x="37" y="18.5" text-anchor="middle" font-size="11" font-weight="800" fill="#5A3E00" font-family="ui-monospace, Menlo, monospace">web:1.4</text>`, { d: 1.1 })}
        ${txt(190, 42, 'the tag moved', { size: 10.5, color: C.coral, d: 1 })}
        ${at(20, 196, `<rect width="140" height="28" rx="8" fill="${C.ink}"/><text x="76" y="18.5" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7FF0CB" font-family="ui-monospace, Menlo, monospace">@sha256:9f2c…</text>`, { d: .5 })}
        ${at(26, 200, lock(C.ink), { s: .62, d: .6 })}
        ${txt(90, 248, 'digest stays put', { size: 10.5, color: '#0B6B54', d: .7 })}
      `, { label: 'The tag web:1.4 is moved from the checked image to a swapped one, while the sha256 digest stays locked to the checked image' }),
    },
    {
      tag: 'Recap',
      title: 'A checked, sealed delivery',
      body: `<ul><li>Use <b>minimal images</b> and rebuild often.</li><li><b>Scan</b> for CVEs; keep an <b>SBOM</b>.</li><li><b>Sign</b> images with cosign and verify by digest.</li><li>Let <b>admission control</b> reject unsigned or root pods.</li></ul>`,
      scene: () => svg(`${ground(230)}
        ${at(118, 158, ship({ cargo: [C.sky, C.mint, C.lilac] }), { s: 1.05, d: 0 })}
        ${at(148, 132, seal(C.mint), { s: .8, d: .6 })}
        ${pill(64, 70, 'minimal', { bg: C.sky, d: .4 })}${pill(150, 46, 'scanned', { bg: C.coral, d: .6 })}${pill(246, 46, 'signed', { bg: C.mint, d: .8 })}${pill(306, 92, 'admitted', { bg: C.lilac, d: 1 })}
        ${at(28, 120, shield(C.mint), { s: 1, d: .9 })}
        ${at(290, 128, key(C.sun), { s: 1, d: 1.1 })}
        ${at(166, 70, nimbus({ mood: 'happy' }), { s: .8, anim: 'float', d: 1.2 })}
      `, { label: 'Recap: a cluster ship sails with sealed containers, labelled minimal, scanned, signed and admitted' }),
    },
  ],
  quiz: [
    { q: 'A pod uses an image that nobody signed. Your cluster runs a signature-checking admission controller for that namespace. What happens?', options: ['The pod runs, but a warning is logged', 'It is rejected before being stored', 'Kubernetes signs the image for you', 'The node deletes the image an hour later'], answer: 1, why: 'An [[admission controller|admission-controller]] runs before the object is stored, so a rejection means the pod is never created.' },
    { q: 'Why does a minimal base image usually have fewer CVEs?', options: ['Scanners skip images under 50 MB', 'Its layers are encrypted at rest', 'It has fewer packages to have flaws', 'Kubernetes patches it while it runs'], answer: 2, why: 'Fewer packages means fewer places for known flaws. Build tools stay in the build stage of a multi-stage build.' },
    { q: 'In keyless signing with Sigstore, what does the short-lived certificate prove?', options: ['Who signed it, tied to an identity', 'That the image has no known CVEs', 'That the image was built minimal', 'Which node is allowed to run it'], answer: 0, why: 'Fulcio checks the signer’s identity and binds it to the one-time public key. It says nothing about flaws inside the image.' },
    { q: 'You verified <code>web:1.4</code> last week. Why might deploying the tag today run something else?', options: ['Tags expire seven days after a push', 'cosign deletes tags once verified', 'Pods ignore tags and pick the newest', 'The tag may now point elsewhere'], answer: 3, why: 'Tags can be moved. A [[digest|image-digest]] always points at the same image content.' },
  ],
  recap: 'Use <b>minimal images</b>, <b>scan</b> them for <b>CVEs</b> and keep an <b>SBOM</b>. <b>Sign</b> with cosign, deploy by <b>digest</b>, and let <b>admission control</b> refuse unsigned images and pods that run as root.',
  sources: [
    { label: 'Sigstore docs: Overview (Cosign, Fulcio, Rekor)', url: 'https://docs.sigstore.dev/about/overview/' },
    { label: 'Sigstore docs: Signing containers with Cosign', url: 'https://docs.sigstore.dev/cosign/signing/signing_with_containers/' },
    { label: 'Kubernetes docs: Verify signed Kubernetes artifacts (cosign verify, policy-controller, SBOM)', url: 'https://kubernetes.io/docs/tasks/administer-cluster/verify-signed-artifacts/' },
    { label: 'Kubernetes docs: Admission control', url: 'https://kubernetes.io/docs/reference/access-authn-authz/admission-controllers/' },
    { label: 'Kubernetes docs: Pod Security Standards', url: 'https://kubernetes.io/docs/concepts/security/pod-security-standards/' },
    { label: 'Docker docs: Building best practices (base images, multi-stage, digests, USER)', url: 'https://docs.docker.com/build/building/best-practices/' },
    { label: 'Docker docs: Docker Scout (SBOM and vulnerability matching)', url: 'https://docs.docker.com/scout/' },
  ],
};
