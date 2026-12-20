import { svg, at, C, server, db, bucket, person, office, lock, check, cross, warn, clock, truck, boxPkg, flow, pill, txt, nimbus, ground } from '../art.js';
import { card, list, area, tx, widget, good, bad, note, pills, press, sortGame } from '../kit.js';
import { doc } from '../icons.js';

export default {
  id: 'moving-data',
  title: 'Moving servers and data',
  steps: [
    {
      tag: 'Story',
      title: 'Move the shop while it’s open',
      body: `<p>A busy shop moves across the street. Close for a week? Customers would leave. So the owner secretly fills the new shop, copies every change each evening, and then turns the sign round <b>one quiet night</b>.</p>
             <p>That’s how you move live systems: <b>copy, keep in sync, switch</b>.</p>`,
      key: 'Copy first. Keep copying the changes. Then switch.',
      scene: () => svg(`${ground()}
        ${[[24, 'old shop', 'CLOSED', C.coral, 0], [222, 'new shop', 'OPEN', C.mint, .3]].map(([x, t, s, c, d]) => `${at(x, 82, `<rect y="22" width="114" height="98" rx="6" fill="#fff" stroke="#D5DCF7" stroke-width="2"/>${[0, 1, 2, 3, 4].map((i) => `<path d="M${i * 22.8} 8 h22.8 v18 a11.4 9 0 0 1 -22.8 0z" fill="${i % 2 ? '#fff' : c}" stroke="${c}" stroke-width="1"/>`).join('')}<rect x="22" y="52" width="70" height="26" rx="8" fill="${c}"/>${tx(57, 69, s, { size: 12, color: '#fff', weight: 800 })}<rect x="42" y="86" width="30" height="34" fill="${C.ink2}"/>`, { d })}${txt(x + 57, 224, t, { size: 12, d })}`).join('')}
        ${[0, 1].map((i) => `<g transform="translate(168 ${150 - i * 34})"><g class="rise" style="--d:${.6 + i * .2}s"><g transform="scale(.9)">${boxPkg()}</g></g></g>`).join('')}${flow('M142 96 H 220', { color: C.sun, dur: 1.2, dots: 2, delay: .9 })}
      `, { label: 'The old shop closes and the new shop across the street opens' }),
    },
    {
      tag: 'Big idea',
      title: 'Moving whole servers',
      body: `<p><b>AWS Transform MGN</b> moves servers to [[EC2|ec2]]. (You may know it by its old name, Application Migration Service.)</p>
             <ul><li>A small helper copies the disks to AWS while the server keeps working.</li><li>Every later change is copied too.</li><li>You start a <b>test copy</b> and check it.</li><li>Then comes the <b>[[cutover]]</b>: the final switch. The pause is often only <b>minutes</b>.</li></ul>`,
      key: 'The old server works until the last few minutes.',
      scene: () => svg(`
        ${at(26, 72, server({ led: C.mint }), { s: 1.35 })}${txt(56, 174, 'still working', { size: 11.5, d: .1 })}${flow('M98 108 H 176', { color: C.sky, dur: .9, dots: 4, delay: .3 })}${pill(137, 82, 'every change', { bg: C.sky, size: 10.5, d: .5 })}
        ${at(182, 84, `<rect width="60" height="50" rx="12" fill="${C.sky2}" stroke="${C.sky}" stroke-width="2"/>${[0, 1, 2].map((i) => `<rect x="11" y="${10 + i * 11}" width="38" height="7" rx="3" fill="${C.sky}"/>`).join('')}`, { d: .4 })}${txt(212, 152, 'copy in AWS', { size: 11.5, d: .5 })}
        <path d="M246 100 L278 72 M246 118 L278 150" stroke="#A5ABD0" stroke-width="2.6" stroke-dasharray="5 4" class="fadein" style="--d:.8s"/>${at(284, 34, server({ led: C.sun }), { s: .95, d: .9 })}${txt(306, 24, 'test', { size: 12, d: 1 })}${at(284, 126, server({ led: C.mint }), { s: .95, d: 1.3 })}${txt(306, 206, 'real one', { size: 12, d: 1.4 })}${txt(120, 214, 'copy → test → cutover', { size: 13, weight: 800, d: 1.6 })}
      `, { label: 'Changes are copied to AWS, then a test server and finally the real server start' }),
    },
    {
      tag: 'Big idea',
      title: 'Moving databases',
      body: `<p><b>AWS Database Migration Service</b> (<b>[[DMS|dms]]</b>) copies a [[database]] while people use it:</p>
             <ul><li><b>Full load:</b> copy everything once.</li><li><b>Change data capture ([[CDC|cdc]]):</b> keep sending each new change.</li></ul>
             <p>The two ends can even be different kinds, such as Oracle to PostgreSQL. Then the table designs and code need translating too, and AWS’s <b>schema conversion</b> tools help with that.</p>`,
      key: 'Full load first, then a steady stream of changes.',
      scene: () => svg(`
        ${at(20, 84, db(C.coral), { s: 1.5 })}${txt(48, 172, 'old', { size: 12.5 })}${at(282, 84, db(C.mint), { s: 1.5, d: .2 })}${txt(310, 172, 'new', { size: 12.5, d: .2 })}
        ${at(146, 84, `<rect width="68" height="68" rx="19" fill="${C.ink}"/>${tx(34, 41, 'DMS', { size: 17, color: '#fff', weight: 800 })}`, { d: .3 })}
        ${flow('M84 106 H 142', { color: C.sky, dur: .6, dots: 5, delay: .5, r: 5 })}${flow('M218 106 H 278', { color: C.sky, dur: .6, dots: 5, delay: .7, r: 5 })}${flow('M84 134 H 142', { color: C.sun, dur: 1.6, dots: 1, delay: 1.2 })}${flow('M218 134 H 278', { color: C.sun, dur: 1.6, dots: 1, delay: 1.5 })}
        ${pill(180, 54, '1. everything, once', { bg: C.sky, d: .6 })}${pill(180, 182, '2. then every new change', { bg: C.sun, fg: C.ink, d: 1.3 })}${txt(180, 220, 'people keep using the old one meanwhile', { size: 11, color: C.muted, d: 1.6 })}
      `, { label: 'DMS copies everything from the old database, then sends every new change' }),
    },
    {
      tag: 'Try it',
      title: 'Run the cutover',
      body: `<p>The order of steps matters. Tap the steps in the order you’d do them on the night of the switch.</p>`,
      key: 'Stop writing, let the copy catch up, check, then switch.',
      mount(el) {
        const S = ['Stop new orders', 'Wait for the last changes', 'Check the new copy', 'Send visitors over'], SH = [2, 0, 3, 1];
        const WHY = ['First stop new orders, or the two copies will never match.', 'Some changes are still on their way. Wait for them.', 'Check before you let customers in.', ''];
        let n = 0, msg = '';
        const paint = widget(el, {
          view: '0 0 360 110', label: 'Progress of a cutover', controls: `<div class="w-row">${SH.map((i) => `<button class="w-pill" data-s="${i}">${S[i]}</button>`).join('')}</div><div class="w-row"><button class="w-pill" data-r>↺ Start again</button></div>`,
        }, (sv, ro) => {
          sv.innerHTML = `<g transform="translate(34 18)">${db(n >= 1 ? '#A5ABD0' : C.coral)}</g>${tx(56, 98, n >= 1 ? 'old: no writes' : 'old: in use', { size: 11.5 })}${n < 2 ? flow('M92 46 H 262', { color: C.sun, dur: 1.4, dots: n ? 1 : 3 }) : ''}<g transform="translate(278 18)">${db(n >= 4 ? C.mint : C.sky)}</g>${tx(300, 98, n >= 4 ? 'new: in use' : n >= 3 ? 'new: checked' : n >= 2 ? 'new: complete' : 'new: catching up', { size: 11.5 })}${tx(180, 26, `step ${Math.min(n + 1, 4)} of 4`, { size: 11.5, color: C.muted })}`;
          ro.innerHTML = n === 4 ? good('Perfect cutover! Keep the old system for a while, just in case') : msg ? bad(msg) : n ? good('Right! What’s next?') : note('Tap the first step');
          el.querySelectorAll('[data-s]').forEach((b) => { const ok = +b.dataset.s < n; b.disabled = ok; b.setAttribute('aria-pressed', String(ok)); b.textContent = (ok ? '✓ ' : '') + S[+b.dataset.s]; });
        });
        paint();
        el.onclick = (e) => { const b = e.target.closest('[data-s]'); if (e.target.closest('[data-r]')) { n = 0; msg = ''; } else if (b && !b.disabled && n < 4) { if (+b.dataset.s === n) { n++; msg = ''; } else msg = WHY[n]; } else return; paint(); };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'Moving piles of files',
      body: `<p><b>AWS [[DataSync|datasync]]</b> copies files and objects over the network, from your own storage or even from other clouds. It checks that each file arrived correctly.</p>
             <p>Too much data for your line? With <b>AWS Data Transfer Terminal</b> you book a visit, bring your own disks to a special place and upload there over a very fast connection.</p>
             <p>Some apps must keep their files nearby: <b>Storage Gateway</b> lets them use cloud storage as if it were a local drive.</p>`,
      key: 'Enough time and speed? Use the network. If not, carry the disks.',
      scene: () => svg(`
        ${[['DataSync', 'over the network', C.sky, C.sky2], ['Transfer Terminal', 'bring your own disks', '#C98A00', C.sun2]].map(([t, s, c, f], i) => `<g transform="translate(16 ${22 + i * 102})"><g class="rise" style="--d:${.1 + i * .4}s"><rect width="${i ? 304 : 328}" height="92" rx="19" fill="${f}"/>${tx(112, 28, t, { size: 14, color: i ? '#8A5F00' : '#2448B8', anchor: 'start', weight: 800 })}${tx(112, 45, s, { size: 11.5, anchor: 'start', color: C.ink2 })}</g></g>`).join('')}
        ${at(32, 46, doc(), { s: 1.6, d: .4 })}${flow('M90 88 H 262', { color: C.sky, dur: 1.2, dots: 4, delay: .7 })}${at(280, 44, bucket(), { s: 1, d: .5 })}
        ${at(26, 146, truck(), { s: 1.1, d: .8 })}<path d="M112 188 H246" stroke="#C98A00" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round"/>${at(258, 146, bucket(), { s: 1, d: .9 })}
      `, { label: 'DataSync sends files over the network; Data Transfer Terminal lets you bring disks' }),
    },
    {
      tag: 'Try it',
      title: 'The right tool for the move',
      body: `<p>Match each job with its tool.</p>`,
      mount: (el) => sortGame(el, {
        prompt: 'Which tool?',
        bins: [{ id: 'mgn', name: 'Transform MGN', sub: 'whole servers' }, { id: 'dms', name: 'DMS', sub: 'databases' }, { id: 'sync', name: 'DataSync', sub: 'files' }],
        items: [
          ['40 servers that should run the same way on EC2', 'mgn', 'It copies the disks of each server and keeps them in sync.'],
          ['20 TB of scanned documents on an office file server', 'sync', 'Files over the network: DataSync.'],
          ['An Oracle database that becomes PostgreSQL while in use', 'dms', 'DMS moves the data; schema conversion tools translate the design.'],
          ['New photos must be copied to S3 every night', 'sync', 'It can run on a schedule and copies only what changed.'],
          ['A database where only a few minutes’ pause is allowed', 'dms', 'Full load first, then the steady stream of changes.'],
        ],
      }),
    },
    {
      tag: 'Careful',
      title: 'Old advice, and a way back',
      body: `<p>Many books and videos tell you to order a <b>Snowball</b>, a rugged box of disks that AWS posted to you. AWS has <b>closed it to new customers</b>, so use DataSync or Data Transfer Terminal.</p>
             <p>And never move without a <b>way back</b>: test early (AWS advises at least two weeks before), write down how to return, and don’t switch off the old system on day one.</p>`,
      key: 'Cloud advice ages. Check the official page’s date.',
      scene: () => svg(`
        ${at(34, 54, `<rect width="112" height="84" rx="14" fill="#A5ABD0"/><rect x="11" y="11" width="90" height="62" rx="9" fill="${C.steel}"/>${tx(56, 47, 'Snowball', { size: 14, weight: 800, color: '#fff' })}`)}${at(126, 42, cross(), { s: 1.4, d: .4 })}${txt(90, 162, 'closed to new', { size: 12, color: '#B5321E', d: .6 })}${txt(90, 178, 'customers', { size: 12, color: '#B5321E', d: .6 })}
        ${card(186, 44, 154, 46, { title: 'Test early', lines: ['two weeks before'], icon: check(), color: C.mint, d: .6, size: 12 })}${card(186, 98, 154, 46, { title: 'A way back', lines: ['written down'], icon: check(), color: C.mint, d: .85, size: 12 })}${card(186, 152, 154, 46, { title: 'Keep the old one', lines: ['for a while'], icon: check(), color: C.mint, d: 1.1, size: 12 })}
      `, { label: 'Snowball is closed to new customers; test early, plan a way back and keep the old system' }),
    },
    {
      tag: 'Recap',
      title: 'Copy, sync, switch',
      body: `<ul><li><b>Transform MGN</b> moves servers, <b>DMS</b> databases, <b>DataSync</b> files.</li><li>Copy while people keep working.</li><li><b>Cutover</b>: stop writes, catch up, check, switch.</li><li>Always have a tested way back.</li></ul>`,
      scene: () => svg(`${ground()}${at(34, 96, office({ accent: '#A5ABD0' }), { s: 1.2 })}${at(272, 112, server(), { s: 1.3, d: .3 })}${[0, 1, 2].map((i) => flow(`M128 ${128 + i * 24} H 264`, { color: [C.sky, C.sun, C.mint][i], dur: 1.3, dots: 3, delay: .3 + i * .2 })).join('')}${at(148, 22, nimbus({ mood: 'wow' }), { s: 1.05, anim: 'float', d: .8 })}`, { label: 'Recap: data streams from an old office to the cloud' }),
    },
  ],
  quiz: [
    { q: 'Why copy changes continuously after the first copy?', options: ['To use more electricity', 'So the final switch needs only a short pause', 'Because disks forget', 'To make it expensive'], answer: 1, why: 'The new copy is almost up to date all the time.' },
    { q: 'What does DMS move?', options: ['Databases', 'Office furniture', 'Users’ passwords', 'DNS names'], answer: 0, why: 'It does a full load and then sends changes ([[CDC|cdc]]).' },
    { q: 'What’s the first thing to do during a cutover?', options: ['Delete the old database', 'Stop new writes on the old system', 'Send everyone to the new one', 'Go home'], answer: 1, why: 'Otherwise, new orders could be left behind.' },
    { q: 'A 2021 video says “order a Snowball”. What do you do?', options: ['Order two', 'Check the AWS page: it’s closed to new customers', 'Give up on the cloud', 'Build your own box'], answer: 1, why: 'DataSync and Data Transfer Terminal are today’s options.' },
  ],
  recap: 'Move live systems by <b>copying, syncing and switching</b>: MGN for servers, DMS for databases, DataSync for files. Keep a way back.',
  sources: [
    { label: 'AWS Docs: What is AWS Transform MGN?', url: 'https://docs.aws.amazon.com/mgn/latest/ug/what-is-application-migration-service.html' },
    { label: 'AWS Docs: Launching test instances', url: 'https://docs.aws.amazon.com/mgn/latest/ug/launching-test-servers.html' },
    { label: 'AWS Docs: What is AWS DMS?', url: 'https://docs.aws.amazon.com/dms/latest/userguide/Welcome.html' },
    { label: 'AWS Docs: What is AWS DataSync?', url: 'https://docs.aws.amazon.com/datasync/latest/userguide/what-is-datasync.html' },
    { label: 'AWS: Data Transfer Terminal', url: 'https://aws.amazon.com/data-transfer-terminal/' },
    { label: 'AWS: Snowball availability change', url: 'https://docs.aws.amazon.com/snowball/latest/developer-guide/snowball-edge-availability-change.html' },
  ],
};
