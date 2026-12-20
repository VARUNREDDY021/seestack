import { svg, at, C, server, laptop, flow, bubble, pill, txt, nimbus, datacenter, ground, panel, lock, check, cross, warn, person, office, bucket, chip } from '../art.js';

/** Responsibility stack: rows coloured by who owns them. */
function stack(x, y, title, rows, d = 0) {
  return `<g transform="translate(${x} ${y})"><g class="rise" style="--d:${d}s">
    <text x="70" y="0" text-anchor="middle" font-size="12" font-weight="800" fill="${C.ink}" font-family="Bricolage Grotesque, sans-serif">${title}</text>
    ${rows.map(([label, you], i) => `<rect x="0" y="${10 + i * 26}" width="140" height="22" rx="8" fill="${you ? C.coral : C.sky}" opacity="${you ? 1 : .9}"/>
      <text x="70" y="${25 + i * 26}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff" font-family="DM Sans, sans-serif">${label}</text>`).join('')}
  </g></g>`;
}

const ITEMS = [
  ['Guarding the data center building', 'aws', 'AWS runs the buildings, guards and cameras.'],
  ['Your users’ passwords and MFA', 'you', 'Who can log in, and how safely, is your call.'],
  ['Replacing broken hard drives', 'aws', 'Physical hardware belongs to AWS.'],
  ['Updating the OS on your EC2 server', 'you', 'On EC2 you manage the operating system, including its updates.'],
  ['Network cables between data centers', 'aws', 'The global network is AWS’s job.'],
  ['Deciding if your files are public', 'you', 'Your data settings are yours to get right.'],
  ['The hypervisor that runs virtual machines', 'aws', 'The virtualization layer is part of the cloud itself.'],
  ['Which people get access to what', 'you', 'You set permissions with IAM.'],
];

