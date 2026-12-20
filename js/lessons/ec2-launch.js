import { svg, at, C, server, laptop, person, chip, lock, db, bolt, gear, boxPkg, clock, check, warn, flow, pill, txt, bubble, nimbus, ground, panel } from '../art.js';
import { card, list, grid, area, tx, sortGame, code } from '../kit.js';

const disc = `<circle cx="24" cy="24" r="24" fill="${C.lilac}"/><circle cx="24" cy="24" r="16" fill="#fff" fill-opacity=".25"/><circle cx="24" cy="24" r="7" fill="#fff"/><circle cx="24" cy="24" r="2.5" fill="${C.lilac}"/>`;

export default {
  id: 'ec2-launch',
  title: 'EC2: your server in minutes',
  steps: [
    {
      tag: 'Story',
      title: 'Ordering a server like a pizza',
      body: `<p>Buying a real server can take weeks. With <b>[[EC2|ec2]]</b> you pick from a menu and get a [[virtual machine|vm]] in about a minute or two.</p>
             <p>You choose four main things: the <b>recipe</b> (image), the <b>size</b>, the <b>disk</b>, and the <b>door rules</b> (firewall). One running server is called an <b>[[instance]]</b>.</p>`,
      key: 'Image + size + disk + firewall = one EC2 instance.',
      scene: () => svg(`
        ${list([{ title: 'Image', lines: ['Linux or Windows?'], icon: `<g transform="translate(1 1) scale(.5)">${disc}</g>`, color: C.lilac }, { title: 'Size', lines: ['how much CPU, memory'], icon: `<g transform="scale(.72)">${chip()}</g>`, color: C.sky }, { title: 'Disk', lines: ['how many GB'], icon: `<g transform="translate(2 2) scale(.55)">${db()}</g>`, color: C.mint }, { title: 'Firewall', lines: ['who can knock'], icon: lock(), color: C.sun }], { x: 14, y: 18, w: 190, h: 48, gap: 7 })}
        ${flow('M206 130 L 252 130', { color: C.sky, dur: 1, dots: 2, delay: 1 })}
        ${at(258, 70, server(), { s: 1.8, d: 1.1 })}
        ${pill(298, 206, 'running!', { bg: C.mint, d: 1.4 })}
      `, { label: 'A menu of image, size, disk and firewall produces a running server' }),
    },
    {
      tag: 'Big idea',
      title: 'AMI: the recipe for your server',
      body: `<p>An <b>[[AMI]]</b> (Amazon Machine Image) is a ready-made template. It has the [[operating system|os]] and anything already installed on it.</p>
             <p>AWS offers Amazon Linux, Ubuntu, Windows and many more. You can also <b>save your own</b>: set up one server perfectly, make an AMI, then start ten copies exactly like it. An AMI belongs to one [[Region]], but you can copy it to others.</p>`,
      key: 'One AMI, as many identical servers as you like.',
      scene: () => svg(`${ground()}
        ${at(36, 86, disc, { s: 1.5 })}${pill(72, 178, 'AMI', { bg: C.lilac, d: .3 })}
        ${[40, 106, 172].map((y, i) => `${flow(`M112 122 C 160 122, 180 ${y + 18}, 226 ${y + 18}`, { color: C.lilac, dur: 1.4, dots: 1, delay: .4 + i * .2 })}${at(232, y - 18, server({ led: [C.mint, C.sun, C.sky][i] }), { s: .95, d: .7 + i * .25 })}`).join('')}
        ${txt(314, 128, 'identical', { size: 11, color: C.muted, d: 1.5 })}
      `, { label: 'One machine image starts three identical servers' }),
    },
    {
      tag: 'Big idea',
      title: 'Reading a name like m7g.large',
      body: `<p>[[Instance type|instance-type]] names look like secret codes. They’re not:</p>
             <ul><li><b>m</b>: the family. M is the all-rounder.</li>
             <li><b>7</b>: the generation. Higher is newer.</li>
             <li><b>g</b>: an extra detail. Here it means AWS’s own [[Graviton|graviton]] chip.</li>
             <li><b>large</b>: the size. In most families, the next size up doubles the CPU and memory.</li></ul>`,
      key: 'family · generation · extras . size',
      scene: () => svg(`
        ${[['m', C.coral, 'family', 30, 50], ['7', C.sun, 'generation', 88, 50], ['g', C.mint, 'chip', 146, 50], ['large', C.sky, 'size', 218, 114]].map(([t, c, l, x, w], i) => `<g transform="translate(${x} 62)"><g class="pop" style="--d:${.1 + i * .3}s"><rect width="${w}" height="62" rx="16" fill="${c}"/><text x="${w / 2}" y="42" text-anchor="middle" font-size="30" font-weight="800" fill="#fff" font-family="Bricolage Grotesque, sans-serif">${t}</text></g></g>${txt(x + w / 2, 144, l, { size: 11, d: .4 + i * .3 })}`).join('')}
        ${txt(206, 120, '.', { size: 34, head: true })}
        ${[0, 1, 2, 3].map((i) => `<g class="rise" style="--d:${1.5 + i * .15}s"><rect x="${60 + i * 62}" y="${222 - [10, 18, 30, 46][i]}" width="44" height="${[10, 18, 30, 46][i]}" rx="5" fill="${C.sky}" fill-opacity="${.35 + i * .2}"/></g>`).join('')}
        ${['medium', 'large', 'xlarge', '2xlarge'].map((t, i) => txt(82 + i * 62, 238, t, { size: 10, color: C.muted, d: 1.6 })).join('')}
      `, { label: 'The name m7g.large split into family, generation, chip and size, with sizes growing' }),
    },
    {
      tag: 'Big idea',
      title: 'Pick a family for the job',
      body: `<ul><li><b>General purpose</b> (M, T): a balance. Websites and small apps.</li>
             <li><b>Compute optimized</b> (C): strong CPU. Video encoding, number crunching.</li>
             <li><b>Memory optimized</b> (R, X): lots of memory. Big databases and [[caches|cache]].</li>
             <li><b>Storage optimized</b> (I, D): very fast or very large local disks.</li>
             <li><b>Accelerated</b> (P, G): graphics chips (GPUs) for AI and 3D.</li></ul>`,
      key: 'Not sure? Start with general purpose and measure.',
      scene: () => svg(`
        ${grid([{ title: 'General', lines: ['M, T', 'websites'], icon: `<g transform="translate(4 0) scale(.42)">${server()}</g>`, color: C.sky }, { title: 'Compute', lines: ['C', 'heavy maths'], icon: `<g transform="scale(.72)">${chip()}</g>`, color: C.coral }, { title: 'Memory', lines: ['R, X', 'big databases'], icon: `<g transform="translate(2 2) scale(.55)">${db()}</g>`, color: C.lilac }, { title: 'Accelerated', lines: ['P, G', 'AI and 3D'], icon: bolt(), color: C.sun }], { y: 18, h: 82 })}
        ${card(16, 198, 264, 46, { title: 'Storage optimized', lines: ['I, D · fast or huge local disks'], d: .9 })}
      `, { label: 'Five instance families: general, compute, memory, accelerated and storage' }),
    },
    {
      tag: 'Try it',
      title: 'Match the job to the family',
      body: `<p>You’re the cloud engineer. Choose the family that suits each job.</p>`,
      key: 'Ask: what runs out first? CPU, memory, or GPU power?',
      mount: (el) => sortGame(el, {
        prompt: 'Which family?',
        bins: [{ id: 'gen', name: 'General', sub: 'balanced' }, { id: 'cpu', name: 'Compute', sub: 'strong CPU' }, { id: 'mem', name: 'Memory', sub: 'lots of RAM' }, { id: 'gpu', name: 'Accelerated', sub: 'GPUs' }],
        items: [
          ['A small shop’s website', 'gen', 'It needs a bit of everything. General purpose is the sensible start.'],
          ['Training an AI model on images', 'gpu', 'GPUs do thousands of small sums at once, which is what AI training needs.'],
          ['A database that keeps 200 GB of data in memory', 'mem', 'Memory is the limit here, so pick memory optimized.'],
          ['Converting thousands of videos to a new format', 'cpu', 'Encoding is hard work for the CPU.'],
          ['A team’s test server', 'gen', 'Small and mixed work: a T or M instance is plenty.'],
        ],
      }),
    },
    {
      tag: 'Big idea',
      title: 'Stop is not terminate',
      body: `<ul><li><b>Stop</b>: the server is switched off. You don’t pay for running it, and its [[EBS|ebs]] disk is kept, so you <b>still pay for the disk</b>. You can start it again.</li>
             <li><b>Terminate</b>: the server is <b>deleted for good</b>. Its main disk is normally deleted too.</li></ul>
             <p>After a stop and start, an automatic public [[IP address|ip-address]] usually changes.</p>`,
      key: 'Stop = pause. Terminate = gone for good.',
      scene: () => svg(`
        ${at(20, 88, server(), { s: 1.2 })}${pill(46, 184, 'running', { bg: C.mint, d: .2 })}
        ${flow('M80 108 C 130 60, 180 56, 222 62', { color: C.sun, dur: 1.5, dots: 1, delay: .5 })}
        ${flow('M80 140 C 130 190, 180 194, 222 188', { color: C.coral, dur: 1.5, dots: 1, delay: .9 })}
        ${pill(150, 48, 'Stop', { bg: C.ink2, d: .5 })}${pill(150, 206, 'Terminate', { bg: C.coral, d: .9 })}
        ${card(226, 22, 122, 84, { title: 'Stopped', lines: ['no compute charge', 'disk still billed', 'can start again'], d: .7 })}
        ${card(226, 136, 122, 72, { title: 'Terminated', lines: ['deleted', 'no way back'], d: 1.1, fill: C.coral2 })}
      `, { label: 'A running server can be stopped, keeping its disk, or terminated, which deletes it' }),
    },
    {
      tag: 'Fact',
      title: 'Getting in, and setting up',
      body: `<ul><li><b>[[Key pair|key-pair]]</b>: AWS keeps a public key on the server. You keep the private one, like a house key. Don’t lose or share it.</li>
             <li><b>Session Manager</b>: opens a terminal through AWS with your IAM permissions, with no open port needed.</li>
             <li><b>[[User data|user-data]]</b>: a script the server runs by itself on its first start.</li></ul>`,
      key: 'User data sets it up. A key or Session Manager lets you in.',
      scene: () => svg(`
        ${at(18, 46, laptop(), { s: 1.2 })}${flow('M116 78 L 218 100', { color: C.sky, dur: 1.4, dots: 1, delay: .4 })}${at(150, 56, lock(), { d: .5 })}
        ${at(226, 56, server(), { s: 1.6, d: .2 })}
        ${code(16, 138, 196, [['# runs on first start', '#8E97C9'], 'install web-server', 'start web-server'], { size: 10.4, d: .8 })}
        ${flow('M212 172 C 230 172, 240 168, 246 162', { color: C.mint, dur: 1, dots: 1, delay: 1.1 })}
      `, { label: 'A laptop connects securely to a server; a first-start script installs a web server' }),
    },
    {
      tag: 'Recap',
      title: 'You can launch a server',
      body: `<ul><li><b>AMI</b>: the template.</li><li><b>Instance type</b>: family, generation, size.</li><li><b>Stop</b> pauses, <b>terminate</b> deletes.</li><li>When unsure, start small with general purpose and measure.</li></ul>`,
      scene: () => svg(`${ground()}
        ${at(34, 110, disc, { s: 1.2 })}${txt(120, 146, '+', { size: 28, head: true, d: .3 })}
        ${pill(174, 138, 'm7g.large', { bg: C.sky, size: 13, d: .4 })}${txt(232, 146, '=', { size: 28, head: true, d: .6 })}
        ${at(254, 96, server(), { s: 1.4, d: .7 })}${at(140, 24, nimbus(), { s: .95, anim: 'float', d: .9 })}
      `, { label: 'Recap: an image plus an instance type makes a server' }),
    },
  ],
  quiz: [
    { q: 'What is an AMI?', options: ['A kind of bill', 'A template used to start servers', 'A firewall', 'A data center'], answer: 1, why: 'An [[AMI]] holds the operating system and installed software, so every copy starts the same.' },
    { q: 'In “c7g.xlarge”, what does the “c” tell you?', options: ['The country', 'The family: compute optimized', 'The colour', 'The cost'], answer: 1, why: 'C means compute optimized, 7 is the generation, g means a [[Graviton|graviton]] chip, and xlarge is the size.' },
    { q: 'You stop an EC2 instance for the weekend. What do you still pay for?', options: ['Nothing at all', 'Its EBS disk', 'The full server price', 'The electricity'], answer: 1, why: 'Compute charges stop, but the [[EBS|ebs]] disk is still stored for you, so it’s still billed.' },
    { q: 'You want 20 servers set up exactly the same. Best start?', options: ['Set up each by hand', 'Make an AMI and launch 20 from it', 'Buy 20 laptops', 'Terminate them all'], answer: 1, why: 'One image, as many identical copies as you need.' },
  ],
  recap: 'An EC2 server is an <b>AMI</b> (template) plus an <b>instance type</b> (size). Stopping pauses it. Terminating deletes it.',
  sources: [
    { label: 'AWS Docs: Amazon Machine Images (AMIs)', url: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/AMIs.html' },
    { label: 'AWS: EC2 instance types and families', url: 'https://aws.amazon.com/ec2/instance-types/' },
    { label: 'AWS Docs: Instance type naming conventions', url: 'https://docs.aws.amazon.com/ec2/latest/instancetypes/instance-type-names.html' },
    { label: 'AWS Docs: EC2 instance lifecycle and billing', url: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html' },
  ],
};
