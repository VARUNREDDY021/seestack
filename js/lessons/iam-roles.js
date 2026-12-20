import { svg, at, C, person, server, bucket, office, lock, clock, check, cross, warn, bolt, flow, pill, txt, bubble, nimbus, ground } from '../art.js';
import { card, list, code, area, tx, sortGame, versus } from '../kit.js';

const badge = (c = C.coral) => `<rect x="0" y="10" width="62" height="42" rx="8" fill="${c}"/><rect x="24" y="0" width="14" height="14" rx="4" fill="${C.ink}"/><circle cx="17" cy="31" r="8" fill="#fff"/><rect x="31" y="24" width="23" height="4" rx="2" fill="#fff"/><rect x="31" y="33" width="16" height="4" rx="2" fill="#fff" fill-opacity=".7"/>`;

export default {
  id: 'iam-roles',
  title: 'Roles: the temporary badge',
  steps: [
    {
      tag: 'Story',
      title: 'The visitor badge',
      body: `<p>Visit a big office and the front desk gives you a <b>visitor badge</b>. It opens a few doors, and it stops working at the end of the day. You never get your own key.</p>
             <p>In AWS, that badge is an <b>[[IAM role|iam-role]]</b>.</p>`,
      key: 'A role is a badge you wear for a while, then give back.',
      scene: () => svg(`${ground()}
        ${at(34, 84, office(), { s: 1.6 })}
        ${at(186, 152, person({ color: C.sky }), { s: 1.4, d: .2 })}
        ${at(252, 90, badge(), { s: 1.2, d: .5 })}
        ${flow('M228 170 C 250 170, 270 165, 286 152', { color: C.coral, dur: 1.4, dots: 1, delay: .8 })}
        ${pill(288, 74, 'VISITOR', { bg: C.ink, d: .7 })}
        ${at(276, 172, clock(C.coral), { s: 1.1, d: 1 })}${txt(290, 216, 'expires today', { size: 11, color: C.muted, d: 1.1 })}
      `, { label: 'A visitor at an office receives a badge that expires today' }),
    },
    {
      tag: 'Big idea',
      title: 'No password. Just a timer.',
      body: `<p>A [[user|iam-user]] has long-lasting secrets. A role has <b>none</b>. When someone “assumes” a role, AWS hands out <b>[[temporary credentials|temporary-credentials]]</b> that expire on their own, often after an hour.</p>
             <p>If they leak, the thief is racing a clock. A leaked long-term key keeps working until somebody notices.</p>`,
      key: 'Role credentials expire by themselves.',
      scene: () => svg(`
        ${versus({ title: 'IAM user', color: C.coral, icon: `<g transform="scale(1.35)">${lock()}</g>`, lines: ['Password or keys', 'Last until changed', 'Belongs to one identity'] }, { title: 'IAM role', color: C.mint, icon: `<g transform="translate(2 2) scale(1.4)">${clock(C.mint)}</g>`, lines: ['No password', 'Expires by itself', 'Worn when needed'] }, { y: 26, h: 196 })}
      `, { label: 'A user has long-lasting secrets; a role has none and its credentials expire' }),
    },
    {
      tag: 'Careful',
      title: 'The secret that leaks',
      body: `<p>Say your app runs on a server and needs files from [[S3|s3]]. A beginner’s shortcut is to paste an [[access key|access-key]] into the code.</p>
             <p>Then the code gets shared or pushed to a public website, and the key goes with it. Anyone who finds it can use your account, and you pay the bill.</p>`,
      key: 'Never write keys into code.',
      scene: () => svg(`
        ${code(18, 30, 220, [['// app.js', '#8E97C9'], 'const key =', ['  "AKIA...EXAMPLE"', '#FF9A8A'], 'connect(key)'], { size: 11 })}
        ${at(252, 44, warn(), { s: 1.6, d: .5 })}
        ${flow('M128 124 L 128 176', { color: C.coral, dur: 1, dots: 1, delay: .7 })}
        ${card(40, 178, 176, 44, { title: 'Public code website', lines: ['anyone can read it'], d: .7 })}
        ${at(268, 150, person({ color: C.ink2, hair: C.ink }), { s: 1.3, d: 1 })}
        ${flow('M216 200 L 266 196', { color: C.coral, dur: .9, dots: 1, delay: 1.2 })}
        ${pill(290, 136, 'stranger', { bg: C.coral, d: 1.3 })}
      `, { label: 'An access key pasted into code ends up on a public site where a stranger finds it' }),
    },
    {
      tag: 'Big idea',
      title: 'The better way: give the server a role',
      body: `<p>Attach a role to the [[EC2|ec2]] server instead. The app asks AWS for credentials, gets temporary ones, and AWS keeps replacing them before they run out.</p>
             <p>There is no key in the code, so there is nothing to leak. [[Lambda|lambda]] functions and other services use roles the same way.</p>`,
      key: 'Apps on AWS should use roles, not stored keys.',
      scene: () => svg(`${ground()}
        ${at(40, 90, server(), { s: 1.5 })}
        ${at(94, 76, badge(), { s: .8, d: .5 })}
        ${pill(74, 206, 'your app', { bg: C.ink, d: .3 })}
        ${flow('M150 134 L 258 134', { color: C.mint, dur: 1.4, dots: 2, delay: .9 })}
        ${at(264, 96, bucket(), { s: 1.5, d: .3 })}${pill(294, 190, 'S3', { bg: C.mint, d: .5 })}
        ${bubble(128, 22, ['Here’s a fresh', 'pass every time'], { w: 116, d: 1.1 })}
        ${at(252, 16, nimbus(), { s: .9, anim: 'float', d: .8 })}
      `, { label: 'A server wearing a role badge reads from S3 using temporary passes' }),
    },
    {
      tag: 'Big idea',
      title: 'Two lists on every role',
      body: `<p>Each role carries two separate lists:</p>
             <ul><li><b>Trust policy</b>: <b>who</b> may put on this badge. For example, “the EC2 service” or “our auditor’s account”.</li>
             <li><b>Permissions policy</b>: <b>which doors</b> it opens, like “read the photos bucket”.</li></ul>
             <p>If a role doesn’t work, check both. Beginners often fix one and forget the other.</p>`,
      key: 'Trust = who can wear it. Permissions = what it opens.',
      scene: () => svg(`
        ${at(140, 18, badge(), { s: 1.3 })}
        ${card(14, 112, 160, 84, { title: 'Trust policy', lines: ['WHO can wear it?', '“The EC2 service”'], icon: `<g transform="translate(5 1) scale(.5)">${person({ color: C.sky })}</g>`, color: C.sky, d: .4 })}
        ${card(186, 112, 160, 84, { title: 'Permissions', lines: ['WHAT can it do?', '“Read photos”'], icon: check(), color: C.mint, d: .7 })}
        ${flow('M160 88 L 100 110', { color: C.sky, dur: 1, dots: 1, delay: .8 })}${flow('M202 88 L 262 110', { color: C.mint, dur: 1, dots: 1, delay: 1 })}
      `, { label: 'A role has a trust policy for who can use it and a permissions policy for what it can do' }),
    },
    {
      tag: 'Try it',
      title: 'User, group or role?',
      body: `<p>Pick the best fit for each case. One hint: if it runs <b>inside AWS</b>, the answer is nearly always a role.</p>`,
      key: 'Apps and visitors get roles. Teams get groups.',
      mount: (el) => sortGame(el, {
        prompt: 'What fits best?',
        bins: [{ id: 'user', name: 'User', sub: 'own long-term login' }, { id: 'group', name: 'Group', sub: 'same rights for many users' }, { id: 'role', name: 'Role', sub: 'temporary badge' }],
        items: [
          ['An app on an EC2 server needs to read S3', 'role', 'Attach a role to the server. No keys to store or leak.'],
          ['12 IAM users in the finance team need to see billing', 'group', 'Put them in a Finance group and give the group one policy.'],
          ['An auditor from another company’s AWS account needs a look', 'role', 'They assume a role in your account, for a limited time.'],
          ['An old backup tool outside AWS that only accepts access keys', 'user', 'When a tool can’t use roles, a tightly limited IAM user is the fallback.'],
          ['A Lambda function saves data to DynamoDB', 'role', 'Every Lambda function runs with a role.'],
        ],
      }),
    },
    {
      tag: 'Fact',
      title: 'People can use badges too',
      body: `<p>Staff don’t need an IAM user in every AWS account. With <b>[[IAM Identity Center|identity-center]]</b>, a person signs in once and picks the account and role they need.</p>
             <p>Behind the scenes they also get temporary credentials. When someone leaves the company, you switch off one login.</p>`,
      key: 'One sign-in, several accounts, no long-term keys.',
      scene: () => svg(`
        ${at(24, 96, person({ color: C.lilac }), { s: 1.4 })}
        ${card(92, 100, 112, 64, { title: 'One sign-in', lines: ['IAM Identity', 'Center'], d: .3 })}
        ${flow('M66 132 L 92 132', { color: C.lilac, dur: .8, dots: 1, delay: .4 })}
        ${['Testing account', 'Live account', 'Billing view'].map((t, i) => card(236, 32 + i * 68, 110, 52, { title: t, size: 10.8, lines: [['admin role', 'read-only role', 'finance role'][i]], d: .6 + i * .2 })).join('')}
        ${[58, 126, 194].map((y, i) => flow(`M204 132 C 220 132, 220 ${y}, 236 ${y}`, { color: [C.mint, C.sky, C.sun][i], dur: 1.1, dots: 1, delay: .9 + i * .2 })).join('')}
      `, { label: 'One person signs in once and reaches three accounts with different roles' }),
    },
    {
      tag: 'Recap',
      title: 'Roles, in your pocket',
      body: `<ul><li>A <b>role</b> has permissions but no password.</li>
             <li>Its credentials are <b>temporary</b> and expire on their own.</li>
             <li><b>Trust policy</b>: who. <b>Permissions policy</b>: what.</li>
             <li>Apps on AWS use roles, never keys in code.</li></ul>`,
      scene: () => svg(`${ground()}
        ${at(60, 96, server(), { s: 1.3 })}${at(102, 82, badge(), { s: .8, d: .4 })}
        ${at(200, 60, `<g transform="scale(1.3)">${cross()}</g>`, { d: .7 })}${code(160, 100, 120, [['key = "AKIA…"', '#FF9A8A']], { d: .6 })}
        ${at(262, 152, nimbus({ mood: 'happy' }), { s: .9, anim: 'float', d: .9 })}
      `, { label: 'Recap: servers wear role badges instead of storing keys' }),
    },
  ],
  quiz: [
    { q: 'What makes a role different from a user?', options: ['A role costs extra', 'A role has no long-term password or keys', 'A role can only read', 'A role only works in India'], answer: 1, why: 'Whoever assumes a [[role|iam-role]] gets [[temporary credentials|temporary-credentials]] that expire.' },
    { q: 'Your app on EC2 needs files from S3. What’s the safest way?', options: ['Put an access key in the code', 'Email the key to the server', 'Attach a role to the server', 'Make the bucket public'], answer: 2, why: 'A role gives the server short-lived credentials automatically, so there’s no key to leak.' },
    { q: 'Which part of a role says WHO may use it?', options: ['The trust policy', 'The permissions policy', 'The price list', 'The security group'], answer: 0, why: 'The <b>trust policy</b> lists who can assume the role. The permissions policy says what it can do.' },
    { q: 'Why is a leaked temporary credential less harmful than a leaked access key?', options: ['It is written in code', 'It stops working after a while', 'AWS refunds the cost', 'It has no permissions'], answer: 1, why: 'It can still do harm while it lasts, but it expires. A long-term key works until someone turns it off.' },
  ],
  recap: 'A <b>role</b> is a temporary badge: no password, credentials that expire, and the right way for apps to get permissions.',
  sources: [
    { label: 'AWS Docs: IAM roles', url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html' },
    { label: 'AWS Docs: IAM identities (users, groups, roles)', url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/id.html' },
    { label: 'AWS Docs: Security best practices in IAM', url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html' },
    { label: 'AWS Docs: IAM roles for Amazon EC2', url: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html' },
  ],
};
