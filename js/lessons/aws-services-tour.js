import { svg, at, C, server, laptop, phone, flow, bubble, pill, txt, nimbus, datacenter, ground, panel, lock, db, bucket, crowd, globe, gear, chip, clock, bolt, tile, person } from '../art.js';

/** Service card: name + one-line analogy. */
function card(x, y, name, line, color, icon, d = 0) {
  return `<g transform="translate(${x} ${y})"><g class="rise" style="--d:${d}s">
    <rect width="150" height="140" rx="20" fill="#fff" stroke="#D5DCF7" stroke-width="2"/>
    <rect x="12" y="12" width="126" height="64" rx="14" fill="${color}" opacity=".16"/>
    <g transform="translate(75 44)">${icon}</g>
    <text x="75" y="100" text-anchor="middle" font-size="14" font-weight="800" fill="${C.ink}" font-family="Bricolage Grotesque, sans-serif">${name}</text>
    <text x="75" y="120" text-anchor="middle" font-size="10.5" font-weight="700" fill="${C.muted}" font-family="DM Sans, sans-serif">${line}</text>
  </g></g>`;
}
const centered = (inner, w, h, s = 1) => `<g transform="translate(${-w * s / 2} ${-h * s / 2}) scale(${s})">${inner}</g>`;

/** District header pill for the "city" tour. */
const district = (name, color) => pill(180, 22, name, { bg: color, size: 12 });

