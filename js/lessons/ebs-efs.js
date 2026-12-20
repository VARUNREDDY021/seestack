import { svg, at, C, server, bucket, db, bolt, check, cross, warn, coin, flow, pill, txt, nimbus, ground } from '../art.js';
import { card, list, grid, area, tx, sortGame, widget, good, bad, note } from '../kit.js';

const disk = (c = C.sky) => `<rect width="46" height="34" rx="8" fill="${c}"/><circle cx="17" cy="17" r="10" fill="#fff" fill-opacity=".3"/><circle cx="17" cy="17" r="3.5" fill="#fff"/><rect x="33" y="8" width="7" height="4" rx="2" fill="#fff" fill-opacity=".8"/>`;
const folder = (c = C.sun) => `<path d="M0 8 a6 6 0 0 1 6 -6 h14 l6 7 h22 a6 6 0 0 1 6 6 v20 a6 6 0 0 1 -6 6 h-42 a6 6 0 0 1 -6 -6z" fill="${c}"/><rect x="0" y="15" width="54" height="26" rx="6" fill="#fff" fill-opacity=".35"/>`;

export default {
  id: 'ebs-efs',
  title: 'Disks and shared drives',
  steps: [
    {
      tag: 'Story',
      title: 'Three places to keep your stuff',
      body: `<p>Think about where you keep things:</p>
             <ul><li>A <b>warehouse</b>: you ask for a box by its name. That’s [[S3|s3]].</li>
             <li>The <b>hard disk in your laptop</b>: yours alone, and quick. That’s <b>[[EBS|ebs]]</b>.</li>
             <li>A <b>shared office drive</b>: the whole team opens it at once. That’s <b>[[EFS|efs]]</b>.</li></ul>
             <p>AWS has all three because each is good at something different.</p>`,
      key: 'S3 = warehouse. EBS = your disk. EFS = shared drive.',
      scene: () => svg(`
        ${[['S3', 'warehouse', bucket(), 1.1, C.mint], ['EBS', 'your own disk', disk(), 1.1, C.sky], ['EFS', 'shared drive', folder(), 1, C.sun]].map(([t, s, ic, k, c], i) => `<g transform="translate(${12 + i * 114} 48)"><g class="rise" style="--d:${.1 + i * .25}s"><rect width="108" height="150" rx="20" fill="#fff" stroke="#D5DCF7" stroke-width="2"/><rect x="18" y="16" width="72" height="70" rx="18" fill="${c}" fill-opacity=".18"/><g transform="translate(${i === 0 ? 32 : i === 1 ? 29 : 27} 28) scale(${k})">${ic}</g>${tx(54, 112, t, { size: 16, weight: 800 })}${tx(54, 130, s, { size: 11, color: C.muted })}</g></g>`).join('')}
      `, { label: 'S3 as a warehouse, EBS as your own disk and EFS as a shared drive' }),
    },
    {
      tag: 'Big idea',
      title: 'EBS: a disk you plug in',
      body: `<p>An EBS <b>volume</b> is a virtual hard disk for an [[EC2|ec2]] server. The server sees it as a normal drive. This is called <b>[[block storage|block-storage]]</b>.</p>
             <ul><li>It lives <b>separately</b> from the server, so it can survive a stop, and can move to another server.</li>
             <li>It must be in the <b>same [[Availability Zone|az]]</b> as the server.</li>
             <li>Usually one volume belongs to one server at a time.</li></ul>`,
      key: 'Same zone, one server, data stays when the server stops.',
      scene: () => svg(`
        ${area(14, 26, 196, 190, 'AZ a', { color: C.sky })}
        ${at(34, 78, server(), { s: 1.3 })}${flow('M94 120 L 138 120', { color: C.sky, dur: .9, dots: 2, delay: .3 })}${at(140, 102, disk(), { s: 1.1, d: .2 })}
        ${pill(164, 156, 'EBS', { bg: C.sky, d: .4 })}
        ${area(222, 26, 124, 190, 'AZ b', { color: C.muted, d: .5 })}
        ${at(256, 78, server({ led: C.sun }), { s: 1.3, d: .7 })}
        ${at(206, 102, cross(), { s: 1.1, d: 1.1 })}
        ${txt(284, 188, 'can’t plug in', { size: 10.5, color: '#B5321E', d: 1.2 })}${txt(284, 202, 'from another AZ', { size: 10.5, color: '#B5321E', d: 1.2 })}
      `, { label: 'An EBS disk attached to a server in the same zone; a server in another zone cannot attach it' }),
    },
    {
      tag: 'Big idea',
      title: 'Snapshots: a photo of your disk',
      body: `<p>A <b>[[snapshot]]</b> saves your disk as it was at one moment. From it you can make a new disk later, in <b>any AZ</b> of the Region, or copy it to another Region.</p>
             <p>Snapshots are <b>incremental</b>: after the first one, only the changed parts are saved. That keeps them small and quick.</p>`,
      key: 'Snapshot = backup, and a way to move a disk between zones.',
      scene: () => svg(`
        ${at(22, 84, disk(), { s: 1.5 })}${txt(56, 158, 'your disk', { size: 11, d: .2 })}
        ${[['Mon', 5, C.sky], ['Tue', 1, C.sun], ['Wed', 2, C.mint]].map(([t, n, c], i) => `<g transform="translate(${122 + i * 52} 62)"><g class="pop" style="--d:${.4 + i * .35}s"><rect width="44" height="84" rx="10" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/>${Array.from({ length: n }, (_, k) => `<rect x="8" y="${70 - k * 13}" width="28" height="9" rx="3" fill="${c}"/>`).join('')}</g></g>${txt(144 + i * 52, 162, t, { size: 11, d: .5 + i * .35 })}`).join('')}
        ${txt(196, 186, 'only changes after the first', { size: 10.5, color: C.muted, d: 1.5 })}
        ${flow('M278 104 L 300 104', { color: C.mint, dur: .7, dots: 1, delay: 1.6 })}
        ${at(302, 88, disk(C.mint), { s: .95, d: 1.7 })}${txt(324, 140, 'new disk', { size: 10.5, d: 1.8 })}
      `, { label: 'Monday’s snapshot is full, Tuesday and Wednesday hold only changes, and a new disk is made from them' }),
    },
    {
      tag: 'Big idea',
      title: 'EFS: one folder, many servers',
      body: `<p>Say four web servers must see the same uploaded images. With separate disks, each would have different files.</p>
             <p><b>[[EFS|efs]]</b> is a shared folder that many servers, even in <b>different AZs</b>, can open together. It <b>grows and shrinks by itself</b>, so you never choose a size. It’s made for <b>Linux</b>. For Windows, AWS offers a different service called FSx.</p>`,
      key: 'Many Linux servers, one folder, no size to guess.',
      scene: () => svg(`
        ${[0, 1, 2].map((i) => `${area(14 + i * 113, 18, 104, 104, `AZ ${'abc'[i]}`, { color: C.sky, d: i * .15 })}${at(44 + i * 113, 44, server({ led: [C.mint, C.sun, C.coral][i] }), { s: 1.05, d: .2 + i * .15 })}${flow(`M${66 + i * 113} 122 C ${66 + i * 113} 150, 180 140, 180 162`, { color: C.sun, dur: 1.2, dots: 1, delay: .6 + i * .2 })}`).join('')}
        ${at(142, 162, folder(), { s: 1.4, d: .5 })}${pill(180, 238, 'EFS: same files for all', { bg: C.ink, d: .9 })}
      `, { label: 'Servers in three zones all open the same EFS folder' }),
    },
    {
      tag: 'Careful',
      title: 'Instance store: fast but forgetful',
      body: `<p>Some server types include <b>[[instance store|instance-store]]</b>: disks inside the physical machine. They’re extremely fast.</p>
             <p>But they’re temporary, like a whiteboard that gets wiped. <b>Stop</b> or <b>terminate</b> the server and that data is gone. Use it for scratch work and caches, never for your only copy.</p>`,
      key: 'Great for scratch space. Never for your only copy.',
      mount(el) {
        let on = true, lost = false;
        const paint = widget(el, {
          view: '0 0 360 200', label: 'A server with an EBS disk and an instance store; stop and start it',
          controls: '<div class="w-row"><button class="w-pill" data-go></button><button class="w-pill" data-reset>↺ Save new files</button></div>',
        }, (sv, ro) => {
          const files = (x, y, c, gone) => [0, 1, 2].map((i) => `<rect x="${x + i * 22}" y="${y}" width="16" height="20" rx="3" fill="${gone ? 'none' : c}" stroke="${gone ? '#B9C0DC' : c}" stroke-width="1.6" ${gone ? 'stroke-dasharray="3 3"' : ''}/>`).join('');
          sv.innerHTML = `<rect x="14" y="20" width="196" height="166" rx="18" fill="#fff" fill-opacity=".7" stroke="#C9D3F5" stroke-width="1.8"/>${tx(28, 38, 'Physical machine', { size: 10.5, anchor: 'start', color: C.muted })}
            <g transform="translate(32 54) scale(1.5)">${server({ off: !on })}</g>
            <g transform="translate(116 62)"><rect width="84" height="84" rx="12" fill="${C.sun2}"/>${tx(42, 18, 'Instance store', { size: 10.5 })}</g>${files(126, 96, C.sun, lost)}${lost ? tx(158, 136, 'wiped', { size: 11, color: '#B5321E' }) : tx(158, 136, '3 files', { size: 11 })}
            <path d="M210 104 H240" stroke="${C.sky}" stroke-width="3"/>
            <g transform="translate(240 62)"><rect width="104" height="84" rx="12" fill="${C.sky2}"/>${tx(52, 18, 'EBS disk', { size: 10.5 })}</g>${files(260, 96, C.sky, false)}${tx(292, 136, '3 files, safe', { size: 11 })}`;
          ro.innerHTML = on ? (lost ? bad('Server is back, but the scratch files are gone') : good('Running: both disks have their files')) : bad('Stopped: instance store wiped') + good('EBS kept');
          el.querySelector('[data-go]').textContent = on ? '⏻ Stop server' : '▶ Start server';
        });
        el.onclick = (e) => {
          if (e.target.closest('[data-go]')) { on = !on; if (!on) lost = true; paint(); }
          if (e.target.closest('[data-reset]')) { on = true; lost = false; paint(); }
        };
      },
    },
    {
      tag: 'Try it',
      title: 'S3, EBS or EFS?',
      body: `<p>Where would you put each of these?</p>`,
      key: 'Files for the web: S3. One server’s disk: EBS. Shared folder: EFS.',
      mount: (el) => sortGame(el, {
        prompt: 'Best home?',
        bins: [{ id: 's3', name: 'S3', sub: 'fetch by name' }, { id: 'ebs', name: 'EBS', sub: 'one server’s disk' }, { id: 'efs', name: 'EFS', sub: 'shared folder' }],
        items: [
          ['The operating system disk of an EC2 server', 'ebs', 'A server starts from a block disk, which is EBS here.'],
          ['Millions of customer photos shown on a website', 's3', 'Whole files, read over the web, any amount of them.'],
          ['One folder that 10 Linux web servers edit together', 'efs', 'Many servers, one live file system.'],
          ['Old backups kept for seven years', 's3', 'Cheap cold storage classes are ideal.'],
          ['Disk for a database you installed on one server', 'ebs', 'Databases want a quick disk of their own.'],
        ],
      }),
    },
    {
      tag: 'Careful',
      title: 'You pay for the size you asked for',
      body: `<p>S3 and EFS charge for what you <b>store</b>. EBS charges for the size you <b>asked for</b>, full or empty.</p>
             <p>In Mumbai, a 100 GB <b>gp3</b> disk (the everyday SSD type) costs about <b>$9.12 a month</b> at December 2026 prices, even with nothing on it. It’s also easy to delete a server and forget an extra disk that stays behind.</p>`,
      key: 'An empty or forgotten EBS disk still costs money.',
      scene: () => svg(`
        ${[['EBS: 100 GB asked for', C.sky, 190, 'pay for all 100 GB'], ['S3 or EFS: 20 GB stored', C.mint, 58, 'pay for 20 GB']].map(([t, c, w, s], i) => `<g class="rise" style="--d:${.1 + i * .5}s">${tx(30, 48 + i * 92, t, { size: 12.5, anchor: 'start', weight: 800 })}<rect x="30" y="${58 + i * 92}" width="290" height="34" rx="11" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><rect x="30" y="${58 + i * 92}" width="${i ? 58 : 290}" height="34" rx="11" fill="${c}" fill-opacity=".25"/><rect x="30" y="${58 + i * 92}" width="58" height="34" rx="11" fill="${c}"/>${tx(59, 79 + i * 92, '20 GB', { size: 10.5, color: '#fff' })}${i ? '' : tx(200, 79, 'empty, but billed', { size: 11, color: C.ink2 })}${tx(30, 110 + i * 92, s, { size: 11, anchor: 'start', color: C.muted })}</g>`).join('')}
      `, { label: 'EBS bills the full 100 GB requested; S3 and EFS bill the 20 GB stored' }),
    },
    {
      tag: 'Recap',
      title: 'Right box, right place',
      body: `<ul><li><b>EBS</b>: one server’s disk, same AZ, billed by requested size.</li><li><b>Snapshots</b>: backups that can become new disks.</li><li><b>EFS</b>: shared Linux folder across AZs.</li><li><b>Instance store</b>: very fast, temporary.</li></ul>`,
      scene: () => svg(`${ground()}
        ${at(38, 110, disk(), { s: 1.4 })}${at(146, 104, folder(), { s: 1.25, d: .2 })}${at(262, 96, bucket(), { s: 1.3, d: .4 })}
        ${txt(70, 182, 'EBS', { size: 14 })}${txt(180, 182, 'EFS', { size: 14, d: .2 })}${txt(288, 182, 'S3', { size: 14, d: .4 })}
        ${at(142, 24, nimbus({ mood: 'wink' }), { s: .95, anim: 'float', d: .7 })}
      `, { label: 'Recap: EBS, EFS and S3' }),
    },
  ],
  quiz: [
    { q: 'Which storage can ten Linux servers in different AZs open as one shared folder?', options: ['A standard EBS volume', 'EFS', 'Instance store', 'A USB stick'], answer: 1, why: '[[EFS|efs]] is a shared file system. An [[EBS|ebs]] volume sits in one AZ and usually serves one server.' },
    { q: 'You need your EBS disk’s data in another Availability Zone. What do you do?', options: ['Plug it in from there', 'Take a snapshot and make a new volume there', 'Rename the disk', 'It’s impossible'], answer: 1, why: 'A [[snapshot]] can create a new volume in any AZ in the Region.' },
    { q: 'What happens to instance store data when you stop the server?', options: ['It’s kept', 'It’s lost', 'It moves to S3', 'It’s emailed to you'], answer: 1, why: '[[Instance store|instance-store]] is temporary. Keep anything important on EBS, EFS or S3.' },
    { q: 'You made a 500 GB EBS volume but only use 10 GB. What are you billed for?', options: ['10 GB', '500 GB', 'Nothing', 'Only reads'], answer: 1, why: 'EBS bills the size you requested, not the size you use.' },
  ],
  recap: '<b>EBS</b> is one server’s disk, <b>EFS</b> is a folder many servers share, and <b>S3</b> stores files you fetch by name.',
  sources: [
    { label: 'AWS Docs: Amazon EBS volumes', url: 'https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volumes.html' },
    { label: 'AWS Docs: EBS snapshots', url: 'https://docs.aws.amazon.com/ebs/latest/userguide/ebs-snapshots.html' },
    { label: 'AWS Docs: What is Amazon EFS?', url: 'https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html' },
    { label: 'AWS Docs: EC2 instance store', url: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html' },
    { label: 'AWS: EBS pricing (check your Region)', url: 'https://aws.amazon.com/ebs/pricing/' },
  ],
};
