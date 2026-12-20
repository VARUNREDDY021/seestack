import { svg, at, C, server, person, bucket, db, check, cross, warn, clock, coin, gear, flow, pill, txt, nimbus, ground, laptop } from '../art.js';
import { card, list, grid, area, tx, widget, good, bad, note, sortGame } from '../kit.js';
import { bot, shield, eye, doc, key, mail, fn, crate, mega } from '../icons.js';

const cam = (c = C.ink2) => `<path d="M2 4 h8 v18 h-8z" fill="#A5ABD0"/><path d="M10 11 h8" stroke="#A5ABD0" stroke-width="4"/><g transform="rotate(14 30 14)"><rect x="16" y="4" width="34" height="19" rx="6" fill="${c}"/><circle cx="43" cy="13.5" r="5.5" fill="${C.sky}"/><circle cx="43" cy="13.5" r="2" fill="#fff"/><circle cx="23" cy="10" r="2" fill="${C.coral}" class="blink"/></g>`;

export default {
  id: 'guardduty',
  title: 'GuardDuty: spotting trouble',
  steps: [
    {
      tag: 'Story',
      title: 'Locks aren’t enough',
      body: `<p>A museum has strong locks. It also has cameras, and a guard who knows what’s <b>normal</b>. Cleaners at 8 am: fine. Someone carrying a painting at 3 am: not fine.</p>
             <p><b>Amazon [[GuardDuty|guardduty]]</b> is that guard for your AWS account. It watches all day and night, and tells you when something looks wrong.</p>`,
      key: 'Locks prevent. GuardDuty notices.',
      scene: () => svg(`
        <rect x="12" y="20" width="336" height="202" rx="18" fill="#20264A"/><path d="M12 190 h336 v14 a18 18 0 0 1 -18 18 h-300 a18 18 0 0 1 -18 -18z" fill="#2E3565"/>
        ${at(22, 30, cam('#7079AE'), { s: 1.3 })}<path d="M80 62 L196 190 H300z" fill="${C.sun}" opacity=".18" class="blink"/>
        ${at(150, 60, `<rect width="58" height="46" rx="4" fill="${C.sun}"/><rect x="6" y="6" width="46" height="34" fill="${C.sky2}"/>`, { d: .2 })}${at(290, 58, `<rect width="44" height="56" rx="4" fill="none" stroke="#5A6196" stroke-width="2.4" stroke-dasharray="5 5"/>`, { d: .3 })}
        ${at(222, 118, person({ color: C.ink, hair: C.ink }), { s: 1.4, d: .6 })}${at(252, 138, `<rect width="36" height="46" rx="4" fill="${C.sun}"/><rect x="5" y="5" width="26" height="36" fill="${C.coral2}"/>`, { d: .7 })}${pill(266, 42, '3 am?!', { bg: C.coral, d: 1 })}
      `, { label: 'A camera spots someone carrying a painting at 3 am' }),
    },
    {
      tag: 'Big idea',
      title: 'What does it look at?',
      body: `<p>Switch it on and GuardDuty begins reading three kinds of records:</p>
             <ul><li><b>[[CloudTrail|cloudtrail]]</b>: who did what in your account</li><li><b>VPC flow logs</b>: which computers talk to each other</li><li><b>DNS logs</b>: which names your servers look up</li></ul>
             <p>You don’t install anything for these, and your servers don’t slow down. It compares what it sees with lists of known bad addresses, and uses machine learning to spot odd behaviour.</p>`,
      key: 'One switch. Nothing to install for the basics.',
      scene: () => svg(`
        ${[['CloudTrail', 'who did what', doc(), C.sky], ['Flow logs', 'who talks to whom', gear(C.mint), C.mint], ['DNS logs', 'names looked up', eye(C.lilac), C.lilac]].map(([t, l, ic, c], i) => `${card(14, 24 + i * 66, 172, 54, { title: t, lines: [l], icon: ic, color: c, d: i * .2 })}${flow(`M190 ${51 + i * 66} C 212 ${51 + i * 66}, 214 117, 234 117`, { color: c, dur: 1.1, dots: 1, delay: .4 + i * .25 })}`).join('')}
        ${at(238, 76, shield(C.coral), { s: 3.1, d: .6 })}${txt(277, 178, 'GuardDuty', { size: 13, d: .8 })}
      `, { label: 'CloudTrail, flow logs and DNS logs feed GuardDuty' }),
    },
    {
      tag: 'Big idea',
      title: 'It reports a “finding”',
      body: `<p>Each warning is called a <b>[[finding]]</b>. It says what happened, where, and how serious: <b>Low, Medium, High or Critical</b>.</p>
             <p>A well-known example: your server starts contacting addresses used for <b>cryptocurrency</b>. It may mean a thief got in and is making money on <b>your</b> bill.</p>`,
      key: 'Read High and Critical findings first.',
      scene: () => svg(`
        <g transform="translate(26 22)"><g class="rise"><rect width="300" height="128" rx="18" fill="#fff" stroke="${C.coral}" stroke-width="2.4"/><rect x="16" y="16" width="62" height="24" rx="12" fill="${C.coral}"/>${tx(47, 32, 'HIGH', { size: 11.5, color: '#fff', weight: 800 })}${tx(90, 33, 'Possible crypto mining', { size: 13.5, anchor: 'start', weight: 800 })}${['Where: server “web-3”', 'What: talks to a mining address', 'Since: 02:14'].map((t, i) => tx(18, 64 + i * 20, t, { size: 11.5, anchor: 'start', color: C.ink2, weight: 600 })).join('')}</g></g>
        ${[['Low', '#C9D3F5', C.ink], ['Medium', C.sun, C.ink], ['High', C.coral, '#fff'], ['Critical', '#B5321E', '#fff']].map(([t, c, f], i) => `<g transform="translate(${26 + i * 68} 172)"><g class="rise" style="--d:${.5 + i * .15}s"><rect width="64" height="34" rx="11" fill="${c}"/>${tx(32, 21, t, { size: 11, color: f })}</g></g>`).join('')}
      `, { label: 'A high severity finding about possible crypto mining, and the four severity levels' }),
    },
    {
      tag: 'Try it',
      title: 'Spot the odd ones',
      body: `<p>Your shop is in Pune. Staff work 9 to 6. Here’s one night of records. Tap the <b>three</b> that look wrong.</p>`,
      key: 'Odd place, odd time, odd action.',
      mount(el) {
        const L = [
          ['09:12', 'Asha signs in from Pune', 0], ['02:14', 'Asha signs in from far away', 1], ['10:30', 'Ravi uploads a photo to S3', 0],
          ['02:16', '40 huge servers started', 1], ['14:05', 'Backup finished', 0], ['02:19', 'CloudTrail switched off', 1],
        ];
        const pick = new Set(); let shown = false;
        const paint = widget(el, {
          view: '0 0 360 210', label: 'Six log lines; three are suspicious',
          controls: `<div class="w-row"><button class="w-pill" data-go>Check my answer</button></div>`,
        }, (sv, ro) => {
          sv.innerHTML = L.map(([t, s, b], i) => { const p = pick.has(i), c = shown ? (b ? C.coral : p ? C.sun : '#DCE2F5') : p ? C.sky : '#DCE2F5'; return `<g data-i="${i}" style="cursor:pointer"><rect x="10" y="${6 + i * 34}" width="340" height="30" rx="10" fill="${p ? (shown && b ? C.coral2 : shown ? C.sun2 : C.sky2) : '#fff'}" stroke="${c}" stroke-width="2"/><text x="24" y="${26 + i * 34}" font-size="12" font-weight="700" fill="${C.muted}" font-family="ui-monospace, Menlo, monospace">${t}</text>${tx(74, 26 + i * 34, s, { size: 12.5, anchor: 'start' })}${shown && b ? tx(336, 26 + i * 34, '⚠️', { size: 12, anchor: 'end' }) : ''}</g>`; }).join('');
          const hit = [...pick].filter((i) => L[i][2]).length, ok = hit === 3 && pick.size === 3;
          ro.innerHTML = !shown ? note(`${pick.size} chosen`) : ok ? good('Perfect! It looks like a stolen login') : bad(`You found ${hit} of 3${pick.size > hit ? ', and flagged a normal one' : ''}`);
          const b = el.querySelector('[data-go]'); if (b) b.textContent = shown ? '↺ Try again' : 'Check my answer';
        });
        paint();
        el.onclick = (e) => {
          if (e.target.closest('[data-go]')) { if (shown) pick.clear(); shown = !shown; paint(); return; }
          const g = e.target.closest('[data-i]'); if (g && !shown) { const i = +g.dataset.i; if (pick.has(i)) pick.delete(i); else pick.add(i); paint(); }
        };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'The rest of the security team',
      body: `<ul><li><b>Amazon [[Inspector|inspector]]</b>: finds weak spots <b>before</b> a thief does, such as old software with known holes. It checks EC2, container images and Lambda.</li>
             <li><b>Amazon [[Macie|macie]]</b>: looks in S3 for private data, such as card numbers left in the wrong place.</li>
             <li><b>AWS [[Security Hub|security-hub]]</b>: collects findings from all of them in one place.</li></ul>`,
      key: 'Inspector: weak spots. Macie: private data. Security Hub: one view.',
      scene: () => svg(grid([
        { title: 'GuardDuty', lines: ['someone is', 'misbehaving'], icon: shield(C.coral), color: C.coral }, { title: 'Inspector', lines: ['this software', 'has a hole'], icon: eye(), color: C.sky },
        { title: 'Macie', lines: ['private data', 'is lying here'], icon: doc(C.mint), color: C.mint }, { title: 'Security Hub', lines: ['everything', 'in one place'], icon: gear(C.lilac), color: C.lilac },
      ], { x: 16, y: 26, w: 160, h: 92, gap: 8 }), { label: 'GuardDuty, Inspector, Macie and Security Hub, each with its job' }),
    },
    {
      tag: 'Try it',
      title: 'Who reports this?',
      body: `<p>Match each message with the service that would send it.</p>`,
      mount: (el) => sortGame(el, {
        prompt: 'Who says this?',
        bins: [{ id: 'gd', name: 'GuardDuty', sub: 'odd behaviour' }, { id: 'in', name: 'Inspector', sub: 'weak spots' }, { id: 'ma', name: 'Macie', sub: 'private data' }],
        items: [
          ['“Server web-3 is contacting a known bad address”', 'gd', 'That’s behaviour happening now.'],
          ['“This container image uses software with a known hole”', 'in', 'A weak spot to fix before someone uses it.'],
          ['“A file in S3 seems to hold credit card numbers”', 'ma', 'Macie looks for private data in S3.'],
          ['“Someone is using this login from an unusual place”', 'gd', 'Strange use of a login is a threat sign.'],
          ['“A port on this server can be reached from the internet”', 'in', 'Inspector also reports unintended openings.'],
        ],
      }),
    },
    {
      tag: 'Big idea',
      title: 'A finding nobody reads is useless',
      body: `<p>Connect GuardDuty to [[EventBridge|eventbridge]]. A serious finding can then <b>message your team</b> at once, or run a small function that <b>cuts off the server</b>.</p>
             <p>If a login was stolen:</p><ol><li>Switch off the stolen key or session.</li><li>See in CloudTrail what it did.</li><li>Remove what it created.</li><li>Close the hole it came through.</li></ol>`,
      key: 'Finding → alert → action.',
      scene: () => svg(`
        ${at(14, 84, shield(C.coral), { s: 2.2 })}${txt(42, 162, 'finding', { size: 11.5, d: .1 })}${flow('M74 112 L 112 112', { color: C.coral, dur: .7, dots: 1, delay: .3 })}
        ${at(116, 86, `<rect width="52" height="52" rx="16" fill="${C.pink}"/><path d="M12 16 h28 M12 26 h28 M12 36 h28" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/><circle cx="21" cy="16" r="4.5" fill="#fff"/><circle cx="33" cy="26" r="4.5" fill="#fff"/><circle cx="18" cy="36" r="4.5" fill="#fff"/>`, { d: .3 })}${txt(142, 162, 'EventBridge', { size: 11.5, d: .4 })}
        ${flow('M172 106 C 192 102, 186 62, 206 62', { color: C.sky, dur: .9, dots: 1, delay: .7 })}${flow('M172 118 C 192 122, 186 166, 206 166', { color: C.sun, dur: .9, dots: 1, delay: .9 })}
        ${card(208, 34, 140, 56, { title: 'Tell the team', lines: ['SNS message'], icon: mail(), color: C.sky, d: .8, size: 11.5 })}${card(208, 138, 140, 56, { title: 'Cut it off', lines: ['with Lambda'], icon: fn(), color: C.sun, d: 1, size: 11.5 })}
      `, { label: 'A finding goes through EventBridge to message the team and cut off the server' }),
    },
    {
      tag: 'Recap',
      title: 'The night guard',
      body: `<ul><li><b>GuardDuty</b> watches records for strange behaviour. New accounts can try it free for <b>30 days</b>.</li><li><b>Inspector</b> finds weak spots, <b>Macie</b> finds private data.</li><li><b>Security Hub</b> gathers it all.</li><li>Always connect findings to a person or an action.</li></ul>`,
      scene: () => svg(`${ground()}${at(42, 92, shield(C.coral), { s: 3.6 })}${at(160, 70, cam(), { s: 1.6, d: .3 })}${at(204, 124, nimbus({ mood: 'wink' }), { s: 1.4, anim: 'float', d: .6 })}`, { label: 'Recap: a shield, a camera and Nimbus on guard' }),
    },
  ],
  quiz: [
    { q: 'What does GuardDuty do?', options: ['Blocks all traffic', 'Watches records and reports suspicious behaviour', 'Makes backups', 'Writes code'], answer: 1, why: 'It’s a detector. It reports [[findings|finding]], and you decide what to do.' },
    { q: 'Must you install software on every server for GuardDuty’s basic checks?', options: ['Yes, on every server', 'No, it reads AWS records directly', 'Only on Windows', 'Only at night'], answer: 1, why: 'Its basic sources are CloudTrail, flow logs and DNS logs.' },
    { q: 'Which service finds old software with known holes?', options: ['Macie', 'Inspector', 'CloudFront', 'SQS'], answer: 1, why: '[[Inspector|inspector]] scans servers, container images and functions.' },
    { q: 'At 2 am a login from a strange place starts 40 huge servers. What’s the first thing to do?', options: ['Go back to sleep', 'Switch off the stolen login', 'Buy more servers', 'Change the logo'], answer: 1, why: 'First stop the thief. Then look at what they did and clean up.' },
  ],
  recap: '<b>GuardDuty</b> notices strange behaviour, <b>Inspector</b> finds weak spots, <b>Macie</b> finds exposed private data. Make sure someone acts on it.',
  sources: [
    { label: 'AWS Docs: What is Amazon GuardDuty?', url: 'https://docs.aws.amazon.com/guardduty/latest/ug/what-is-guardduty.html' },
    { label: 'AWS Docs: GuardDuty foundational data sources', url: 'https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_data-sources.html' },
    { label: 'AWS Docs: Severity levels', url: 'https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_findings-severity.html' },
    { label: 'AWS Docs: EC2 finding types (cryptocurrency)', url: 'https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_finding-types-ec2.html' },
    { label: 'AWS Docs: What is Amazon Inspector?', url: 'https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html' },
    { label: 'AWS Docs: What is Amazon Macie?', url: 'https://docs.aws.amazon.com/macie/latest/user/what-is-macie.html' },
    { label: 'AWS Docs: What is AWS Security Hub?', url: 'https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub-v2.html' },
    { label: 'AWS: GuardDuty pricing (30-day trial)', url: 'https://aws.amazon.com/guardduty/pricing/' },
  ],
};
