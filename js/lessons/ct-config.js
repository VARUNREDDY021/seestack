import { svg, at, C, esc, laptop, nimbus, lock, check, cross, flow, pill, txt, bubble, ground, panel } from '../art.js';
import { pod, container, terminal, doc, folder, envelope, shield, key } from '../art2.js';
import { tx, widget, good, bad, note, code, versus } from '../kit.js';
import { tone } from '../light.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
const mono = (x, y, s, { size = 10.5, color = C.ink, anchor = 'middle', weight = 800 } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${color}" ${MONO}>${esc(s)}</text>`;

/** A pod (60 x 58) with an optional name tag below (to y 81). */
const kpod = ({ label = '', color = C.sky } = {}) => `${pod({ n: 1, colors: [color], label: '' })}
  ${label ? `<rect x="1" y="64" width="58" height="17" rx="8.5" fill="${color}"/>${mono(30, 76.5, label, { size: 9.5, color: '#fff' })}` : ''}`;

/** A settings card: coloured header with a title, then key/value rows. w x (30 + rows*20). */
const noteCard = (title, rows, { w = 150, color = C.mint, size = 9.5 } = {}) => {
  const h = 30 + rows.length * 20;
  return `<rect width="${w}" height="${h}" rx="12" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>
    <path d="M0 12 a12 12 0 0 1 12 -12 h${w - 24} a12 12 0 0 1 12 12 v10 h-${w}z" fill="${color}"/>
    ${tx(12, 15.5, title, { size: 10.5, color: '#fff', anchor: 'start', weight: 800 })}
    ${rows.map(([k, v], i) => `${mono(12, 40 + i * 20, k, { size, color: C.muted, anchor: 'start', weight: 700 })}${mono(w - 12, 40 + i * 20, v, { size, color: tone(color, -25), anchor: 'end' })}`).join('')}`;
};

export default {
  id: 'ct-config',
  title: 'ConfigMaps and Secrets',
  steps: [
    {
      tag: 'Story',
      title: 'Same band, different set list',
      body: `<p>A touring band plays the same instruments in every town. What changes is the <b>note card</b> each venue hands them: the set list, the start time. The backstage door code comes in a <b>sealed envelope</b>.</p>
             <p>Kubernetes works the same way. The image stays the same everywhere; the settings arrive separately as a <b>[[ConfigMap|configmap]]</b> and a <b>[[Secret|k8s-secret]]</b>.</p>`,
      key: 'Same image everywhere; settings arrive separately.',
      scene: () => svg(`
        ${at(148, 14, container({ color: C.sky, label: 'shop:1.0', w: 64 }), { d: 0 })}
        ${txt(180, 64, 'one image', { size: 11, color: C.ink2, d: .2 })}
        ${flow('M164 72 C 150 96, 90 86, 76 112', { color: C.sky, dur: 1.2, dots: 1, delay: .4 })}
        ${flow('M196 72 C 210 96, 270 86, 284 112', { color: C.sky, dur: 1.2, dots: 1, delay: .5 })}
        ${pill(76, 98, 'laptop', { bg: C.ink2, size: 10, d: .5 })}${pill(284, 98, 'cluster', { bg: C.ink2, size: 10, d: .6 })}
        ${at(46, 114, kpod({}), { d: .6 })}${at(254, 114, kpod({}), { d: .7 })}
        ${at(12, 182, noteCard('ConfigMap', [['DATABASE_HOST', 'localhost'], ['LOG_LEVEL', 'debug']], { w: 158 }), { d: .9, anim: 'rise' })}
        ${at(190, 182, noteCard('ConfigMap', [['DATABASE_HOST', 'db'], ['LOG_LEVEL', 'info']], { w: 158 }), { d: 1.05, anim: 'rise' })}
        ${at(118, 130, envelope({ seal: C.coral }), { s: .9, d: 1.2 })}${at(208, 130, envelope({ seal: C.coral }), { s: .9, d: 1.3 })}
        ${txt(180, 168, 'Secrets', { size: 10.5, color: '#B5321E', d: 1.3 })}
      `, { label: 'One image, shop:1.0, runs as a pod on a laptop and in a cluster; each gets its own ConfigMap card with different settings and a sealed Secret envelope' }),
    },
    {
      tag: 'Big idea',
      title: 'A ConfigMap is a note of settings',
      body: `<p>A ConfigMap holds <b>plain settings</b> as keys and values. A value can be a short word or a whole config file.</p>
             <p>It is for <b>non-secret</b> data only and can hold at most <b>1 MiB</b>. Change a setting without rebuilding the image.</p>`,
      key: 'Keys and values, outside the image, nothing secret.',
      scene: () => svg(`
        ${code(12, 20, 210, ['apiVersion: v1', 'kind: ConfigMap', 'metadata:', '  name: shop-config', 'data:', ['  DATABASE_HOST: "db"', '#5BE3B5'], ['  LOG_LEVEL: "info"', '#5BE3B5'], ['  app.properties: |', '#8FB0FF'], ['    color=purple', '#8FB0FF'], ['    lives=5', '#8FB0FF']], { size: 10.5, d: 0 })}
        ${pill(118, 228, 'non-secret, up to 1 MiB', { bg: C.ink2, size: 10.5, d: 1 })}
        ${at(246, 40, doc({ lines: 5, accent: C.mint }), { s: 1.6, d: .4 })}
        ${flow('M278 128 V 156', { color: C.mint, dur: .9, dots: 1, delay: .9 })}
        ${at(248, 160, kpod({ label: 'shop' }), { d: .7 })}
        ${txt(278, 30, 'settings', { size: 11, color: '#0B7A60', d: .5 })}
        ${pill(318, 142, 'files', { bg: C.sky, size: 10, d: 1.1 })}${pill(238, 142, 'values', { bg: '#12997B', size: 10, d: 1.2 })}
      `, { label: 'ConfigMap YAML named shop-config with two simple keys and one file-like key, feeding a pod' }),
    },
    {
      tag: 'Big idea',
      title: 'Two ways into a pod',
      body: `<p><b>[[Environment variables|environment-variable]]</b>: each key becomes a variable, like <code>LOG_LEVEL=info</code>. The app reads it when it starts.</p>
             <p><b>Files</b>: mount the ConfigMap as a volume, and each key becomes a file in a folder such as <code>/etc/config</code>.</p>`,
      key: 'Settings arrive as env vars or as files.',
      scene: () => svg(versus(
        { title: 'Env variables', color: C.sky, icon: `<g transform="translate(-45 -6)">${terminal(['$ echo $LOG_LEVEL', ['info', '#5BE3B5']], { w: 130, h: 62, size: 9.5, typing: false, cursor: false, title: 'pod' })}</g>`, lines: ['one variable per key', 'read when the app', 'starts'] },
        { title: 'Mounted files', color: C.lilac, icon: `<g transform="translate(-4 2) scale(1.1)">${folder({ color: C.sun, label: 'config' })}</g>`, lines: ['one file per key', '/etc/config/LOG_LEVEL', 'contains: info'] },
        { y: 24, h: 206 },
      ), { label: 'Comparison: as environment variables each key becomes a variable read at start; as mounted files each key becomes a file in a folder' }),
    },
    {
      tag: 'Try it',
      title: 'Change a setting',
      body: `<p>Two pods read <code>LOG_LEVEL</code> from the same ConfigMap: one as an env variable, one as a mounted file. Change the setting, then wait, then restart. Who sees the new value, and when?</p>`,
      key: 'Mounted files catch up by themselves; env vars need a restart.',
      mount(el) {
        const VALS = ['info', 'debug'];
        let cm = 0, env = 0, file = 0, stage = 'start';
        const paint = widget(el, {
          view: '0 0 360 222', label: 'A ConfigMap feeding two pods, one through an environment variable and one through a mounted file',
          controls: `<div class="w-row"><button class="w-pill" data-a="edit">Edit ConfigMap</button><button class="w-pill" data-a="wait">Wait a while</button><button class="w-pill" data-a="restart">Restart pods</button></div>`,
        }, (sv, ro) => {
          const v = VALS[cm];
          const side = (x, title, val, col) => {
            const fresh = val === cm;
            return `<g transform="translate(${x} 104)">${kpod({ color: col })}</g>
              ${tx(x + 30, 200, title, { size: 10.5, color: C.muted })}
              <rect x="${x - 22}" y="168" width="104" height="22" rx="11" fill="${fresh ? C.mint2 : C.coral2}"/>
              ${mono(x + 30, 183, `${VALS[val]}`, { size: 10.5, color: fresh ? '#0B7A60' : '#B5321E' })}
              <g transform="translate(${x + 72} 96) scale(.75)">${fresh ? check() : cross()}</g>`;
          };
          sv.innerHTML = `<g transform="translate(112 6)">${noteCard('ConfigMap', [['LOG_LEVEL', v]], { w: 136, size: 10.5 })}</g>
            ${flow('M150 58 C 150 80, 86 76, 86 100', { color: C.sky, dur: 1.2, dots: 1 })}${flow('M210 58 C 210 80, 274 76, 274 100', { color: C.lilac, dur: 1.2, dots: 1 })}
            ${tx(46, 86, 'env var', { size: 11, color: '#2448B8' })}${tx(316, 86, 'file', { size: 11, color: '#5638C9' })}
            ${side(56, 'app sees', env, C.sky)}${side(244, 'app sees', file, C.lilac)}
            <rect x="130" y="128" width="100" height="40" rx="12" fill="${C.ink}"/>${tx(180, 145, stage === 'start' ? 'all in step' : stage === 'edit' ? 'just edited' : stage === 'wait' ? 'a while later' : 'after restart', { size: 10.5, color: '#fff' })}${tx(180, 160, `ConfigMap: ${v}`, { size: 10.5, color: '#A9B2E6' })}`;
          if (env === cm && file === cm) ro.innerHTML = good(stage === 'restart' ? 'Restarted: both pods read the new value' : `Both pods see ${v}`);
          else if (file === cm) ro.innerHTML = note('The mounted file caught up on its own. ') + bad('The env var still has the old value');
          else ro.innerHTML = bad(`Neither pod sees ${v} yet`) + note(' The file updates after a short delay');
        });
        el.onclick = (e) => {
          const b = e.target.closest('[data-a]'); if (!b) return;
          const a = b.dataset.a;
          if (a === 'edit') { cm = 1 - cm; stage = 'edit'; }
          if (a === 'wait') { file = cm; stage = 'wait'; }
          if (a === 'restart') { env = cm; file = cm; stage = 'restart'; }
          paint();
        };
      },
    },
    {
      tag: 'Big idea',
      title: 'Secrets: the sealed envelope',
      body: `<p>A <b>Secret</b> is like a ConfigMap, but meant for <b>small sensitive data</b>: a password, a token, a key. It is created separately from your pods, so it is less likely to leak while you view or edit them.</p>
             <p>Pods use it the same two ways: as env variables or as files.</p>`,
      key: 'Secrets carry passwords and tokens into pods.',
      scene: () => svg(`
        ${at(10, 12, terminal(['$ kubectl create secret generic db-user-pass \\', '    --from-literal=username=admin \\', '    --from-literal=password=\'S!B\\*d$zDsb=\'', ['secret/db-user-pass created', '#5BE3B5']], { w: 340, h: 104, size: 10 }), { anim: 'rise' })}
        ${at(64, 150, envelope({ seal: C.coral }), { s: 1.9, d: 1.4 })}
        ${txt(98, 216, 'db-user-pass', { size: 11, color: '#B5321E', d: 1.5 })}
        ${flow('M146 174 C 180 174, 190 158, 222 158', { color: C.coral, dur: 1.2, dots: 1, delay: 1.7 })}
        ${flow('M146 186 C 180 186, 190 204, 222 204', { color: C.coral, dur: 1.2, dots: 1, delay: 1.9 })}
        ${pill(272, 140, 'env var', { bg: C.sky, size: 10, d: 1.8 })}${pill(272, 222, 'file', { bg: C.lilac, size: 10, d: 2 })}
        ${at(244, 152, kpod({}), { d: 1.6 })}
      `, { label: 'Terminal: kubectl create secret generic db-user-pass with a username and password; the Secret, drawn as a sealed envelope, reaches a pod as an env variable or a file' }),
    },
    {
      tag: 'Careful',
      title: 'Base64 is glue, not a lock',
      body: `<p>Secret values are stored as <b>[[base64]]</b>. That is an encoding, <b>not encryption</b>: anyone can turn it back in a second.</p>
             <p>By default, Secrets are also stored <b>unencrypted</b> in the cluster’s database, [[etcd]]. Anyone who can read the Secret, or create a pod in its namespace, can read the password.</p>`,
      key: 'Base64 hides nothing.',
      scene: () => svg(`
        ${at(10, 10, terminal(['$ kubectl get secret db-user-pass \\', '    -o jsonpath=\'{.data.username}\'', ['YWRtaW4=', '#B9C1EE'], '$ echo \'YWRtaW4=\' | base64 --decode', ['admin', '#FF9C8A']], { w: 340, h: 112, size: 10 }), { anim: 'rise' })}
        <g class="rise" style="--d:1.5s"><rect x="16" y="146" width="110" height="40" rx="12" fill="${C.ink2}"/>${mono(71, 171, 'YWRtaW4=', { size: 13, color: '#fff' })}</g>
        ${flow('M130 166 H 228', { color: C.coral, dur: 1, dots: 2, delay: 1.8 })}
        ${pill(179, 146, 'base64 --decode', { bg: C.coral, size: 9.5, d: 1.7 })}
        <g class="rise" style="--d:2s"><rect x="234" y="146" width="110" height="40" rx="12" fill="${C.coral}"/>${mono(289, 171, 'admin', { size: 14, color: '#fff' })}</g>
        ${txt(180, 220, 'no key needed', { size: 12, color: '#B5321E', d: 2.2 })}
        ${at(54, 200, envelope({ seal: C.coral }), { s: 1.1, d: 2.1 })}${at(276, 200, lock(C.coral), { s: 1, d: 2.3 })}${at(290, 214, cross(), { s: .8, d: 2.4 })}
      `, { label: 'Terminal: reading a Secret shows base64 text, and base64 --decode turns YWRtaW4= straight back into admin, with no key needed' }),
    },
    {
      tag: 'Fact',
      title: 'Locking Secrets down',
      body: `<p>The Kubernetes docs list steps such as:</p>
             <ul><li>Turn on <b>[[encryption at rest|encryption-at-rest]]</b> for Secrets.</li><li>Use access rules (RBAC) so <b>few people and apps</b> can read them.</li><li>Only let the containers that need a Secret see it.</li></ul>
             <p>Also, never commit a Secret’s YAML to Git: base64 inside is as good as plain text.</p>`,
      key: 'Encrypt at rest, limit who can read, keep it out of Git.',
      scene: () => svg(`${ground(236)}
        ${at(144, 26, `<rect width="72" height="84" rx="18" fill="${C.ink}"/><circle cx="36" cy="38" r="20" fill="${C.ink2}"/><circle cx="36" cy="38" r="20" fill="none" stroke="#5BE3B5" stroke-width="2.4" stroke-dasharray="4 5" class="spin-slow"/>`, { d: 0 })}
        ${at(162, 50, envelope({ seal: C.coral }), { d: .3 })}
        ${at(165, 116, lock(C.ink), { s: 1.1, d: .4 })}
        ${[0, 1, 2].map((i) => {
          const x = 14 + i * 116, items = [[shield(C.mint), 'encrypt at rest', C.mint], [key(C.sun), 'few can read', '#E0A21E'], [doc({ lines: 3, accent: C.coral }), 'not in Git', C.coral]][i];
          return `<g class="rise" style="--d:${(.6 + i * .2).toFixed(2)}s"><rect x="${x}" y="152" width="104" height="70" rx="16" fill="#fff" stroke="${items[2]}" stroke-width="1.8"/></g>
            ${at(x + (i === 1 ? 32 : 34), i === 1 ? 168 : 158, items[0], { s: i === 2 ? .7 : .85, d: .8 + i * .2 })}
            ${txt(x + 52, 212, items[1], { size: 10.5, color: tone(items[2], -25), d: .9 + i * .2 })}`;
        }).join('')}
        ${at(304, 160, cross(), { s: .7, d: 1.4 })}
        ${at(290, 40, nimbus({ mood: 'wink' }), { s: .7, d: 1.2, anim: 'float' })}
        ${bubble(14, 46, ['keep the', 'envelope sealed'], { w: 116, tail: 'r', d: 1.5 })}
      `, { label: 'A Secret envelope inside a locked vault, with three cards: encrypt at rest, few can read, not in Git' }),
    },
    {
      tag: 'Recap',
      title: 'Settings outside the image',
      body: `<ul><li>Keep settings <b>out of the image</b>, so one image runs everywhere.</li><li><b>ConfigMap</b>: plain settings, up to 1 MiB.</li><li><b>Secret</b>: small sensitive data.</li><li>Both reach pods as <b>env variables</b> (restart to update) or <b>files</b> (update by themselves).</li><li>Base64 is <b>not encryption</b>: turn on encryption at rest and limit access.</li></ul>`,
      scene: () => svg(`
        ${at(144, 14, container({ color: C.sky, label: 'shop:1.0', w: 72 }), { d: 0 })}
        ${at(14, 70, noteCard('ConfigMap', [['LOG_LEVEL', 'info'], ['DB_HOST', 'db']], { w: 130 }), { d: .3, anim: 'rise' })}
        ${at(244, 70, envelope({ seal: C.coral }), { s: 2, d: .5 })}${txt(280, 142, 'Secret', { size: 11.5, color: '#B5321E', d: .6 })}
        ${flow('M144 110 C 166 110, 170 140, 172 160', { color: C.mint, dur: 1.2, dots: 1, delay: .8 })}
        ${flow('M250 124 C 222 136, 200 148, 192 160', { color: C.coral, dur: 1.2, dots: 1, delay: 1 })}
        ${flow('M180 54 V 160', { color: C.sky, dur: 1.4, dots: 1, delay: .6 })}
        ${at(150, 164, kpod({ label: 'shop' }), { d: .7 })}
        ${pill(66, 236, 'env or files', { bg: C.ink, size: 10.5, d: 1.2 })}${pill(296, 236, 'base64 ≠ locked', { bg: C.coral, size: 10.5, d: 1.3 })}
      `, { label: 'Recap: an image, a ConfigMap card and a Secret envelope all flow into one pod' }),
    },
  ],
  quiz: [
    { q: 'An app reads <code>LOG_LEVEL</code> from an env variable set from a ConfigMap. You edit the ConfigMap. When does the app see the change?', options: ['At once, the next time it reads it', 'After the pod restarts', 'Never, env variables are fixed', 'After you rebuild the image'], answer: 1, why: 'Env variables from a [[ConfigMap|configmap]] are not updated in a running pod. A mounted file would catch up by itself.' },
    { q: 'A Secret’s YAML in a public Git repo shows <code>password: UyFCXCpkJHpEc2I9</code>. How safe is the password?', options: ['Safe: the value is encrypted', 'Not safe: anyone can base64-decode it', 'Safe unless someone has the cluster key', 'Safe: only Kubernetes can read it'], answer: 1, why: '[[Base64|base64]] is only an encoding. <code>base64 --decode</code> turns it straight back into the password.' },
    { q: 'Which value belongs in a ConfigMap rather than a Secret?', options: ['The log level', 'A database password', 'An API token', 'A TLS private key'], answer: 0, why: 'ConfigMaps are for <b>non-secret</b> settings. Passwords, tokens and keys go in a [[Secret|k8s-secret]].' },
    { q: 'Why keep settings in a ConfigMap instead of baking them into the image?', options: ['Images can’t hold text files, so settings must live elsewhere', 'ConfigMaps load faster than files inside an image', 'One image can run in test and production with different settings', 'A ConfigMap encrypts the settings so nobody can read them'], answer: 2, why: 'Settings live outside the image, so you change them without rebuilding, and one image works everywhere.' },
  ],
  recap: 'Keep settings out of the image: <b>ConfigMaps</b> hold plain settings and <b>Secrets</b> hold small sensitive data. Pods read them as <b>env variables</b> or <b>files</b>. Secrets are only <b>base64</b>, so turn on <b>encryption at rest</b> and limit who can read them.',
  sources: [
    { label: 'Kubernetes docs: ConfigMaps', url: 'https://kubernetes.io/docs/concepts/configuration/configmap/' },
    { label: 'Kubernetes docs: Secrets', url: 'https://kubernetes.io/docs/concepts/configuration/secret/' },
    { label: 'Kubernetes docs: Good practices for Kubernetes Secrets', url: 'https://kubernetes.io/docs/concepts/security/secrets-good-practices/' },
    { label: 'Kubernetes docs: Managing Secrets using kubectl', url: 'https://kubernetes.io/docs/tasks/configmap-secret/managing-secret-using-kubectl/' },
    { label: 'Kubernetes docs: Encrypting Confidential Data at Rest', url: 'https://kubernetes.io/docs/tasks/administer-cluster/encrypt-data/' },
  ],
};
