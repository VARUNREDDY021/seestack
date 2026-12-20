import { svg, at, C, server, db, person, office, coin, lock, check, cross, warn, clock, gear, flow, pill, txt, nimbus, ground, bucket } from '../art.js';
import { card, list, area, tx, widget, good, bad, note, pills, press, sortGame } from '../kit.js';
import { shield, doc, key, eye } from '../icons.js';

const acct = (c = C.sky) => `<rect width="34" height="30" rx="8" fill="${c}"/><circle cx="17" cy="11" r="4.6" fill="#fff"/><path d="M8.5 24 a8.5 7 0 0 1 17 0z" fill="#fff"/>`;

export default {
  id: 'landing-zone',
  title: 'Landing zones: a safe start',
  steps: [
    {
      tag: 'Story',
      title: 'Roads before houses',
      body: `<p>A good town builds roads, water pipes and a fire station <b>before</b> people move in. If every family dug its own well, it would be chaos.</p>
             <p>For a company on AWS, that prepared ground is a <b>[[landing zone|landing-zone]]</b>: accounts, logins, logs and safety rules, ready before the first team arrives.</p>`,
      key: 'Prepare the ground once. Every team lands safely.',
      scene: () => svg(`
        <rect x="0" y="150" width="360" height="110" fill="${C.mint2}"/><rect x="0" y="182" width="360" height="28" fill="${C.ink2}"/>${Array.from({ length: 9 }, (_, i) => `<rect x="${8 + i * 42}" y="194.5" width="22" height="3.5" rx="1.7" fill="#FFD97A"/>`).join('')}
        ${[[24, 'water', C.sky], [130, 'power', C.sun], [236, 'safety', C.coral]].map(([x, t, c], i) => at(x, 92, `<rect width="96" height="58" rx="10" fill="#fff" stroke="${c}" stroke-width="2.6"/><rect y="-8" width="96" height="16" rx="6" fill="${c}"/>${tx(48, 38, t, { size: 13 })}`, { d: i * .2 })).join('')}
        ${[0, 1, 2].map((i) => `<rect x="${32 + i * 106}" y="218" width="80" height="26" rx="6" fill="none" stroke="#0B7A60" stroke-width="1.8" stroke-dasharray="6 5"/>${txt(72 + i * 106, 235, 'free plot', { size: 10, color: '#0B7A60', d: .7 + i * .1 })}`).join('')}${at(150, 12, nimbus(), { s: .95, anim: 'float', d: .6 })}
      `, { label: 'A town with roads, water, power and safety buildings, and free plots ready for houses' }),
    },
    {
      tag: 'Big idea',
      title: 'Control Tower builds it for you',
      body: `<p><b>AWS [[Control Tower|control-tower]]</b> sets up a landing zone from AWS’s own recipe, in <b>less than an hour</b>. It uses services you already know, such as [[Organizations|organizations]].</p>
             <p>New team? It can create a new account that already follows your rules.</p>
             <p><small>Control Tower itself has no extra charge. You pay for the services it switches on, such as AWS Config, CloudTrail and S3.</small></p>`,
      key: 'New account, same rules, every time.',
      scene: () => svg(`${ground()}
        ${at(36, 48, `<path d="M30 60 h40 l10 92 h-60z" fill="${C.steel}"/><path d="M8 18 h84 l-12 44 h-60z" fill="${C.sky2}" stroke="${C.ink}" stroke-width="3"/><rect x="4" y="8" width="92" height="12" rx="5" fill="${C.ink}"/><path d="M50 8 v-18" stroke="${C.ink}" stroke-width="3"/><circle cx="50" cy="-12" r="4" fill="${C.coral}" class="blink"/><path d="M36 20 v40 M64 20 v40" stroke="${C.ink}" stroke-width="2"/>`)}${txt(86, 224, 'Control Tower', { size: 12.5, d: .2 })}
        ${[0, 1, 2].map((i) => `${flow(`M140 86 C 168 86, 170 ${56 + i * 62}, 196 ${56 + i * 62}`, { color: [C.sky, C.mint, C.lilac][i], dur: 1.1, dots: 1, delay: .4 + i * .25 })}${card(200, 32 + i * 62, 146, 50, { title: ['Team Shop', 'Team Data', 'Team New!'][i], lines: ['rules already on'], icon: check(), color: C.mint, d: .6 + i * .25 })}`).join('')}
      `, { label: 'A control tower creates accounts for three teams, each with rules already on' }),
    },
    {
      tag: 'Big idea',
      title: 'What’s inside',
      body: `<p>A typical landing zone has:</p>
             <ul><li>a <b>security folder</b> with two special accounts: one that collects <b>all logs</b>, and one where the security team <b>checks</b> everything</li>
             <li>a <b>workloads folder</b> for real systems</li><li>a <b>sandbox folder</b> for safe playing</li><li>one <b>shared login</b> for everybody</li></ul>
             <p>Why a separate log account? Because a thief’s first wish is to <b>erase the traces</b>.</p>`,
      key: 'Send every log to an account that almost nobody can enter.',
      scene: () => svg(`
        ${area(14, 22, 150, 196, 'Security', { color: C.coral, fill: C.coral2, fo: .6, size: 12 })}${card(26, 50, 126, 66, { title: 'Log archive', lines: ['every record'], icon: doc(), color: C.sky, d: .3, size: 11.5 })}${card(26, 136, 126, 66, { title: 'Audit', lines: ['checks it all'], icon: eye(C.lilac), color: C.lilac, d: .5, size: 11.5 })}
        ${[['Workloads', C.mint, C.mint2, 22, 3], ['Sandbox', C.lilac, C.lilac2, 126, 3]].map(([t, c, f, y, n], i) => `${area(208, y, 138, 92, t, { color: c, fill: f, fo: .6, d: .4 + i * .2, size: 12 })}${Array.from({ length: n }, (_, k) => at(219 + k * 41, y + 40, acct(c), { d: .7 + i * .2 + k * .08 })).join('')}${flow(`M206 ${y + 50} C 180 ${y + 50}, 182 84, 156 84`, { color: C.sky, dur: 1.2, dots: 1, delay: 1 + i * .3 })}`).join('')}${txt(182, 238, 'all logs flow to one safe place', { size: 11, color: C.muted, d: 1.6 })}
      `, { label: 'A security folder with log archive and audit accounts receives logs from workloads and sandbox accounts' }),
    },
    {
      tag: 'Big idea',
      title: 'Three kinds of guardrail',
      body: `<p>Control Tower calls its rules <b>controls</b>:</p>
             <ul><li><b>Preventive:</b> the action is impossible. Like a wall.</li><li><b>Detective:</b> you can do it, but an alarm tells someone. Like a camera.</li><li><b>Proactive:</b> checks your plan <b>before</b> it’s built. Like a building permit.</li></ul>`,
      key: 'Before, during, after: check all three.',
      scene: () => svg(`
        ${[['Proactive', 'checked before it’s built', doc(C.mint), C.mint, C.mint2], ['Preventive', 'simply not possible', shield(C.sky), C.sky, C.sky2], ['Detective', 'noticed and reported', eye(C.coral), C.coral, C.coral2]].map(([t, s, ic, c, f], i) => `<g transform="translate(24 ${20 + i * 68})"><g class="rise" style="--d:${.1 + i * .3}s"><rect width="290" height="58" rx="17" fill="${f}" stroke="${c}" stroke-width="2"/><g transform="translate(18 14) scale(1.15)">${ic}</g>${tx(64, 26, t, { size: 14, anchor: 'start', weight: 800 })}${tx(64, 43, s, { size: 11.5, anchor: 'start', color: C.ink2, weight: 600 })}</g></g>`).join('')}
      `, { label: 'Proactive, preventive and detective controls' }),
    },
    {
      tag: 'Try it',
      title: 'Wall, camera or permit?',
      body: `<p>Sort each rule into its kind.</p>`,
      mount: (el) => sortGame(el, {
        prompt: 'Which kind?',
        bins: [{ id: 'pre', name: 'Preventive', sub: 'can’t be done' }, { id: 'det', name: 'Detective', sub: 'noticed after' }, { id: 'pro', name: 'Proactive', sub: 'checked before' }],
        items: [
          ['“Nobody can switch off the central logs”', 'pre', 'It’s blocked completely, often with an SCP.'],
          ['“Tell us when an S3 bucket can be read by everyone”', 'det', 'It watches what exists and reports it.'],
          ['“Refuse a template whose disk isn’t encrypted”', 'pro', 'It’s caught in the plan, before anything is created.'],
          ['“Nothing may be created outside Mumbai and Hyderabad”', 'pre', 'Blocked before it can happen, for everybody.'],
          ['“List users who haven’t switched on MFA”', 'det', 'It finds a problem that’s already there.'],
        ],
      }),
    },
    {
      tag: 'Big idea',
      title: 'One login for every account',
      body: `<p>Fifty accounts must not mean fifty passwords. With <b>[[IAM Identity Center|identity-center]]</b> each person signs in <b>once</b> and sees the accounts they may use.</p>
             <p>A <b>permission set</b> says what they can do there, such as “look only” or “admin”. When someone leaves the company, you switch off <b>one</b> login and they’re out everywhere.</p>`,
      key: 'One person, one login, the right rights in each account.',
      scene: () => svg(`
        ${at(18, 92, person({ color: C.coral }), { s: 1.5 })}${txt(41, 190, 'Asha', { size: 12, d: .1 })}${flow('M70 130 L 108 130', { color: C.sky, dur: .8, dots: 1, delay: .3 })}${at(112, 98, `<rect width="66" height="66" rx="20" fill="${C.ink}"/><g transform="translate(16 13) scale(1.35)">${key()}</g>`, { d: .3 })}${txt(145, 184, 'one sign-in', { size: 11.5, d: .4 })}
        ${[['Testing', 'admin', C.mint], ['Real shop', 'look only', C.sun], ['Payments', 'no access', '#A5ABD0']].map(([t, s, c], i) => `${i < 2 ? flow(`M182 130 C 204 130, 200 ${60 + i * 66}, 222 ${60 + i * 66}`, { color: c, dur: 1, dots: 1, delay: .7 + i * .25 }) : ''}<g transform="translate(224 ${34 + i * 66})"><g class="rise" style="--d:${.7 + i * .2}s"><rect width="124" height="52" rx="15" fill="${i === 2 ? '#F1F3FC' : '#fff'}" stroke="${c}" stroke-width="2"/>${tx(14, 23, t, { size: 12.5, anchor: 'start', weight: 800, color: i === 2 ? C.muted : C.ink })}${tx(14, 39, s, { size: 11, anchor: 'start', color: C.muted })}</g></g>`).join('')}
      `, { label: 'Asha signs in once and gets admin in testing, read-only in the shop and nothing in payments' }),
    },
    {
      tag: 'Try it',
      title: 'Give the right rights',
      body: `<p>Tap the cells to choose what each person gets. Aim for [[least privilege|least-privilege]]: enough to work, nothing more.</p>
             <p><b>Asha</b> builds and tests new features. <b>Ravi</b> keeps the real shop running. <b>Meera</b> is the auditor: she only reads, everywhere.</p>`,
      key: 'Give people what the job needs, account by account.',
      mount(el) {
        const P = ['Asha', 'Ravi', 'Meera'], AC = ['Testing', 'Real shop', 'Logs'], L = ['—', 'Read', 'Admin'], F = ['#F1F3FC', C.sky2, C.sun2];
        const NEED = [[2, 0, 0], [0, 2, 0], [1, 1, 1]]; let g = [[2, 2, 2], [2, 2, 2], [2, 2, 2]];
        const paint = widget(el, {
          view: '0 0 360 190', label: 'Table of people, accounts and permissions', controls: `<div class="w-row"><button class="w-pill" data-r>↺ Everyone admin</button></div>`,
        }, (sv, ro) => {
          let over = 0, under = 0;
          sv.innerHTML = AC.map((a, c) => tx(126 + c * 88, 24, a, { size: 12, color: C.muted })).join('') + P.map((p, r) => `${tx(14, 64 + r * 50, p, { size: 13, anchor: 'start', weight: 800 })}${AC.map((_, c) => { const v = g[r][c], n = NEED[r][c]; if (v > n) over++; if (v < n) under++; return `<g data-k="${r}${c}" style="cursor:pointer"><rect x="${86 + c * 88}" y="${38 + r * 50}" width="80" height="42" rx="13" fill="${F[v]}" stroke="${v > n ? C.coral : v < n ? C.sun : C.mint}" stroke-width="2.2"/>${tx(126 + c * 88, 64 + r * 50, L[v], { size: 12.5 })}</g>`; }).join('')}`).join('');
          ro.innerHTML = over ? bad(`${over} place${over > 1 ? 's' : ''} with too much access`) : under ? bad(`${under} can’t do their job`) : good('Least privilege: well done!');
        });
        el.onclick = (e) => { if (e.target.closest('[data-r]')) g = [[2, 2, 2], [2, 2, 2], [2, 2, 2]]; else { const k = e.target.closest('[data-k]')?.dataset.k; if (!k) return; g[+k[0]][+k[1]] = (g[+k[0]][+k[1]] + 2) % 3; } paint(); };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Recap',
      title: 'A safe place to land',
      body: `<ul><li>A <b>landing zone</b> prepares accounts, logs, logins and rules.</li><li><b>Control Tower</b> builds it from AWS’s recipe.</li><li>Controls are <b>preventive, detective or proactive</b>.</li><li><b>Identity Center</b>: one login, the right access in each account.</li></ul>
             <p>Small project with one or two people? You don’t need all this yet. Two accounts and MFA are a good start.</p>`,
      scene: () => svg(`${ground()}${at(38, 108, doc(), { s: 2.7 })}${at(138, 108, shield(), { s: 2.9, d: .3 })}${at(250, 112, key(), { s: 2.7, d: .5 })}${at(142, 26, nimbus({ mood: 'wow' }), { s: 1.1, anim: 'float', d: .8 })}`, { label: 'Recap: logs, rules and one login' }),
    },
  ],
  quiz: [
    { q: 'What is a landing zone?', options: ['An airport', 'A prepared set of accounts, logins, logs and rules', 'A type of server', 'A backup plan'], answer: 1, why: 'Teams start on safe ground. [[Control Tower|control-tower]] can build one.' },
    { q: 'Why keep all logs in a separate account?', options: ['It looks tidy', 'So that someone who breaks into another account can’t erase them', 'Logs are too heavy', 'AWS forces you to'], answer: 1, why: 'Very few people can enter the log account.' },
    { q: 'A rule reports public S3 buckets but doesn’t stop them. Which kind is it?', options: ['Preventive', 'Detective', 'Proactive', 'Decorative'], answer: 1, why: 'Like a camera: it notices and reports.' },
    { q: 'An employee leaves. You use IAM Identity Center with 40 accounts. What do you switch off?', options: ['40 users', 'One login', 'All accounts', 'The internet'], answer: 1, why: 'One login covers every account.' },
  ],
  recap: 'A <b>landing zone</b> gives every team a safe start. <b>Control Tower</b> builds it, and <b>Identity Center</b> gives everyone one login.',
  sources: [
    { label: 'AWS Docs: What is AWS Control Tower?', url: 'https://docs.aws.amazon.com/controltower/latest/userguide/what-is-control-tower.html' },
    { label: 'AWS Docs: How AWS Control Tower works', url: 'https://docs.aws.amazon.com/controltower/latest/userguide/how-control-tower-works.html' },
    { label: 'AWS Docs: About controls', url: 'https://docs.aws.amazon.com/controltower/latest/userguide/controls.html' },
    { label: 'AWS: Control Tower pricing', url: 'https://aws.amazon.com/controltower/pricing/' },
    { label: 'AWS whitepaper: Recommended OUs and accounts', url: 'https://docs.aws.amazon.com/whitepapers/latest/organizing-your-aws-environment/recommended-ous-and-accounts.html' },
    { label: 'AWS Docs: What is IAM Identity Center?', url: 'https://docs.aws.amazon.com/singlesignon/latest/userguide/what-is.html' },
  ],
};
