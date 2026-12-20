import { svg, at, C, server, db, person, office, coin, lock, check, cross, warn, clock, gear, truck, boxPkg, flow, pill, txt, nimbus, ground } from '../art.js';
import { card, list, grid, area, tx, widget, good, bad, note, pills, press, sortGame } from '../kit.js';

const box = (t, c = C.sky, w = 84, h = 40) => `<rect width="${w}" height="${h}" rx="12" fill="${c}"/>${tx(w / 2, h / 2 + 4.5, t, { size: 12, color: '#fff', weight: 800 })}`;

export default {
  id: 'migration-7rs',
  title: 'Moving house: the 7 Rs',
  steps: [
    {
      tag: 'Story',
      title: 'Moving day',
      body: `<p>You’re moving to a new house. You don’t treat everything the same way. The sofa goes as it is. The broken chair goes in the bin. The old fridge? You’ll buy a new one there.</p>
             <p>Companies move to the cloud the same way. For <b>each</b> application they ask: what should happen to this one? AWS names seven answers: the <b>[[7 Rs|seven-rs]]</b>.</p>`,
      key: 'Not everything moves the same way. Some things shouldn’t move at all.',
      scene: () => svg(`${ground()}
        ${at(14, 96, office({ accent: '#A5ABD0' }), { s: 1.25 })}${txt(59, 224, 'old place', { size: 12 })}${at(126, 136, truck(), { s: 1.45, d: .3 })}${at(140, 94, boxPkg(), { s: 1.15, anim: 'rise', d: .6 })}
        ${at(252, 82, `<path d="M0 46 L44 8 L88 46z" fill="${C.coral}"/><rect x="10" y="44" width="68" height="72" fill="#fff" stroke="#D5DCF7" stroke-width="2"/><rect x="34" y="76" width="22" height="40" rx="3" fill="${C.sky}"/>`, { d: .4 })}${txt(296, 224, 'new house', { size: 12, d: .5 })}${pill(180, 56, 'take it, change it or bin it?', { bg: C.ink, d: .9 })}
      `, { label: 'A truck full of boxes drives from an old office to a new house' }),
    },
    {
      tag: 'Big idea',
      title: 'Three that barely change',
      body: `<ul><li><b>Rehost</b> (“lift and shift”): move it to a cloud server as it is. The sofa.</li>
             <li><b>Relocate:</b> move a whole group of servers at once to a cloud version of the same platform. The whole room, packed as one.</li>
             <li><b>Replatform</b> (“lift, tinker and shift”): small improvements on the way, such as moving your database to [[RDS|rds]]. The lamp with a new bulb.</li></ul>`,
      key: 'Fast moves: the app’s heart stays the same.',
      scene: () => svg(`
        ${[['Rehost', server(), 'same app, cloud server', C.sky, C.sky2], ['Relocate', `<g transform="scale(.72)"><g>${server()}</g><g transform="translate(26 12)">${server()}</g></g>`, 'many servers together', C.lilac, C.lilac2], ['Replatform', db(), 'now a managed database', C.mint, C.mint2]].map(([t, ic, s, c, f], i) => `<g transform="translate(22 ${14 + i * 74})"><g class="rise" style="--d:${.1 + i * .3}s"><rect width="300" height="66" rx="18" fill="${f}" stroke="${c}" stroke-width="2"/><g transform="translate(${i === 1 ? 14 : 18} 8) scale(.85)">${ic}</g>${tx(84, 30, t, { size: 15, anchor: 'start', weight: 800 })}${tx(84, 48, s, { size: 11.5, anchor: 'start', color: C.ink2 })}</g></g>`).join('')}
      `, { label: 'Rehost, relocate and replatform' }),
    },
    {
      tag: 'Big idea',
      title: 'Two that change a lot, two that stay',
      body: `<ul><li><b>Repurchase</b> (“drop and shop”): replace it with a ready product, often [[SaaS|saas]]. The new fridge.</li>
             <li><b>Refactor:</b> redesign it to use the cloud fully. Powerful, but the <b>hardest and costliest</b> way.</li>
             <li><b>Retire:</b> nobody uses it, so switch it off.</li><li><b>Retain:</b> leave it where it is for now.</li></ul>`,
      key: 'The cheapest migration is the app you switch off.',
      scene: () => svg(grid([
        { title: 'Repurchase', lines: ['buy a ready one'], icon: coin('₹'), color: C.sun, size: 12 },
        { title: 'Refactor', lines: ['redesign it'], icon: gear(C.lilac), color: C.lilac, size: 12 },
        { title: 'Retire', lines: ['switch it off'], icon: cross(), color: C.coral, size: 12 },
        { title: 'Retain', lines: ['keep it for now'], icon: lock(), color: C.sky, size: 12 },
      ], { y: 26, h: 92, gap: 10 }), { label: 'Repurchase, refactor, retire and retain' }),
    },
    {
      tag: 'Try it',
      title: 'You’re the moving manager',
      body: `<p>Four of the Rs, five apps. What should happen to each?</p>`,
      mount: (el) => sortGame(el, {
        prompt: 'What do you do?',
        bins: [{ id: 'rehost', name: 'Rehost', sub: 'move as it is' }, { id: 'retire', name: 'Retire', sub: 'switch it off' }, { id: 'repur', name: 'Repurchase', sub: 'buy ready-made' }, { id: 'refac', name: 'Refactor', sub: 'redesign' }],
        items: [
          ['A report nobody has opened for two years', 'retire', 'Ask around, keep a backup of the data, then switch it off.'],
          ['60 simple servers; the building’s lease ends in 3 months', 'rehost', 'There’s no time to redesign. Move first, improve later.'],
          ['A home-made email system that needs constant care', 'repur', 'Email is a solved problem. Use a ready service.'],
          ['The main shop: one huge program that can’t grow and slows every release', 'refac', 'It’s holding the business back, so the big effort is worth it.'],
          ['A stable app that works fine and only needs a new home', 'rehost', 'Why change what works?'],
        ],
      }),
    },
    {
      tag: 'Try it',
      title: 'Plan a budget',
      body: `<p>A company has <b>100 apps</b> and 12 months. Slide to choose how many to retire and how many to redesign. The rest are rehosted.</p>
             <p><small>(Effort points are made up for this game: retire 1, rehost 4, refactor 20. The team can do 600.)</small></p>`,
      key: 'Redesign only the few apps where it really matters.',
      mount(el) {
        let a = 0, b = 60;
        const paint = widget(el, {
          view: '0 0 360 150', label: 'Plan for 100 apps and the effort it takes',
          controls: `<label class="w-ctrl">Retire <input type="range" data-a min="0" max="20" value="${a}"></label><label class="w-ctrl">Refactor <input type="range" data-b min="0" max="60" value="${b}"></label>`,
        }, (sv, ro) => {
          const r = 100 - a - b, pts = a + r * 4 + b * 20, W = 3.2, ok = pts <= 600;
          sv.innerHTML = `${[[0, a, C.coral], [a, r, C.sky], [a + r, b, C.lilac]].map(([x, n, c]) => n ? `<rect x="${20 + x * W}" y="14" width="${n * W}" height="36" fill="${c}"/>${n > 7 ? tx(20 + (x + n / 2) * W, 37, n, { size: 13, color: '#fff', weight: 800 }) : ''}` : '').join('')}
            ${[['Retire', a, C.coral], ['Rehost', r, C.sky], ['Refactor', b, C.lilac]].map(([t, n, c], i) => `<rect x="${22 + i * 112}" y="62" width="12" height="12" rx="4" fill="${c}"/>${tx(40 + i * 112, 72.5, `${t}: ${n}`, { size: 12, anchor: 'start' })}`).join('')}
            ${tx(20, 103, 'Effort needed', { size: 11.5, anchor: 'start' })}${tx(340, 103, `${pts.toLocaleString('en-IN')} points`, { size: 12.5, anchor: 'end', weight: 800 })}<rect x="20" y="112" width="320" height="24" rx="9" fill="#fff" stroke="#DCE2F5"/><rect x="20" y="112" width="${Math.min(320, pts / 1400 * 320)}" height="24" rx="9" fill="${ok ? C.mint : C.coral}"/><path d="M${20 + 600 / 1400 * 320} 106 v36" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>`;
          ro.innerHTML = ok ? good('You’ll finish within 12 months') : bad(`Too much: about ${Math.round(pts / 50)} months at this speed`);
        });
        el.oninput = (e) => { if (e.target.matches('[data-a]')) a = +e.target.value; else b = +e.target.value; paint(); };
        return () => { el.oninput = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'Assess, mobilize, migrate',
      body: `<p>AWS describes a big move in three phases:</p>
             <ul><li><b>Assess:</b> what do we have, and why move?</li><li><b>Mobilize:</b> prepare the [[landing zone|landing-zone]], train people, and move a few small apps first.</li><li><b>Migrate and modernize:</b> move the rest in groups called <b>waves</b>, then keep improving.</li></ul>
             <p>Apps that talk to each other a lot should travel in the <b>same wave</b>.</p>`,
      key: 'Start small, learn, then move in waves.',
      scene: () => svg(`
        ${[['Assess', 'make a list', C.sun, C.ink], ['Mobilize', 'prepare, try a few', C.sky, '#fff'], ['Migrate', 'wave by wave', C.mint, '#fff']].map(([t, s, c, f], i) => `${at(14 + i * 113, 34, `<path d="M0 0 h92 l14 28 l-14 28 h-92 l${i ? 14 : 0} -28z" fill="${c}"/>${tx(i ? 56 : 50, 33, t, { size: 13, color: f, weight: 800 })}`, { d: i * .3 })}${txt(64 + i * 113, 110, s, { size: 11, color: C.muted, d: .2 + i * .3 })}`).join('')}
        ${[2, 5, 9].map((n, i) => `${txt([68, 167, 273][i], 222, `wave ${i + 1}`, { size: 12, d: 1 + i * .3 })}${Array.from({ length: n }, (_, k) => at(38 + i * 106 + (k % 3) * 22 - (n === 2 ? -10 : 8), 184 - Math.floor(k / 3) * 22, `<rect width="18" height="18" rx="5" fill="${[C.sky, C.lilac, C.mint][i]}"/>`, { d: 1 + i * .3 + k * .05 })).join('')}`).join('')}
      `, { label: 'Three phases and three growing waves of apps' }),
    },
    {
      tag: 'Careful',
      title: 'Replace a giant piece by piece',
      body: `<p>Rewriting a huge old app in one go often ends badly: years of work, and nothing to show until the last day.</p>
             <p>The <b>[[strangler fig|strangler-fig]]</b> pattern is safer. It’s named after a plant that slowly grows around an old tree. Put a “door” in front of the old app, then move <b>one feature at a time</b> to a new service. One day nothing is left of the old one.</p>`,
      key: 'Small steps, always working, easy to undo.',
      scene: () => svg(`
        ${['Start', 'Halfway', 'Done'].map((t, i) => { const n = [0, 2, 4][i]; return `<g transform="translate(${14 + i * 114} 26)"><g class="rise" style="--d:${.1 + i * .4}s"><rect width="104" height="180" rx="18" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/>${tx(52, 25, t, { size: 13, weight: 800 })}<rect x="18" y="36" width="68" height="24" rx="9" fill="${C.ink}"/>${tx(52, 52, 'door', { size: 11, color: '#fff' })}${[0, 1, 2, 3].map((k) => `<rect x="${k < n ? 56 : 12}" y="${70 + k * 26}" width="${36}" height="21" rx="6" fill="${k < n ? C.mint : '#A5ABD0'}"/>`).join('')}</g></g>`; }).join('')}
        ${txt(104, 228, 'grey: old', { size: 11.5, color: C.muted, d: 1.2 })}${txt(230, 228, 'green: new', { size: 11.5, color: '#0B7A60', d: 1.3 })}
      `, { label: 'Features move one at a time from the old app to the new one behind the same door' }),
    },
    {
      tag: 'Recap',
      title: 'Seven answers, one question',
      body: `<ul><li><b>Retire, Retain, Rehost, Relocate, Repurchase, Replatform, Refactor.</b></li><li>For large moves, AWS advises against redesigning on the way: <b>move first, modernize after</b>.</li><li>Travel in <b>waves</b>, starting small.</li><li>Replace giants piece by piece.</li></ul>`,
      scene: () => svg(`${ground()}${['Retire', 'Retain', 'Rehost', 'Relocate', 'Repurchase', 'Replatform', 'Refactor'].map((t, i) => at([18, 130, 242, 18, 130, 242, 130][i], [66, 66, 66, 112, 112, 112, 158][i], box(t, [C.coral, '#7C84B5', C.sky, C.lilac, '#C98A00', '#0E9C7B', C.ink2][i], 100, 36), { d: i * .12 })).join('')}${at(150, 14, nimbus(), { s: .8, anim: 'float', d: 1 })}`, { label: 'Recap: the seven Rs' }),
    },
  ],
  quiz: [
    { q: 'What does “lift and shift” mean?', options: ['Rewrite the app', 'Move it to the cloud as it is', 'Throw it away', 'Buy a new product'], answer: 1, why: 'That’s <b>rehost</b>: fast, with few changes.' },
    { q: 'An app is used by nobody. What’s the best R?', options: ['Refactor', 'Rehost', 'Retire', 'Relocate'], answer: 2, why: 'Why pay to move something nobody needs?' },
    { q: 'You move your own database to Amazon RDS, but the app stays the same. Which R is that?', options: ['Replatform', 'Retain', 'Refactor', 'Repurchase'], answer: 0, why: 'A small improvement on the way: lift, tinker and shift.' },
    { q: 'What does AWS suggest for a very large migration with a deadline?', options: ['Refactor every app on the way', 'Move first, modernize afterwards', 'Move all apps on one night', 'Skip the planning'], answer: 1, why: 'Redesigning many apps at once is slow and hard to manage.' },
    { q: 'What is the strangler fig pattern?', options: ['Replacing an old app one feature at a time', 'Deleting an app overnight', 'A type of server', 'A security attack'], answer: 0, why: 'The old app shrinks while the new one grows around it.' },
  ],
  recap: 'Give every app one of <b>seven Rs</b>. Move first, modernize after, and replace giants <b>piece by piece</b>.',
  sources: [
    { label: 'AWS guidance: About the migration strategies (7 Rs)', url: 'https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html' },
    { label: 'AWS guidance: The three migration phases', url: 'https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration/overview.html' },
    { label: 'AWS guidance: Strangler fig pattern', url: 'https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/strangler-fig.html' },
    { label: 'Martin Fowler: Strangler Fig', url: 'https://martinfowler.com/bliki/StranglerFigApplication.html' },
  ],
};
