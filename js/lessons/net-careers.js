import { svg, at, C, laptop, person, check, warn, flow, pill, txt, nimbus, ground, drawLine, bubble } from '../art.js';
import { router, switchBox, terminal, stat } from '../art2.js';
import { tx, card, list, widget, note, good, versus, pills, press } from '../kit.js';

// Small flag on a pole, ~22 x 30.
const flag = (c = C.coral) => `<path d="M2 0 V30" stroke="${C.ink2}" stroke-width="2.4" stroke-linecap="round"/><path d="M3 1 H22 L17 7 L22 13 H3z" fill="${c}"/>`;

// Mountain backdrop for the trail scenes.
const hills = () => `<path d="M0 232 L92 112 L150 168 L236 52 L360 206 V260 H0z" fill="#C9D7FF" opacity=".75"/><path d="M236 52 L210 86 L226 82 L238 92 L252 78 L262 86z" fill="#fff" opacity=".9"/>`;

const PATHS = {
  new: { label: 'I’m brand new', steps: [['Finish this course', 'all four levels', C.sky], ['Build a home lab', 'Wireshark, simulators', C.mint], ['First certificate', 'Network+ or CCST', C.sun], ['Then CCNA', 'when you’re ready', C.coral]], tip: 'Start broad, then add a vendor certificate.' },
  cisco: { label: 'My job uses Cisco', steps: [['CCNA', 'associate level', C.sky], ['Lab every topic', 'real or simulated', C.mint], ['CCNP Enterprise', 'professional level', C.lilac], ['CCIE, maybe', 'expert level', C.coral]], tip: 'Go deep on the gear you use every day.' },
  free: { label: 'No exam money yet', steps: [['Capture your own traffic', 'Wireshark is free', C.mint], ['Build the office design', 'from the last lesson', C.sky], ['Read the exam topics', 'on the official page', C.sun], ['Book an exam later', 'when you can', C.lilac]], tip: 'Skills first. The exam only proves them.' },
};

