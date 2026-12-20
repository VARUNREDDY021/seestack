import { svg, at, C, person, laptop, server, nimbus, check, cross, flow, pill, txt, bubble, ground } from '../art.js';
import { container, ship, terminal, shield } from '../art2.js';
import { tone } from '../light.js';
import { tx, widget, good, bad, note, pills, press } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const mono = (x, y, s, { size = 10, color = C.ink, anchor = 'start', weight = 700 } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${color}" ${MONO} xml:space="preserve">${esc(s)}</text>`;

/** A registry warehouse with shelves of images, w wide, ~104 tall. */
const warehouse = (w = 130, cols = [C.sky, C.coral, C.mint, C.lilac, C.sun, C.pink]) => {
  const per = Math.floor((w - 28) / 32);
  let shelves = '';
  for (let r = 0; r < 2; r++) {
    for (let i = 0; i < per; i++) shelves += `<g transform="translate(${16 + i * 32} ${46 + r * 26}) scale(.42)">${container({ color: cols[(i + r * 2) % cols.length], w: 64 })}</g>`;
    shelves += `<rect x="12" y="${61 + r * 26}" width="${w - 24}" height="3" rx="1.5" fill="${C.steel3}"/>`;
  }
  return `<path d="M-6 32 L${w / 2} 2 L${w + 6} 32z" fill="${C.steel2}" stroke-linejoin="round"/>
    <path d="M${w / 2 - 22} 26 h44" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-linecap="round"/>
    <rect y="30" width="${w}" height="74" rx="6" fill="#F3F6FF" stroke="#CBD3F1" stroke-width="1.4"/>
    <rect x="8" y="38" width="${w - 16}" height="58" rx="5" fill="${C.steel}"/>${shelves}`;
};

/** Luggage-style tag label, centred on x. */
const tagShape = (x, y, label, color) => {
  const w = Math.max(40, label.length * 6.6 + 22);
  return `<g transform="translate(${x - w / 2} ${y})"><path d="M8 0 H${w} a4 4 0 0 1 4 4 v14 a4 4 0 0 1 -4 4 H8 L0 11z" fill="${color}"/>
    <circle cx="9" cy="11" r="2.4" fill="#fff"/>${mono(w / 2 + 6, 15, label, { size: 10.5, color: '#fff', anchor: 'middle', weight: 800 })}</g>`;
};

// Try it: what the registry holds on each day.
const IMGS = [
  { id: 'A', name: '1.0', dg: 'a1f3', color: C.sky },
  { id: 'B', name: '1.1 first try', dg: '7c2e', color: C.lilac },
  { id: 'C', name: '1.1 fixed', dg: 'e94b', color: C.mint },
];
const DAYS = [
  { has: ['A'], tags: { latest: 'A', '1.0': 'A' }, what: 'Mon: 1.0 pushed, also as latest' },
  { has: ['A', 'B'], tags: { latest: 'A', '1.0': 'A', '1.1': 'B' }, what: 'Tue: 1.1 pushed, latest not touched' },
  { has: ['A', 'B', 'C'], tags: { latest: 'A', '1.0': 'A', '1.1': 'C' }, what: 'Wed: a fixed 1.1 pushed: tag 1.1 moves' },
  { has: ['A', 'B', 'C'], tags: { latest: 'C', '1.0': 'A', '1.1': 'C' }, what: 'Thu: latest moved to the fixed 1.1' },
];

export default {
  id: 'ct-registries',
  title: 'Registries: sharing images',
  steps: [
    {
      tag: 'Story',
      title: 'A warehouse for boxes',
      body: `<p>A busy port has a big warehouse. A maker drops off sealed boxes, and any ship or truck can collect an exact copy later.</p>
             <p>Images work the same way. You <b>push</b> an image to a <b>[[registry]]</b>, and any computer you allow can <b>pull</b> it down and run it.</p>`,
      key: 'Push to share an image; pull to get a copy.',
      scene: () => svg(`${ground(230)}
        ${at(116, 18, warehouse(128), { d: .1 })}${pill(180, 136, 'registry', { bg: C.steel2, size: 11, d: .3 })}
        ${at(16, 160, person({ color: C.lilac }), { s: 1.2, d: .2 })}${at(52, 186, laptop(), { s: .62, d: .3 })}
        ${flow('M82 180 C 92 120, 100 92, 112 84', { color: C.sky, dur: 1.4, dots: 2, delay: .6 })}
        ${pill(64, 120, 'push', { bg: C.sky, size: 11, d: .7 })}
        ${flow('M248 80 C 280 90, 300 112, 312 146', { color: C.mint, dur: 1.4, dots: 2, delay: 1 })}
        ${flow('M216 124 C 220 150, 222 166, 222 184', { color: C.mint, dur: 1.4, dots: 2, delay: 1.2 })}
        ${pill(306, 100, 'pull', { bg: C.mint, size: 11, d: 1.1 })}
        ${at(296, 150, server(), { s: .9, d: .8 })}
        ${at(166, 186, ship({ cargo: [C.sky, C.sun, C.coral] }), { s: .82, d: .9 })}
      `, { label: 'A person pushes an image up to a registry warehouse; a server and a ship pull copies down' }),
    },
    {
      tag: 'Big idea',
      title: 'Reading an image name',
      body: `<p>A full image name has three parts: the <b>registry</b> (the service), the <b>repository</b> (one named collection, usually one app) and the <b>[[tag|image-tag]]</b> (which version).</p>
             <p>Leave the registry out and Docker uses <b>[[Docker Hub|docker-hub]]</b>. Leave the tag out and it uses <code>latest</code>. So <code>node:22-slim</code> is short for <code>docker.io/library/node:22-slim</code>.</p>`,
      key: 'registry / repository : tag.',
      scene: () => {
        const parts = [['docker.io', C.sky, 'registry', 'where it’s stored'], ['library/node', C.lilac, 'repository', 'which app'], ['22-slim', C.coral, 'tag', 'which version']];
        let x = 24, o = '';
        parts.forEach(([s, c, l, sub], i) => {
          const w = s.length * 8.2 + 18;
          o += at(x, 62, `<rect width="${w}" height="38" rx="11" fill="${c}"/>${mono(w / 2, 24, s, { size: 13.5, color: '#fff', anchor: 'middle', weight: 800 })}`, { d: .2 + i * .3, anim: 'rise' });
          o += `<path d="M${x + w / 2} 106 V 124" stroke="${c}" stroke-width="2.4" stroke-linecap="round" class="fadein" style="--d:${.4 + i * .3}s"/>`;
          o += pill(x + w / 2, 138, l, { bg: c, size: 11, d: .5 + i * .3 });
          o += txt(x + w / 2, 164, sub, { size: 10.5, color: C.muted, d: .6 + i * .3 });
          if (i < 2) o += txt(x + w + 6, 88, i === 0 ? '/' : ':', { size: 20, color: C.ink2, d: .3 + i * .3 });
          x += w + 12;
        });
        return svg(`${txt(180, 34, 'one image, its full name', { size: 13, head: true })}${o}
          <rect x="22" y="186" width="316" height="54" rx="14" fill="#fff" fill-opacity=".8" stroke="#D5DCF7" stroke-width="1.6" class="fadein" style="--d:1.3s"/>
          ${txt(180, 206, 'you can type just', { size: 10.5, color: C.muted, d: 1.4 })}
          ${at(132, 214, mono(48, 15, 'node:22-slim', { size: 14, color: C.ink, anchor: 'middle', weight: 800 }), { d: 1.5 })}
        `, { label: 'The name docker.io/library/node:22-slim split into registry docker.io, repository library/node and tag 22-slim; you can type just node:22-slim' });
      },
    },
    {
      tag: 'Big idea',
      title: 'Push and pull',
      body: `<p>To share, you log in, give your image a name in your own repository, and <b>push</b>. The layers go up first, then a small list of them called the <b>[[manifest|image-manifest]]</b>.</p>
             <p>Anyone allowed can then <b>pull</b> it. Layers that a computer already has aren’t downloaded again.</p>`,
      key: 'Name it, push it, pull it anywhere.',
      scene: () => svg(`
        ${at(12, 12, terminal(['$ docker login', '$ docker tag shop sam/shop:1.0', '$ docker push sam/shop:1.0', ['# on another computer:', '#9AA3D6'], '$ docker pull sam/shop:1.0'], { w: 336, h: 114, size: 10.5 }), { d: 0, anim: 'rise' })}
        ${at(18, 176, laptop(), { s: .8, d: .6 })}
        ${at(126, 140, warehouse(108), { s: .9, d: .5 })}
        ${at(292, 172, server(), { s: .9, d: .7 })}
        ${flow('M84 190 C 100 182, 108 176, 124 176', { color: C.sky, dur: 1.2, dots: 2, delay: .9 })}
        ${flow('M228 176 C 250 176, 264 186, 286 196', { color: C.mint, dur: 1.2, dots: 2, delay: 1.2 })}
        ${pill(80, 160, 'push', { bg: C.sky, size: 10.5, d: 1 })}${pill(276, 158, 'pull', { bg: C.mint, size: 10.5, d: 1.3 })}
      `, { label: 'Terminal commands docker login, docker tag, docker push and docker pull, with a laptop pushing to a registry and a server pulling from it' }),
    },
    {
      tag: 'Big idea',
      title: 'Tags move, digests don’t',
      body: `<p>A <b>tag</b> is a name stuck on an image. It can be <b>moved</b> to a newer image later.</p>
             <p>A <b>[[digest|image-digest]]</b> is a fingerprint worked out from the image’s content, like <code>sha256:3f1d…</code>. Same content, same digest. Pull <code>name@sha256:…</code> and you get exactly that image, every time.</p>`,
      key: 'Tag: a movable label. Digest: a fixed fingerprint.',
      scene: () => svg(`
        ${[['Monday’s build', C.sky, 'sha256:3f1d…'], ['Friday’s build', C.mint, 'sha256:9b7c…']].map(([l, c, dg], i) => `
          ${at(38 + i * 172, 108, container({ color: c, w: 112 }), { s: 1, d: .1 + i * .2 })}
          ${txt(94 + i * 172, 166, l, { size: 11, d: .3 + i * .2 })}
          ${at(38 + i * 172, 178, `<rect width="112" height="26" rx="8" fill="${C.ink}"/>${mono(56, 17, dg, { size: 10, color: '#DCE2FF', anchor: 'middle' })}`, { d: .4 + i * .2 })}
          ${at(80 + i * 172, 210, `<rect x="0" y="0" width="28" height="18" rx="9" fill="${C.mint}"/><path d="M8 9 l4 4 l7 -8" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, { d: .6 + i * .2 })}`).join('')}
        <g class="fadein" style="--d:.8s"><g>${tagShape(94, 60, '1.0', C.coral)}<path d="M94 82 V 104" stroke="${C.coral}" stroke-width="2" stroke-dasharray="3 3"/>
          <animateTransform attributeName="transform" type="translate" values="0 0;0 0;172 0;172 0;0 0" keyTimes="0;.3;.5;.85;1" dur="5s" repeatCount="indefinite"/></g></g>
        ${pill(180, 26, 'the tag 1.0 can be moved', { bg: C.coral, size: 10.5, d: 1 })}
        ${txt(180, 244, 'each digest stays with its own build', { size: 10.5, color: C.muted, d: 1.2 })}
      `, { label: 'A tag labelled 1.0 slides from Monday’s build to Friday’s build, while each build keeps its own fixed sha256 digest' }),
    },
    {
      tag: 'Careful',
      title: 'The “latest” trap',
      body: `<p><code>latest</code> sounds like “the newest version”. It isn’t. It is only the <b>default tag</b>, used when nobody types one.</p>
             <p>If a maker pushes <code>1.0.1</code> without also updating <code>latest</code>, then <code>latest</code> still points at the old image. For anything important, use a <b>version tag</b> or a <b>digest</b>.</p>`,
      key: '“latest” is a name, not a promise.',
      scene: () => svg(`${ground(244)}
        <rect x="24" y="192" width="312" height="8" rx="4" fill="${C.steel3}" class="fadein"/>
        ${[['1.0.0', C.sky], ['1.0.1', C.lilac], ['1.0.2', C.mint]].map(([v, c], i) => `${at(36 + i * 104, 154, container({ color: c, w: 80, label: v }), { d: .2 + i * .2, anim: 'rise' })}`).join('')}
        ${at(34, 100, tagShape(42, 0, 'latest', C.coral), { d: .9 })}<path d="M76 122 V 150" stroke="${C.coral}" stroke-width="2" stroke-dasharray="3 3" class="fadein" style="--d:1s"/>
        ${pill(284, 132, 'newest', { bg: C.mint, size: 10.5, d: .9 })}
        ${at(150, 22, nimbus({ mood: 'worried' }), { s: 1, d: 1.1 })}
        ${bubble(238, 24, ['latest isn’t', 'the newest?!'], { w: 104, tail: 'l', d: 1.3 })}
        ${pill(76, 220, 'oldest', { bg: C.ink2, size: 10.5, d: 1 })}
      `, { label: 'Three versions on a shelf; the latest tag still hangs on the oldest, 1.0.0, while 1.0.2 is the newest' }),
    },
    {
      tag: 'Try it',
      title: 'Which image will you get?',
      body: `<p>A team pushes images to the <code>shop</code> repository through the week. Pick a day and a name to pull. Watch where each tag points.</p>`,
      key: 'Tags can move between pulls; a digest never does.',
      mount(el) {
        let day = 0, ref = 'shop';
        const paint = widget(el, {
          view: '0 0 360 212', label: 'The shop repository over four days, with tags pointing at images and the image your pull would get',
          controls: `${pills([['0', 'Mon'], ['1', 'Tue'], ['2', 'Wed'], ['3', 'Thu']], '0', 'data-d')}${pills([['shop', 'shop'], ['shop:1.1', 'shop:1.1'], ['shop@sha256:a1f3…', '@sha256:a1f3…']], ref, 'data-r')}`,
        }, (sv, ro) => {
          const D = DAYS[day];
          const tagName = ref === 'shop' ? 'latest' : ref === 'shop:1.1' ? '1.1' : null;
          const target = tagName ? D.tags[tagName] : 'A';
          let o = `<rect x="8" y="6" width="344" height="150" rx="16" fill="#fff" fill-opacity=".7" stroke="#D5DCF7" stroke-width="1.6"/>${tx(22, 24, 'registry: shop', { size: 10.5, anchor: 'start', color: C.muted })}`;
          IMGS.forEach((im, i) => {
            const x = 22 + i * 112, here = D.has.includes(im.id), hit = im.id === target;
            if (!here) { o += `<rect x="${x}" y="88" width="96" height="40" rx="8" fill="none" stroke="#C9D0EE" stroke-width="1.6" stroke-dasharray="5 4"/>${tx(x + 48, 112, 'not pushed yet', { size: 10.5, color: C.muted })}`; return; }
            if (hit) o += `<rect x="${x - 6}" y="${82}" width="108" height="72" rx="12" fill="${C.sun}" fill-opacity=".35" stroke="${C.sun}" stroke-width="2"/>`;
            o += `<g transform="translate(${x + 8} 88) scale(1.25)">${container({ color: im.color, w: 64 })}</g>${tx(x + 48, 108, im.name, { size: 10.5, color: '#fff', weight: 800 })}`;
            o += mono(x + 48, 147, `sha256:${im.dg}…`, { size: 10.5, color: C.ink2, anchor: 'middle' });
            const tags = Object.entries(D.tags).filter(([, v]) => v === im.id).map(([k]) => k);
            tags.forEach((t, k) => { o += tagShape(x + 48 + (k - (tags.length - 1) / 2) * 60, 40, t, t === 'latest' ? C.coral : C.ink2); });
            if (tags.length) o += `<path d="M${x + 48} 64 V 86" stroke="${C.ink2}" stroke-width="1.6" stroke-dasharray="3 3"/>`;
          });
          o += `<rect x="8" y="166" width="344" height="40" rx="14" fill="${C.ink}"/>${mono(22, 191, `$ docker pull ${ref}`, { size: 11.5, color: '#DCE2FF' })}`;
          sv.innerHTML = o;
          const got = IMGS.find((im) => im.id === target);
          if (!target) ro.innerHTML = bad(`No ${tagName} tag yet: the pull fails`) + note(D.what);
          else if (ref.includes('@')) ro.innerHTML = good(`Always the same image: ${got.name} (sha256:${got.dg}…)`) + note('a digest never moves');
          else ro.innerHTML = (got.id === 'A' && day > 0 && tagName === 'latest' ? bad(`You get ${got.name}, not the newest`) : good(`You get ${got.name} (sha256:${got.dg}…)`)) + note(D.what);
          press(el, String(day), 'data-d'); press(el, ref, 'data-r');
        });
        el.onclick = (e) => {
          const d = e.target.closest('[data-d]'), r = e.target.closest('[data-r]');
          if (d) { day = +d.dataset.d; paint(); }
          if (r) { ref = r.dataset.r; paint(); }
        };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Fact',
      title: 'Official images and other registries',
      body: `<p>On Docker Hub, <b>[[Docker Official Images|official-image]]</b> are reviewed and published by a team that Docker sponsors. They live in the <code>library</code> namespace, which is why <code>node</code> means <code>library/node</code>.</p>
             <p>Docker Hub is only the default. Others include GitHub Container Registry, Amazon ECR, Azure Container Registry and Google Artifact Registry, and companies can run their own.</p>`,
      key: 'Prefer trusted publishers; Docker Hub is one registry of many.',
      scene: () => svg(`
        ${at(18, 30, warehouse(136), { d: .1 })}${pill(86, 152, 'Docker Hub: the default', { bg: C.steel2, size: 10.5, d: .3 })}
        ${at(22, 176, shield(C.mint), { s: 1.1, d: .6 })}
        ${txt(64, 194, 'official images', { size: 11.5, anchor: 'start', d: .7 })}${at(64, 202, mono(0, 12, 'library/…', { size: 10.5, color: C.muted }), { d: .8 })}
        ${['GitHub Container Registry', 'Amazon ECR', 'Azure Container Registry', 'Google Artifact Registry', 'your company’s own'].map((n, i) => `
          ${at(174, 30 + i * 42, `<rect width="176" height="32" rx="11" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/><g transform="translate(9 9) scale(.22)">${container({ color: [C.ink2, C.sun, C.sky, C.coral, C.lilac][i], w: 64 })}</g>${tx(32, 20, n, { size: 10, anchor: 'start', color: C.ink })}`, { d: .4 + i * .15, anim: 'rise' })}`).join('')}
      `, { label: 'Docker Hub, the default registry, with official images in the library namespace, next to a list of other registries' }),
    },
    {
      tag: 'Recap',
      title: 'Share images safely',
      body: `<ul><li>A <b>registry</b> stores images; Docker Hub is the default.</li><li>Names read <code>registry/repository:tag</code>.</li><li><b>Push</b> to share, <b>pull</b> to get a copy.</li><li><b>Tags</b> can move; <b>digests</b> never do.</li><li><code>latest</code> is a default name, <b>not</b> the newest version.</li></ul>`,
      scene: () => svg(`${ground(228)}
        ${at(116, 40, warehouse(128), { d: .1 })}
        ${at(26, 176, ship({ cargo: [C.sky, C.mint, C.coral] }), { s: .9, d: .3 })}${at(232, 176, ship({ cargo: [C.lilac, C.sun, C.pink] }), { s: .9, d: .5 })}
        ${flow('M120 120 C 100 140, 90 160, 80 176', { color: C.sky, dur: 1.4, dots: 2, delay: .6 })}
        ${flow('M240 120 C 260 140, 272 160, 282 176', { color: C.mint, dur: 1.4, dots: 2, delay: .8 })}
        ${pill(64, 40, 'push + pull', { bg: C.sky, size: 10.5, d: 1 })}${pill(300, 40, 'pin a version', { bg: C.coral, size: 10.5, d: 1.2 })}
        ${at(280, 64, check(), { d: 1.3 })}
      `, { label: 'Recap: a registry warehouse with ships pushing and pulling images' }),
    },
  ],
  quiz: [
    { q: 'You run docker pull nginx with nothing else. Which tag and registry does Docker use?', options: ['The newest version from any registry', 'Tag latest, from Docker Hub', 'Tag 1.0, from Docker Hub', 'It asks you to choose'], answer: 1, why: 'With no tag Docker uses <code>latest</code>, and with no registry it uses [[Docker Hub|docker-hub]].' },
    { q: 'The latest tag points at version 1.0. A team pushes version 2.0, tagged only 2.0. You pull with no tag. What do you get?', options: ['Version 1.0', 'Version 2.0, the newest', 'An error: the tags clash', 'Both versions'], answer: 0, why: '<code>latest</code> is only a default name. Nobody moved it, so it still points at 1.0.' },
    { q: 'In registry.example.com/sam/shop:1.4, which part is the tag?', options: ['registry.example.com', 'sam', 'shop', '1.4'], answer: 3, why: 'The part after the colon at the end is the [[tag|image-tag]]. Before it are the registry and the repository.' },
    { q: 'You must deploy exactly the same image every time, even if someone moves a tag. What do you use?', options: ['The latest tag, always fresh', 'A version tag such as 1.4', 'The digest: name@sha256:…', 'The repository name only'], answer: 2, why: 'Tags can be moved. A [[digest|image-digest]] is worked out from the content, so it always means the same image.' },
  ],
  recap: 'A <b>registry</b> stores images for <b>push</b> and <b>pull</b>. Names read <code>registry/repository:tag</code>; <b>tags</b> can move, <b>digests</b> never do, and <code>latest</code> is only a default name, not the newest version.',
  sources: [
    { label: 'Docker Docs: What is a registry?', url: 'https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-registry/' },
    { label: 'Docker Docs: docker image tag (name format and defaults)', url: 'https://docs.docker.com/reference/cli/docker/image/tag/' },
    { label: 'Docker Docs: docker image pull (tags, digests, shared layers)', url: 'https://docs.docker.com/reference/cli/docker/image/pull/' },
    { label: 'Docker Docs: docker image push', url: 'https://docs.docker.com/reference/cli/docker/image/push/' },
    { label: 'Docker Docs: Docker Official Images', url: 'https://docs.docker.com/docker-hub/repos/manage/trusted-content/official-images/' },
    { label: 'Docker Blog: Using tags and labels to manage Docker image sprawl (the latest tag)', url: 'https://www.docker.com/blog/docker-best-practices-using-tags-and-labels-to-manage-docker-image-sprawl/' },
    { label: 'Open Container Initiative: Distribution Specification', url: 'https://github.com/opencontainers/distribution-spec/blob/main/spec.md' },
  ],
};
