import { svg, at, C, server, person, db, bucket, lock, check, cross, warn, clock, flow, pill, txt, nimbus, ground, laptop } from '../art.js';
import { card, list, area, tx, widget, good, bad, note, code, sortGame } from '../kit.js';
import { key, doc, fn, shield } from '../icons.js';

const safe = (c = C.steel) => `<rect width="80" height="76" rx="14" fill="${c}"/><rect x="8" y="8" width="64" height="60" rx="9" fill="${C.steel2}"/><circle cx="40" cy="38" r="18" fill="${C.sun}"/><circle cx="40" cy="38" r="6" fill="${C.ink}"/><path d="M40 20 V56 M22 38 H58" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/><rect x="10" y="76" width="12" height="6" rx="2" fill="${C.ink}"/><rect x="58" y="76" width="12" height="6" rx="2" fill="${C.ink}"/>`;

export default {
  id: 'kms-secrets',
  title: 'KMS and Secrets Manager',
  steps: [
    {
      tag: 'Story',
      title: 'A locked diary',
      body: `<p>A thief steals your diary. If it’s written in plain words, they read everything. If it’s written in a secret code, they only have paper.</p>
             <p>That’s <b>[[encryption]]</b>: turning data into nonsense that only the right <b>key</b> can turn back. Amazon [[S3|s3]] has done this for every new file, automatically and free, since <b>January 2023</b>.</p>
             <p>So the real question becomes: <b>who holds the key?</b></p>`,
      key: 'Stolen data is useless without the key.',
      scene: () => svg(`
        ${card(18, 38, 148, 74, { title: 'Hello Asha!', lines: ['Your PIN is safe'], d: .1 })}${at(80, 124, key(), { s: 1.2, d: .5 })}${flow('M170 76 L 196 76', { color: C.sun, dur: .7, dots: 1, delay: .5 })}
        <g transform="translate(200 38)"><g class="rise" style="--d:.7s"><rect width="146" height="74" rx="14" fill="${C.ink}"/><text x="14" y="32" font-size="13" font-weight="700" fill="#8FE3CC" font-family="ui-monospace, Menlo, monospace">x9#Kq!7$vT2m</text><text x="14" y="52" font-size="13" font-weight="700" fill="#8FE3CC" font-family="ui-monospace, Menlo, monospace">%Lp0&amp;zR8wQ</text></g></g>
        ${txt(92, 30, 'plain', { size: 11.5, color: C.muted, d: .2 })}${txt(273, 30, 'encrypted', { size: 11.5, color: C.muted, d: .8 })}
        ${at(234, 150, person({ color: C.ink2, hair: C.coral }), { s: 1.25, d: 1 })}${pill(226, 138, '???', { bg: C.coral, d: 1.3 })}
      `, { label: 'A plain message becomes unreadable text; a thief cannot understand it' }),
    },
    {
      tag: 'Big idea',
      title: 'KMS: the key that never leaves',
      body: `<p><b>AWS [[KMS|kms]]</b> (Key Management Service) keeps your main keys inside special secure hardware. They <b>never leave it unencrypted</b>. Nobody can copy them onto a USB stick.</p>
             <p>Instead of taking the key, you <b>ask KMS to use it</b>. Each request is checked against a <b>key policy</b> (who may use this key), and recorded in [[CloudTrail|cloudtrail]].</p>`,
      key: 'You don’t get the key. You ask KMS to use it.',
      scene: () => svg(`
        ${at(20, 92, server(), { s: 1.3 })}${at(228, 74, safe(), { s: 1.3, d: .2 })}${at(266, 34, key(), { s: 1.2, d: .5 })}${txt(280, 196, 'KMS', { size: 14, d: .4 })}${txt(48, 196, 'your app', { size: 12, d: .1 })}
        ${flow('M86 118 L 220 118', { color: C.sky, dur: 1.4, dots: 1, delay: .5 })}${flow('M220 146 L 86 146', { color: C.mint, dur: 1.4, dots: 1, delay: 1.2 })}${pill(152, 100, '“unlock this, please”', { bg: C.sky, size: 10, d: .6 })}${pill(152, 166, 'allowed. here you go', { bg: C.mint, size: 10, d: 1.3 })}
        ${pill(150, 222, 'and it’s written down', { bg: C.ink, size: 10, d: 1.7 })}
      `, { label: 'An app asks KMS to unlock data; KMS checks, answers and records it' }),
    },
    {
      tag: 'Big idea',
      title: 'A key inside an envelope',
      body: `<p>KMS isn’t meant for locking huge files itself. So there are <b>two keys</b>:</p>
             <ol><li>A small <b>data key</b> locks your file.</li><li>The big <b>KMS key</b> locks the data key.</li><li>The locked data key is stored next to the file.</li></ol>
             <p>To open the file, you ask KMS to unlock the data key. This is called <b>[[envelope encryption|envelope-encryption]]</b>. Services such as S3 do it for you.</p>`,
      key: 'A small key locks the data. A big key locks the small key.',
      scene: () => svg(`
        ${at(34, 54, doc(), { s: 2.7 })}${txt(69, 148, 'your file', { size: 12, d: .1 })}${at(58, 92, lock(), { s: .95, d: .5 })}
        ${at(146, 74, key(C.mint), { s: 1.9, d: .3 })}${txt(170, 148, 'data key', { size: 12, d: .4 })}${flow('M140 98 L 112 98', { color: C.mint, dur: .7, dots: 1, delay: .5 })}${at(178, 92, lock(), { s: .85, d: 1.1 })}
        ${at(262, 52, safe(), { s: .9, d: .8 })}${txt(298, 148, 'KMS key', { size: 12, d: .9 })}${flow('M256 92 L 212 98', { color: C.sun, dur: .9, dots: 1, delay: 1.1 })}
        <g transform="translate(30 172)"><g class="rise" style="--d:1.4s"><rect width="260" height="44" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/>${tx(130, 27, 'stored: locked file + locked data key', { size: 12 })}</g></g>
      `, { label: 'A data key locks the file and the KMS key locks the data key' }),
    },
    {
      tag: 'Try it',
      title: 'Two locks, two permissions',
      body: `<p>A file in S3 is encrypted with your own KMS key. To read it you need <b>both</b>: permission to open the file <b>and</b> permission to use the key.</p>
             <p>Switch each one on and off.</p>`,
      key: 'File permission alone isn’t enough.',
      mount(el) {
        let f = true, k = false;
        const paint = widget(el, {
          view: '0 0 360 180', label: 'Reading an encrypted file needs two permissions',
          controls: `<div class="w-row"><button class="w-pill" data-a="f">Can open the file</button><button class="w-pill" data-a="k">Can use the key</button></div>`,
        }, (sv, ro) => {
          const ok = f && k;
          sv.innerHTML = `<g transform="translate(14 62) scale(1.35)">${person({ color: C.lilac })}</g>${flow(`M58 98 L ${f ? (k ? 250 : 204) : 102} 98`, { color: ok ? C.mint : C.coral, dur: 1.4, dots: 2 })}
            ${[[112, f, 'file', bucket()], [212, k, 'key', key()]].map(([x, on, t, ic], i) => `<rect x="${x}" y="52" width="30" height="92" rx="10" fill="${on ? C.mint2 : C.coral2}" stroke="${on ? C.mint : C.coral}" stroke-width="2.4"/><g transform="translate(${x + 4} 87)">${on ? check() : cross()}</g><g transform="translate(${x + (i ? 2 : 1)} ${i ? 16 : 10}) scale(${i ? 1 : .7})">${ic}</g>${tx(x + 15, 162, t, { size: 12 })}`).join('')}
            <rect x="262" y="58" width="90" height="80" rx="14" fill="${ok ? '#fff' : C.ink}" stroke="${ok ? C.mint : C.ink}" stroke-width="2.4"/>${ok ? `${tx(307, 92, 'Salary list', { size: 12 })}${tx(307, 112, 'readable ✓', { size: 11, color: '#0B7A60' })}` : `<text x="307" y="94" text-anchor="middle" font-size="13" font-weight="700" fill="#8FE3CC" font-family="ui-monospace, Menlo, monospace">x9#Kq!</text><text x="307" y="114" text-anchor="middle" font-size="13" font-weight="700" fill="#8FE3CC" font-family="ui-monospace, Menlo, monospace">7$vT2m</text>`}`;
          ro.innerHTML = ok ? good('Both allowed: the file opens') : f ? bad('May open the file, but can’t unlock it') : k ? bad('Has the key, but can’t reach the file') : bad('No access at all');
          el.querySelector('[data-a=f]')?.setAttribute('aria-pressed', String(f)); el.querySelector('[data-a=k]')?.setAttribute('aria-pressed', String(k));
        });
        paint();
        el.onclick = (e) => { const a = e.target.closest('[data-a]')?.dataset.a; if (a === 'f') f = !f; else if (a === 'k') k = !k; else return; paint(); };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'Secrets Manager: no passwords in code',
      body: `<p>Your app needs the database password. Written in the code, it will be copied, emailed and one day leaked.</p>
             <p><b>AWS [[Secrets Manager|secrets-manager]]</b> keeps it locked away. The app <b>asks for it when it runs</b>, using its [[role|iam-role]]. It can also change the password regularly by itself, which is called <b>rotation</b>.</p>
             <p><small>$0.40 per secret each month, plus $0.05 per 10,000 requests (December 2026).</small></p>`,
      key: 'The code says where the secret is, never what it is.',
      scene: () => svg(`
        ${code(14, 34, 156, [['// risky', '#FF9A87'], 'password =', ['  "Mango123"', '#FF9A87']], { size: 10.5 })}${at(156, 22, cross(), { d: .5 })}
        ${code(14, 126, 156, [['// better', '#8FE3CC'], 'password =', ['  getSecret("db")', '#8FE3CC']], { size: 10.5, d: .6 })}${at(156, 114, check(), { d: 1 })}
        ${flow('M174 160 L 232 160', { color: C.mint, dur: 1, dots: 1, delay: 1 })}${at(238, 112, safe('#5638C9'), { s: 1.05, d: .9 })}${txt(280, 220, 'Secrets Manager', { size: 11.5, d: 1.1 })}
        ${at(250, 34, clock(C.coral), { s: 1.1, d: 1.4 })}${txt(284, 46, 'changes', { size: 10.5, anchor: 'start', d: 1.5 })}${txt(284, 60, 'by itself', { size: 10.5, anchor: 'start', d: 1.5 })}
      `, { label: 'A password written in code is risky; asking Secrets Manager is better' }),
    },
    {
      tag: 'Try it',
      title: 'Where does it belong?',
      body: `<p>There’s a third place: <b>[[Parameter Store|parameter-store]]</b>, for ordinary settings. Its standard kind has no extra charge.</p>`,
      key: 'Keys in KMS, secrets in Secrets Manager, settings in Parameter Store.',
      mount: (el) => sortGame(el, {
        prompt: 'Where does it go?',
        bins: [{ id: 'kms', name: 'KMS', sub: 'lock data with a key' }, { id: 'sec', name: 'Secrets Manager', sub: 'passwords that change' }, { id: 'par', name: 'Parameter Store', sub: 'plain settings' }],
        items: [
          ['A database password that should change every 30 days', 'sec', 'It can change (rotate) passwords by itself.'],
          ['Encrypt all the disks with a key you control', 'kms', 'You make a customer managed key and say who may use it.'],
          ['“Show 20 products on each page”', 'par', 'Just a setting. Nothing secret about it.'],
          ['The key to a payment company’s service', 'sec', 'If it leaks, others can use it. That’s a secret.'],
          ['See a record of every time a key was used', 'kms', 'CloudTrail records the use of KMS keys.'],
        ],
      }),
    },
    {
      tag: 'Careful',
      title: 'Delete the key, lose the data',
      body: `<p>If a KMS key is deleted, everything locked with it can <b>never</b> be read again. Not by you, and not by AWS.</p>
             <p>So KMS makes you wait <b>7 to 30 days</b> before a key really goes, and you can cancel during that time. Not sure? <b>Disable</b> the key instead.</p>
             <p><small>A key you create costs $1 a month, and the first 20,000 requests each month are free. Keys that AWS manages for its own services have no monthly fee.</small></p>`,
      key: 'Disable first. Delete only when you’re certain.',
      scene: () => svg(`
        ${at(26, 62, key(C.coral), { s: 3 })}${txt(66, 160, 'delete?', { size: 13, color: '#B5321E', d: .2 })}${flow('M116 100 L 150 100', { color: C.coral, dur: .8, dots: 1, delay: .4 })}
        ${at(156, 72, clock(C.coral), { s: 2.2, d: .5 })}${txt(185, 160, '7 to 30 days', { size: 13, d: .6 })}${flow('M220 100 L 250 100', { color: C.coral, dur: .8, dots: 1, delay: .9 })}
        ${at(262, 66, doc('#A5ABD0'), { s: 2.5, d: 1 })}${at(286, 92, cross(), { s: 1.4, d: 1.3 })}${txt(294, 160, 'lost forever', { size: 13, color: '#B5321E', d: 1.2 })}
        ${pill(184, 206, 'you can still cancel while you wait', { bg: C.mint, d: 1.6 })}
      `, { label: 'Deleting a key has a waiting time, after which the data is lost forever' }),
    },
    {
      tag: 'Recap',
      title: 'Locks and keys',
      body: `<ul><li><b>Encryption</b> makes stolen data useless.</li><li><b>KMS</b> keeps keys in secure hardware and records their use.</li><li><b>Secrets Manager</b> keeps passwords out of your code.</li><li>Never delete a key you might need.</li></ul>`,
      scene: () => svg(`${ground()}${at(46, 90, safe(), { s: 1.4 })}${at(190, 106, key(), { s: 2.4, d: .3 })}${at(262, 102, lock(), { s: 2.4, d: .5 })}${at(150, 22, nimbus({ mood: 'wink' }), { s: 1.05, anim: 'float', d: .8 })}`, { label: 'Recap: a safe, a key and a lock' }),
    },
  ],
  quiz: [
    { q: 'How do you use a KMS key?', options: ['Download it to your laptop', 'Ask KMS to use it for you', 'Print it', 'Email it to your team'], answer: 1, why: 'The key never leaves [[KMS|kms]] unencrypted.' },
    { q: 'Asha may open a file in S3 but may not use the KMS key that locked it. Can she read it?', options: ['Yes', 'No, she needs both permissions', 'Only at night', 'Only a half'], answer: 1, why: 'Two locks, two permissions.' },
    { q: 'What’s wrong with keeping the database password in your code?', options: ['The code gets slower', 'Anyone who sees the code has the password', 'Passwords don’t fit in code', 'Nothing'], answer: 1, why: 'Keep it in [[Secrets Manager|secrets-manager]] and ask for it when the app runs.' },
    { q: 'You think a KMS key is no longer needed, but you’re not sure. What’s safest?', options: ['Delete it now', 'Disable it and wait', 'Share it', 'Rename it'], answer: 1, why: 'A disabled key can be switched on again. A deleted one can’t.' },
  ],
  recap: '<b>KMS</b> guards the keys that lock your data. <b>Secrets Manager</b> guards passwords, so they never appear in your code.',
  sources: [
    { label: 'AWS Docs: What is AWS KMS?', url: 'https://docs.aws.amazon.com/kms/latest/developerguide/overview.html' },
    { label: 'AWS Docs: KMS keys', url: 'https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html' },
    { label: 'AWS Docs: Cryptography essentials (envelope encryption)', url: 'https://docs.aws.amazon.com/kms/latest/developerguide/kms-cryptography.html' },
    { label: 'AWS Docs: Deleting keys (7 to 30 days)', url: 'https://docs.aws.amazon.com/kms/latest/developerguide/deleting-keys.html' },
    { label: 'AWS Docs: S3 default encryption FAQ', url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-encryption-faq.html' },
    { label: 'AWS Docs: What is AWS Secrets Manager?', url: 'https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html' },
    { label: 'AWS: KMS pricing', url: 'https://aws.amazon.com/kms/pricing/' },
    { label: 'AWS: Secrets Manager pricing', url: 'https://aws.amazon.com/secrets-manager/pricing/' },
  ],
};
