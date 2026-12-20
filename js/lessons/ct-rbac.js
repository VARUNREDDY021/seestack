import { svg, at, C, person, nimbus, check, cross, flow, pill, txt, bubble, ground, office, warn, lock } from '../art.js';
import { terminal, robot, shield, key, pod } from '../art2.js';
import { tone } from '../light.js';
import { tx, widget, good, bad, note, code, sortGame, pills, press } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';

/** A key card on a lanyard, ~40 x 56. */
const card = (c = C.sky, label = '') => `<path d="M20 0 V12" stroke="${C.ink2}" stroke-width="2"/><rect y="12" width="40" height="44" rx="7" fill="#fff" stroke="${c}" stroke-width="2"/>
  <rect x="5" y="17" width="30" height="12" rx="3" fill="${c}"/><rect x="8" y="34" width="24" height="3" rx="1.5" fill="#C6CDEA"/><rect x="8" y="41" width="16" height="3" rx="1.5" fill="#C6CDEA"/>
  ${label ? `<text x="20" y="26" text-anchor="middle" font-size="9" font-weight="800" fill="#fff" font-family="DM Sans, sans-serif">${label}</text>` : ''}`;

/** A door with a card reader. ~40 x 64. */
const door = (open, c = C.sky) => `<rect width="40" height="64" rx="5" fill="${tone(c, -20)}"/><rect x="4" y="4" width="32" height="60" rx="3" fill="${open ? '#FFF3C4' : c}"/>
  ${open ? `<path d="M4 4 L22 10 V64 L4 64z" fill="${c}"/>` : `<circle cx="30" cy="36" r="2.4" fill="#fff"/>`}
  <rect x="42" y="24" width="10" height="16" rx="3" fill="${C.ink}"/><circle cx="47" cy="30" r="2.2" fill="${open ? C.mint : C.coral}"/>`;

/** Level card for the Pod Security Standards ladder. */
const level = (w, name, sub, c) => `<rect width="${w}" height="52" rx="14" fill="#fff" stroke="${c}" stroke-width="2"/><rect width="10" height="52" rx="5" fill="${c}"/>
  ${tx(22, 22, name, { size: 13, color: tone(c, -22), anchor: 'start', weight: 800 })}${tx(22, 40, sub, { size: 10.5, color: C.muted, anchor: 'start', weight: 600 })}`;

// Can-I widget data. Each binding: what it grants. Each action: [label, namespace, verb, resource].
const ACTIONS = [
  ['list pods in shop', 'shop', 'list', 'pods'],
  ['list pods in dev', 'dev', 'list', 'pods'],
  ['delete pods in shop', 'shop', 'delete', 'pods'],
  ['list deployments in shop', 'shop', 'list', 'deployments'],
  ['read Secrets in shop', 'shop', 'get', 'secrets'],
];
const BINDINGS = {
  rb: { name: 'RoleBinding → Role pod-reader (shop)', ns: ['shop'], res: ['pods'], why: 'pod-reader only lists pods, and only in shop.' },
  rbc: { name: 'RoleBinding → ClusterRole view (shop)', ns: ['shop'], res: ['pods', 'deployments'], why: 'view reads most things, but the RoleBinding keeps it inside shop. view never shows Secrets.' },
  crb: { name: 'ClusterRoleBinding → view', ns: ['shop', 'dev'], res: ['pods', 'deployments'], why: 'A ClusterRoleBinding gives view in every namespace. Still read-only, still no Secrets.' },
};
const allowed = (b, [, ns, verb, res]) => b.ns.includes(ns) && b.res.includes(res) && verb !== 'delete';

