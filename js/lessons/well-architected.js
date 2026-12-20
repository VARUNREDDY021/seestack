import { svg, at, C, server, person, coin, gear, lock, bolt, check, cross, warn, flow, pill, txt, nimbus, ground, office, globe } from '../art.js';
import { card, grid, area, tx, widget, good, bad, note, pills, sortGame, versus } from '../kit.js';
import { shield, doc } from '../icons.js';

const leaf = (c = C.mint) => `<path d="M3 23 C 1 9, 11 2, 24 2 C 24 15, 17 25, 3 23z" fill="${c}"/><path d="M4 22 L16 10" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>`;

export default {
  id: 'well-architected',
  title: 'Six pillars of good design',
  steps: [
    {
      tag: 'Story',
      title: 'The house inspector',
      body: `<p>Anyone can draw a house. Before people move in, an inspector walks round with a list. Are the wires safe? Will the roof hold? Where’s the fire exit?</p>
             <p>AWS has a list like that for cloud systems. It’s called the <b>[[Well-Architected Framework|well-architected]]</b>, and it has <b>six pillars</b>.</p>
             <p>Welcome to the Professional level. From here on, the question changes from “how does it work?” to “<b>what should we choose?</b>”</p>`,
      key: 'A good design answers questions before trouble asks them.',
      scene: () => svg(`${ground()}
        ${at(34, 72, office(), { s: 1.5 })}${at(176, 124, person({ color: C.coral }), { s: 1.5, d: .3 })}
        <g transform="translate(236 46)"><g class="rise" style="--d:.5s"><rect width="104" height="136" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="2"/><rect x="34" y="-8" width="36" height="16" rx="6" fill="${C.ink2}"/>${['safe?', 'strong?', 'fast?', 'cheap?'].map((t, i) => `<g transform="translate(12 ${20 + i * 28}) scale(.8)">${i === 2 ? cross() : check()}</g>${tx(38, 34 + i * 28, t, { size: 12, anchor: 'start' })}`).join('')}</g></g>
      `, { label: 'An inspector checks a building against a list' }),
    },
    {
      tag: 'Big idea',
      title: 'The six pillars',
      body: `<ul><li><b>Operational excellence:</b> run it well and keep improving.</li><li><b>Security:</b> protect data and systems.</li><li><b>Reliability:</b> it works, and recovers when something breaks.</li>
             <li><b>Performance efficiency:</b> use the right resources as needs change.</li><li><b>Cost optimization:</b> don’t pay for what brings no value.</li><li><b>Sustainability:</b> waste less energy.</li></ul>`,
      key: 'Forget one pillar, and the roof starts to lean.',
      scene: () => svg(`
        <path d="M180 14 L338 66 H22z" fill="${C.ink}"/>${txt(180, 54, 'a good design', { size: 13, color: '#fff' })}
        ${[['Operate', gear(C.sky), C.sky, C.sky2], ['Secure', shield(C.coral), C.coral, C.coral2], ['Reliable', check(), C.mint, C.mint2], ['Fast', bolt(), C.sun, C.sun2], ['Cost', coin('$'), C.lilac, C.lilac2], ['Green', leaf(), C.mint, C.mint2]].map(([t, ic, c, f], i) => `<g transform="translate(${26 + i * 52.5} 72)"><g class="rise" style="--d:${.1 + i * .15}s"><rect width="46" height="132" rx="8" fill="${f}" stroke="${c}" stroke-width="1.8"/><g transform="translate(${i === 2 ? 12 : i === 3 ? 14 : i === 0 ? 10 : i === 4 ? 11 : 11} 20) scale(${i === 0 ? .85 : .95})">${ic}</g>${tx(23, 82, t, { size: 10 })}</g></g>`).join('')}
        <rect x="18" y="206" width="324" height="12" rx="5" fill="${C.ink2}"/>
      `, { label: 'Six pillars hold up a roof: operate, secure, reliable, fast, cost and green' }),
    },
    {
      tag: 'Try it',
      title: 'Which pillar is missing?',
      body: `<p>Read each complaint and find the pillar that was forgotten.</p>`,
      mount: (el) => sortGame(el, {
        prompt: 'Which pillar?',
        bins: [{ id: 'sec', name: 'Security', sub: 'protect' }, { id: 'rel', name: 'Reliability', sub: 'recover' }, { id: 'cost', name: 'Cost', sub: 'no waste' }, { id: 'ops', name: 'Operations', sub: 'run it well' }],
        items: [
          ['One database, no standby, no backup', 'rel', 'One failure and everything stops. That’s a reliability problem.'],
          ['Twenty test servers run all weekend with nobody using them', 'cost', 'You pay for hours that bring no value.'],
          ['Everyone shares one admin password', 'sec', 'You can’t limit it, and you can’t see who did what.'],
          ['Nobody knows how to release a new version except Ravi', 'ops', 'Good operations means steps that are written down and automated.'],
          ['After an outage, the team just moved on', 'ops', 'Learn from failures, or you’ll repeat them.'],
        ],
      }),
    },
    {
      tag: 'Big idea',
      title: 'The pillars pull on each other',
      body: `<p>A second Region makes you safer, and the bill bigger. More checks make you more secure, and sometimes slower.</p>
             <p>That’s a <b>[[trade-off]]</b>: you give a little of one thing to get more of another. There’s no “best” design, only the best one <b>for this job</b>.</p>`,
      key: 'An architect’s favourite answer: “It depends on what you need.”',
      scene: () => svg(`${ground()}
        <path d="M180 96 L160 200 H200z" fill="${C.ink2}"/><g transform="rotate(-9 180 96)"><rect x="46" y="90" width="268" height="11" rx="5.5" fill="${C.ink}"/>
        ${at(62, 40, `<rect width="74" height="50" rx="13" fill="${C.mint}"/>${tx(37, 22, 'more', { size: 11, color: '#fff' })}${tx(37, 38, 'safety', { size: 13, color: '#fff', weight: 800 })}`, { d: .2 })}
        ${at(224, 40, `<rect width="74" height="50" rx="13" fill="${C.sun}"/>${tx(37, 22, 'lower', { size: 11 })}${tx(37, 38, 'cost', { size: 13, weight: 800 })}`, { d: .4 })}</g><circle cx="180" cy="96" r="9" fill="${C.coral}"/>
      `, { label: 'Safety and lower cost sit on two ends of a seesaw' }),
    },
    {
      tag: 'Try it',
      title: 'Design for the customer',
      body: `<p>Pick a customer, then choose a design that meets their needs <b>without overspending</b>. The small line on each bar shows what they need.</p>
             <p><small>(The scores are simplified for this game.)</small></p>`,
      key: 'Meet the need. Don’t buy more than it.',
      mount(el) {
        const CU = { school: ['School project', 20, 25, 35], shop: ['Online shop', 60, 60, 65], bank: ['Payment system', 90, 60, 100] };
        const P = [['One zone', 'Two zones', 'Two Regions'], ['Small servers', 'Auto Scaling', 'Huge servers']];
        const REL = [25, 70, 95], RC = [10, 25, 60], SP = [30, 75, 80], SC = [12, 25, 55];
        let cu = 'school', a = 0, b = 0;
        const paint = widget(el, {
          view: '0 0 360 138', label: 'Reliability, speed and cost of a design compared with what the customer needs',
          controls: `${pills([['school', 'School'], ['shop', 'Shop'], ['bank', 'Payments']], cu)}<div class="w-row">${[0, 1].map((r) => `<button class="w-pill" data-c="${r}"></button>`).join('')}</div>`,
        }, (sv, ro) => {
          const [n, r, s, c] = CU[cu], R = REL[a], S = SP[b], K = RC[a] + SC[b], X = (v) => 104 + v * 2;
          const row = (y, t, v, need, max) => { const ok = max ? v <= need : v >= need; return `${tx(96, y + 16, t, { size: 11.5, anchor: 'end' })}<rect x="104" y="${y}" width="232" height="24" rx="8" fill="#fff" stroke="#DCE2F5"/><rect x="104" y="${y}" width="${Math.min(232, v * 2)}" height="24" rx="8" fill="${ok ? C.mint : C.coral}"/><path d="M${X(need)} ${y - 5} v34" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>`; };
          sv.innerHTML = `${tx(180, 18, n, { size: 14, weight: 800 })}${row(34, 'Reliable', R, r)}${row(69, 'Fast', S, s)}${row(104, 'Cost', K, c, 1)}`;
          const miss = [R < r && 'not reliable enough', S < s && 'too slow', K > c && 'too expensive'].filter(Boolean);
          ro.innerHTML = miss.length ? bad(miss.join(' and ').replace(/^./, (x) => x.toUpperCase())) : good('A good fit for this customer!');
          el.querySelectorAll('[data-v]').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.v === cu)));
          el.querySelectorAll('[data-c]').forEach((x, i) => (x.textContent = `🔁 ${P[i][[a, b][i]]}`));
        });
        paint();
        el.onclick = (e) => { const v = e.target.closest('[data-v]'), c = e.target.closest('[data-c]'); if (v) cu = v.dataset.v; else if (c) { if (c.dataset.c === '0') a = (a + 1) % 3; else b = (b + 1) % 3; } else return; paint(); };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'A review is a conversation',
      body: `<p>The framework is a set of questions, such as “How do you back up data?” The <b>AWS Well-Architected Tool</b> in the console lists them, keeps your answers and points out risks. The tool has no extra charge.</p>
             <p>Nobody should feel judged. The goal is a short list of <b>what to fix first</b>. Do it early, and again after big changes.</p>`,
      key: 'Ask, find the risks, fix the biggest first.',
      scene: () => svg(`
        ${at(16, 126, person({ color: C.sky }), { s: 1.4 })}${at(302, 126, person({ color: C.lilac }), { s: 1.4, d: .2 })}
        ${card(62, 24, 170, 44, { title: 'How do you back up?', d: .3, size: 12.5 })}${card(128, 76, 170, 44, { title: 'Nightly, but untested', d: .8, size: 12, fill: C.sky2 })}
        <g transform="translate(74 134)"><g class="rise" style="--d:1.3s"><rect width="212" height="78" rx="15" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/>${tx(14, 21, 'Fix first', { size: 12.5, anchor: 'start', weight: 800 })}${[['High', 'test a restore', C.coral, '#fff'], ['Medium', 'add an alarm', C.sun, C.ink]].map(([l, t, c, f], i) => `<rect x="14" y="${29 + i * 23}" width="56" height="18" rx="9" fill="${c}"/>${tx(42, 42 + i * 23, l, { size: 10, color: f })}${tx(80, 42 + i * 23, t, { size: 11, anchor: 'start' })}`).join('')}</g></g>
      `, { label: 'Two people talk about backups and make a list of what to fix first' }),
    },
    {
      tag: 'Careful',
      title: 'Write down why',
      body: `<p>Two years later someone asks: “Why on earth did we choose this?” If nobody remembers, people undo good decisions and repeat bad ones.</p>
             <p>So write a short note for each big choice: <b>the problem, what you chose, what you gave up</b>. It’s called an <b>architecture decision record</b>, or <b>[[ADR|adr]]</b>.</p>
             <p>Spend most time on decisions that are <b>hard to undo</b>. For easy ones, choose quickly and try.</p>`,
      key: 'Hard to undo? Think slowly. Easy to undo? Just try.',
      scene: () => svg(`
        <g transform="translate(18 24)"><g class="rise"><rect width="176" height="194" rx="16" fill="#fff" stroke="${C.sky}" stroke-width="2.2"/>${tx(16, 28, 'Decision 12', { size: 14, anchor: 'start', weight: 800 })}${[['Problem', 'orders arrive in bursts'], ['We chose', 'a queue (SQS)'], ['We gave up', 'instant answers'], ['Date', '16 Dec 2026']].map(([a, b], i) => `${tx(16, 56 + i * 36, a, { size: 10.5, anchor: 'start', color: C.sky, weight: 800 })}${tx(16, 71 + i * 36, b, { size: 11.5, anchor: 'start', weight: 600 })}`).join('')}</g></g>
        ${[['easy to undo', 'a server size', C.mint, C.mint2], ['hard to undo', 'the main database', C.coral, C.coral2]].map(([a, b, c, f], i) => `<g transform="translate(208 ${40 + i * 88})"><g class="rise" style="--d:${.5 + i * .4}s"><rect width="138" height="72" rx="16" fill="${f}" stroke="${c}" stroke-width="2.2"/>${tx(69, 32, a, { size: 13, weight: 800 })}${tx(69, 51, b, { size: 11, color: C.ink2 })}</g></g>`).join('')}
      `, { label: 'A decision note with problem, choice and what was given up, next to easy and hard decisions' }),
    },
    {
      tag: 'Recap',
      title: 'Think like an architect',
      body: `<ul><li>Six pillars: operations, security, reliability, performance, cost, sustainability.</li><li>They pull on each other, so every design is a <b>trade-off</b>.</li><li>Start from what the customer needs.</li><li>Review often, and write down <b>why</b>.</li></ul>`,
      scene: () => svg(`${ground()}<path d="M180 60 L300 104 H60z" fill="${C.ink}"/>${[C.sky, C.coral, C.mint, C.sun, C.lilac, '#0E9C7B'].map((c, i) => `<g transform="translate(${74 + i * 37} 108)"><g class="rise" style="--d:${i * .12}s"><rect width="27" height="92" rx="6" fill="${c}"/></g></g>`).join('')}<rect x="58" y="200" width="244" height="11" rx="5" fill="${C.ink2}"/>${at(142, 8, nimbus({ mood: 'wow' }), { s: 1, anim: 'float', d: .9 })}`, { label: 'Recap: a building with six coloured pillars' }),
    },
  ],
  quiz: [
    { q: 'How many pillars does the Well-Architected Framework have?', options: ['Three', 'Four', 'Six', 'Ten'], answer: 2, why: 'Operational excellence, security, reliability, performance efficiency, cost optimization and sustainability.' },
    { q: 'A small internal tool may be offline for a day. Someone proposes two Regions. What do you say?', options: ['Yes, always use two Regions', 'It’s more than this tool needs', 'Use five Regions', 'Delete the tool'], answer: 1, why: 'It costs more without giving the users anything they need. That’s a poor [[trade-off]].' },
    { q: 'What’s the result of a good review?', options: ['Someone gets blamed', 'A list of risks, with the biggest first', 'A longer bill', 'A new logo'], answer: 1, why: 'It’s a conversation that ends with clear next steps.' },
    { q: 'Which decision deserves the most thinking time?', options: ['A server size you can change tomorrow', 'The colour of a button', 'A main database that everything will depend on', 'The name of a test file'], answer: 2, why: 'It’s hard to undo. Write down why you chose it, in an [[ADR|adr]].' },
  ],
  recap: 'The <b>Well-Architected Framework</b> gives you six pillars to check. Good design means choosing the right <b>trade-offs</b> for the job.',
  sources: [
    { label: 'AWS Well-Architected Framework: Definitions and pillars', url: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/definitions.html' },
    { label: 'AWS Well-Architected Framework: Introduction', url: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html' },
    { label: 'AWS: Well-Architected Tool (no additional charge)', url: 'https://aws.amazon.com/well-architected-tool/' },
    { label: 'AWS guidance: Architectural decision records', url: 'https://docs.aws.amazon.com/prescriptive-guidance/latest/architectural-decision-records/adr-process.html' },
  ],
};