export default {
  id: 'shared-responsibility',
  title: 'Who secures what?',
  steps: [
    {
      tag: 'Story',
      title: 'Renting a flat',
      body: `<p>When you rent a flat, the <b>building owner</b> takes care of the gate, the security guard, the walls and the wiring.</p>
             <p>But if <b>you</b> leave your door unlocked or hand your key to a stranger, that’s on you.</p>
             <p>The cloud works the same way. It’s called the <b>[[shared responsibility model|shared-responsibility]]</b>.</p>`,
      key: 'Owner secures the building. You lock your own door.',
      scene: () => svg(`${ground()}
        ${at(40, 70, office({ accent: C.sky }), { s: 1.6 })}
        ${pill(98, 56, 'Building: owner’s job', { bg: C.sky, d: .4 })}
        ${at(196, 150, person({ color: C.coral }), { s: 1.3, d: .5 })}
        ${at(250, 120, lock(), { s: 1.5, d: .8 })}
        ${pill(260, 104, 'Your door: your job', { bg: C.coral, d: .9 })}
      `, { label: 'An apartment building secured by its owner and a tenant locking their own door' }),
    },
    {
      tag: 'Big idea',
      title: 'AWS: security OF the cloud',
      body: `<p>AWS protects everything that <b>runs</b> the cloud:</p>
             <ul><li>Data center buildings, guards and cameras</li>
             <li>Servers, disks and other hardware</li>
             <li>The global network between data centers</li>
             <li>The virtualization software that runs everyone’s virtual machines</li></ul>`,
      key: 'AWS = the buildings, machines and network.',
      scene: () => svg(`${ground()}
        ${at(110, 110, datacenter(), { s: 1.1 })}
        ${pill(180, 92, 'Security OF the cloud', { bg: C.sky, size: 12, d: .3 })}
        ${at(40, 60, lock(), { s: 1.3, d: .5 })}
        ${at(290, 60, lock(), { s: 1.3, d: .6 })}
        ${pill(70, 214, 'Buildings', { bg: C.ink, d: .7 })}
        ${pill(180, 214, 'Hardware', { bg: C.ink, d: .8 })}
        ${pill(270, 214, 'Network', { bg: C.ink, d: .9 })}
      `, { label: 'AWS secures the data center, hardware and network' }),
    },
    {
      tag: 'Big idea',
      title: 'You: security IN the cloud',
      body: `<p>You protect what you <b>put into</b> the cloud and how you set it up:</p>
             <ul><li>Your data, and whether it’s public or private</li>
             <li>Who can log in, with what permissions ([[IAM|iam]])</li>
             <li>Passwords and [[MFA|mfa]]</li>
             <li>Firewall settings and, on your own servers, OS updates</li>
             <li>Turning on [[encryption]] where you need it</li></ul>`,
      key: 'You = your data, your users, your settings.',
      scene: () => svg(`${ground()}
        ${at(132, 70, laptop({ content: `<rect x="16" y="9" width="44" height="6" rx="3" fill="${C.coral}"/><rect x="16" y="19" width="30" height="5" rx="2.5" fill="${C.ink2}" opacity=".4"/><rect x="16" y="27" width="36" height="5" rx="2.5" fill="${C.ink2}" opacity=".4"/>` }), { s: 1.3 })}
        ${pill(180, 52, 'Security IN the cloud', { bg: C.coral, size: 12, d: .3 })}
        ${pill(64, 170, 'Your data', { bg: C.ink, d: .5 })}
        ${pill(150, 190, 'Logins + MFA', { bg: C.ink, d: .6 })}
        ${pill(244, 170, 'Permissions', { bg: C.ink, d: .7 })}
        ${pill(110, 222, 'Settings', { bg: C.ink, d: .8 })}
        ${pill(218, 222, 'Encryption', { bg: C.ink, d: .9 })}
      `, { label: 'You secure your data, logins, permissions, settings and encryption' }),
    },
    {
      tag: 'Big idea',
      title: 'The line moves with the service',
      body: `<p>How much is yours depends on the service you pick.</p>
             <p>With a virtual server like <b>[[EC2|ec2]]</b>, you manage the operating system, its updates and the firewall. With managed services like <b>[[S3|s3]]</b> or <b>[[Lambda|lambda]]</b>, AWS handles more, and you focus on your data, code and access settings.</p>`,
      key: 'More managed service = less for you to secure.',
      scene: () => svg(`
        ${stack(26, 40, 'EC2 (virtual server)', [['Your data', 1], ['Access & IAM', 1], ['Your app', 1], ['Operating system', 1], ['Virtualization', 0], ['Hardware & buildings', 0]], .1)}
        ${stack(194, 40, 'Lambda (managed)', [['Your data', 1], ['Access & IAM', 1], ['Your code', 1], ['Runtime & OS', 0], ['Virtualization', 0], ['Hardware & buildings', 0]], .4)}
        <rect x="70" y="218" width="12" height="12" rx="3" fill="${C.coral}"/>${txt(88, 228, 'You', { size: 11, anchor: 'start', d: .8 })}
        <rect x="140" y="218" width="12" height="12" rx="3" fill="${C.sky}"/>${txt(158, 228, 'AWS', { size: 11, anchor: 'start', d: .8 })}
      `, { label: 'With EC2 you manage the operating system; with Lambda AWS manages it' }),
    },
    {
      tag: 'Try it',
      title: 'AWS or you? Sort it!',
      body: `<p>Tap <b>AWS</b> or <b>You</b> for each job. Get them all right and you understand the shared responsibility model better than many beginners.</p>`,
      key: 'If it’s physical or global, it’s AWS. If it’s your data or settings, it’s you.',
      mount(el) {
        let i = 0, score = 0;
        const timers = [];
        el.innerHTML = `<div class="sort">
          <div class="sort-msg" id="sm">Who is responsible?</div>
          <div class="sort-item" id="si"></div>
          <div class="sort-bins">
            <button class="sort-bin" data-b="aws" style="border-color:${C.sky};background:${C.sky2};color:#2448B8">AWS<small>security OF the cloud</small><span class="list" style="display:flex;flex-wrap:wrap;gap:3px;justify-content:center"></span></button>
            <button class="sort-bin" data-b="you" style="border-color:${C.coral};background:${C.coral2};color:#B5321E">You<small>security IN the cloud</small><span class="list" style="display:flex;flex-wrap:wrap;gap:3px;justify-content:center"></span></button>
          </div></div>`;
        const si = el.querySelector('#si'), sm = el.querySelector('#sm');
        let locked = false;
        const show = () => {
          if (i >= ITEMS.length) {
            si.innerHTML = `${score}/${ITEMS.length} ${score === ITEMS.length ? '🎉 Perfect!' : '👍'}`;
            sm.innerHTML = `<button class="w-pill" id="again">↺ Play again</button>`;
            el.querySelector('#again').onclick = () => { i = 0; score = 0; el.querySelectorAll('.list').forEach((l) => (l.innerHTML = '')); show(); };
            return;
          }
          si.textContent = ITEMS[i][0];
          si.classList.remove('pop'); void si.offsetWidth; si.classList.add('pop');
          locked = false;
        };
        el.querySelectorAll('.sort-bin').forEach((b) => b.addEventListener('click', () => {
          if (locked || i >= ITEMS.length) return;
          locked = true;
          const [label, ans, why] = ITEMS[i];
          const ok = b.dataset.b === ans;
          if (ok) score++;
          sm.innerHTML = `${ok ? '✅' : '❌'} ${ok ? '' : `It’s ${ans === 'aws' ? 'AWS' : 'you'}. `}${why}`;
          el.querySelector(`[data-b="${ans}"] .list`).insertAdjacentHTML('beforeend', `<span class="got">${label.split(' ').slice(0, 3).join(' ')}…</span>`);
          i++;
          timers.push(setTimeout(show, 1100));
        }));
        show();
        return () => timers.forEach(clearTimeout);
      },
    },
    {
      tag: 'Fact',
      title: 'Most mistakes are settings',
      body: `<p>A classic beginner mistake: making a storage bucket full of private files <b>public</b> by accident.</p>
             <p>To help, AWS now blocks public access on new [[S3|s3]] buckets <b>by default</b> (since April 2023). But you can still switch that protection off, so AWS can’t save you from every wrong setting. That part is yours.</p>`,
      key: 'AWS gives safe defaults. Changing them is your responsibility.',
      scene: () => svg(`${ground()}
        ${at(60, 110, bucket(), { s: 1.6 })}
        ${at(78, 70, lock(), { s: 1.2, d: .4 })}
        ${pill(92, 58, 'Private by default', { bg: C.mint, d: .5 })}
        ${flow('M140 150 L 210 150', { color: C.coral, dur: 1.2, dots: 1, delay: .7 })}
        ${at(220, 110, bucket(C.coral), { s: 1.6, d: .8 })}
        ${at(234, 64, warn(), { s: 1.3, d: 1 })}
        ${pill(254, 52, 'Made public by mistake', { bg: C.coral, d: 1.1 })}
      `, { label: 'A private storage bucket changed to public by mistake' }),
    },
    {
      tag: 'Careful',
      title: 'Your account safety checklist',
      body: `<ul><li><b>Turn on [[MFA|mfa]] for the [[root user|root-user]]</b>, the all-powerful login made with your account.</li>
             <li><b>Don’t use root for daily work.</b> Create separate identities with [[IAM|iam]] that have only the permissions they need.</li>
             <li><b>Set a [[budget alarm|budget]]</b>, so a hacked or forgotten resource can’t silently run up a bill.</li>
             <li><b>Never put [[access keys|access-key]] in code or public repos.</b></li></ul>`,
      key: 'MFA on root, root locked away, budget on, keys secret.',
      scene: () => svg(`
        ${['MFA on root user', 'Root not for daily use', 'Budget alarm set', 'No keys in code'].map((t, i) => `
          <g transform="translate(40 ${30 + i * 46})"><g class="rise" style="--d:${.15 + i * .25}s">
            <rect width="230" height="38" rx="12" fill="#fff" stroke="#D5DCF7" stroke-width="2"/>
            <g transform="translate(10 8)">${check()}</g>
            <text x="44" y="24" font-size="13" font-weight="700" fill="${C.ink}" font-family="DM Sans, sans-serif">${t}</text>
          </g></g>`).join('')}
        ${at(276, 90, nimbus({ mood: 'wink' }), { s: .9, anim: 'float', d: 1.2 })}
      `, { label: 'Checklist: MFA on root, avoid root daily, budget alarm, no keys in code' }),
    },
    {
      tag: 'Recap',
      title: 'Shared, not handed over',
      body: `<ul><li><b>AWS</b> secures the cloud itself: buildings, hardware, network, virtualization.</li>
             <li><b>You</b> secure what’s in it: data, users, permissions, settings.</li>
             <li>The more managed the service, the less you handle, but your data and access are always yours.</li></ul>`,
      scene: () => svg(`${ground()}
        ${at(36, 100, datacenter(), { s: .8 })}
        ${pill(88, 88, 'AWS', { bg: C.sky, d: .3 })}
        ${at(210, 100, laptop(), { s: 1.1, d: .3 })}
        ${pill(252, 88, 'You', { bg: C.coral, d: .5 })}
        ${txt(180, 150, '+', { size: 30, head: true, d: .6 })}
        ${at(142, 20, nimbus(), { s: .8, anim: 'float', d: .7 })}
      `, { label: 'Recap: AWS and you share security' }),
    },
  ],
  quiz: [
    { q: 'Who replaces a failed hard drive inside an AWS data center?', options: ['You', 'AWS', 'Your internet provider', 'Nobody'], answer: 1, why: 'Physical hardware is part of security <b>of</b> the cloud, which is AWS’s job.' },
    { q: 'Your S3 bucket was set to public and private photos leaked. Whose responsibility was that setting?', options: ['AWS', 'Yours', 'Google’s', 'The photographer’s'], answer: 1, why: 'Data and access settings are security <b>in</b> the cloud: yours.' },
    { q: 'On an EC2 virtual server, who installs operating system updates?', options: ['You', 'AWS', 'Nobody needs to', 'The hardware does it'], answer: 0, why: 'With [[EC2|ec2]] you manage the OS. With managed services like [[Lambda|lambda]], AWS does.' },
    { q: 'What should you do with the root user?', options: ['Use it every day', 'Share it with your team', 'Protect it with MFA and avoid daily use', 'Delete MFA to make login easier'], answer: 2, why: 'The [[root user|root-user]] can do anything. Lock it down with [[MFA|mfa]] and use IAM identities day to day.' },
  ],
  recap: 'AWS handles security <b>of</b> the cloud (buildings, hardware, network). You handle security <b>in</b> the cloud (data, users, settings).',
  sources: [
    { label: 'AWS: Shared Responsibility Model', url: 'https://aws.amazon.com/compliance/shared-responsibility-model/' },
    { label: 'AWS Well-Architected, Security Pillar: Shared responsibility', url: 'https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/shared-responsibility.html' },
    { label: 'AWS Docs: Root user best practices', url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-best-practices.html' },
    { label: 'AWS News Blog: S3 Block Public Access on by default for new buckets (2023)', url: 'https://aws.amazon.com/blogs/aws/heads-up-amazon-s3-security-changes-are-coming-in-april-of-2023/' },
  ],
};