export default {
  id: 'aws-services-tour',
  title: 'A tour of the core services',
  steps: [
    {
      tag: 'Story',
      title: 'Welcome to AWS City',
      body: `<p>Think of AWS as a big city. Each <b>district</b> has shops that do one kind of job: computing, storing, databases, networking, security and monitoring.</p>
             <p>We’ll walk through each district and meet the most famous shop or two. You don’t need to memorise them. Just get a feel for what exists.</p>`,
      key: 'Six districts, a few famous services each.',
      scene: () => {
        const ds = [['Compute', C.sky], ['Storage', C.mint], ['Databases', C.lilac], ['Networking', C.coral], ['Security', C.sun], ['Monitoring', C.pink]];
        return svg(`${ground()}
          ${ds.map(([n, c], i) => {
            const x = 30 + (i % 3) * 106, y = 46 + Math.floor(i / 3) * 84;
            return `<g transform="translate(${x} ${y})"><g class="pop" style="--d:${i * .12}s">
              <rect width="88" height="64" rx="12" fill="${c}" opacity=".2"/>
              <rect x="10" y="14" width="20" height="40" rx="4" fill="${c}"/><rect x="34" y="6" width="20" height="48" rx="4" fill="${c}" opacity=".8"/><rect x="58" y="22" width="20" height="32" rx="4" fill="${c}" opacity=".6"/>
              ${[0, 1, 2].map((k) => `<rect x="${15 + k * 24}" y="${30 + (k % 2) * 6}" width="10" height="5" rx="1.5" fill="#fff" opacity=".8"/>`).join('')}
            </g></g>${pill(x + 44, y + 74, n, { bg: C.ink, size: 10, d: .3 + i * .12 })}`;
          }).join('')}
        `, { label: 'AWS City with six districts: compute, storage, databases, networking, security, monitoring' });
      },
    },
    {
      tag: 'Big idea',
      title: 'Compute: the workers',
      body: `<p><b>[[Amazon EC2|ec2]]</b> rents you virtual servers. You choose how big, which operating system, and keep them running as long as you like. Like renting a whole kitchen.</p>
             <p><b>[[AWS Lambda|lambda]]</b> runs small pieces of code only when something happens, like a photo upload. No servers to manage, and you pay only while it runs. That style is called <b>[[serverless]]</b>. Like hiring a chef just for one dish.</p>`,
      key: 'EC2 = your own virtual server. Lambda = code that runs on demand.',
      scene: () => svg(`
        ${district('Compute district', C.sky)}
        ${card(22, 50, 'EC2', 'Rent a virtual server', C.sky, centered(server(), 44, 62, .8), .1)}
        ${card(188, 50, 'Lambda', 'Run code on demand', C.sun, centered(`<path d="M8 0 h10 l18 44 h-10 l-10 -24 l-10 24 h-10 l15 -32z" fill="${C.sun}" stroke="#E0A21B" stroke-width="1.5"/>`, 36, 44, .85), .3)}
      `, { label: 'EC2, a rented virtual server, and Lambda, code that runs on demand' }),
    },
    {
      tag: 'Big idea',
      title: 'Storage: the warehouses',
      body: `<p><b>[[Amazon S3|s3]]</b> stores files, called <b>objects</b>, inside <b>buckets</b>. Photos, videos, backups, website files: practically unlimited space, reachable over the internet.</p>
             <p><b>[[Amazon EBS|ebs]]</b> is a virtual hard disk you attach to an EC2 server. It’s where that server keeps its operating system and working files.</p>`,
      key: 'S3 = online warehouse for files. EBS = the disk inside your EC2 server.',
      scene: () => svg(`
        ${district('Storage district', C.mint)}
        ${card(22, 50, 'S3', 'Buckets of files', C.mint, centered(bucket(), 40, 50, .85), .1)}
        ${card(188, 50, 'EBS', 'Disk for your EC2', C.lilac, `<g transform="translate(-36 -24)"><g transform="scale(.6)">${server()}</g><rect x="36" y="8" width="38" height="28" rx="6" fill="${C.lilac}"/><circle cx="55" cy="22" r="8" fill="#fff" opacity=".7"/><circle cx="55" cy="22" r="2.5" fill="${C.lilac}"/><path d="M27 22 h9" stroke="${C.ink2}" stroke-width="2.5"/></g>`, .3)}
      `, { label: 'S3 stores files in buckets; EBS is a disk attached to an EC2 server' }),
    },
    {
      tag: 'Big idea',
      title: 'Databases: the record keepers',
      body: `<p><b>[[Amazon RDS|rds]]</b> runs familiar SQL databases such as MySQL and PostgreSQL for you. AWS handles setup, backups and patching. Great for data in neat tables: users, orders, payments.</p>
             <p><b>[[Amazon DynamoDB|dynamodb]]</b> is a NoSQL database built for huge numbers of fast reads and writes, like shopping carts or game scores.</p>`,
      key: 'RDS = managed SQL tables. DynamoDB = fast NoSQL at any scale.',
      scene: () => svg(`
        ${district('Database district', C.lilac)}
        ${card(22, 50, 'RDS', 'Managed SQL tables', C.lilac, `<g transform="translate(-40 -22)">${[0, 1, 2].map((r) => [0, 1, 2].map((c) => `<rect x="${c * 28}" y="${r * 15}" width="25" height="12" rx="2" fill="${r === 0 ? C.lilac : '#fff'}" stroke="${C.lilac}" stroke-width="1.2"/>`).join('')).join('')}</g>`, .1)}
        ${card(188, 50, 'DynamoDB', 'Fast NoSQL at scale', C.sky, centered(db(C.sky), 36, 48, .85) + `<g transform="translate(18 -18)">${bolt()}</g>`, .3)}
      `, { label: 'RDS for SQL tables and DynamoDB for fast NoSQL' }),
    },
    {
      tag: 'Big idea',
      title: 'Networking: the roads',
      body: `<ul><li><b>[[Amazon VPC|vpc]]</b>: your own private, fenced-off network inside AWS where your servers live.</li>
             <li><b>[[Amazon Route 53|route-53]]</b>: AWS’s [[DNS|dns]] service. It turns your domain name into the right address.</li>
             <li><b>[[Amazon CloudFront|cloudfront]]</b>: delivers your files from edge locations near users, so they load fast.</li></ul>`,
      key: 'VPC = private network. Route 53 = DNS. CloudFront = fast delivery.',
      scene: () => svg(`
        ${district('Networking district', C.coral)}
        ${panel(18, 50, 150, 140, { fill: '#fff', stroke: C.coral, dash: true, r: 20, d: .1 })}
        ${txt(93, 72, 'VPC: your private network', { size: 10.5, color: C.ink2, d: .2 })}
        ${at(42, 92, server(), { s: .8, d: .3 })}
        ${at(98, 92, server({ led: C.sun }), { s: .8, d: .4 })}
        ${pill(270, 66, 'Route 53: name → address', { bg: C.ink, size: 10, d: .6 })}
        ${at(232, 98, `<rect width="80" height="30" rx="8" fill="#fff" stroke="#D5DCF7" stroke-width="2"/><text x="40" y="19" text-anchor="middle" font-size="10" font-weight="700" fill="${C.ink}" font-family="monospace">myshop.example</text>`, { d: .7 })}
        ${at(232, 150, phone(), { s: .7, d: .8 })}
        ${at(276, 150, phone(), { s: .7, d: .9 })}
        ${flow('M168 170 C 200 170, 210 172, 232 172', { color: C.coral, dur: 1.2, dots: 2, delay: 1, r: 3.5 })}
        ${pill(258, 214, 'CloudFront: fast delivery', { bg: C.coral, size: 10, d: 1.1 })}
      `, { label: 'A VPC private network, Route 53 turning names into addresses, CloudFront delivering to phones' }),
    },
    {
      tag: 'Big idea',
      title: 'Security: the gatekeeper',
      body: `<p><b>[[AWS IAM|iam]]</b> (Identity and Access Management) decides <b>who</b> can do <b>what</b> in your account.</p>
             <p>You create identities for people and programs and give each only the permissions it needs. For example, the intern can read reports but can’t delete the database.</p>`,
      key: 'IAM = who can do what.',
      scene: () => svg(`
        ${district('Security district', C.sun)}
        ${at(36, 90, person({ color: C.sky }), { s: 1.3, d: .1 })}
        ${pill(56, 176, 'Intern', { bg: C.ink, d: .2 })}
        ${at(166, 80, lock(), { s: 2, d: .3 })}
        ${pill(194, 160, 'IAM', { bg: C.sun, fg: C.ink, size: 13, d: .4 })}
        ${flow('M80 120 L 160 110', { color: C.mint, dur: 1.3, dots: 1, delay: .6 })}
        <g transform="translate(240 70)"><g class="pop" style="--d:.8s"><rect width="96" height="30" rx="10" fill="${C.mint2}"/><text x="48" y="19" text-anchor="middle" font-size="11" font-weight="700" fill="#0B7A60" font-family="DM Sans, sans-serif">✓ Read reports</text></g></g>
        <g transform="translate(240 112)"><g class="pop" style="--d:1s"><rect width="96" height="30" rx="10" fill="${C.coral2}"/><text x="48" y="19" text-anchor="middle" font-size="11" font-weight="700" fill="#B42318" font-family="DM Sans, sans-serif">✗ Delete database</text></g></g>
      `, { label: 'IAM lets an intern read reports but blocks deleting the database' }),
    },
    {
      tag: 'Big idea',
      title: 'Monitoring: the control room',
      body: `<p><b>[[Amazon CloudWatch|cloudwatch]]</b> collects numbers (like CPU use) and logs from your services, draws graphs, and can <b>raise an alarm</b> when something looks wrong.</p>
             <p>For example: “email me if this server’s CPU stays above 80% for 5 minutes.”</p>`,
      key: 'CloudWatch = graphs, logs and alarms.',
      scene: () => svg(`
        ${district('Monitoring district', C.pink)}
        <g transform="translate(30 50)"><g class="pop" style="--d:.1s">
          <rect width="230" height="150" rx="18" fill="#fff" stroke="#D5DCF7" stroke-width="2"/>
          <text x="16" y="24" font-size="11" font-weight="700" fill="${C.muted}" font-family="DM Sans, sans-serif">CPU use</text>
          <line x1="16" y1="58" x2="214" y2="58" stroke="${C.coral}" stroke-dasharray="5 4" stroke-width="1.6"/>
          <text x="214" y="52" text-anchor="end" font-size="9.5" font-weight="700" fill="${C.coral}" font-family="DM Sans, sans-serif">alarm at 80%</text>
          <path d="M16 126 L46 116 L76 120 L106 100 L136 104 L166 72 L196 46 L214 42" fill="none" stroke="${C.sky}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="draw" style="--len:260;--d:.3s"/>
        </g></g>
        <g transform="translate(272 78)"><g class="pop" style="--d:1.4s"><circle cx="28" cy="28" r="28" fill="${C.coral}"/><text x="28" y="36" text-anchor="middle" font-size="24" fill="#fff">🔔</text></g></g>
        ${pill(300, 160, 'Email sent!', { bg: C.ink, d: 1.6 })}
      `, { label: 'A CPU graph crossing the 80% line triggers a CloudWatch alarm' }),
    },
    {
      tag: 'Big idea',
      title: 'Putting it together',
      body: `<p>Here’s a simple web app built from what you just met:</p>
             <ol style="padding-left:20px;color:var(--ink2)"><li>Users type your domain. <b>Route 53</b> finds the address, and <b>CloudFront</b> serves pictures fast.</li>
             <li>Requests reach your app on <b>EC2</b> or <b>Lambda</b>, inside a <b>VPC</b>.</li>
             <li>The app saves data in <b>RDS</b> or <b>DynamoDB</b>, and files in <b>S3</b>.</li>
             <li><b>IAM</b> controls access, and <b>CloudWatch</b> watches it all.</li></ol>`,
      key: 'Real apps combine a few services like Lego.',
      scene: () => svg(`
        ${at(10, 104, `<g transform="scale(.75)">${crowd(3)}</g>`, { d: 0 })}
        ${pill(28, 92, 'Users', { bg: C.ink, size: 10, d: .1 })}
        ${pill(96, 92, 'Route 53', { bg: C.coral, size: 10, d: .3 })}
        ${pill(96, 140, 'CloudFront', { bg: C.coral, size: 10, d: .4 })}
        ${panel(140, 60, 110, 110, { fill: '#F4F7FF', stroke: C.sky, dash: true, r: 16, d: .5 })}
        ${txt(195, 76, 'VPC', { size: 10, color: C.sky, d: .5 })}
        ${pill(195, 102, 'EC2 / Lambda', { bg: C.sky, size: 10, d: .6 })}
        ${pill(195, 146, 'RDS / DynamoDB', { bg: C.lilac, size: 10, d: .8 })}
        ${pill(300, 102, 'S3 files', { bg: C.mint, size: 10, d: .9 })}
        ${flow('M44 116 L 70 104', { color: C.ink2, dur: 1, dots: 1, r: 3 })}
        ${flow('M128 102 L 152 102', { color: C.sky, dur: 1, dots: 1, r: 3, delay: .3 })}
        ${flow('M195 112 L 195 136', { color: C.lilac, dur: 1, dots: 1, r: 3, delay: .6 })}
        ${flow('M240 102 L 272 102', { color: C.mint, dur: 1, dots: 1, r: 3, delay: .9 })}
        ${pill(120, 206, 'IAM: access', { bg: C.sun, fg: C.ink, size: 10, d: 1.1 })}
        ${pill(230, 206, 'CloudWatch: watching', { bg: C.pink, size: 10, d: 1.2 })}
      `, { label: 'Users → Route 53 and CloudFront → EC2 or Lambda in a VPC → RDS or DynamoDB, with files in S3' }),
    },
    {
      tag: 'Recap',
      title: 'You’ve finished the Beginner level!',
      body: `<ul><li><b>Compute</b>: EC2, Lambda</li><li><b>Storage</b>: S3, EBS</li><li><b>Databases</b>: RDS, DynamoDB</li>
             <li><b>Networking</b>: VPC, Route 53, CloudFront</li><li><b>Security</b>: IAM</li><li><b>Monitoring</b>: CloudWatch</li></ul>
             <p>The <b>Intermediate</b> level goes deep on each of these, one at a time, with hands-on visuals.</p>`,
      scene: () => svg(`${ground()}
        ${at(130, 40, nimbus({ mood: 'wow' }), { s: 1.4, anim: 'float' })}
        ${['EC2', 'Lambda', 'S3', 'EBS', 'RDS', 'DynamoDB', 'VPC', 'Route 53', 'CloudFront', 'IAM', 'CloudWatch'].map((n, i) => {
          const cols = [C.sky, C.sun, C.mint, C.lilac, C.lilac, C.sky, C.coral, C.coral, C.coral, C.sun, C.pink];
          const row = Math.floor(i / 4), col = i % 4;
          return pill(60 + col * 80 + (row === 2 ? 40 : 0), 142 + row * 30, n, { bg: cols[i], fg: cols[i] === C.sun ? C.ink : '#fff', size: 10.5, d: .3 + i * .08 });
        }).join('')}
      `, { label: 'Recap: eleven core AWS services' }),
    },
  ],
  quiz: [
    { q: 'You want to store thousands of user photos. Which service fits best?', options: ['Amazon S3', 'AWS IAM', 'Amazon CloudWatch', 'Amazon Route 53'], answer: 0, why: '[[S3|s3]] stores files (objects) in buckets with practically unlimited space.' },
    { q: 'Which service decides who is allowed to do what in your AWS account?', options: ['EC2', 'IAM', 'DynamoDB', 'CloudFront'], answer: 1, why: '[[IAM|iam]] manages identities and permissions.' },
    { q: 'You want to run a small piece of code every time a photo is uploaded, without managing servers. Which service?', options: ['Amazon EBS', 'AWS Lambda', 'Amazon VPC', 'Amazon RDS'], answer: 1, why: '[[Lambda|lambda]] runs code in response to events, and you pay only while it runs.' },
    { q: 'What does Amazon Route 53 do?', options: ['Stores files', 'Runs SQL databases', 'Turns domain names into addresses (DNS)', 'Draws CPU graphs'], answer: 2, why: '[[Route 53|route-53]] is AWS’s [[DNS|dns]] service.' },
  ],
  recap: 'Core AWS services by job: <b>EC2/Lambda</b> compute, <b>S3/EBS</b> storage, <b>RDS/DynamoDB</b> databases, <b>VPC/Route 53/CloudFront</b> networking, <b>IAM</b> security, <b>CloudWatch</b> monitoring.',
  sources: [
    { label: 'AWS Whitepaper: Overview of Amazon Web Services', url: 'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/introduction.html' },
    { label: 'AWS Docs: What is Amazon EC2?', url: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html' },
    { label: 'AWS Docs: What is Amazon S3?', url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html' },
    { label: 'AWS Docs: What is IAM?', url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html' },
  ],
};
