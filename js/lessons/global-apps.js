import { svg, at, C, pin, server, db, bucket, person, phone, coin, globe, check, cross, warn, clock, flow, pill, txt, nimbus, ground } from '../art.js';
import { onGlobe } from '../geo.js';
import { card, list, grid, area, tx, widget, good, bad, note, pills, press, versus, sortGame } from '../kit.js';

// Great-circle distance in km between [lat, lon] pairs.
const km = ([a, b], [c, d]) => { const r = Math.PI / 180, h = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(h)); };

export default {
  id: 'global-apps',
  title: 'One app, the whole world',
  steps: [
    {
      tag: 'Story',
      title: 'The slow game',
      body: `<p>Ravi’s game is a hit in India. Then players in Brazil join and complain: “I press jump, and it jumps <b>later</b>.”</p>
             <p>Nothing is broken. The server is in Mumbai, almost <b>14,000 km</b> away, and even light needs time for that trip.</p>`,
      key: 'You can buy faster servers, but not faster light.',
      scene: () => {
        const face = [2, 13], b = onGlobe([-23.55, -46.63], face, 82), m = onGlobe([19.08, 72.88], face, 82);
        const [bx, by, mx, my] = [180 + b.x, 134 + b.y, 180 + m.x, 134 + m.y];
        return svg(`
        ${at(180, 134, globe(82, { face }))}${at(290, 66, server(), { s: .95, d: .2 })}${txt(311, 142, 'Mumbai', { size: 12, d: .3 })}${at(34, 124, phone(), { s: 1, d: .4 })}${txt(50, 202, 'São Paulo', { size: 12, d: .5 })}
        ${flow(`M${bx} ${by} C ${bx + 14} ${by - 108}, ${mx - 24} ${my - 74}, ${mx} ${my}`, { color: C.coral, dur: 2.6, dots: 1, delay: .8, r: 6, width: 3 })}${at(bx, by, pin(), { d: .5 })}${at(mx, my, pin(), { d: .6 })}${pill(168, 34, 'about 14,000 km', { bg: C.coral, d: 1 })}
      `, { label: 'A phone in São Paulo reaches a server in Mumbai across the globe' });
      },
    },
    {
      tag: 'Try it',
      title: 'How fast can light be?',
      body: `<p>In glass fibre, light travels about <b>200,000 km a second</b>. Choose where your app runs, and see the <b>shortest possible</b> round trip for players around the world. Real networks are slower than this.</p>`,
      key: 'More Regions, shorter trips. Put servers near the people.',
      mount(el) {
        const R = { m: ['Mumbai', [19.08, 72.88]], f: ['Frankfurt', [50.11, 8.68]], v: ['N. Virginia', [39.04, -77.49]], s: ['São Paulo', [-23.55, -46.63]] };
        const P = [['Delhi', [28.61, 77.21]], ['London', [51.51, -.13]], ['New York', [40.71, -74.01]], ['Rio', [-22.91, -43.17]]]; const on = new Set(['m']);
        const paint = widget(el, {
          view: '0 0 360 166', label: 'Shortest possible round trip for four cities',
          controls: `<div class="w-row">${Object.entries(R).map(([k, [n]]) => `<button class="w-pill" data-a="${k}">${n}</button>`).join('')}</div>`,
        }, (sv, ro) => {
          const res = P.map(([n, c]) => { let b = null; for (const k of on) { const ms = km(c, R[k][1]) * 2 / 200; if (!b || ms < b[0]) b = [ms, R[k][0]]; } return [n, ...b]; }), w = Math.max(...res.map((x) => x[1]));
          sv.innerHTML = res.map(([n, ms, r], i) => `${tx(76, 27 + i * 38, n, { size: 12.5, anchor: 'end' })}<rect x="84" y="${9 + i * 38}" width="200" height="27" rx="9" fill="#fff" stroke="#DCE2F5"/><rect x="84" y="${9 + i * 38}" width="${Math.max(8, ms / 145 * 200)}" height="27" rx="9" fill="${ms > 80 ? C.coral : ms > 30 ? C.sun : C.mint}"/>${tx(290, 21 + i * 38, `${Math.max(1, Math.round(ms))} ms`, { size: 12.5, anchor: 'start', weight: 800 })}${tx(290, 34 + i * 38, r, { size: 9.5, anchor: 'start', color: C.muted })}`).join('');
          ro.innerHTML = w > 80 ? bad(`${on.size} Region${on.size > 1 ? 's' : ''}: some players wait`) : good(`${on.size} Region${on.size > 1 ? 's' : ''}: quick for everyone here`);
          for (const k in R) el.querySelector(`[data-a=${k}]`)?.setAttribute('aria-pressed', String(on.has(k)));
        });
        paint();
        el.onclick = (e) => { const k = e.target.closest('[data-a]')?.dataset.a; if (!k) return; if (on.has(k)) { if (on.size > 1) on.delete(k); } else on.add(k); paint(); };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'Start with the small steps',
      body: `<p>Several [[Regions|region]] are a lot of work. First try the easy wins:</p>
             <ul><li><b>[[CloudFront|cloudfront]]</b> keeps copies of files near people.</li>
             <li><b>AWS [[Global Accelerator|global-accelerator]]</b> gives your app two fixed addresses. Traffic enters AWS’s own network near the player and travels there, instead of all the way over the public internet.</li></ul>
             <p>Only then ask: do we really need a <b>second Region</b>?</p>`,
      key: 'Edge first. More Regions only for a clear reason.',
      scene: () => svg(`
        ${[['CloudFront', 'copies near people', C.sky, C.sky2, 'easy'], ['Global Accelerator', 'a faster road', '#0E9C7B', C.mint2, 'easy'], ['More Regions', 'servers near people', C.coral, C.coral2, 'hard']].map(([t, s, c, f, e], i) => `<g transform="translate(${22 + i * 16} ${150 - i * 64})"><g class="rise" style="--d:${.1 + i * .35}s"><rect width="${280 - i * 8}" height="56" rx="18" fill="${f}" stroke="${c}" stroke-width="2.2"/>${tx(20, 25, t, { size: 14, anchor: 'start', weight: 800 })}${tx(20, 42, s, { size: 11.5, anchor: 'start', color: C.ink2 })}<rect x="${214 - i * 8}" y="16" width="52" height="24" rx="12" fill="${c}"/>${tx(240 - i * 8, 32, e, { size: 12, color: '#fff' })}</g></g>`).join('')}${txt(180, 230, 'start at the bottom', { size: 12, color: C.muted, d: 1.2 })}
      `, { label: 'Steps from CloudFront to Global Accelerator to more Regions' }),
    },
    {
      tag: 'Big idea',
      title: 'Who may write?',
      body: `<p>Reading in many places is easy: make copies. <b>Writing</b> is the hard part. Two common designs:</p>
             <ul><li><b>One writer:</b> <b>Aurora Global Database</b> writes in one Region. Up to 10 other Regions get read-only copies, usually in under a second.</li>
             <li><b>Many writers:</b> <b>DynamoDB [[global tables|global-tables]]</b> accept writes in every Region and share them, usually within one or two seconds.</li></ul>`,
      key: 'One writer is simpler. Many writers are closer, but can disagree.',
      scene: () => svg(versus(
        { title: 'One writer', color: C.sky, lines: [] }, { title: 'Many writers', color: C.lilac, lines: [] }
      ).concat(`
        ${at(73, 72, db(C.sky), { d: .3 })}${txt(95, 132, 'writes here', { size: 11, d: .4 })}${at(36, 150, db('#A5ABD0'), { s: .8, d: .5 })}${at(118, 150, db('#A5ABD0'), { s: .8, d: .6 })}${flow('M80 138 L 62 152', { color: C.sky, dur: 1, dots: 1, delay: .8 })}${flow('M110 138 L 130 152', { color: C.sky, dur: 1, dots: 1, delay: .9 })}${txt(95, 212, 'read-only copies', { size: 11, color: C.muted, d: .7 })}
        ${at(243, 72, db(C.lilac), { d: .6 })}${at(206, 140, db(C.lilac), { s: .95, d: .7 })}${at(286, 140, db(C.lilac), { s: .95, d: .8 })}${flow('M246 120 L 232 138', { color: C.lilac, dur: 1, dots: 1, delay: 1 })}${flow('M302 138 L 286 120', { color: C.lilac, dur: 1, dots: 1, delay: 1.2 })}${flow('M250 164 H 284', { color: C.lilac, dur: 1, dots: 1, delay: 1.4 })}${txt(265, 212, 'writes everywhere', { size: 11, color: C.muted, d: .9 })}
      `), { label: 'One writing database with read-only copies, or three databases that all accept writes' }),
    },
    {
      tag: 'Try it',
      title: 'Two people, one name',
      body: `<p>A team name is “Tigers”. Asha in Mumbai and Ben in Frankfurt change it <b>almost together</b>. Choose a mode and step through it.</p>
             <p>In the default mode, global tables keep the <b>last write</b>. The <b>strong</b> mode makes sure another Region has the write before saying “done”.</p>`,
      key: 'Fast and sometimes behind, or always the same and slower.',
      mount(el) {
        let k = 'ev', n = 0;
        const S = {
          ev: [['Both see the same name', 'Tigers', 'Tigers', ''], ['Both write; both are told “done”', 'Lions', 'Bears', 'For a moment, the two disagree'], ['The copies meet: the last write wins', 'Bears', 'Bears', 'Asha’s “Lions” is gone, with no error']],
          st: [['Both see the same name', 'Tigers', 'Tigers', ''], ['Asha’s write is copied before “done”', 'Lions', 'Lions', 'Asha waits longer for the answer'], ['Ben’s clashing write gets an error', 'Lions', 'Lions', 'Ben’s app reads again, then retries']],
        };
        const paint = widget(el, {
          view: '0 0 360 150', label: 'Two Regions with a team name',
          controls: `${pills([['ev', 'Default (fast)'], ['st', 'Strong']], k)}<div class="w-row"><button class="w-pill" data-n></button></div>`,
        }, (sv, ro) => {
          const [t, a, b, m] = S[k][n];
          sv.innerHTML = `${tx(180, 20, t, { size: 13, weight: 800 })}${[['Mumbai', a, 14], ['Frankfurt', b, 214]].map(([r, v, x]) => `<rect x="${x}" y="38" width="132" height="88" rx="18" fill="#fff" stroke="${a === b ? C.mint : C.coral}" stroke-width="2.8"/>${tx(x + 66, 60, r, { size: 12, color: C.muted })}${tx(x + 66, 98, v, { size: 22, weight: 800 })}`).join('')}${flow('M150 74 H 210', { color: C.lilac, dur: k === 'st' ? 2 : 1, dots: 1 })}${flow('M210 94 H 150', { color: C.lilac, dur: k === 'st' ? 2 : 1, dots: 1 })}`;
          ro.innerHTML = !n ? note('Press “Next step”') : (k === 'ev' ? bad : good)(m);
          const b2 = el.querySelector('[data-n]'); if (b2) b2.textContent = n < 2 ? 'Next step →' : '↺ Again'; press(el, k);
        });
        paint();
        el.onclick = (e) => { const b = e.target.closest('[data-v]'); if (b) { k = b.dataset.v; n = 0; } else if (e.target.closest('[data-n]')) n = (n + 1) % 3; else return; paint(); };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'Sending people to the right place',
      body: `<p>With several Regions, something must choose. [[Route 53|route-53]] can decide by:</p>
             <ul><li><b>Latency:</b> the Region that answers fastest.</li><li><b>Geolocation:</b> where the person is, for example to follow a country’s rules.</li><li><b>Failover:</b> the spare Region if the main one is ill.</li><li><b>Weighted:</b> 5% here, 95% there, to try something new.</li></ul>`,
      key: 'Choose by speed, by place, by health or by share.',
      scene: () => svg(`
        ${at(14, 104, phone(), { s: 1.05 })}${flow('M66 132 H 94', { color: C.sky, dur: .6, dots: 1, delay: .3 })}${at(96, 106, `<rect width="80" height="52" rx="17" fill="${C.ink}"/>${tx(40, 31, 'Route 53', { size: 13, color: '#fff', weight: 800 })}`, { d: .2 })}
        ${[['Latency', 'the fastest', C.mint], ['Geolocation', 'by country', C.sky], ['Failover', 'the healthy one', C.coral], ['Weighted', '5% and 95%', C.lilac]].map(([t, s, c], i) => `<path d="M178 132 C 196 132, 190 ${48 + i * 54}, 206 ${48 + i * 54}" stroke="${c}" stroke-width="3" fill="none" class="fadein" style="--d:${.5 + i * .15}s"/>${card(208, 25 + i * 54, 138, 46, { title: t, lines: [s], d: .5 + i * .15, size: 12.5 })}`).join('')}
      `, { label: 'Route 53 chooses by latency, geolocation, failover or weight' }),
    },
    {
      tag: 'Careful',
      title: 'Do you really need it?',
      body: `<p>Two Regions mean two bills, two sets of everything, and data that’s sometimes different. AWS’s own guidance says <b>most</b> goals can be met in <b>one</b> Region with several [[Availability Zones|az]].</p>
             <p>Good reasons for more: users far away who need speed, laws about where data lives, or a business that can’t stop even if a whole Region has trouble.</p>`,
      key: 'Several zones: nearly always. Several Regions: only for a good reason.',
      scene: () => svg(`
        ${[['No', 'it sounds professional', cross(), C.coral2], ['No', 'a small shop in one city', cross(), C.coral2], ['Yes', 'players on three continents', check(), C.mint2], ['Yes', 'a law about where data lives', check(), C.mint2]].map(([a, t, ic, f], i) => `<g transform="translate(22 ${20 + i * 52})"><g class="rise" style="--d:${.1 + i * .2}s"><rect width="${i === 3 ? 292 : 316}" height="44" rx="15" fill="${f}"/><g transform="translate(13 11)">${ic}</g>${tx(50, 27, t, { size: 13, anchor: 'start' })}</g></g>`).join('')}
      `, { label: 'Bad and good reasons to use several Regions' }),
    },
    {
      tag: 'Recap',
      title: 'Closer to everyone',
      body: `<ul><li>Distance costs time, and light has a speed limit.</li><li>First <b>CloudFront</b> and <b>Global Accelerator</b>, then more Regions.</li><li><b>One writer</b> is simple. <b>Many writers</b> need a rule for clashes.</li><li><b>Route 53</b> sends people to the right place.</li></ul>`,
      scene: () => svg(`${ground()}${at(180, 128, globe(58))}${[[62, 96], [298, 96], [86, 178], [274, 178]].map(([x, y], i) => `${flow(`M180 128 L ${x} ${y}`, { color: [C.coral, C.mint, C.sun, C.lilac][i], dur: 1.2, dots: 1, delay: .4 + i * .2 })}${at(x - 17, y - 20, server(), { s: .78, d: .2 + i * .15 })}`).join('')}${at(150, 4, nimbus({ mood: 'wow' }), { s: .9, anim: 'float', d: .9 })}`, { label: 'Recap: servers all around a globe' }),
    },
  ],
  quiz: [
    { q: 'Why is an app in Mumbai slow for someone in Brazil, even with big servers?', options: ['Brazil is too warm', 'Signals need time to cover the distance', 'Their phones are old', 'The bill wasn’t paid'], answer: 1, why: 'Even light in fibre needs about 140 ms for that round trip.' },
    { q: 'What should you usually try before adding a second Region?', options: ['CloudFront or Global Accelerator', 'A new logo', 'Ten more Regions', 'A bigger database'], answer: 0, why: 'They’re much simpler and may be enough.' },
    { q: 'DynamoDB global tables, default mode: two people change the same item at once. What happens?', options: ['Both changes are added', 'The last write wins', 'The table is deleted', 'Nobody can write again'], answer: 1, why: 'The earlier change is silently lost, so design for it.' },
    { q: 'How does Aurora Global Database work?', options: ['Writes in one Region, readable copies in others', 'Writes everywhere', 'No copies at all', 'Only on paper'], answer: 0, why: 'One writer, up to 10 read-only Regions.' },
  ],
  recap: 'Go to the <b>edge</b> first, add <b>Regions</b> only for a good reason, and decide early <b>who may write</b>.',
  sources: [
    { label: 'AWS guidance: Multi-Region fundamentals', url: 'https://docs.aws.amazon.com/prescriptive-guidance/latest/aws-multi-region-fundamentals/fundamental-1.html' },
    { label: 'AWS: DynamoDB global tables', url: 'https://aws.amazon.com/dynamodb/global-tables/' },
    { label: 'AWS Docs: How global tables work', url: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/V2globaltables_HowItWorks.html' },
    { label: 'AWS Docs: Aurora Global Database', url: 'https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database.html' },
    { label: 'AWS Docs: What is AWS Global Accelerator?', url: 'https://docs.aws.amazon.com/global-accelerator/latest/dg/what-is-global-accelerator.html' },
    { label: 'AWS Docs: Route 53 routing policies', url: 'https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html' },
  ],
};