export default {
  id: 'ct-rbac',
  title: 'RBAC and pod security',
  steps: [
    {
      tag: 'Story',
      title: 'Key cards in an office',
      body: `<p>In a big office, your <b>key card</b> opens some doors and not others. A cleaner’s card opens every floor’s storeroom; a guest’s card opens one meeting room.</p>
             <p>Kubernetes does the same with <b>[[RBAC|rbac]]</b> (role-based access control): every person and every program gets only the doors it needs.</p>`,
      key: 'Your card decides which doors open.',
      scene: () => svg(`${ground(232)}
        ${at(190, 72, office({ accent: C.lilac }), { s: 1.8, d: 0 })}
        ${at(26, 142, person({ color: C.sky }), { s: 1.6, d: .2 })}${at(76, 150, card(C.sky, 'SAM'), { s: 1.1, d: .4 })}
        ${flow('M126 186 H 170', { color: C.sky, dur: 1, dots: 1, delay: .8 })}
        ${bubble(14, 50, ['opens floor 3,', 'reads only'], { w: 112, tail: 'bl', size: 11, d: 1 })}
        ${at(132, 108, check(), { d: 1.2 })}${at(298, 38, lock(), { s: 1.1, d: 1.3 })}
        ${pill(310, 22, 'server room', { bg: C.coral, size: 9.5, d: 1.4 })}
      `, { label: 'A person holds a key card that opens one floor of an office building for reading only; the server room stays locked' }),
    },
    {
      tag: 'Big idea',
      title: 'A Role is a list of allowed actions',
      body: `<p>A <b>[[Role|k8s-role]]</b> lists <b>what</b> may be done: which resources (like <code>pods</code>) and which <b>verbs</b> (<code>get</code>, <code>list</code>, <code>delete</code>…). A Role lives in one [[namespace|k8s-namespace]].</p>
             <p>Rules only <b>add</b> permissions. There are no “deny” rules: anything not listed is not allowed.</p>`,
      key: 'Resources + verbs, inside one namespace.',
      scene: () => svg(`
        ${code(12, 14, 336, [
          ['kind: Role', '#A9B2E6'],
          'metadata:',
          ['  namespace: default', '#8FB0FF'],
          '  name: pod-reader',
          'rules:',
          '- apiGroups: [""]',
          ['  resources: ["pods"]', '#FFD98A'],
          ['  verbs: ["get", "watch", "list"]', '#5BE3B5'],
        ], { size: 12.5, d: 0 })}
        ${pill(64, 212, 'where: default', { bg: C.sky, size: 10.5, d: .6 })}${pill(180, 212, 'what: pods', { bg: '#C98A0C', size: 10.5, d: .8 })}${pill(296, 212, 'how: read only', { bg: C.mint, size: 10.5, d: 1 })}
        ${txt(180, 245, 'no delete in the list, so no deleting', { size: 10.5, color: C.ink2, d: 1.2 })}
      `, { label: 'A Role called pod-reader in the default namespace that allows get, watch and list on pods' }),
    },
    {
      tag: 'Big idea',
      title: 'A binding hands out the card',
      body: `<p>A Role does nothing until a <b>[[RoleBinding|role-binding]]</b> gives it to someone: a user, a group or a [[service account|service-account]].</p>
             <p>A <b>ClusterRole</b> is a Role for the whole cluster. Bind it with a <b>ClusterRoleBinding</b> to grant it everywhere, or with a RoleBinding to grant it in just one namespace.</p>`,
      key: 'Role = what. Binding = who gets it, and where.',
      scene: () => svg(`
        ${at(18, 30, person({ color: C.coral }), { s: 1.3, d: 0 })}${pill(38, 108, 'jane', { bg: C.coral, size: 10.5, d: .1 })}
        ${at(28, 130, robot({ color: C.lilac }), { s: .9, d: .2 })}${pill(54, 200, 'app’s account', { bg: C.lilac, size: 10, d: .3 })}
        ${flow('M70 70 C 110 70, 110 118, 140 118', { color: C.coral, dur: 1.2, dots: 1, delay: .6 })}
        ${flow('M76 160 C 110 160, 110 122, 140 122', { color: C.lilac, dur: 1.2, dots: 1, delay: .8 })}
        ${at(142, 92, `<rect width="78" height="56" rx="14" fill="${C.ink}"/>${tx(39, 24, 'Role', { size: 10.5, color: '#A9B2E6' })}${tx(39, 40, 'Binding', { size: 10.5, color: '#A9B2E6' })}`, { d: .5 })}
        ${flow('M222 120 H 250', { color: C.sun, dur: .9, dots: 1, delay: 1 })}
        ${at(252, 84, `<rect width="96" height="72" rx="14" fill="#fff" stroke="${C.mint}" stroke-width="2"/><rect width="96" height="22" rx="11" fill="${C.mint}"/>${tx(48, 15, 'Role', { size: 10.5, color: '#fff', weight: 800 })}${tx(48, 42, 'pod-reader', { size: 11, color: C.ink })}${tx(48, 60, 'get, list pods', { size: 10, color: C.muted })}`, { d: .9 })}
        ${at(142, 192, `<rect width="206" height="48" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.4"/>${tx(12, 20, 'RoleBinding: one namespace', { size: 10.5, color: C.sky, anchor: 'start', weight: 800 })}${tx(12, 37, 'ClusterRoleBinding: everywhere', { size: 10.5, color: C.coral, anchor: 'start', weight: 800 })}`, { d: 1.2, anim: 'rise' })}
      `, { label: 'A person called jane and an app’s service account are linked by a RoleBinding to the pod-reader Role; a note compares RoleBinding (one namespace) with ClusterRoleBinding (everywhere)' }),
    },
    {
      tag: 'Try it',
      title: 'Can I…?',
      body: `<p>Sam gets one binding. Pick it and see which actions are allowed, like asking <code>kubectl auth can-i</code>.</p>
             <p>Notice how the <b>kind of binding</b> decides <b>where</b>, and the <b>role</b> decides <b>what</b>.</p>`,
      key: 'Same role, different binding, different reach.',
      mount(el) {
        let sel = 'rb';
        const paint = widget(el, {
          view: '0 0 360 222', label: 'A list of five actions showing yes or no for the chosen binding',
          controls: pills([['rb', 'Role in shop'], ['rbc', 'view in shop'], ['crb', 'view everywhere']], sel),
        }, (sv, ro) => {
          const b = BINDINGS[sel];
          sv.innerHTML = `<rect x="10" y="6" width="340" height="30" rx="12" fill="${C.ink}"/>${tx(180, 26, b.name, { size: 11, color: '#fff', weight: 800 })}
            ${ACTIONS.map((a, i) => {
              const ok = allowed(b, a), y = 46 + i * 34;
              return `<g transform="translate(10 ${y})"><rect width="340" height="28" rx="10" fill="${ok ? '#E8FBF5' : '#fff'}" stroke="${ok ? '#BCEEDD' : '#E2E6F5'}"/>
                <text x="12" y="19" font-size="11" font-weight="700" fill="${C.ink2}" ${MONO}>can-i ${a[0]}</text>
                <g transform="translate(306 3)">${ok ? check() : cross()}</g></g>`;
            }).join('')}`;
          ro.innerHTML = note(b.why);
          press(el, sel);
        });
        el.onclick = (e) => { const p = e.target.closest('[data-v]'); if (!p) return; sel = p.dataset.v; paint(); };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Fact',
      title: 'Pods have identities too',
      body: `<p>Programs use a <b>[[service account|service-account]]</b>. Every namespace gets one called <code>default</code>, with no permissions beyond basic API discovery. A pod uses it unless you set <code>serviceAccountName</code>.</p>
             <p>To let your app <code>myapp</code> read things in <code>acme</code>, bind it a role:</p>`,
      key: 'Programs get their own card: a service account.',
      scene: () => svg(`
        ${at(12, 14, terminal(['$ kubectl create rolebinding myapp-view-binding \\', '    --clusterrole=view \\', '    --serviceaccount=acme:myapp \\', '    --namespace=acme'], { w: 336, h: 106, size: 10.5 }), { anim: 'rise' })}
        ${at(30, 146, pod({ n: 1, colors: [C.sky], label: 'myapp' }), { s: 1.1, d: .8 })}
        ${flow('M104 178 H 140', { color: C.lilac, dur: 1, dots: 1, delay: 1 })}
        ${at(146, 150, robot({ color: C.lilac }), { s: .85, d: .9 })}${pill(166, 222, 'service account', { bg: C.lilac, size: 10, d: 1 })}
        ${flow('M196 178 H 232', { color: C.mint, dur: 1, dots: 1, delay: 1.2 })}
        ${at(238, 150, `<rect width="108" height="58" rx="14" fill="#fff" stroke="${C.mint}" stroke-width="2"/>${tx(54, 24, 'view', { size: 13, color: '#0B6B54', weight: 800 })}${tx(54, 42, 'only in acme', { size: 10.5, color: C.muted })}`, { d: 1.2 })}
      `, { label: 'A command binds the view ClusterRole to the myapp service account in the acme namespace; a pod uses that service account to read things there' }),
    },
    {
      tag: 'Careful',
      title: 'Give the smallest key that works',
      body: `<p>Follow <b>[[least privilege|least-privilege]]</b>:</p>
             <ul><li>Prefer RoleBindings over ClusterRoleBindings.</li><li>Avoid <code>"*"</code>: it also covers resource types added in the future.</li><li>Don’t use <code>cluster-admin</code> for daily work.</li></ul>
             <p>Check an account with <code>kubectl auth can-i list pods --as=system:serviceaccount:dev:foo -n prod</code>.</p>`,
      key: 'Small keys limit the damage of a stolen one.',
      scene: () => svg(`
        ${[[14, C.coral, 'verbs: ["*"]', 'resources: ["*"]', 'opens every door', false], [186, C.mint, 'verbs: ["get"]', 'resources: ["pods"]', 'opens one door', true]].map(([x, c, a, b, l, ok], i) => `
          <g transform="translate(${x} 24)"><g class="rise" style="--d:${(i * .3).toFixed(1)}s"><rect width="160" height="190" rx="18" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>
            <path d="M0 18 a18 18 0 0 1 18 -18 h124 a18 18 0 0 1 18 18 v14 h-160z" fill="${c}"/>${tx(80, 22, ok ? 'least privilege' : 'too much power', { size: 12, color: '#fff', weight: 800 })}
            <g transform="translate(${ok ? 60 : 40} 52) scale(${ok ? 1 : 2})">${key(ok ? C.mint : C.sun)}</g>
            <text x="80" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="${C.ink2}" ${MONO}>${a.replace(/"/g, '&quot;')}</text>
            <text x="80" y="140" text-anchor="middle" font-size="11" font-weight="700" fill="${C.ink2}" ${MONO}>${b.replace(/"/g, '&quot;')}</text>
            ${tx(80, 172, l, { size: 11, color: ok ? '#0B7A60' : '#B5321E' })}</g></g>
          ${at(x + 138, 202, ok ? check() : cross(), { d: .8 + i * .3 })}`).join('')}
        ${txt(180, 248, 'a stolen key can only open what it was given', { size: 10.5, color: C.ink2, d: 1.4 })}
      `, { label: 'Two key cards compared: a huge key with every verb and resource allowed, and a small key that only gets pods' }),
    },
    {
      tag: 'Big idea',
      title: 'Three safety levels for pods',
      body: `<p>RBAC controls who may call the API. <b>[[Pod Security Standards|pod-security-standards]]</b> control what a pod itself may do on its node:</p>
             <ul><li><b>Privileged</b>: no limits. For trusted system tools.</li><li><b>Baseline</b>: blocks known ways to escape, such as privileged containers or using the node’s network.</li><li><b>Restricted</b>: hardened. Must run as non-root, drop all Linux capabilities and more.</li></ul>`,
      key: 'Privileged → Baseline → Restricted: more and more locked down.',
      scene: () => svg(`
        ${at(20, 168, level(220, 'Privileged', 'anything goes', C.coral), { anim: 'rise', d: 0 })}
        ${at(50, 104, level(220, 'Baseline', 'no known escapes', C.sun), { anim: 'rise', d: .25 })}
        ${at(80, 40, level(220, 'Restricted', 'hardened best practice', C.mint), { anim: 'rise', d: .5 })}
        ${at(306, 30, shield(C.mint), { s: 1.3, d: .9 })}
        <path d="M330 226 V 92" stroke="#C3CAEA" stroke-width="3" stroke-linecap="round" class="fadein" style="--d:.7s"/><path d="M322 102 l8 -12 l8 12" stroke="#C3CAEA" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round" class="fadein" style="--d:.7s"/>
        ${txt(330, 244, 'safer', { size: 10.5, color: C.muted, d: .8 })}
      `, { label: 'A staircase of three levels: Privileged at the bottom, Baseline in the middle, Restricted at the top with a shield' }),
    },
    {
      tag: 'Try it',
      title: 'Which level lets it in?',
      body: `<p>You switch a level on with a namespace label, for example <code>pod-security.kubernetes.io/enforce=restricted</code>. <b>enforce</b> rejects bad pods; <b>warn</b> and <b>audit</b> only report them.</p>
             <p>For each pod, choose the <b>strictest</b> level that still allows it.</p>`,
      key: 'Aim for Restricted; fall back only when you must.',
      mount: (el) => sortGame(el, {
        prompt: 'Strictest level that allows this pod?',
        bins: [{ id: 'p', name: 'Privileged', sub: 'no limits' }, { id: 'b', name: 'Baseline', sub: 'no known escapes' }, { id: 'r', name: 'Restricted', sub: 'hardened' }],
        items: [
          ['A container with privileged: true', 'p', 'Baseline forbids privileged containers, so only Privileged allows it.'],
          ['A plain pod with no security settings at all', 'b', 'Baseline allows the default pod. Restricted needs runAsNonRoot and more.'],
          ['runAsNonRoot: true, drop ALL capabilities, no privilege escalation, seccomp RuntimeDefault', 'r', 'That meets every Restricted rule.'],
          ['A pod using hostNetwork: true', 'p', 'Sharing the node’s network is blocked by Baseline.'],
          ['A pod that mounts a hostPath volume from the node', 'p', 'Baseline forbids hostPath volumes.'],
        ],
      }),
    },
    {
      tag: 'Recap',
      title: 'The right card, the right rules',
      body: `<ul><li>A <b>Role</b> lists verbs on resources in one namespace; a <b>ClusterRole</b> works cluster-wide.</li><li>A <b>RoleBinding</b> or <b>ClusterRoleBinding</b> gives it to users, groups or <b>service accounts</b>.</li><li>Grant the <b>least privilege</b> that works.</li><li><b>Pod Security Standards</b> (privileged, baseline, restricted) limit what pods may do.</li></ul>`,
      scene: () => svg(`${ground(232)}
        ${[[24, true, C.mint], [92, true, C.sky], [160, false, C.coral]].map(([x, o, c], i) => at(x, 150, door(o, c), { s: 1.05, d: i * .15 })).join('')}
        ${at(232, 140, person({ color: C.lilac }), { s: 1.5, d: .5 })}${at(274, 160, card(C.lilac), { s: .9, d: .7 })}
        ${at(296, 52, shield(C.mint), { s: 1.3, d: 1 })}
        ${pill(110, 120, 'only the doors you need', { bg: C.ink, size: 10.5, d: 1.1 })}
        ${bubble(128, 34, ['my card opens', 'two of three doors'], { w: 140, tail: 'br', size: 11, d: 1.2 })}
        ${at(20, 20, nimbus({ mood: 'happy' }), { s: .85, anim: 'float', d: 1.3 })}
      `, { label: 'Recap: a person with a key card; two doors open for them, one stays shut; a shield stands for pod security' }),
    },
  ],
  quiz: [
    { q: 'A RoleBinding in namespace dev points to the ClusterRole view. Where can the user read pods?', options: ['Only in dev', 'In every namespace', 'Nowhere, ClusterRoles need a ClusterRoleBinding', 'Only in default'], answer: 0, why: 'A [[RoleBinding|role-binding]] grants the ClusterRole’s permissions only inside its own namespace.' },
    { q: 'A Role allows get and list on pods. Can its user delete a pod?', options: ['Yes: list implies delete', 'Yes, in the same namespace', 'No: delete isn’t in its list', 'Only with kubectl --force'], answer: 2, why: 'RBAC rules are purely additive: they only allow what is listed. Anything not listed is not allowed.' },
    { q: 'A pod has no serviceAccountName. Which identity does it use?', options: ['The cluster-admin account', 'No identity at all', 'The user who ran kubectl apply', 'The namespace’s default account'], answer: 3, why: 'Kubernetes assigns the namespace’s <code>default</code> [[service account|service-account]], which has no permissions beyond API discovery.' },
    { q: 'A namespace enforces the restricted level. A pod asks for privileged: true. What happens?', options: ['It runs with a warning', 'The pod is rejected', 'It runs, but only as root', 'The namespace is deleted'], answer: 1, why: 'In <b>enforce</b> mode, a pod that breaks the [[standard|pod-security-standards]] is rejected.' },
  ],
  recap: '<b>RBAC</b>: a <b>Role</b> says what, a <b>binding</b> says who and where, and <b>service accounts</b> give pods an identity. Grant <b>least privilege</b>, and use <b>Pod Security Standards</b> to limit what pods may do.',
  sources: [
    { label: 'Kubernetes docs: Using RBAC Authorization', url: 'https://kubernetes.io/docs/reference/access-authn-authz/rbac/' },
    { label: 'Kubernetes docs: Role Based Access Control Good Practices', url: 'https://kubernetes.io/docs/concepts/security/rbac-good-practices/' },
    { label: 'Kubernetes docs: Service Accounts', url: 'https://kubernetes.io/docs/concepts/security/service-accounts/' },
    { label: 'Kubernetes docs: Pod Security Standards', url: 'https://kubernetes.io/docs/concepts/security/pod-security-standards/' },
    { label: 'Kubernetes docs: Pod Security Admission', url: 'https://kubernetes.io/docs/concepts/security/pod-security-admission/' },
    { label: 'Kubernetes docs: Enforce Pod Security Standards with Namespace Labels', url: 'https://kubernetes.io/docs/tasks/configure-pod-container/enforce-standards-namespace-labels/' },
    { label: 'Kubernetes docs: kubectl auth can-i', url: 'https://kubernetes.io/docs/reference/kubectl/generated/kubectl_auth/kubectl_auth_can-i/' },
  ],
};