export default {
  id: 'net-careers',
  title: 'Certifications and next steps',
  steps: [
    {
      tag: 'Story',
      title: 'Signposts on a trail',
      body: `<p>Hiking up a mountain, signposts tell you how far you’ve come. They don’t carry you up: your legs do.</p>
             <p><b>[[Certifications|certification]]</b> are signposts for your skills. Each one shows you studied a set list of topics and passed the exam. The climbing is the practice you put in.</p>`,
      key: 'Certificates mark progress; practice is the climb.',
      scene: () => svg(`${hills()}${ground()}
        <path d="M30 230 C 80 210, 60 188, 112 176 S 150 140, 190 132 S 230 98, 236 70" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="2 10" class="fadein" style="--d:.2s"/>
        ${[[100, 150, C.sun, 'Network+'], [178, 104, C.sky, 'CCNA'], [222, 62, C.lilac, 'CCNP'], [242, 26, C.coral, 'CCIE']].map(([x, y, c, l], i) => `${at(x, y, flag(c), { d: .4 + i * .2 })}${pill(x + (i === 3 ? 62 : -36), y + (i === 3 ? 8 : 6), l, { bg: c, fg: i === 0 ? C.ink : '#fff', size: 10, d: .5 + i * .2 })}`).join('')}
        ${at(26, 178, person({ color: C.coral }), { s: 1.05, d: .2 })}
        ${bubble(14, 92, ['Where do', 'I start?'], { w: 86, d: 1.3 })}
      `, { label: 'A trail up a mountain with flags for Network+, CCNA, CCNP and CCIE; a hiker at the bottom' }),
    },
    {
      tag: 'Big idea',
      title: 'Any brand, or one brand',
      body: `<ul><li><b>[[Vendor-neutral|vendor-neutral]]</b>: CompTIA <b>[[Network+|network-plus]]</b> covers networking ideas regardless of which company made the equipment.</li>
             <li><b>Vendor</b>: Cisco’s <b>[[CCNA|ccna]]</b> and its higher levels are set by one maker and built around its products.</li></ul>
             <p>Neither is “better”: they suit different goals.</p>`,
      key: 'Network+ is brand-free; CCNA is Cisco’s own.',
      scene: () => svg(versus(
        { title: 'Vendor-neutral', color: C.sun, icon: `<g transform="translate(-26 4)">${router({ color: C.sky })}</g><g transform="translate(26 4) scale(.7)">${router({ color: C.coral })}</g>`, lines: ['CompTIA Network+', 'any brand of gear', 'ideas and', 'troubleshooting'] },
        { title: 'Vendor', color: C.sky, icon: `<g transform="translate(-26 10)">${switchBox({ color: C.steel })}</g>`, lines: ['Cisco CCNA', 'set by one maker', 'its devices', 'and commands'] },
        { y: 20, h: 214 }), { label: 'Vendor-neutral Network+ covers any brand; vendor certificates like Cisco CCNA focus on one maker' }),
    },
    {
      tag: 'Fact',
      title: 'CompTIA Network+ (as of December 2026)',
      body: `<ul><li>Exam <b>N10-009</b>, launched June 2024. CompTIA estimates it will retire in 2027.</li><li>Up to <b>90 questions</b> in <b>90 minutes</b>, multiple-choice and hands-on tasks. Pass mark: <b>720</b> on a 100–900 scale.</li><li>Valid for <b>three years</b>, then renewed through CompTIA’s continuing education programme.</li></ul>
             <p>CompTIA suggests A+ and 9–12 months of hands-on work first. Check comptia.org for the current price.</p>`,
      key: 'N10-009: 90 questions, 90 minutes, 720 to pass, valid 3 years.',
      scene: () => svg(`
        ${stat(14, 18, 'N10-009', 'exam code', { color: C.sun, w: 104 })}${stat(128, 18, '90 min', 'up to 90 questions', { color: C.sky, w: 104, d: .15 })}${stat(242, 18, '720', 'pass mark of 900', { color: C.mint, w: 104, d: .3 })}
        ${txt(16, 110, 'What the exam covers', { size: 11.5, anchor: 'start', d: .4 })}
        ${(() => { let x = 14; return [[24, C.coral, 'troubleshooting'], [23, C.sky, 'concepts'], [20, C.lilac, 'implementation'], [19, C.mint, 'operations'], [14, C.sun, 'security']].map(([p, c, l], i) => { const w = p * 3.32, o = `<rect x="${x.toFixed(1)}" y="120" width="${(w - 2).toFixed(1)}" height="30" rx="7" fill="${c}" class="grow-x" style="--d:${(.5 + i * .12).toFixed(2)}s"/>${tx(x + w / 2 - 1, 140, `${p}%`, { size: 11, color: i === 4 ? C.ink : '#fff', weight: 800 })}<g class="fadein" style="--d:${(.9 + i * .1).toFixed(2)}s"><circle cx="${i < 3 ? 22 + i * 112 : 22 + (i - 3) * 112}" cy="${i < 3 ? 172 : 194}" r="5" fill="${c}"/>${tx(i < 3 ? 32 + i * 112 : 32 + (i - 3) * 112, i < 3 ? 176 : 198, l, { size: 10.5, anchor: 'start', color: C.ink2 })}</g>`; x += w; return o; }).join(''); })()}
        ${pill(180, 234, 'as of December 2026 · check comptia.org', { bg: C.ink, size: 10, d: 1.3 })}
      `, { label: 'Network+ exam N10-009: 90 minutes, 720 to pass; domains troubleshooting 24, concepts 23, implementation 20, operations 19, security 14 percent' }),
    },
    {
      tag: 'Fact',
      title: 'Cisco CCNA (as of December 2026)',
      body: `<ul><li>Exam <b>200-301</b>, 120 minutes. No formal prerequisites. Valid for <b>three years</b>. Cisco lists it at <b>US$300</b>.</li>
             <li>A new version arrives soon: the last day for <b>v1.1</b> is <b>2 February 2027</b>, and <b>v2.0</b> starts on <b>3 February 2027</b>. Its topic list adds AI, next to routing, switching, services, security and operations.</li></ul>`,
      key: '200-301, 120 minutes, US$300; v2.0 from 3 February 2027.',
      scene: () => svg(`
        ${stat(14, 18, '200-301', 'exam number', { color: C.sky, w: 104 })}${stat(128, 18, '120 min', 'one exam', { color: C.lilac, w: 104, d: .15 })}${stat(242, 18, 'US$300', 'Cisco list price', { color: C.mint, w: 104, d: .3 })}
        ${drawLine('M30 170 H330', { color: C.ink2, width: 3, len: 310, d: .4 })}
        ${[[50, C.muted, 'today', 'Dec 2026'], [190, C.coral, 'v1.1 last day', '2 Feb 2027'], [300, C.mint, 'v2.0 first day', '3 Feb 2027']].map(([x, c, a, b], i) => `<circle cx="${x}" cy="170" r="8" fill="${c}" stroke="#fff" stroke-width="2.4" class="pop" style="--d:${(.6 + i * .25).toFixed(2)}s"/>${pill(x, 140, a, { bg: c, size: 10, d: .7 + i * .25 })}${txt(x, 198, b, { size: 11, color: C.ink2, d: .8 + i * .25 })}`).join('')}
        ${txt(180, 236, 'Book after 2 Feb 2027? Study the v2.0 topics.', { size: 10.5, color: C.ink2, d: 1.5 })}
      `, { label: 'CCNA 200-301: 120 minutes, US$300; timeline from December 2026 to v1.1 last day on 2 February 2027 and v2.0 on 3 February 2027' }),
    },
    {
      tag: 'Big idea',
      title: 'The Cisco ladder',
      body: `<p>Cisco sorts its certificates into levels. In networking (as of December 2026):</p>
             <ul><li><b>Entry</b>: CCST Networking</li><li><b>Associate</b>: CCNA</li><li><b>Professional</b>: CCNP Enterprise</li><li><b>Expert</b>: CCIE Enterprise Infrastructure</li></ul>
             <p>Each step goes deeper than the one before.</p>`,
      key: 'CCST → CCNA → CCNP → CCIE: entry to expert.',
      scene: () => svg(`${ground(244)}
        ${[['CCST', 'Entry', C.mint, 50], ['CCNA', 'Associate', C.sky, 88], ['CCNP', 'Professional', C.lilac, 126], ['CCIE', 'Expert', C.coral, 164]].map(([n, l, c, h], i) => `<g class="grow-y" style="--d:${(.15 + i * .2).toFixed(2)}s"><rect x="${18 + i * 82}" y="${238 - h}" width="78" height="${h}" rx="10" fill="${c}"/></g>${txt(57 + i * 82, 238 - h + 24, n, { size: 15, color: '#fff', head: true, d: .5 + i * .2 })}${txt(57 + i * 82, 238 - h + 40, l, { size: 10, color: '#fff', d: .55 + i * .2 })}`).join('')}
        ${at(44, 141, person({ color: C.sun }), { s: .9, d: .9 })}
        ${at(22, 18, nimbus({ mood: 'happy' }), { s: .62, anim: 'float', d: .3 })}${bubble(76, 16, ['One step at a time'], { w: 130, tail: 'l', d: .6 })}
      `, { label: 'A staircase of four steps: CCST entry, CCNA associate, CCNP professional, CCIE expert' }),
    },
    {
      tag: 'Try it',
      title: 'Pick your path',
      body: `<p>There’s no single right order. Choose where you are today and see one sensible route.</p>`,
      key: 'Choose a path that fits your job and budget.',
      mount(el) {
        let k = 'new';
        const paint = widget(el, {
          view: '0 0 360 220', label: 'A suggested four-step path that changes with your situation',
          controls: pills(Object.entries(PATHS).map(([v, p]) => [v, p.label]), k),
        }, (sv, ro) => {
          const P = PATHS[k];
          sv.innerHTML = P.steps.map(([t, s, c], i) => { const y = 8 + i * 52; return `${i ? `<path d="M40 ${y - 12} V${y}" stroke="${c}" stroke-width="3" stroke-linecap="round" class="dash"/>` : ''}<rect x="14" y="${y}" width="332" height="42" rx="13" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/><circle cx="40" cy="${y + 21}" r="13" fill="${c}"/>${tx(40, y + 25.5, String(i + 1), { size: 12, color: '#fff', weight: 800 })}${tx(64, y + 19, t, { size: 13, anchor: 'start', weight: 800 })}${tx(64, y + 34, s, { size: 11, anchor: 'start', color: C.muted, weight: 600 })}`; }).join('');
          ro.innerHTML = good(P.tip);
          press(el, k);
        });
        el.onclick = (e) => { const b = e.target.closest('[data-v]'); if (b) { k = b.dataset.v; paint(); } };
      },
    },
    {
      tag: 'Big idea',
      title: 'Build a home lab',
      body: `<p>Network+ includes hands-on tasks, and so does CCNA v2.0. Practise for real:</p>
             <ul><li>Capture your own traffic with <b>Wireshark</b> or <code>tcpdump</code>.</li><li>Build networks in a simulator such as Cisco Packet Tracer, or with an old router and switch.</li><li>Recreate the office design from the last lesson, then break it and fix it.</li></ul>`,
      key: 'Hands-on practice turns facts into skill.',
      scene: () => svg(`
        <rect x="10" y="176" width="340" height="12" rx="6" fill="#C9B79A"/><rect x="26" y="188" width="10" height="56" rx="3" fill="#B19E80"/><rect x="324" y="188" width="10" height="56" rx="3" fill="#B19E80"/>
        ${at(18, 100, laptop(), { s: 1.0 })}
        ${at(170, 12, terminal(['$ ping -c 3 192.168.1.1', '$ sudo tcpdump -i eth0 -n', '$ ip route'], { w: 180, h: 86, size: 10, title: 'lab' }), { anim: 'rise', d: .2 })}
        ${at(118, 136, router({ color: C.sky }), { s: .62, d: .5 })}${at(212, 150, switchBox({ color: C.steel, ports: 8 }), { s: 1, d: .6 })}
        ${flow('M160 160 L 210 162', { color: C.mint, dur: .9, dots: 1, delay: .9 })}
        ${pill(56, 86, 'Wireshark', { bg: C.sky, size: 10, d: .7 })}${pill(258, 130, 'old switch', { bg: C.steel, size: 10, d: .8 })}${pill(140, 118, 'router', { bg: C.ink2, size: 10, d: .9 })}
        ${txt(180, 224, 'Break it, then fix it', { size: 12, color: C.ink, d: 1.1, head: true })}
      `, { label: 'A desk with a laptop, a terminal with lab commands, a router and a switch' }),
    },
    {
      tag: 'Careful',
      title: 'Exams change: check before you book',
      body: `<p>Exam versions retire and topics change. Everything in this lesson is true <b>as of December 2026</b>. Before you study, open the official exam page and download the current topics list.</p>
             <p>Watch the dates: study notes for CCNA v1.1 won’t fully match v2.0.</p>`,
      key: 'Trust the vendor’s exam page over any old guide.',
      scene: () => svg(`
        ${at(296, 18, warn(), { s: 1.5, d: .1 })}
        ${list([
          { title: 'Network+ N10-009', lines: ['launched 20 June 2024', 'retirement estimated 2027'], icon: `<rect x="3" y="3" width="20" height="20" rx="6" fill="${C.sun}"/>`, color: C.sun },
          { title: 'CCNA 200-301', lines: ['v1.1 ends 2 February 2027', 'v2.0 starts 3 February 2027'], icon: `<rect x="3" y="3" width="20" height="20" rx="6" fill="${C.sky}"/>`, color: C.sky },
        ], { x: 14, y: 62, w: 332, h: 58, gap: 10, step: .25, d: .2 })}
        ${at(14, 192, nimbus({ mood: 'worried' }), { s: .7, anim: 'float', d: .8 })}
        ${bubble(86, 196, ['Always read the official exam page'], { w: 230, tail: 'l', d: 1 })}
        ${txt(18, 40, 'Dates to watch', { size: 13, anchor: 'start', head: true })}
      `, { label: 'Dates to watch: Network+ N10-009 retirement estimated 2027; CCNA v2.0 from 3 February 2027' }),
    },
    {
      tag: 'Recap',
      title: 'Your next steps',
      body: `<ul><li><b>Network+</b>: brand-free; <b>CCNA</b>: Cisco’s.</li><li>Cisco’s ladder: <b>CCST → CCNA → CCNP → CCIE</b>.</li><li>Build a <b>home lab</b> and practise.</li><li>Check exam pages; facts here are <b>as of December 2026</b>.</li></ul>`,
      scene: () => svg(`${hills()}${ground()}
        ${[[100, 150, C.sun], [178, 104, C.sky], [222, 62, C.lilac], [242, 26, C.coral]].map(([x, y, c], i) => at(x, y, flag(c), { d: .2 + i * .15 })).join('')}
        ${at(160, 126, person({ color: C.coral }), { s: 1, d: .4 })}${at(196, 116, check(), { s: .9, d: .9 })}
        ${at(20, 150, nimbus({ mood: 'wink' }), { s: .95, anim: 'float', d: .6 })}
      `, { label: 'Recap: the hiker has climbed past the first flags on the trail' }),
    },
  ],
  quiz: [
    { q: 'You’ll work with many brands of equipment and want to prove broad basics. Which fits first?', options: ['CCIE', 'CompTIA Network+', 'CCNP Enterprise', 'No certificate can'], answer: 1, why: '[[Network+|network-plus]] is vendor-neutral: it covers networking regardless of the equipment’s maker.' },
    { q: 'You plan to sit the CCNA in March 2027. Which version will it be?', options: ['v2.0', 'v1.1', 'v1.0', 'There are no versions'], answer: 0, why: 'v1.1’s last test day is 2 February 2027; v2.0 starts on 3 February 2027.' },
    { q: 'What must you hold before you can book the CCNA?', options: ['A university degree', 'CCNP first', 'Nothing formal: there are no prerequisites', 'Network+ first'], answer: 2, why: 'Cisco lists no formal prerequisites for the [[CCNA|ccna]], though practice helps a lot.' },
    { q: 'You passed Network+ in June 2026 and do nothing more. When does it expire?', options: ['Never', 'June 2027', 'December 2026', 'June 2029'], answer: 3, why: 'Network+ is good for three years from the day you pass, unless you renew it.' },
  ],
  recap: '<b>Certifications</b> are signposts: <b>Network+</b> is vendor-neutral, <b>CCNA</b> is Cisco’s first big step on the CCST → CCNA → CCNP → CCIE ladder. Practise in a <b>home lab</b>, and check exam pages: facts here are <b>as of December 2026</b>.',
  sources: [
    { label: 'CompTIA: Network+ certification (exam N10-009)', url: 'https://www.comptia.org/en-us/certifications/network/' },
    { label: 'CompTIA FAQ: How long does Network+ last?', url: 'https://comptia.org/faq/network/how-long-does-the-comptia-network-certification-last' },
    { label: 'CompTIA blog: What is the Network+ certification?', url: 'https://www.comptia.org/en-us/blog/what-is-comptia-network-certification/' },
    { label: 'Cisco: CCNA certification and exam 200-301', url: 'https://www.cisco.com/site/us/en/learn/training-certifications/certifications/enterprise/ccna/index.html' },
    { label: 'Cisco: Certifications by level', url: 'https://www.cisco.com/site/us/en/learn/training-certifications/certifications/index.html' },
  ],
};
