import { svg, at, C, server, laptop, flow, bubble, pill, txt, nimbus, rack, datacenter, tile, db, bucket, ground, panel, bigCloud, office, coin, lock, warn, clock, chip, check, gear } from '../art.js';

const bar = (y, label, pct, color, d) => `
  ${txt(26, y + 15, label, { size: 12, anchor: 'start', d })}
  <rect x="120" y="${y}" width="200" height="22" rx="11" fill="#fff" stroke="#E2E5F6"/>
  <rect x="120" y="${y}" width="${(pct / 30) * 200}" height="22" rx="11" fill="${color}" class="grow-x" style="--d:${d}s"/>
  ${txt(120 + (pct / 30) * 200 - 8, y + 15, `${pct}%`, { size: 11, color: '#fff', anchor: 'end', d: d + .6 })}`;

export default {
  id: 'meet-aws',
  title: 'Meet AWS',
  steps: [
    {
      tag: 'Story',
      title: 'A shop that learned to run servers',
      body: `<p>Amazon started as an online bookshop. To keep that shop running, it had to get very good at running huge numbers of servers.</p>
             <p>In 2006 it began renting that kind of computing to everyone else, over the internet. That business is <b>[[Amazon Web Services|aws]]</b>, or AWS.</p>`,
      key: 'AWS = Amazon’s cloud, rented out to anyone.',
      scene: () => svg(`${ground()}
        ${at(26, 120, office({ accent: C.sun }), { s: 1.1 })}
        ${pill(66, 104, 'Online shop', { bg: C.ink, d: .3 })}
        ${flow('M118 160 C 160 150, 180 110, 214 100', { color: C.sun, dur: 1.8, delay: .5 })}
        ${at(198, 40, bigCloud(), { s: .95, anim: 'float', d: .4 })}
        ${pill(268, 150, 'Rent it to everyone', { bg: C.sky, d: .9 })}
        ${at(232, 176, laptop(), { s: .7, d: 1.1 })}
      `, { label: 'Amazon’s shop servers growing into a cloud rented to everyone' }),
    },
    {
      tag: 'Fact',
      title: '2006: the first big launches',
      body: `<p>In <b>March 2006</b> AWS launched <b>[[S3|s3]]</b>, a place to store files online.</p>
             <p>In <b>August 2006</b> came a test (beta) version of <b>[[EC2|ec2]]</b>: rent a virtual server by the hour. It became fully available in 2008.</p>
             <p>For the first time, anyone with a credit card could get servers in minutes instead of months.</p>`,
      key: 'Storage (S3) and servers (EC2) came first, in 2006.',
      scene: () => svg(`
        <line x1="30" y1="130" x2="330" y2="130" stroke="#C9D3F5" stroke-width="4" stroke-linecap="round"/>
        <line x1="30" y1="130" x2="330" y2="130" stroke="${C.sky}" stroke-width="4" stroke-linecap="round" class="draw" style="--len:300"/>
        ${[[60, 'Mar 2006', 'S3: storage', C.mint, .2], [180, 'Aug 2006', 'EC2 beta: servers', C.sky, .6], [300, '2008', 'EC2 for everyone', C.lilac, 1]].map(([x, d1, d2, c, d]) => `
          <circle cx="${x}" cy="130" r="9" fill="${c}" stroke="#fff" stroke-width="3" class="pop" style="--d:${d}s"/>
          ${txt(x, 160, d1, { size: 13, d: d + .1, head: true })}
          ${txt(x, 178, d2, { size: 11, color: C.ink2, d: d + .2 })}`).join('')}
        ${at(42, 56, bucket(), { s: .9, d: .3 })}
        ${at(160, 46, server(), { s: .9, d: .7 })}
        ${at(276, 52, `<g opacity=".95">${check()}</g>`, { s: 1.6, d: 1.1 })}
      `, { label: 'Timeline: S3 in March 2006, EC2 beta in August 2006, EC2 fully available in 2008' }),
    },
    {
      tag: 'Big idea',
      title: 'A giant toolbox',
      body: `<p>Today AWS offers <b>over 200 services</b>. Each one is a ready-made building block: servers, storage, databases, AI tools, and much more.</p>
             <p>You don’t need to learn them all. Most projects use a handful, and you’ll meet the most important ones at the end of this chapter.</p>`,
      key: 'Pick the blocks you need, ignore the rest.',
      scene: () => {
        const icons = [
          [`<g transform="translate(-3 -6) scale(.75)">${server()}</g>`, C.sky2],
          [`<g transform="translate(-2 -4) scale(.75)">${bucket()}</g>`, C.mint2],
          [`<g transform="translate(-1 -6) scale(.8)">${db()}</g>`, C.lilac2],
          [`<g transform="translate(-4 -4) scale(.95)">${lock()}</g>`, C.sun2],
          [`<g transform="translate(-5 -5)">${chip()}</g>`, C.coral2],
          [`<g transform="translate(-2 -2) scale(.95)">${gear(C.sky)}</g>`, C.sky2],
          [`<g transform="translate(-1 -1) scale(1.1)">${clock(C.mint)}</g>`, C.mint2],
          [`<g transform="translate(-6 -8) scale(.5)">${nimbus({ mood: 'wink' })}</g>`, C.lilac2],
        ];
        return svg(`
          ${icons.map(([ic, bg], n) => tile(38 + (n % 4) * 74, 34 + Math.floor(n / 4) * 74, ic, { bg, size: 58, d: n * .1 })).join('')}
          ${pill(180, 206, '200+ services', { bg: C.ink, size: 13, d: 1 })}
        `, { label: 'A grid of service icons: servers, storage, databases, security, chips and more' });
      },
    },
    {
      tag: 'Fact',
      title: 'The biggest cloud, but not alone',
      body: `<p>Several companies rent out cloud computing. By one count (<b>Synergy Research, Q3 2026</b>), AWS had the largest share of the market, followed by Microsoft Azure and Google Cloud.</p>
             <p>Different research firms measure differently, so their numbers don’t always match. What they agree on: AWS, Microsoft and Google are the “big three”.</p>`,
      key: 'AWS is the largest cloud provider, Microsoft and Google follow.',
      scene: () => svg(`
        ${txt(180, 34, 'Share of cloud infrastructure services', { size: 12, color: C.muted })}
        ${bar(56, 'AWS', 26, C.sky, .2)}
        ${bar(96, 'Microsoft', 19, C.lilac, .4)}
        ${bar(136, 'Google', 16, C.mint, .6)}
        ${txt(180, 196, 'Q3 2026 · Synergy Research Group', { size: 11, color: C.muted, d: 1.2 })}
        ${txt(180, 214, 'Other trackers report different numbers', { size: 10, color: C.muted, weight: 500, d: 1.3 })}
      `, { label: 'Bar chart: AWS 26%, Microsoft 19%, Google 16% (Synergy Research, Q3 2026)' }),
    },
    {
      tag: 'Big idea',
      title: 'Three ways to talk to AWS',
      body: `<ul><li><b>The [[Management Console|console]]</b>: a website where you click buttons. Best for beginners.</li>
             <li><b>The [[CLI|cli]]</b>: type commands in a terminal. Fast and repeatable.</li>
             <li><b>[[SDKs|sdk]]</b>: code libraries, so your own app can use AWS directly.</li></ul>
             <p>All three do the same thing underneath: they send requests to AWS.</p>`,
      key: 'Click it, type it, or code it.',
      scene: () => svg(`${ground()}
        ${at(14, 130, laptop({ content: `<rect x="14" y="8" width="20" height="4" rx="2" fill="${C.sky}"/><rect x="14" y="16" width="44" height="6" rx="2" fill="#fff"/><rect x="14" y="25" width="30" height="6" rx="2" fill="${C.sun}"/>` }), { s: 1.05 })}
        ${txt(54, 200, 'Console', { size: 12, d: .2 })}
        ${at(132, 130, laptop({ screen: C.ink2, content: `<text x="15" y="18" font-size="6.5" fill="${C.mint}" font-family="monospace">$ aws s3 ls</text><text x="15" y="28" font-size="6.5" fill="#fff" font-family="monospace">photos/</text>` }), { s: 1.05, d: .2 })}
        ${txt(172, 200, 'CLI', { size: 12, d: .4 })}
        ${at(250, 130, laptop({ screen: '#fff', content: `<text x="14" y="16" font-size="6" fill="${C.lilac}" font-family="monospace">s3.upload(</text><text x="18" y="25" font-size="6" fill="${C.coral}" font-family="monospace">"pic.jpg")</text>` }), { s: 1.05, d: .4 })}
        ${txt(290, 200, 'SDK', { size: 12, d: .6 })}
        ${flow('M54 126 C 80 80, 140 60, 172 60', { color: C.sky, dur: 1.6, dots: 1, delay: .6 })}
        ${flow('M172 126 L 172 80', { color: C.mint, dur: 1.2, dots: 1, delay: .8 })}
        ${flow('M290 126 C 264 80, 204 60, 176 60', { color: C.lilac, dur: 1.6, dots: 1, delay: 1 })}
        ${at(136, 22, nimbus(), { s: 1, anim: 'float', d: .5 })}
        ${pill(172, 18, 'AWS', { bg: C.ink, d: .5 })}
      `, { label: 'Console, CLI and SDK all sending requests to AWS' }),
    },
    {
      tag: 'Big idea',
      title: 'Pay as you go',
      body: `<p>There’s no big upfront purchase. AWS measures what you use, like an electricity meter, and bills you for it.</p>
             <p>Turn something off and that part of the bill stops. Leave something running by mistake and it keeps costing money, even while you sleep.</p>`,
      key: 'Running = costing. Switch off what you don’t use.',
      scene: () => svg(`${ground()}
        ${at(46, 110, server(), { s: 1.3 })}
        ${pill(75, 92, 'Running', { bg: C.mint, d: .3 })}
        ${flow('M112 150 L 196 150', { color: C.sun, dur: 1.2, dots: 2, delay: .4 })}
        <g transform="translate(206 92)"><g class="pop" style="--d:.5s">
          <rect width="110" height="104" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="2"/>
          <text x="55" y="26" text-anchor="middle" font-size="11" font-weight="700" fill="${C.muted}" font-family="DM Sans, sans-serif">Meter</text>
          <path d="M20 76 a35 35 0 0 1 70 0" fill="none" stroke="${C.line}" stroke-width="8" stroke-linecap="round"/>
          <path d="M20 76 a35 35 0 0 1 70 0" fill="none" stroke="${C.sun}" stroke-width="8" stroke-linecap="round" class="draw" style="--len:110;--d:.8s"/>
          <g transform="translate(55 76)"><line x1="0" y1="0" x2="0" y2="-28" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" values="-70;50;-70" dur="5s" repeatCount="indefinite"/></line></g>
          <circle cx="55" cy="76" r="5" fill="${C.ink}"/>
        </g></g>
        ${at(230, 38, coin('$'), { anim: 'float', d: .9 })}
        ${at(266, 54, coin('$'), { anim: 'float', d: 1.2 })}
      `, { label: 'A running server feeding a usage meter' }),
    },
    {
      tag: 'Fact',
      title: 'Trying AWS for free',
      body: `<p>New AWS accounts created <b>from 15 July 2025</b> get <b>US$100 in credits</b> when they sign up, and can earn <b>up to US$100 more</b> by finishing beginner activities.</p>
             <p>You pick a <b>Free plan</b> (it ends after 6 months or when credits run out, whichever comes first) or a <b>Paid plan</b>. Accounts made before that date keep the older free tier.</p>`,
      key: 'Up to $200 in credits, free plan up to 6 months. Rules can change, so check the official page.',
      scene: () => svg(`
        ${at(40, 60, coin('$'), { s: 2.4, d: .1 })}
        ${pill(69, 140, '$100 at sign-up', { bg: C.ink, d: .3 })}
        ${txt(144, 106, '+', { size: 30, head: true, d: .4 })}
        ${at(170, 60, coin('$', '#FFD976'), { s: 2.4, d: .5 })}
        ${pill(199, 140, 'up to $100 more', { bg: C.sky, d: .7 })}
        <g transform="translate(262 52)"><g class="pop" style="--d:.9s">
          <rect width="72" height="72" rx="12" fill="#fff" stroke="#D5DCF7" stroke-width="2"/><rect width="72" height="20" rx="10" fill="${C.coral}"/><rect y="10" width="72" height="10" fill="${C.coral}"/>
          <text x="36" y="52" text-anchor="middle" font-size="24" font-weight="800" fill="${C.ink}" font-family="Bricolage Grotesque, sans-serif">6</text>
          <text x="36" y="66" text-anchor="middle" font-size="9" font-weight="700" fill="${C.muted}" font-family="DM Sans, sans-serif">months max</text></g></g>
        ${txt(180, 192, 'Free plan for new accounts (from 15 July 2025)', { size: 11, color: C.muted, d: 1.1 })}
      `, { label: '$100 credits at sign-up plus up to $100 more, free plan up to 6 months' }),
    },
    {
      tag: 'Careful',
      title: 'Two habits from day one',
      body: `<p><b>1. Set a budget alarm.</b> <b>[[AWS Budgets|budget]]</b> can email you when spending goes above an amount you choose, say $5. No surprise bills.</p>
             <p><b>2. Never share your keys.</b> [[access keys|access-key]] are like your account’s password for programs. Never paste them in chats, screenshots, or code you upload to GitHub. Bots scan public code for them within minutes.</p>`,
      key: 'Budget alarm on, keys kept secret.',
      scene: () => svg(`
        <g transform="translate(26 46)"><g class="pop" style="--d:.1s">
          <rect width="150" height="120" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="2"/>
          <text x="16" y="26" font-size="12" font-weight="800" fill="${C.ink}" font-family="Bricolage Grotesque, sans-serif">Budget: $5</text>
          <rect x="16" y="44" width="118" height="14" rx="7" fill="${C.line}"/>
          <rect x="16" y="44" width="100" height="14" rx="7" fill="${C.coral}" class="grow-x" style="--d:.4s"/>
          <text x="16" y="80" font-size="10" font-weight="700" fill="${C.muted}" font-family="DM Sans, sans-serif">You’ve used 85%</text>
          <rect x="16" y="88" width="118" height="20" rx="10" fill="${C.coral2}"/>
          <text x="75" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#B42318" font-family="DM Sans, sans-serif">✉ Alert sent to you</text>
        </g></g>
        ${at(150, 30, warn(), { s: 1.2, d: 1, anim: 'pop' })}
        <g transform="translate(200 56)"><g class="pop" style="--d:.6s">
          <rect width="134" height="100" rx="16" fill="${C.ink}"/>
          <text x="16" y="28" font-size="11" font-weight="700" fill="#9FA6D6" font-family="monospace">ACCESS KEY</text>
          <text x="16" y="50" font-size="12" font-weight="700" fill="#fff" font-family="monospace">AKIA••••••••</text>
          <rect x="16" y="66" width="102" height="20" rx="10" fill="${C.sun}"/>
          <text x="67" y="80" text-anchor="middle" font-size="10" font-weight="800" fill="${C.ink}" font-family="DM Sans, sans-serif">Keep secret</text>
        </g></g>
        ${at(304, 36, lock(), { d: 1.1 })}
        ${at(130, 182, nimbus({ mood: 'worried' }), { s: .8, anim: 'float', d: 1.2 })}
      `, { label: 'A budget alert at 85% and a secret access key' }),
    },
    {
      tag: 'Recap',
      title: 'Hello, AWS!',
      body: `<ul><li>AWS is Amazon’s cloud. It began renting storage (S3) and servers (EC2) in 2006.</li>
             <li>It has 200+ services and is the largest cloud provider.</li>
             <li>You use it through the Console, the CLI or SDKs, and pay for what you use.</li>
             <li>Set a budget alarm and keep your keys secret.</li></ul>
             <p>Next: where in the world AWS actually keeps its servers.</p>`,
      scene: () => svg(`${ground()}
        ${at(122, 30, bigCloud(), { s: .8, anim: 'float' })}
        ${at(40, 150, laptop(), { s: .9, d: .2 })}
        ${flow('M90 150 C 110 110, 120 100, 140 96', { color: C.sky, dur: 1.6, delay: .4 })}
        ${at(262, 140, nimbus({ mood: 'wink' }), { s: .9, anim: 'float', d: .4 })}
        ${bubble(190, 110, ['Let’s build!'], { w: 90, d: .8, tail: 'br' })}
      `, { label: 'Recap: a laptop connected to the AWS cloud' }),
    },
  ],
  quiz: [
    { q: 'Which AWS services launched first, in 2006?', options: ['Lambda and DynamoDB', 'S3 and EC2', 'IAM and VPC', 'RDS and CloudFront'], answer: 1, why: '[[S3|s3]] (storage) launched in March 2006 and [[EC2|ec2]] (servers) arrived as a beta in August 2006.' },
    { q: 'What is the AWS Management Console?', options: ['A games console', 'A website where you manage AWS by clicking', 'A physical server', 'A type of database'], answer: 1, why: 'The [[Console|console]] is the AWS website. The CLI and SDKs do the same jobs with commands and code.' },
    { q: 'You started a server for practice and forgot it. What happens?', options: ['AWS turns it off after an hour', 'Nothing, practice is always free', 'It keeps running and can keep costing money', 'It deletes itself'], answer: 2, why: 'Pay-as-you-go means running things keep costing. A [[budget alarm|budget]] warns you early.' },
    { q: 'Where is it safe to put your AWS access keys?', options: ['In a public GitHub repo', 'In a screenshot for a friend', 'Nowhere public: keep them secret', 'In your Instagram bio'], answer: 2, why: 'Bots scan public places for leaked [[access keys|access-key]]. Anyone who has them can use your account and run up a bill.' },
  ],
  recap: '<b>AWS</b> is Amazon’s cloud: <b>200+ services</b>, rented <b>pay-as-you-go</b> since <b>2006</b>. Set a budget alarm and guard your keys.',
  sources: [
    { label: 'AWS: Our origins', url: 'https://aws.amazon.com/about-aws/our-origins/' },
    { label: 'AWS News Blog: Free Tier update, up to $200 in credits (July 2025)', url: 'https://aws.amazon.com/blogs/aws/aws-free-tier-update-new-customers-can-get-started-and-explore-aws-with-up-to-200-in-credits/' },
    { label: 'Timeline of AWS service launches (AWS dev community)', url: 'https://dev.to/aws/when-did-every-aws-service-launch-3kc7' },
    { label: 'Synergy Research via CRN: cloud market share Q3 2026', url: 'https://www.crnasia.com/news-network/2026/cloud-market-share-q3-google-cloud-gains-as-aws-loses-ground-anthropic-and-spacex-crack-into-top-10' },
  ],
};
