import { svg, at, C, person, crowd, laptop, bucket, db, lock, check, cross, warn, flow, pill, txt, bubble, nimbus, ground, panel } from '../art.js';
import { card, list, code, area, tx, widget, good, bad } from '../kit.js';

const key = (c = C.sun) => `<circle cx="9" cy="9" r="7" fill="none" stroke="${c}" stroke-width="4.5"/><path d="M15 11 h22 v7 M30 11 v6" stroke="${c}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;

export default {
  id: 'iam-basics',
  title: 'IAM: users, groups and policies',
  steps: [
    {
      tag: 'Story',
      title: 'One master key for everyone?',
      body: `<p>Imagine a shop where the owner gives every worker a copy of the <b>master key</b>. It opens the till, the safe and the office. One lost key, and everything is at risk.</p>
             <p>An AWS account has a master key too: the <b>[[root user|root-user]]</b>. To avoid sharing it, AWS gives you <b>[[IAM|iam]]</b> (Identity and Access Management), the service that decides who can do what.</p>`,
      key: 'IAM gives each person and app only the keys they need.',
      scene: () => svg(`${ground()}
        ${at(40, 150, person({ color: C.sky }), { s: 1.2 })}
        ${at(156, 150, person({ color: C.mint }), { s: 1.2, d: .1 })}
        ${at(272, 150, person({ color: C.lilac }), { s: 1.2, d: .2 })}
        ${[40, 156, 272].map((x, i) => at(x, 112, key(), { s: .9, d: .5 + i * .2 })).join('')}
        ${pill(180, 42, 'Everyone has the master key', { bg: C.coral, d: 1.1 })}
        ${at(166, 62, warn(), { s: 1.1, d: 1.3 })}
      `, { label: 'Three workers each holding a copy of the same master key, with a warning sign' }),
    },
    {
      tag: 'Big idea',
      title: 'Two questions at every door',
      body: `<p>Every time anyone asks AWS to do something, IAM checks two things:</p>
             <ul><li><b>Who are you?</b> Prove it by signing in. This is called <b>authentication</b>.</li>
             <li><b>Are you allowed to do this?</b> IAM looks at your permissions. This is called <b>authorization</b>.</li></ul>
             <p>Being signed in is not enough. You also need permission for that exact action.</p>`,
      key: 'First “who are you?”, then “are you allowed?”',
      scene: () => svg(`
        ${at(14, 96, person({ color: C.sky }), { s: 1.1 })}
        ${flow('M54 130 L 344 130', { color: C.sky, dur: 3, dots: 2, delay: .4 })}
        ${card(66, 78, 104, 100, { title: '', lines: [], d: .2 })}
        ${at(104, 90, lock(), { d: .4 })}
        ${txt(118, 140, 'Who are you?', { size: 11, d: .5 })}${txt(118, 158, 'authentication', { size: 10, color: C.muted, d: .6 })}
        ${card(186, 78, 104, 100, { title: '', lines: [], d: .6 })}
        ${at(227, 92, check(), { d: .8 })}
        ${txt(238, 140, 'Are you allowed?', { size: 11, d: .9 })}${txt(238, 158, 'authorization', { size: 10, color: C.muted, d: 1 })}
        ${at(302, 102, bucket(), { s: 1.1, d: 1.1 })}
        ${txt(324, 172, 'S3', { size: 11, d: 1.2 })}
      `, { label: 'A request passes two checks, authentication then authorization, before reaching S3' }),
    },
    {
      tag: 'Big idea',
      title: 'Users, groups and roles',
      body: `<ul><li><b>[[User|iam-user]]</b>: a login for one person or program, with a long-lasting password or keys.</li>
             <li><b>[[Group|iam-group]]</b>: a set of users. Give the group a permission and everyone in it gets it.</li>
             <li><b>[[Role|iam-role]]</b>: a badge that a person or app puts on for a while. It has no password of its own. It gets the whole next lesson.</li></ul>
             <p>For people, AWS recommends signing in with <b>[[temporary credentials|temporary-credentials]]</b> instead of making everyone an IAM user.</p>`,
      key: 'Group = many users, one set of permissions.',
      scene: () => svg(`
        ${area(14, 26, 206, 130, 'GROUP: DEVELOPERS', { color: C.sky })}
        ${at(30, 66, person({ color: C.sky }), { s: 1.1, d: .3 })}${at(98, 66, person({ color: C.mint }), { s: 1.1, d: .4 })}${at(166, 66, person({ color: C.lilac }), { s: 1.1, d: .5 })}
        ${txt(117, 146, 'three IAM users', { size: 10.5, color: C.muted, d: .7 })}
        ${card(44, 180, 146, 42, { title: 'One policy', lines: ['covers all three'], icon: check(), color: C.mint, d: .9 })}
        ${flow('M117 180 L 117 158', { color: C.mint, dur: .9, dots: 1, delay: 1.2 })}
        ${card(238, 48, 108, 108, { title: '', d: 1 })}
        ${at(262, 62, `<rect x="0" y="8" width="58" height="40" rx="8" fill="${C.coral}"/><rect x="22" y="0" width="14" height="12" rx="4" fill="${C.ink}"/><circle cx="16" cy="26" r="7" fill="#fff"/><rect x="28" y="20" width="22" height="4" rx="2" fill="#fff"/><rect x="28" y="28" width="16" height="4" rx="2" fill="#fff" fill-opacity=".7"/>`, { d: 1.2 })}
        ${txt(292, 134, 'Role', { size: 13, d: 1.3 })}${txt(292, 149, 'a borrowed badge', { size: 9.5, color: C.muted, d: 1.4 })}
      `, { label: 'A Developers group with three users sharing one policy, next to a role shown as a badge' }),
    },
    {
      tag: 'Big idea',
      title: 'A policy is a permission slip',
      body: `<p>A <b>[[policy]]</b> is a short document, written in a format called JSON, that says what’s allowed. The main parts:</p>
             <ul><li><b>Effect</b>: <code>Allow</code> or <code>Deny</code>.</li>
             <li><b>Action</b>: what can be done, like reading a file.</li>
             <li><b>Resource</b>: on which thing.</li></ul>
             <p>This one says: you may <b>read</b> files in the <b>shop-photos</b> bucket. The <code>*</code> means “everything in here”.</p>`,
      key: 'Effect + Action + Resource = one clear rule.',
      scene: () => svg(`
        ${code(18, 34, 324, [['{', '#8E97C9'], ['  "Effect": "Allow",', '#7FE0C7'], ['  "Action": "s3:GetObject",', '#FFD97A'], ['  "Resource": "arn:aws:s3:::shop-photos/*"', '#9DB8FF'], ['}', '#8E97C9']], { size: 10.8 })}
        ${card(14, 162, 106, 56, { title: 'Allow', lines: ['yes or no?'], d: .6 })}
        ${card(127, 162, 106, 56, { title: 'Read a file', lines: ['which action?'], d: .8 })}
        ${card(240, 162, 106, 56, { title: 'shop-photos', lines: ['on what?'], d: 1 })}
      `, { label: 'A policy statement: Effect Allow, Action s3:GetObject, Resource the shop-photos bucket' }),
    },
    {
      tag: 'Try it',
      title: 'Be the gatekeeper',
      body: `<p>Meera wants to <b>delete a photo</b>. Switch the policies on and off and see what IAM decides.</p>
             <ul><li>No policy mentions it? The answer is <b>no</b>.</li>
             <li>An <b>Allow</b> opens the door.</li>
             <li>A <b>Deny</b> always wins, even if another policy says Allow.</li></ul>`,
      key: 'Default is no. Allow opens. Deny beats everything.',
      mount(el) {
        const st = { allow: false, deny: false };
        const paint = widget(el, {
          view: '0 0 360 230', label: 'Meera asks to delete a photo; toggle policies to see the decision',
          controls: `<div class="w-row"><button class="w-pill" data-k="allow">Policy A: Allow delete</button><button class="w-pill" data-k="deny">Policy B: Deny delete</button></div>`,
        }, (sv, ro) => {
          const ok = st.allow && !st.deny;
          sv.innerHTML = `<g transform="translate(14 74) scale(1.2)">${person({ color: C.lilac })}</g>${tx(32, 156, 'Meera')}
            <g transform="translate(66 60)"><rect width="76" height="30" rx="10" fill="#fff" stroke="#D5DCF7"/>${tx(38, 19, 'Delete?', { size: 12 })}</g>
            ${card(152, 14, 124, 44, { title: 'Policy A', lines: [st.allow ? 'Allow: delete' : 'not attached'], icon: st.allow ? check() : '', color: C.mint, fill: st.allow ? C.mint2 : '#fff', anim: '' })}
            ${card(152, 64, 124, 44, { title: 'Policy B', lines: [st.deny ? 'Deny: delete' : 'not attached'], icon: st.deny ? cross() : '', color: C.coral, fill: st.deny ? C.coral2 : '#fff', anim: '' })}
            <rect x="206" y="122" width="16" height="92" rx="4" fill="${ok ? C.mint : C.coral}" ${ok ? 'transform="rotate(-70 214 214)" ' : ''}/>
            <circle cx="214" cy="212" r="10" fill="${C.ink}"/>
            <g transform="translate(296 120) scale(1.2)">${bucket(ok ? C.mint : '#B9C0DC')}</g>${tx(320, 190, 'photos')}
            ${ok ? flow('M60 196 C 120 200, 250 120, 300 150', { color: C.mint, dur: 1.4, dots: 2 }) : flow('M60 190 L 196 180', { color: C.coral, dur: 1.2, dots: 1 })}`;
          ro.innerHTML = ok ? good('✅ Allowed: Policy A says yes, nothing says no')
            : st.deny && st.allow ? bad('⛔ Denied: an explicit Deny beats the Allow')
              : st.deny ? bad('⛔ Denied: Policy B says no')
                : bad('⛔ Denied: nothing allows it, so the answer is no');
          el.querySelectorAll('[data-k]').forEach((b) => b.setAttribute('aria-pressed', String(st[b.dataset.k])));
        });
        el.onclick = (e) => { const b = e.target.closest('[data-k]'); if (b) { st[b.dataset.k] = !st[b.dataset.k]; paint(); } };
      },
    },
    {
      tag: 'Careful',
      title: 'Least privilege: start small',
      body: `<p>It’s tempting to give everyone admin rights “to save time”. But if that login is ever stolen, the thief gets admin rights too.</p>
             <p><b>[[Least privilege|least-privilege]]</b> means giving only what the job needs. A report tool that reads one bucket should be able to do just that: read one bucket.</p>`,
      key: 'Give the smallest key that still does the job.',
      scene: () => svg(`
        ${area(12, 26, 162, 196, 'ADMIN FOR EVERYTHING', { color: C.coral })}
        ${at(30, 60, bucket(), { s: .9, d: .2 })}${at(106, 60, db(), { s: .9, d: .3 })}${at(26, 128, laptop(), { s: .7, d: .4 })}${at(112, 122, lock(), { s: 1.1, d: .5 })}
        ${txt(93, 190, 'Stolen login:', { size: 11, d: .7 })}${txt(93, 206, 'thief gets it all', { size: 11, color: '#B5321E', d: .8 })}
        ${area(186, 26, 162, 196, 'ONLY WHAT’S NEEDED', { color: C.mint })}
        ${at(246, 66, bucket(), { s: 1.1, d: .9 })}${pill(267, 134, 'read only', { bg: C.mint, d: 1 })}
        ${txt(267, 190, 'Stolen login:', { size: 11, d: 1.2 })}${txt(267, 206, 'damage is small', { size: 11, color: '#0B6B54', d: 1.3 })}
      `, { label: 'Admin access exposes everything if stolen; read-only access to one bucket limits the damage' }),
    },
    {
      tag: 'Recap',
      title: 'IAM in four lines',
      body: `<ul><li><b>IAM</b> checks who you are and what you’re allowed to do.</li>
             <li><b>Policies</b> say it in writing: Effect, Action, Resource.</li>
             <li><b>No by default</b>, Allow opens, Deny always wins.</li>
             <li><b>Least privilege</b>: the smallest key that works.</li></ul>
             <p>IAM itself costs nothing to use.</p>`,
      scene: () => svg(`
        ${list([{ title: 'Who are you?', lines: ['sign in'], icon: lock(), color: C.sun }, { title: 'What do policies say?', lines: ['no by default, Deny wins'], icon: check(), color: C.mint }, { title: 'Least privilege', lines: ['only what the job needs'], icon: key(C.lilac), color: C.lilac, is: .68 }], { x: 20, w: 226, y: 40, h: 52 })}
        ${at(262, 80, nimbus({ mood: 'wink' }), { s: 1.05, anim: 'float', d: .9 })}
      `, { label: 'Recap of IAM checks, policies and least privilege' }),
    },
  ],
  quiz: [
    { q: 'A new user has no policies attached at all. What can they do in AWS?', options: ['Everything', 'Read, but not change', 'Nothing until something allows it', 'Only create servers'], answer: 2, why: 'IAM says <b>no by default</b>. An action works only if a [[policy]] allows it.' },
    { q: 'One policy allows deleting files. Another one denies it. What happens?', options: ['Allowed', 'Denied', 'AWS asks the owner', 'The newer policy wins'], answer: 1, why: 'An explicit <b>Deny</b> always beats an Allow.' },
    { q: 'Ten developers need the same permissions. What’s the neat way?', options: ['Share one login', 'Put them in a group and give the group the policy', 'Give all of them the root password', 'Write ten different policies'], answer: 1, why: 'An [[IAM group|iam-group]] gives every user in it the same permissions, and one change updates all of them.' },
    { q: 'What does “least privilege” mean?', options: ['New staff get no access', 'Give only the permissions the job needs', 'Everyone gets admin', 'Only the cheapest services are allowed'], answer: 1, why: 'With [[least privilege|least-privilege]], a stolen or misused login can do much less damage.' },
  ],
  recap: '<b>IAM</b> decides who can do what. The answer is no by default, an Allow opens the door, and a Deny always wins.',
  sources: [
    { label: 'AWS Docs: How IAM works', url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/intro-structure.html' },
    { label: 'AWS Docs: Policies and permissions in IAM', url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html' },
    { label: 'AWS Docs: How requests are allowed or denied', url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic_policy-eval-denyallow.html' },
    { label: 'AWS Docs: Security best practices in IAM', url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html' },
  ],
};
