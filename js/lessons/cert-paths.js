import { svg, at, C, server, laptop, person, coin, clock, check, cross, warn, flow, pill, txt, nimbus, ground, bolt } from '../art.js';
import { card, list, grid, area, tx, widget, good, bad, note, pills, press, bar, sortGame } from '../kit.js';
import { doc, steps } from '../icons.js';

const medal = (c = C.sun) => `<path d="M9 0 h10 l5 18 h-8z M33 0 h-10 l-5 18 h8z" fill="${C.coral}"/><circle cx="21" cy="32" r="17" fill="${c}"/><circle cx="21" cy="32" r="11.5" fill="#fff" opacity=".45"/><path d="M21 23 l2.8 5.8 l6.3 .9 l-4.6 4.4 l1.1 6.3 l-5.6 -3 l-5.6 3 l1.1 -6.3 l-4.6 -4.4 l6.3 -.9z" fill="#fff"/>`;

export default {
  id: 'cert-paths',
  title: 'Certificates and your next step',
  steps: [
    {
      tag: 'Story',
      title: 'You made it!',
      body: `<p>You started with “What is a server?” Now you can talk about landing zones and load shedding. Be proud!</p>
             <p>Many people now ask: “Should I get an <b>AWS certificate</b>?” It isn’t magic, and you don’t need one to build things. But it gives your learning a goal, and some employers look for it. Let’s see how it works.</p>`,
      key: 'Skills first. The certificate shows them to others.',
      scene: () => svg(`${ground()}${[0, 1, 2, 3].map((i) => `<rect x="${30 + i * 62}" y="${168 - i * 32}" width="62" height="${36 + i * 32}" fill="${[C.mint, C.sky, C.lilac, C.coral][i]}"/>`).join('')}${txt(61, 222, 'Beginner', { size: 10.5, d: .1 })}${txt(123, 222, 'Interm.', { size: 10.5, d: .2 })}${txt(185, 222, 'Advanced', { size: 10.5, d: .3 })}${txt(247, 222, 'Profess.', { size: 10.5, d: .4 })}${at(228, 14, person({ color: C.sun }), { s: 1.2, d: .6 })}${at(290, 62, medal(), { s: 1.15, d: 1 })}`, { label: 'A person stands on the top of four steps next to a medal' }),
    },
    {
      tag: 'Big idea',
      title: 'Four kinds of certificate',
      body: `<ul><li><b>Foundational:</b> the basic ideas. No experience needed.</li><li><b>Associate:</b> you can design and build normal systems.</li><li><b>Professional:</b> large, complicated systems.</li><li><b>Specialty:</b> one deep topic, such as security.</li></ul>
             <p>There’s <b>no required order</b>. You may sit any exam first, even if starting low is kinder.</p>
             <p><small>Our levels on SeeStack have similar names, but they’re not official AWS levels.</small></p>`,
      key: 'Start where you are, not where it looks impressive.',
      scene: () => svg(`
        ${[['Foundational', 'ideas', C.mint, 250], ['Associate', 'build', C.sky, 210], ['Professional', 'complex systems', C.lilac, 170]].map(([t, s, c, w], i) => at(150 - w / 2, 160 - i * 60, `<rect width="${w}" height="52" rx="16" fill="${c}"/>${tx(w / 2, 24, t, { size: 14, color: '#fff', weight: 800 })}${tx(w / 2, 41, s, { size: 11.5, color: '#fff' })}`, { d: i * .3 })).join('')}${at(262, 40, `<rect width="84" height="104" rx="17" fill="${C.coral}"/><g transform="translate(22 10)">${medal('#FFD97A')}</g>${tx(42, 84, 'Specialty', { size: 12.5, color: '#fff', weight: 800 })}`, { d: 1 })}
      `, { label: 'Foundational, associate and professional steps with specialty next to them' }),
    },
    {
      tag: 'Try it',
      title: 'Compare three exams',
      body: `<p>Tap an exam to see its facts. These are from AWS’s own pages in <b>December 2026</b>. Check again before you book, because they change.</p>`,
      key: 'Cloud Practitioner, then Solutions Architect – Associate: a common start.',
      mount(el) {
        const E = { clf: ['Cloud Practitioner', 'Foundational', 90, 65, 100, 700, 'no experience needed', C.mint], saa: ['Solutions Architect – Associate', 'Associate', 130, 65, 150, 720, 'about 1 year suggested', C.sky], sap: ['Solutions Architect – Professional', 'Professional', 180, 75, 300, 750, '2 or more years suggested', C.lilac] }; let k = 'clf';
        const paint = widget(el, {
          view: '0 0 360 176', label: 'Facts about the chosen AWS exam', controls: pills([['clf', 'Practitioner'], ['saa', 'Associate'], ['sap', 'Professional']], k),
        }, (sv, ro) => {
          const [n, l, m, q, p, s, x, c] = E[k];
          sv.innerHTML = `<rect x="10" y="6" width="340" height="48" rx="16" fill="${c}"/>${tx(180, 27, n, { size: 14, color: '#fff', weight: 800 })}${tx(180, 44, l, { size: 11.5, color: '#fff' })}${[[`${m} min`, 'time'], [q, 'questions'], [`$${p}`, 'price'], [s, 'to pass, of 1,000']].map(([a, b], i) => `<rect x="${10 + (i % 2) * 173}" y="${64 + Math.floor(i / 2) * 56}" width="167" height="49" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/>${tx(22 + (i % 2) * 173, 96 + Math.floor(i / 2) * 56, a, { size: 18, anchor: 'start', weight: 800 })}${tx(168 + (i % 2) * 173, 94 + Math.floor(i / 2) * 56, b, { size: 10.5, anchor: 'end', color: C.muted })}`).join('')}`;
          ro.innerHTML = note(x.replace(/^./, (z) => z.toUpperCase())); press(el, k);
        });
        el.onclick = (e) => { const b = e.target.closest('[data-v]'); if (b) { k = b.dataset.v; paint(); } };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'What the associate exam asks',
      body: `<p>The <b>Solutions Architect – Associate</b> exam has four parts, and you’ve met all of them here:</p>
             <ul><li><b>Secure</b> designs: 30%</li><li><b>Resilient</b> designs (they keep working): 26%</li><li><b>High-performing</b> designs: 24%</li><li><b>Cost-optimized</b> designs: 20%</li></ul>
             <p>Do they remind you of the [[Well-Architected|well-architected]] pillars? They should.</p>`,
      key: 'The exam asks: “Which design fits these needs best?”',
      scene: () => svg(`${[['Secure', 30, C.coral], ['Resilient', 26, C.mint], ['Fast', 24, C.sky], ['Low cost', 20, C.sun]].map(([t, v, c], i) => `${txt(92, 56 + i * 48, t, { size: 13, anchor: 'end', d: .1 + i * .2 })}<g class="rise" style="--d:${.1 + i * .2}s"><rect x="104" y="${36 + i * 48}" width="${v * 6.4}" height="32" rx="11" fill="${c}"/></g>${txt(114 + v * 6.4, 57 + i * 48, `${v}%`, { size: 14, anchor: 'start', weight: 800, d: .3 + i * .2 })}`).join('')}`, { label: 'Secure 30, resilient 26, fast 24, low cost 20 percent' }),
    },
    {
      tag: 'Try it',
      title: 'Think like the exam',
      body: `<p>Exam questions describe a need, and several answers <b>could</b> work. Find the key words, then pick the best fit. Here are five in that style, written by us.</p>`,
      mount: (el) => sortGame(el, {
        prompt: 'Which pillar decides?',
        bins: [{ id: 'sec', name: 'Secure', sub: 'protect' }, { id: 'res', name: 'Resilient', sub: 'keep working' }, { id: 'perf', name: 'Fast', sub: 'performance' }, { id: 'cost', name: 'Low cost', sub: 'save' }],
        items: [
          ['“…must keep running if one Availability Zone fails”', 'res', 'Think: several zones, Multi-AZ, Auto Scaling.'],
          ['“…the most cost-effective way to keep files that are rarely opened”', 'cost', 'Think: a colder S3 storage class.'],
          ['“…users on other continents complain about slow pages”', 'perf', 'Think: CloudFront.'],
          ['“…the app needs to read S3 without storing long-term keys”', 'sec', 'Think: an IAM role.'],
          ['“…orders must not be lost when the payment service is down”', 'res', 'Think: a queue between them.'],
        ],
      }),
    },
    {
      tag: 'Try it',
      title: 'Make a study plan',
      body: `<p>Suppose you want to study for 80 hours. (That’s just an example: some need less, others far more.) How much time do you have?</p>`,
      key: 'A little every day beats one long night.',
      mount(el) {
        let m = 45, d = 5;
        const paint = widget(el, {
          view: '0 0 360 150', label: 'Weeks needed for an 80-hour study plan',
          controls: `<label class="w-ctrl">Minutes a day <input type="range" data-m min="15" max="180" step="15" value="${m}"></label><label class="w-ctrl">Days a week <input type="range" data-d min="1" max="7" value="${d}"></label>`,
        }, (sv, ro) => {
          const h = m * d / 60, w = Math.ceil(80 / h), N = Math.min(w, 60);
          sv.innerHTML = `${tx(180, 24, `${h % 1 ? h.toFixed(1) : h} hour${h === 1 ? '' : 's'} a week → ${w} week${w > 1 ? 's' : ''}`, { size: 16, weight: 800 })}${Array.from({ length: N }, (_, i) => { const p = (i + 1) / w; return `<rect x="${33 + (i % 15) * 20}" y="${42 + Math.floor(i / 15) * 20}" width="16" height="16" rx="5" fill="${p <= .5 ? C.sky : p <= .8 ? C.mint : C.sun}"/>`; }).join('')}${[['learn', C.sky], ['build', C.mint], ['practice tests', C.sun]].map(([t, c], i) => `<rect x="${[48, 128, 206][i]}" y="130" width="12" height="12" rx="4" fill="${c}"/>${tx([65, 145, 223][i], 140, t, { size: 11.5, anchor: 'start' })}`).join('')}${w > 60 ? tx(345, 116, '+ more', { size: 11, anchor: 'end', color: C.muted }) : ''}`;
          ro.innerHTML = w > 40 ? note('Long, but possible. Can you find one more day?') : h > 15 ? bad('Very intense: don’t burn out') : good('A realistic plan');
        });
        el.oninput = (e) => { if (e.target.matches('[data-m]')) m = +e.target.value; else d = +e.target.value; paint(); };
        return () => { el.oninput = null; };
      },
    },
    {
      tag: 'Careful',
      title: 'Good to know before you pay',
      body: `<ul><li>A certificate is valid for <b>3 years</b>. Then you renew it.</li><li>If you fail, you can try again after <b>14 days</b>, at full price.</li><li>Wrong answers <b>don’t</b> cost points, so never leave one empty.</li>
             <li>After passing one exam, you get <b>50% off</b> the next.</li><li>Stay away from “real exam questions” for sale (“dumps”). They break the rules, and they’re often wrong.</li></ul>
             <p><b>AWS Skill Builder</b> is the official learning site, and it has many free courses.</p>`,
      key: 'Learn it, build it, then book it.',
      scene: () => svg(`${grid([
        { title: '3 years', lines: ['valid'], icon: clock(), color: C.sky, size: 13 },
        { title: '14 days', lines: ['wait, then retry'], icon: doc(), color: C.lilac, size: 13 },
        { title: 'No minus', lines: ['so always guess'], icon: check(), color: C.mint, size: 13 },
        { title: '50% off', lines: ['your next exam'], icon: coin('$'), color: C.sun, size: 13 },
      ], { y: 24, h: 78, gap: 10 })}${pill(150, 216, 'no “dumps”, please', { bg: C.coral, size: 12, d: 1 })}`, { label: 'Valid three years, 14 days before a retry, no minus points, half price next exam' }),
    },
    {
      tag: 'Recap',
      title: 'Now build something',
      body: `<p>Reading is the start. The real learning comes from building. Three ideas, from small to big:</p>
             <ul><li>Put your own page on <b>S3 and CloudFront</b>.</li><li>Build a small to-do app with <b>API Gateway, Lambda and DynamoDB</b>.</li><li>Draw the design of an app you love, and check it with the <b>six pillars</b>.</li></ul>
             <p>Set a <b>budget alert</b> first, and delete what you no longer use. Well done, architect!</p>`,
      scene: () => svg(`${ground()}${at(36, 104, laptop(), { s: 1.55 })}${at(262, 78, medal(), { s: 1.9, d: .5 })}${at(148, 34, nimbus({ mood: 'wow' }), { s: 1.25, anim: 'float', d: .3 })}${[[34, 44, C.coral], [92, 24, C.sun], [244, 30, C.mint], [322, 60, C.sky], [306, 26, C.lilac], [60, 78, C.mint], [130, 60, C.sky]].map(([x, y, c], i) => `<rect x="${x}" y="${y}" width="9" height="9" rx="2.5" fill="${c}" transform="rotate(${i * 27} ${x} ${y})" class="pop" style="--d:${.6 + i * .1}s"/>`).join('')}`, { label: 'Nimbus celebrates with a laptop, a medal and confetti' }),
    },
  ],
  quiz: [
    { q: 'You’re new to the cloud and want a first certificate. Which is the gentlest start?', options: ['Solutions Architect – Professional', 'Cloud Practitioner', 'A specialty', 'None is allowed'], answer: 1, why: 'It’s foundational and needs no experience.' },
    { q: 'You don’t know an exam answer. What do you do?', options: ['Leave it empty', 'Guess, because wrong answers don’t cost points', 'Leave the room', 'Write a poem'], answer: 1, why: 'An empty answer surely scores nothing.' },
    { q: 'How long is an AWS certificate valid?', options: ['Forever', '3 years', '6 months', '10 years'], answer: 1, why: 'Services change a lot, so you renew it.' },
    { q: 'What teaches you most?', options: ['Collecting old exam questions', 'Building small projects and reading why things work', 'Watching videos at double speed', 'Learning prices by heart'], answer: 1, why: 'Then the exam questions feel familiar.' },
  ],
  recap: 'You finished all four levels! A certificate is a good <b>goal</b>, but what you <b>build</b> is what you really know.',
  sources: [
    { label: 'AWS: Certification overview', url: 'https://aws.amazon.com/certification/' },
    { label: 'AWS: Cloud Practitioner exam', url: 'https://aws.amazon.com/certification/certified-cloud-practitioner/' },
    { label: 'AWS: Solutions Architect – Associate exam', url: 'https://aws.amazon.com/certification/certified-solutions-architect-associate/' },
    { label: 'AWS: Solutions Architect – Professional exam', url: 'https://aws.amazon.com/certification/certified-solutions-architect-professional/' },
    { label: 'AWS: Associate exam guide (domains)', url: 'https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html' },
    { label: 'AWS: Rules after testing (retakes)', url: 'https://aws.amazon.com/certification/policies/after-testing/' },
    { label: 'AWS: Recertification', url: 'https://aws.amazon.com/certification/recertification/' },
    { label: 'AWS Skill Builder', url: 'https://skillbuilder.aws/' },
  ],
};
