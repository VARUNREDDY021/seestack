import { svg, at, C, server, db, bucket, person, office, coin, lock, check, cross, warn, fire, flow, pill, txt, nimbus, ground } from '../art.js';
import { card, list, area, tx, widget, good, bad, note, pills, press } from '../kit.js';
import { shield, doc, key } from '../icons.js';

const acct = (c = C.sky) => `<rect width="34" height="30" rx="8" fill="${c}"/><circle cx="17" cy="11" r="4.6" fill="#fff"/><path d="M8.5 24 a8.5 7 0 0 1 17 0z" fill="#fff"/>`;

export default {
  id: 'organizations',
  title: 'One company, many accounts',
  steps: [
    {
      tag: 'Story',
      title: 'Everyone in one room',
      body: `<p>A company puts its bank vault, its kitchen and its toy testing lab in <b>one big room</b>. One day the testers start a small fire. The vault burns too.</p>
             <p>Many companies do this with AWS: everything in a single account. A mistake in a test can then delete the real shop.</p>`,
      key: 'One account for everything: one mistake can hit everything.',
      scene: () => svg(`${ground()}
        <rect x="30" y="50" width="300" height="152" rx="16" fill="#fff" stroke="${C.ink2}" stroke-width="3"/>${txt(180, 40, 'one account', { size: 13 })}
        ${[['real shop', server(), 58, 82, 1], ['customer data', db(), 152, 92, 1.1], ['testing', `<g transform="scale(.95)">${bucket('#A5ABD0')}</g>`, 254, 96, 1.1]].map(([t, ic, x, y, s], i) => `${at(x, y, ic, { s, d: .1 + i * .15 })}${txt([80, 172, 276][i], 186, t, { size: 11, d: .2 + i * .15 })}`).join('')}
        ${at(292, 84, fire(), { s: 1.3, d: .8 })}${at(210, 78, fire(), { s: .95, d: 1.2 })}${at(110, 66, fire(), { s: .85, d: 1.5 })}
      `, { label: 'A fire in the testing corner spreads to the shop and customer data in the same account' }),
    },
    {
      tag: 'Big idea',
      title: 'An account is a strong wall',
      body: `<p>By default, one AWS [[account]] can’t touch another. So professionals give each system and each stage (testing, real) its <b>own account</b>.</p>
             <p>If something goes wrong, the damage stops at the wall. The area that can be hit is called the <b>[[blast radius|blast-radius]]</b>. You want it small.</p>
             <p>You also see each team’s costs clearly, and limits aren’t shared.</p>`,
      key: 'More accounts, smaller blast radius.',
      scene: () => svg(`${ground()}
        ${[['real shop', server(), C.mint], ['customer data', db(), C.sky], ['testing', bucket('#A5ABD0'), C.coral]].map(([t, ic, c], i) => `<g transform="translate(${14 + i * 114} 62)"><g class="rise" style="--d:${i * .2}s"><rect width="104" height="136" rx="16" fill="#fff" stroke="${c}" stroke-width="3"/><g transform="translate(${i === 0 ? 30 : i === 1 ? 32 : 32} 26)">${ic}</g>${tx(52, 118, t, { size: 11.5 })}</g></g>`).join('')}
        ${at(292, 76, fire(), { s: 1.3, d: .9 })}${pill(123, 42, 'safe', { bg: C.mint, d: 1.2 })}${pill(294, 42, 'only this one', { bg: C.coral, size: 10.5, d: 1.1 })}
      `, { label: 'Three separate accounts; the fire stays in the testing one' }),
    },
    {
      tag: 'Try it',
      title: 'How far does it spread?',
      body: `<p>A thief steals a login that has full rights in <b>one</b> account. Tap any box to let them in. Then split the company into separate accounts and try again.</p>`,
      key: 'The wall between accounts limits the damage.',
      mount(el) {
        const A = ['Shop', 'Payments', 'Website', 'Testing', 'Reports', 'Backups']; let k = 'one', hit = -1;
        const paint = widget(el, {
          view: '0 0 360 180', label: 'Systems hit by a stolen login',
          controls: pills([['one', 'One account'], ['many', 'Separate accounts']], k),
        }, (sv, ro) => {
          sv.innerHTML = `${k === 'one' ? `<rect x="8" y="8" width="344" height="164" rx="20" fill="#fff" stroke="${hit >= 0 ? C.coral : C.sky}" stroke-width="3"/>` : ''}${A.map((t, i) => { const on = hit >= 0 && (k === 'one' || hit === i), x = 22 + (i % 3) * 108, y = 22 + Math.floor(i / 3) * 72; return `<g data-i="${i}" style="cursor:pointer"><rect x="${x}" y="${y}" width="100" height="64" rx="14" fill="${on ? C.coral2 : k === 'one' ? '#F4F6FF' : '#fff'}" stroke="${on ? C.coral : k === 'one' ? '#DCE2F5' : C.sky}" stroke-width="${k === 'one' ? 1.8 : 3}"/>${tx(x + 50, y + 28, t, { size: 13, weight: 800 })}${tx(x + 50, y + 47, on ? 'thief inside' : hit >= 0 ? 'safe' : 'tap me', { size: 11, color: on ? '#B5321E' : hit >= 0 ? '#0B7A60' : C.muted })}</g>`; }).join('')}`;
          ro.innerHTML = hit < 0 ? note('Tap a box to steal its login') : k === 'one' ? bad('All 6 systems are open to the thief') : good('1 hit, 5 safe');
          press(el, k);
        });
        el.onclick = (e) => { const b = e.target.closest('[data-v]'), g = e.target.closest('[data-i]'); if (b) { k = b.dataset.v; hit = -1; } else if (g) hit = +g.dataset.i; else return; paint(); };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'AWS Organizations: the family tree',
      body: `<p>Fifty accounts would be a mess without a family tree. <b>AWS [[Organizations|organizations]]</b> gives you one, at no extra charge:</p>
             <ul><li>The <b>management account</b> sits at the top and pays.</li><li><b>[[OUs|ou]]</b> (organizational units) are folders for accounts.</li><li><b>Member accounts</b> do the real work.</li></ul>
             <p>You get <b>one bill</b>, and usage is added together, which can reach bigger volume discounts.</p>`,
      key: 'Management account → OUs → member accounts.',
      scene: () => svg(`
        <path d="M180 62 V84 M66 84 H294 M66 84 V98 M180 84 V98 M294 84 V98" stroke="#A5ABD0" stroke-width="2.4" fill="none"/>
        ${at(112, 18, `<rect width="136" height="44" rx="14" fill="${C.ink}"/><g transform="translate(9 7)">${acct(C.sun)}</g>${tx(50, 20, 'management', { size: 10.5, color: '#fff', anchor: 'start' })}${tx(50, 34, 'pays the bill', { size: 10, color: '#FFD97A', anchor: 'start' })}`)}
        ${[['Security', C.coral, 2], ['Workloads', C.mint, 4], ['Sandbox', C.lilac, 2]].map(([t, c, n], i) => `${area(14 + i * 114, 98, 104, 112, t, { color: c, d: .3 + i * .2, size: 11 })}${Array.from({ length: n }, (_, k) => at(27 + i * 114 + (k % 2) * 42, 126 + Math.floor(k / 2) * 38, acct(c), { d: .5 + i * .2 + k * .08 })).join('')}`).join('')}
        ${txt(180, 230, 'OU = a folder of accounts', { size: 11, color: C.muted, d: 1.3 })}
      `, { label: 'A management account above three folders: security, workloads and sandbox' }),
    },
    {
      tag: 'Big idea',
      title: 'Guardrails for everyone',
      body: `<p>A <b>service control policy</b> (<b>[[SCP|scp]]</b>) is a rule you place on an OU or an account: “Nobody here may switch off CloudTrail.” It even binds that account’s own administrators.</p>
             <p>An SCP <b>never gives</b> permission. It only sets the <b>outer limit</b>. People still need a normal [[policy]] inside their account.</p>`,
      key: 'An SCP is a fence, not a key.',
      scene: () => svg(`
        <rect x="122" y="34" width="222" height="178" rx="22" fill="${C.sky2}" stroke="${C.sky}" stroke-width="3" stroke-dasharray="10 7"/>${txt(252, 60, 'SCP: the fence', { size: 13.5, color: '#2448B8', d: .1 })}
        <g class="fadein" style="--d:.4s"><circle cx="122" cy="130" r="74" fill="${C.coral}"/><path d="M122 56 a74 74 0 0 1 0 148z" fill="#0E9C7B"/></g><path d="M122 50 V212" stroke="${C.sky}" stroke-width="3" stroke-dasharray="10 7"/>
        ${txt(80, 130, 'outside:', { size: 11.5, color: '#fff', d: .9 })}${txt(80, 146, 'blocked', { size: 13, color: '#fff', weight: 800, d: .9 })}${txt(162, 130, 'inside both:', { size: 11.5, color: '#fff', d: .7 })}${txt(162, 146, 'allowed', { size: 13, color: '#fff', weight: 800, d: .7 })}${txt(274, 130, 'in the fence, but', { size: 11, d: 1.2 })}${txt(274, 146, 'no policy: no', { size: 11, d: 1.2 })}${txt(86, 232, 'circle: Asha’s policy', { size: 11.5, color: C.muted, d: .6 })}
      `, { label: 'An SCP is a fence; a person can only act where their policy and the fence overlap' }),
    },
    {
      tag: 'Try it',
      title: 'Allowed or not?',
      body: `<p>Asha wants to delete a [[log]]. Two things must say yes: the <b>SCP</b> above her account, and <b>her own policy</b>. Switch them and see.</p>
             <p>Then move Asha to the management account and watch what changes.</p>`,
      key: 'SCPs don’t limit the management account.',
      mount(el) {
        const s = { scp: false, pol: true, mgmt: false };
        const paint = widget(el, {
          view: '0 0 360 160', label: 'Permission result from an SCP and a policy',
          controls: `<div class="w-row"><button class="w-pill" data-a="scp">SCP allows it</button><button class="w-pill" data-a="pol">Her policy allows it</button></div><div class="w-row"><button class="w-pill" data-a="mgmt">She’s in the management account</button></div>`,
        }, (sv, ro) => {
          const scpOK = s.scp || s.mgmt, ok = scpOK && s.pol;
          const gate = (x, t, on, skip) => `<rect x="${x}" y="30" width="72" height="96" rx="16" fill="${skip ? '#F1F3FC' : on ? C.mint2 : C.coral2}" stroke="${skip ? '#CBD3F0' : on ? C.mint : C.coral}" stroke-width="2.6" ${skip ? 'stroke-dasharray="6 5"' : ''}/>${skip ? tx(x + 36, 74, 'skipped', { size: 12, color: C.muted }) : `<g transform="translate(${x + 25} 56)">${on ? check() : cross()}</g>`}${tx(x + 36, 108, t, { size: 12 })}`;
          sv.innerHTML = `<g transform="translate(12 46) scale(1.25)">${person({ color: C.lilac })}</g>${flow(`M54 78 L ${scpOK ? (s.pol ? 270 : 176) : 78} 78`, { color: ok ? C.mint : C.coral, dur: 1.2, dots: 2 })}${gate(82, 'SCP', s.scp, s.mgmt)}${gate(180, 'policy', s.pol)}<g transform="translate(288 44) scale(1.1)"><rect width="54" height="60" rx="13" fill="${ok ? C.mint : '#A5ABD0'}"/><g transform="translate(14 16)">${doc(ok ? C.mint : '#A5ABD0')}</g></g>${tx(318, 128, 'the log', { size: 11 })}`;
          ro.innerHTML = ok ? (s.mgmt && !s.scp ? bad('Allowed! The fence doesn’t work here') : good('Allowed: both say yes')) : bad(!scpOK ? 'Blocked by the SCP, whatever her policy says' : 'Blocked: nothing gives her permission');
          for (const a of ['scp', 'pol', 'mgmt']) el.querySelector(`[data-a=${a}]`)?.setAttribute('aria-pressed', String(s[a]));
        });
        paint();
        el.onclick = (e) => { const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return; s[a] = !s[a]; paint(); };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Careful',
      title: 'Keep the top account empty',
      body: `<p>You just saw it: <b>SCPs don’t apply to the management account</b>. Whoever gets in there can reach the whole family.</p>
             <ul><li>Run <b>nothing</b> there: no shop, no tests.</li><li>Let only a few people in, always with [[MFA|mfa]].</li><li>Do daily security work from a separate security account.</li></ul>`,
      key: 'The management account is for managing. Nothing else.',
      scene: () => svg(`${ground()}
        ${at(128, 54, `<rect width="104" height="104" rx="22" fill="${C.ink}"/><g transform="translate(26 18) scale(1.55)">${acct(C.sun)}</g>${tx(52, 88, 'management', { size: 12, color: '#fff' })}`)}${at(214, 40, lock(), { s: 1.4, d: .4 })}
        ${[['shop', 24, 66], ['tests', 24, 122], ['databases', 264, 122]].map(([t, x, y], i) => `${at(x, y, `<rect width="78" height="36" rx="12" fill="#fff" stroke="${C.coral}" stroke-width="2"/>${tx(39, 22, t, { size: 12 })}`, { d: .6 + i * .2 })}${at(x + (i === 2 ? -10 : 66), y - 8, cross(), { s: .9, d: .9 + i * .2 })}`).join('')}${pill(180, 184, 'nothing else lives here', { bg: C.mint, d: 1.5 })}
      `, { label: 'The management account is locked and runs no shop, tests or databases' }),
    },
    {
      tag: 'Recap',
      title: 'Strong walls, one family',
      body: `<ul><li>Separate <b>accounts</b> keep the blast radius small.</li><li><b>AWS Organizations</b>: one tree, one bill.</li><li><b>SCPs</b> set the outer limit and never give permission.</li><li>Keep the <b>management account</b> empty and well locked.</li></ul>`,
      scene: () => svg(`${ground()}<path d="M180 100 V122 M72 122 H288 M72 122 V136 M180 122 V136 M288 122 V136" stroke="#A5ABD0" stroke-width="3" fill="none"/>${at(154, 56, acct(C.sun), { s: 1.5 })}${[C.coral, C.mint, C.lilac].map((c, i) => at(46 + i * 108, 138, acct(c), { s: 1.6, d: .3 + i * .2 })).join('')}${at(246, 22, nimbus(), { s: 1, anim: 'float', d: .9 })}`, { label: 'Recap: one account on top of three others' }),
    },
  ],
  quiz: [
    { q: 'Why do companies use many AWS accounts?', options: ['Accounts are free gifts', 'So that a problem in one doesn’t reach the others', 'Because S3 needs it', 'To get more passwords'], answer: 1, why: 'It keeps the [[blast radius|blast-radius]] small.' },
    { q: 'An SCP allows S3, but Ravi’s own policy says nothing about S3. Can he use it?', options: ['Yes, the SCP is enough', 'No, an SCP never gives permission', 'Only on Mondays', 'Only with a key'], answer: 1, why: 'An [[SCP|scp]] is only the outer fence. He still needs a policy that allows it.' },
    { q: 'Where do SCPs have no effect?', options: ['In the Sandbox OU', 'In the management account', 'In Mumbai', 'On weekends'], answer: 1, why: 'That’s why you keep the management account almost empty.' },
    { q: 'What is an OU?', options: ['A folder that groups accounts', 'A kind of server', 'A discount', 'A backup'], answer: 0, why: 'Rules placed on an [[OU|ou]] apply to every account inside.' },
  ],
  recap: 'Use separate <b>accounts</b> as walls, <b>Organizations</b> to group and pay for them, and <b>SCPs</b> as guardrails nobody inside can cross.',
  sources: [
    { label: 'AWS whitepaper: Benefits of using multiple accounts', url: 'https://docs.aws.amazon.com/whitepapers/latest/organizing-your-aws-environment/benefits-of-using-multiple-aws-accounts.html' },
    { label: 'AWS Docs: AWS Organizations concepts', url: 'https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html' },
    { label: 'AWS Docs: Service control policies', url: 'https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html' },
    { label: 'AWS Docs: Best practices for the management account', url: 'https://docs.aws.amazon.com/organizations/latest/userguide/orgs_best-practices_mgmt-acct.html' },
    { label: 'AWS Docs: Consolidated billing', url: 'https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/consolidated-billing.html' },
    { label: 'AWS: Organizations FAQs (no additional charge)', url: 'https://aws.amazon.com/organizations/faqs/' },
  ],
};
