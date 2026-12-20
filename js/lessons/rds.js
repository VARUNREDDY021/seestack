import { svg, at, C, server, db, person, clock, check, cross, warn, gear, lock, laptop, flow, pill, txt, bubble, nimbus, ground, crowd } from '../art.js';
import { card, list, grid, area, tx, widget, good, bad, note, versus } from '../kit.js';

export default {
  id: 'rds',
  title: 'RDS: databases without the chores',
  steps: [
    {
      tag: 'Story',
      title: 'Who looks after the database at 3 am?',
      body: `<p>You can install a database on an [[EC2|ec2]] server yourself. Then <b>you</b> handle updates, backups, failures and the 3 am phone call.</p>
             <p><b>[[Amazon RDS|rds]]</b> is like moving to a serviced apartment. You live there and use the database. AWS handles the plumbing.</p>`,
      key: 'RDS = you use the database, AWS does the upkeep.',
      scene: () => svg(`
        <rect width="360" height="260" fill="#20264D"/>${[[40, 30], [120, 22], [210, 40], [320, 26], [280, 70]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#fff" class="blink"/>`).join('')}
        ${at(36, 128, person({ color: C.coral }), { s: 1.5 })}${bubble(54, 62, ['It’s down', 'again…'], { w: 84, d: .4 })}
        ${at(112, 148, db(C.coral), { s: 1.2, d: .2 })}${at(132, 128, warn(), { s: .9, d: .6 })}
        <path d="M180 30 V232" stroke="#4A528C" stroke-width="2" stroke-dasharray="5 6"/>
        ${at(200, 128, person({ color: C.mint }), { s: 1.5, d: .8 })}${at(262, 148, db(), { s: 1.2, d: .9 })}${at(284, 128, check(), { d: 1.1 })}
        ${txt(94, 246, 'do it yourself', { size: 12, color: '#DCE2FF' })}${txt(262, 246, 'RDS', { size: 12, color: '#DCE2FF', d: .9 })}
      `, { bg: false, label: 'At night, one person fights a broken database while another relaxes beside a managed one' }),
    },
    {
      tag: 'Big idea',
      title: 'Tables that know each other',
      body: `<p>A <b>[[relational database|relational-database]]</b> keeps data in <b>tables</b>, like neat spreadsheets that can point at each other. You ask it questions in a language called <b>[[SQL|sql]]</b>.</p>
             <p>RDS runs the well-known ones: <b>MySQL, PostgreSQL, MariaDB, SQL Server, Oracle</b> and <b>Db2</b>. AWS also makes its own, <b>Aurora</b>, which works with MySQL and PostgreSQL apps.</p>`,
      key: 'Rows, columns, and links between tables.',
      scene: () => svg(`
        ${[[16, 'customers', [['1', 'Asha'], ['2', 'Ravi']], ['id', 'name'], C.sky], [196, 'orders', [['501', '2'], ['502', '1']], ['order', 'customer'], C.lilac]].map(([x, t, rows, hd, c], k) => `<g transform="translate(${x} 44)"><g class="rise" style="--d:${.1 + k * .3}s"><rect width="148" height="122" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><path d="M0 14 a14 14 0 0 1 14 -14 h120 a14 14 0 0 1 14 14 v16 h-148z" fill="${c}"/>${tx(74, 20, t, { size: 12.5, color: '#fff' })}${hd.map((h, i) => tx(38 + i * 72, 50, h, { size: 10.5, color: C.muted })).join('')}${rows.map((r, j) => r.map((v, i) => tx(38 + i * 72, 78 + j * 28, v, { size: 13 })).join('') + `<path d="M12 ${58 + j * 28} H136" stroke="#E2E5F6" stroke-width="1.4"/>`).join('')}</g></g>`).join('')}
        ${flow('M54 156 C 90 206, 300 206, 306 126', { color: C.coral, dur: 2, dots: 1, delay: .8 })}
        ${pill(180, 206, 'Order 501 belongs to Ravi', { bg: C.ink, d: 1.2 })}
      `, { label: 'A customers table linked to an orders table; order 501 belongs to customer 2, Ravi' }),
    },
    {
      tag: 'Big idea',
      title: 'What RDS does for you',
      body: `<ul><li><b>Sets up</b> the server and database software.</li><li>Installs <b>[[patches|patching]]</b> in a time window you choose.</li><li>Takes <b>automatic [[backups|backup]]</b>.</li><li>Can <b>switch to a standby</b> if something breaks.</li></ul>
             <p>You still own the <b>data</b>, the table design, slow queries, and who can log in.</p>`,
      key: 'AWS: the engine room. You: the data and the design.',
      scene: () => svg(versus({ title: 'AWS does', color: C.sky, icon: `<g transform="translate(5 4) scale(1.1)">${gear()}</g>`, lines: ['Hardware', 'Install, patching', 'Backups', 'Switch to standby'] }, { title: 'You do', color: C.coral, icon: `<g transform="translate(5 -2) scale(1.05)">${person()}</g>`, lines: ['Your data', 'Table design', 'Fast queries', 'Who can log in'] }, { y: 20, h: 196 }), { label: 'AWS handles hardware, patching, backups and failover; you handle data, design, queries and access' }),
    },
    {
      tag: 'Big idea',
      title: 'Multi-AZ: a twin on standby',
      body: `<p>Turn on <b>[[Multi-AZ|multi-az]]</b> and RDS keeps an exact copy of your database in a <b>second [[Availability Zone|az]]</b>. Every change is written to both before it counts as saved.</p>
             <p>If the main one fails, RDS switches to the twin automatically. In this classic two-copy setup the standby just waits. It <b>doesn’t</b> answer queries.</p>`,
      key: 'Multi-AZ is for surviving failures, not for speed.',
      scene: () => svg(`
        ${area(14, 60, 150, 150, 'AZ a', { color: C.sky })}${area(196, 60, 150, 150, 'AZ b', { color: C.sky, d: .2 })}
        ${at(64, 98, db(), { s: 1.4, d: .2 })}${pill(89, 188, 'main', { bg: C.lilac, d: .3 })}
        ${at(246, 98, db('#B9C0DC'), { s: 1.4, d: .6 })}${pill(271, 188, 'standby', { bg: C.ink2, d: .7 })}
        ${flow('M118 130 L 242 130', { color: C.lilac, dur: 1, dots: 3, delay: .9 })}${pill(236, 40, 'every change goes to both', { bg: C.ink, size: 10, d: 1 })}
        ${at(44, 8, `<g transform="scale(1.1)">${crowd(4)}</g>`, { d: .4 })}${flow('M88 44 L 88 94', { color: C.mint, dur: .9, dots: 1, delay: .8 })}
      `, { label: 'The main database in one zone copies every change at the same time to a standby in another zone' }),
    },
    {
      tag: 'Try it',
      title: 'Pull the plug',
      body: `<p>Crash the main database, first <b>without</b> Multi-AZ, then <b>with</b> it. Watch how long your app stays down.</p>
             <p>AWS says a two-copy Multi-AZ switch can finish in <b>as little as 60 seconds</b>. This clock is sped up.</p>`,
      key: 'Without a standby, you wait for a repair or a restore.',
      mount(el) {
        let maz = false, t = -1, timer = null;
        const paint = widget(el, {
          view: '0 0 360 210', label: 'Crash the main database with or without Multi-AZ',
          controls: '<div class="w-row"><button class="w-pill" data-m>Multi-AZ</button><button class="w-pill" data-c>💥 Crash main</button><button class="w-pill" data-r>↺ Reset</button></div>',
        }, (sv, ro) => {
          const down = t >= 0, over = maz && t >= 60;
          sv.innerHTML = `${area(14, 66, 150, 136, 'AZ a', { color: C.sky })}${area(196, 66, 150, 136, 'AZ b', { color: C.sky })}
            <g transform="translate(142 4)">${crowd(5)}</g>
            <g transform="translate(64 96) scale(1.3)">${db(down ? '#5A5F80' : C.lilac)}</g>${down ? `<g transform="translate(96 88)">${cross()}</g>` : ''}${tx(88, 184, down ? 'crashed' : 'main', { size: 11 })}
            ${maz ? `<g transform="translate(246 96) scale(1.3)">${db(over ? C.lilac : '#B9C0DC')}</g>${tx(270, 184, over ? 'new main' : 'standby', { size: 11 })}${down ? '' : flow('M116 126 L 242 126', { color: C.lilac, dur: .9, dots: 2 })}` : tx(271, 140, 'nothing here', { size: 11, color: C.muted })}
            ${!down ? flow('M170 40 C 160 70, 100 70, 90 94', { color: C.mint, dur: 1, dots: 2 }) : over ? flow('M190 40 C 200 70, 260 70, 270 94', { color: C.mint, dur: 1, dots: 2 }) : ''}`;
          ro.innerHTML = !down ? good('App online') + note(maz ? 'Standby ready' : 'Only one copy') : over ? good('✅ Back online after about 60 seconds, no data lost')
            : maz ? bad(`Switching to standby… ${t}s`) : bad(t >= 600 ? 'Still down: waiting for a repair or restore' : `App down: ${Math.floor(t / 60)} min ${t % 60}s…`);
          el.querySelector('[data-m]').setAttribute('aria-pressed', String(maz));
          el.querySelector('[data-c]').disabled = down;
        });
        const stop = () => { clearInterval(timer); timer = null; };
        el.onclick = (e) => {
          if (e.target.closest('[data-m]')) { stop(); t = -1; maz = !maz; paint(); }
          if (e.target.closest('[data-r]')) { stop(); t = -1; paint(); }
          if (e.target.closest('[data-c]') && t < 0) {
            t = 0; paint();
            timer = setInterval(() => { t += maz ? 5 : 30; paint(); if (maz ? t >= 60 : t >= 600) stop(); }, 200);
          }
        };
        return stop;
      },
    },
    {
      tag: 'Big idea',
      title: 'Read replicas: more hands for reading',
      body: `<p>On most sites, people <b>read</b> far more than they write. A thousand people view a product for each one who buys it.</p>
             <p>A <b>[[read replica|read-replica]]</b> is a read-only copy that answers those reads, so the main database can focus on writes. It’s updated a moment <b>after</b> the main one, so it can be slightly behind.</p>`,
      key: 'Replicas are for speed. Multi-AZ is for safety.',
      scene: () => svg(`
        ${at(18, 46, laptop(), { s: .9 })}${pill(52, 106, 'buy (write)', { bg: C.coral, size: 10, d: .2 })}
        ${at(18, 152, `<g transform="scale(1.1)">${crowd(5)}</g>`, { d: .4 })}${pill(58, 208, 'browse (read)', { bg: C.sky, size: 10, d: .5 })}
        ${at(160, 40, db(), { s: 1.3, d: .2 })}${txt(183, 118, 'main', { size: 11, d: .3 })}
        ${at(274, 92, db(C.sky), { s: 1.05, d: .7 })}${at(274, 168, db(C.sky), { s: 1.05, d: .9 })}${txt(292, 238, 'replicas', { size: 11, d: 1 })}
        ${flow('M88 66 L 156 70', { color: C.coral, dur: 1, dots: 1, delay: .5 })}
        ${flow('M210 76 C 246 80, 256 100, 272 112', { color: C.lilac, dur: 1.4, dots: 1, delay: 1 })}${flow('M208 88 C 236 120, 246 170, 272 190', { color: C.lilac, dur: 1.4, dots: 1, delay: 1.2 })}
        ${flow('M110 172 C 170 160, 220 130, 270 124', { color: C.sky, dur: 1.2, dots: 2, delay: 1.3 })}${flow('M110 184 L 270 196', { color: C.sky, dur: 1.2, dots: 2, delay: 1.5 })}
      `, { label: 'Writes go to the main database, which feeds two read replicas that answer many readers' }),
    },
    {
      tag: 'Fact',
      title: 'Go back in time',
      body: `<p>With automatic backups on, RDS can make you a <b>new</b> database as it was at <b>any moment</b> in your backup window. That window can be up to <b>35 days</b>.</p>
             <p>So if someone wipes a table at 2:15, you can restore the database as it was at 2:14.</p>
             <p>Multi-AZ can’t help here: the standby copies the mistake too.</p>`,
      key: 'Standby protects from broken machines. Backups protect from mistakes.',
      scene: () => svg(`
        <path d="M30 96 H330" stroke="#C9D3F5" stroke-width="6" stroke-linecap="round"/>
        ${Array.from({ length: 11 }, (_, i) => `<circle cx="${40 + i * 24}" cy="96" r="4" fill="${C.sky}"/>`).join('')}
        ${at(277, 84, cross(), { d: .4 })}${pill(284, 60, '2:15 table wiped', { bg: C.coral, size: 10, d: .5 })}
        ${at(205, 85, check(), { d: 1 })}${pill(166, 60, '2:14 all fine', { bg: C.mint, size: 10, d: 1.1 })}
        ${flow('M216 112 C 216 140, 190 150, 176 160', { color: C.mint, dur: 1.1, dots: 1, delay: 1.3 })}${at(136, 162, db(C.mint), { s: 1.2, d: 1.5 })}${txt(250, 196, 'a new, restored copy', { size: 11, d: 1.7 })}
      `, { label: 'A timeline: a table is wiped at 2:15 and a new copy is restored from 2:14' }),
    },
    {
      tag: 'Recap',
      title: 'RDS in short',
      body: `<ul><li><b>RDS</b>: managed relational databases.</li><li><b>Multi-AZ</b>: standby twin for failures.</li><li><b>Read replicas</b>: extra copies for reading.</li><li><b>Backups</b>: go back up to 35 days.</li></ul>`,
      scene: () => svg(`${list([{ title: 'Multi-AZ', lines: ['survive a failure'], icon: lock(), color: C.sun }, { title: 'Read replicas', lines: ['serve more readers'], icon: `<g transform="scale(.6) translate(3 0)">${db()}</g>`, color: C.sky }, { title: 'Backups', lines: ['undo a mistake'], icon: clock(C.mint), color: C.mint }], { x: 18, y: 36, w: 206, h: 54 })}${at(246, 84, nimbus(), { s: 1.15, anim: 'float', d: .9 })}`, { label: 'Recap: Multi-AZ, read replicas and backups' }),
    },
  ],
  quiz: [
    { q: 'With RDS, who designs your tables?', options: ['AWS', 'You', 'Your browser', 'Nobody needs to'], answer: 1, why: 'AWS looks after the machine and the software. Your data and its design are yours.' },
    { q: 'Your site is slow because thousands of people are reading product pages. What helps?', options: ['A read replica', 'A longer password', 'A classic Multi-AZ standby', 'Deleting backups'], answer: 0, why: '[[Read replicas|read-replica]] answer reads. A classic [[Multi-AZ|multi-az]] standby only waits for a failure.' },
    { q: 'Someone deletes an important table. What saves you?', options: ['The Multi-AZ standby', 'An automatic backup', 'A read replica', 'A bigger server'], answer: 1, why: 'Standbys and replicas copy the deletion too. A backup lets you restore a moment before it.' },
    { q: 'What happens when the main database fails with Multi-AZ on?', options: ['You rebuild it by hand', 'RDS switches to the standby automatically', 'The data is lost', 'The whole Region stops'], answer: 1, why: 'That automatic switch is called [[failover]].' },
  ],
  recap: '<b>RDS</b> runs relational databases for you. <b>Multi-AZ</b> survives failures, <b>replicas</b> speed up reading, <b>backups</b> undo mistakes.',
  sources: [
    { label: 'AWS Docs: What is Amazon RDS?', url: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html' },
    { label: 'AWS Docs: Multi-AZ DB instance deployments', url: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZSingleStandby.html' },
    { label: 'AWS: RDS Multi-AZ (failover times)', url: 'https://aws.amazon.com/rds/features/multi-az/' },
    { label: 'AWS Docs: Read replicas', url: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html' },
    { label: 'AWS Docs: Backup retention period (0 to 35 days)', url: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.BackupRetention.html' },
  ],
};
