import { svg, at, C, server, db, bucket, phone, person, check, cross, warn, clock, coin, fire, flow, pill, txt, nimbus, ground, lock, globe } from '../art.js';
import { card, list, area, tx, widget, good, bad, note, sortGame, versus } from '../kit.js';
import { doc } from '../icons.js';

const hhmm = (h) => `${String(Math.floor(h)).padStart(2, '0')}:${String(Math.round((h % 1) * 60)).padStart(2, '0')}`;

export default {
  id: 'disaster-recovery',
  title: 'Disaster recovery',
  steps: [
    {
      tag: 'Story',
      title: 'Your phone falls in the sea',
      body: `<p>It’s gone. Two questions matter now:</p>
             <ul><li><b>How many photos did you lose?</b> That depends on your last backup.</li><li><b>How long until you have a working phone?</b></li></ul>
             <p>Companies ask exactly the same two questions about a fire, a flood, or an angry ex-employee pressing delete. The plan is called <b>[[disaster recovery|disaster-recovery]]</b>.</p>`,
      key: 'How much is lost? How long until we’re back?',
      scene: () => svg(`
        <path d="M0 150 q30 -12 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 V260 H0z" fill="${C.sky}" opacity=".35"/><path d="M0 176 q30 -12 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 V260 H0z" fill="${C.sky}" opacity=".5"/>
        ${at(60, 100, person({ color: C.coral }), { s: 1.3 })}<rect x="30" y="166" width="98" height="12" rx="6" fill="#C98F4E"/>
        <g transform="translate(210 122) rotate(28)"><g class="float">${phone()}</g></g>${[0, 1, 2].map((i) => `<circle cx="${250 + i * 12}" cy="${126 - i * 16}" r="${4 - i * .6}" fill="#fff" stroke="${C.sky}" stroke-width="1.6" class="float" style="--d:${i * .3}s"/>`).join('')}
        ${pill(246, 46, 'last backup: 3 weeks ago', { bg: C.coral, size: 10.5, d: .6 })}
      `, { label: 'A phone sinks in the sea; the last backup was three weeks ago' }),
    },
    {
      tag: 'Big idea',
      title: 'Two numbers: RPO and RTO',
      body: `<ul><li><b>[[RPO|rpo]]</b> looks <b>back</b>: how much recent data can we afford to lose? “At most 1 hour.”</li>
             <li><b>[[RTO|rto]]</b> looks <b>forward</b>: how long may we be closed? “At most 4 hours.”</li></ul>
             <p>The business picks these numbers, not the engineers. Smaller numbers cost more.</p>`,
      key: 'RPO = data lost. RTO = time closed.',
      scene: () => svg(`
        <path d="M24 122 H340" stroke="#CBD3F0" stroke-width="6" stroke-linecap="round"/><path d="M62 122 H180" stroke="${C.sun}" stroke-width="8" class="draw" style="--len:130;--d:.6s"/><path d="M180 122 H304" stroke="${C.coral}" stroke-width="8" class="draw" style="--len:130;--d:1.2s"/>
        ${at(51, 111, check(), { d: .2 })}${at(164, 92, fire(), { s: 1.5, d: .4 })}${at(293, 111, check(), { d: 1.8 })}
        ${txt(62, 154, 'last backup', { size: 11, d: .3 })}${txt(181, 154, 'disaster', { size: 11, d: .5 })}${txt(304, 154, 'open again', { size: 11, d: 1.9 })}
        ${pill(121, 72, 'RPO', { bg: C.sun, fg: C.ink, size: 14, d: .9 })}${txt(121, 48, 'data lost', { size: 11.5, color: C.muted, d: 1 })}${pill(242, 72, 'RTO', { bg: C.coral, size: 14, d: 1.5 })}${txt(242, 48, 'time closed', { size: 11.5, color: C.muted, d: 1.6 })}
        ${txt(121, 204, '← looking back', { size: 12, color: C.ink2, d: 2 })}${txt(242, 204, 'looking forward →', { size: 12, color: C.ink2, d: 2 })}
      `, { label: 'RPO is the time from the last backup to the disaster; RTO is the time from the disaster until open again' }),
    },
    {
      tag: 'Try it',
      title: 'How often do you back up?',
      body: `<p>Your shop gets <b>60 orders an hour</b>. Disaster strikes at <b>17:50</b>. Choose how often you back up and how quickly you can rebuild.</p>`,
      key: 'More frequent backups, less lost.',
      mount(el) {
        const B = [24, 12, 6, 3, 1, 0.25], N = ['once a day', 'every 12 hours', 'every 6 hours', 'every 3 hours', 'every hour', 'every 15 minutes'];
        let b = 0, r = 8; const hit = 17 + 50 / 60;
        const paint = widget(el, {
          view: '0 0 360 170', label: 'A day with backups and a disaster at 17:50',
          controls: `<label class="w-ctrl">Back up more often <input type="range" data-b min="0" max="5" value="${b}"></label><label class="w-ctrl">Hours to rebuild <input type="range" data-r min="1" max="24" value="${r}"></label>`,
        }, (sv, ro) => {
          const g = B[b], last = Math.floor(hit / g + 1e-9) * g, lost = Math.round((hit - last) * 60), X = (h) => 20 + h / 42 * 320;
          sv.innerHTML = `${tx(180, 18, `Backup ${N[b]}`, { size: 13, weight: 800 })}<path d="M20 64 H340" stroke="#CBD3F0" stroke-width="6" stroke-linecap="round"/><path d="M${X(last)} 64 H${X(hit)}" stroke="${C.sun}" stroke-width="9"/><path d="M${X(hit)} 64 H${X(hit + r)}" stroke="${C.coral}" stroke-width="9"/>
            ${Array.from({ length: Math.floor(hit / g + 1e-9) + 1 }, (_, i) => `<circle cx="${X(i * g)}" cy="64" r="${g < 1 ? 1.8 : 5}" fill="${C.mint}"/>`).join('')}<g transform="translate(${X(hit) - 10} 34) scale(.85)">${fire()}</g>${tx(X(hit), 86, '17:50', { size: 10 })}
            <rect x="20" y="100" width="154" height="62" rx="15" fill="${C.sun2}"/>${tx(97, 128, `${lost.toLocaleString('en-IN')} orders`, { size: 18, weight: 800 })}${tx(97, 148, `lost (since ${hhmm(last)})`, { size: 11 })}<rect x="186" y="100" width="154" height="62" rx="15" fill="${C.coral2}"/>${tx(263, 128, `${r} hour${r > 1 ? 's' : ''}`, { size: 18, weight: 800 })}${tx(263, 148, 'closed', { size: 11 })}`;
          ro.innerHTML = lost <= 60 && r <= 4 ? good('Meets “1 hour of data, 4 hours closed”') : note('Goal: lose 1 hour at most, closed 4 hours at most');
        });
        el.oninput = (e) => { if ('b' in e.target.dataset) b = +e.target.value; else r = +e.target.value; paint(); };
        return () => { el.oninput = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'Four plans, four prices',
      body: `<p>If a whole [[Region|region]] has trouble, you need a plan in another one. AWS describes four, from cheap and slow to costly and quick:</p>
             <ol><li><b>Backup and restore:</b> only copies. Rebuild when needed.</li><li><b>Pilot light:</b> the database is live, the servers are off.</li><li><b>Warm standby:</b> a small version is already running.</li><li><b>Active-active:</b> both places serve visitors all the time.</li></ol>`,
      key: 'Faster recovery costs more, every month.',
      scene: () => svg(`
        ${txt(206, 26, 'data lost', { size: 10.5, color: C.muted })}${txt(290, 26, 'back in', { size: 10.5, color: C.muted })}
        ${[['Backup + restore', 'hours', 'up to 24 hours', 1, C.sky], ['Pilot light', 'minutes', 'tens of minutes', 2, C.mint], ['Warm standby', 'seconds', 'minutes', 3, C.sun], ['Active-active', 'near zero', 'near zero', 4, C.coral]].map(([t, a, b, n, c], i) => `<g transform="translate(12 ${34 + i * 47})"><g class="rise" style="--d:${i * .25}s"><rect width="336" height="41" rx="13" fill="#fff" stroke="${c}" stroke-width="2"/>${tx(14, 19, t, { size: 12, anchor: 'start', weight: 800 })}${Array.from({ length: 4 }, (_, k) => `<circle cx="${19 + k * 13}" cy="30" r="4.5" fill="${k < n ? C.sun : '#E6EAFB'}" stroke="${k < n ? '#E0A21B' : '#D5DCF7'}" stroke-width="1"/>`).join('')}${tx(194, 25, a, { size: 11 })}${tx(278, 25, b, { size: 11 })}</g></g>`).join('')}
      `, { label: 'Four disaster recovery plans with rising cost and falling recovery times' }),
    },
    {
      tag: 'Big idea',
      title: 'Pilot light or warm standby?',
      body: `<p>People often mix these two up. Ask one question: <b>can the second place serve a visitor right now?</b></p>
             <ul><li><b>Pilot light:</b> no. The data is there, but you must switch the servers on first. Like the small flame in a gas heater.</li>
             <li><b>Warm standby:</b> yes, but only a few visitors. You make it bigger.</li></ul>`,
      key: 'Pilot light must be switched on. Warm standby is already on.',
      scene: () => svg(`
        ${['Pilot light', 'Warm standby'].map((t, i) => `${area(14 + i * 170, 34, 162, 180, t, { color: i ? '#C98A00' : C.mint, fill: i ? C.sun2 : C.mint2, fo: .55, dash: false, d: i * .4, size: 12.5 })}${[0, 1, 2].map((k) => { const on = i && k === 0; return at(28 + i * 170 + k * 48, 66, on ? server() : `<rect width="44" height="62" rx="8" fill="none" stroke="#A5ABD0" stroke-width="2.2" stroke-dasharray="5 5"/>`, { s: .82, d: .3 + i * .4 + k * .1 }); }).join('')}${at(76 + i * 170, 136, db(), { s: 1, d: .6 + i * .4 })}${txt(95 + i * 170, 205, i ? 'small, but running' : 'data ready, servers off', { size: 10.5, color: C.ink2, d: .8 + i * .4 })}`).join('')}
      `, { label: 'Pilot light has a live database and no servers; warm standby also has one small server running' }),
    },
    {
      tag: 'Try it',
      title: 'Choose the plan',
      body: `<p>Choose the <b>cheapest</b> plan that’s still good enough.</p>`,
      mount: (el) => sortGame(el, {
        prompt: 'Cheapest good plan?',
        bins: [{ id: 'br', name: 'Backup', sub: 'rebuild in a day' }, { id: 'pl', name: 'Pilot light', sub: 'tens of minutes' }, { id: 'ws', name: 'Warm standby', sub: 'minutes' }, { id: 'aa', name: 'Active-active', sub: 'no pause' }],
        items: [
          ['A team’s internal wiki. One day offline is fine', 'br', 'Don’t pay for speed you don’t need.'],
          ['A payment network that must never pause', 'aa', 'Both places already serve visitors.'],
          ['An online shop that must be back within about 5 minutes', 'ws', 'A small copy is already running. It only has to grow.'],
          ['A booking site that can be closed for 45 minutes', 'pl', 'Enough time to switch the servers on.'],
          ['Old reports, needed a few times a year', 'br', 'A backup in another Region is plenty.'],
        ],
      }),
    },
    {
      tag: 'Careful',
      title: 'A copy also copies mistakes',
      body: `<p>Someone deletes the customer table. Your live copy in the other zone <b>deletes it too</b>, within moments. So a live copy is <b>not</b> a backup. You need both.</p>
             <ul><li>Keep backups from <b>earlier times</b>, in another Region, ideally in a separate account.</li><li>Lock them. With <b>AWS Backup Vault Lock</b> in compliance mode, once its waiting period is over, not even the [[root user|root-user]] can delete a backup early.</li><li><b>Practise restoring.</b> An untested backup is only a hope.</li></ul>`,
      key: 'Live copy for failures. Backup for mistakes. Test both.',
      scene: () => svg(`
        ${at(24, 38, db('#A5ABD0'), { s: 1.4 })}${at(62, 34, cross(), { d: .3 })}${txt(49, 124, 'main', { size: 11.5 })}${flow('M84 74 L 138 74', { color: C.coral, dur: .7, dots: 2, delay: .4 })}${txt(111, 62, 'delete!', { size: 10.5, color: '#B5321E', d: .5 })}${at(144, 38, db('#A5ABD0'), { s: 1.4, d: .2 })}${at(182, 34, cross(), { d: .9 })}${txt(169, 124, 'live copy', { size: 11.5, d: .3 })}
        ${at(246, 26, `<rect width="96" height="84" rx="16" fill="${C.mint2}" stroke="${C.mint}" stroke-width="2.4"/><g transform="translate(16 20)">${db(C.mint)}</g><g transform="translate(58 30)">${lock()}</g>`, { d: 1.1 })}${txt(294, 130, 'backup: safe', { size: 11.5, color: '#0B6B54', d: 1.2 })}
        ${flow('M294 138 C 294 186, 120 186, 60 136', { color: C.mint, dur: 1.8, dots: 2, delay: 1.5 })}${pill(176, 194, 'restore from yesterday', { bg: C.mint, d: 1.7 })}
      `, { label: 'A delete spreads to the live copy, but the locked backup is safe and can be restored' }),
    },
    {
      tag: 'Recap',
      title: 'You finished Advanced! 🎉',
      body: `<ul><li><b>RPO</b>: data you can lose. <b>RTO</b>: time you can be closed.</li><li>Four plans: backup, pilot light, warm standby, active-active.</li><li>A live copy isn’t a backup. Lock backups and practise.</li></ul>
             <p>You can now explain serverless apps, containers, queues, pipelines, cloud security and recovery. That’s a lot. Well done!</p>`,
      scene: () => svg(`${ground()}${Array.from({ length: 16 }, (_, i) => `<rect x="${20 + (i * 67) % 320}" y="${16 + (i * 41) % 110}" width="11" height="7" rx="2" fill="${[C.coral, C.sun, C.mint, C.sky, C.lilac, C.pink][i % 6]}" transform="rotate(${i * 37} ${26 + (i * 67) % 320} ${20 + (i * 41) % 110})" class="float" style="--d:${i * .1}s"/>`).join('')}${at(104, 72, nimbus({ mood: 'wow' }), { s: 2, anim: 'float' })}${pill(180, 204, 'Advanced complete', { bg: C.mint, size: 13, d: .5 })}`, { label: 'Nimbus celebrates with confetti' }),
    },
  ],
  quiz: [
    { q: '“We can lose at most 10 minutes of orders.” Which number is that?', options: ['RTO', 'RPO', 'CPU', 'TTL'], answer: 1, why: '[[RPO|rpo]] is about data lost, looking back to the last good copy.' },
    { q: 'You back up once a day at midnight. Disaster strikes at 18:00. How much is lost?', options: ['Nothing', '18 hours of data', '6 hours of data', '1 minute'], answer: 1, why: 'Everything since midnight.' },
    { q: 'In the second Region the database is live, but the servers are switched off. Which plan?', options: ['Backup and restore', 'Pilot light', 'Warm standby', 'Active-active'], answer: 1, why: 'It can’t serve visitors until you switch the servers on.' },
    { q: 'You have a live standby database. Do you still need backups?', options: ['No, the standby is enough', 'Yes, mistakes are copied to the standby too', 'Only on weekends', 'Only for small databases'], answer: 1, why: 'A deleted table disappears from both. Only an earlier backup brings it back.' },
    { q: 'What makes a backup trustworthy?', options: ['Its size', 'You’ve practised restoring it', 'It’s new', 'Its name'], answer: 1, why: 'Test it, and check that you meet your [[RTO|rto]] and RPO.' },
  ],
  recap: '<b>RPO</b> is the data you can lose, <b>RTO</b> the time you can be closed. Pick the cheapest plan that meets both, and practise it.',
  sources: [
    { label: 'AWS whitepaper: Disaster recovery options in the cloud', url: 'https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html' },
    { label: 'AWS whitepaper: RTO and RPO', url: 'https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/business-continuity-plan-bcp.html' },
    { label: 'AWS Well-Architected: DR strategies with typical RPO and RTO', url: 'https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_planning_for_recovery_disaster_recovery.html' },
    { label: 'AWS whitepaper: Testing disaster recovery', url: 'https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/testing-disaster-recovery.html' },
    { label: 'AWS Docs: AWS Backup Vault Lock', url: 'https://docs.aws.amazon.com/aws-backup/latest/devguide/vault-lock.html' },
  ],
};
