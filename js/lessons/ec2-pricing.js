import { svg, at, C, server, office, clock, coin, bolt, check, warn, flow, pill, txt, nimbus, ground, crowd } from '../art.js';
import { card, list, grid, tx, bar, widget, sortGame, good, note } from '../kit.js';

const RATE = 0.10605; // m7i.large, Linux, On-Demand, Mumbai, Dec 2026
const DAYS = 30;

export default {
  id: 'ec2-pricing',
  title: 'Four ways to pay for EC2',
  steps: [
    {
      tag: 'Story',
      title: 'The same room, different prices',
      body: `<p>A hotel room costs one price if you walk in tonight, less if you rent it for a whole year, and very little if you take a last-minute empty room and agree to leave when asked.</p>
             <p>[[EC2|ec2]] works the same way. The <b>same server</b> can cost very different amounts, depending on how you promise to use it.</p>`,
      key: 'The server is the same. The promise changes the price.',
      scene: () => svg(`${ground()}
        ${at(130, 92, office(), { s: 1.45 })}
        ${card(10, 40, 112, 62, { title: 'Tonight', lines: ['full price', 'leave any time'], d: .3 })}
        ${card(238, 40, 112, 62, { title: 'Full year', lines: ['cheaper', 'you’re committed'], d: .6 })}
        ${card(10, 150, 112, 62, { title: 'Spare room', lines: ['very cheap', 'may be asked out'], d: .9 })}
        ${at(268, 130, coin('$'), { s: 1.8, d: 1 })}
      `, { label: 'A hotel with three prices: tonight, a full year, and a spare room' }),
    },
    {
      tag: 'Big idea',
      title: 'On-Demand: pay as you go',
      body: `<p>With <b>On-Demand</b> you pay only while the server runs, with no promise. For most systems you’re billed <b>by the second</b>, with a minimum of 60 seconds.</p>
             <p>It’s the simplest choice and the highest price per hour. Good for learning, testing, and anything you can’t predict yet.</p>`,
      key: 'No promise, full price, stop any time.',
      scene: () => svg(`
        ${at(30, 60, server(), { s: 1.5 })}
        ${at(140, 56, clock(C.sky), { s: 2 })}
        ${[0, 1, 2, 3].map((i) => at(212 + i * 32, 70, coin('$'), { d: .5 + i * .3 })).join('')}
        ${card(24, 178, 150, 52, { title: 'Running', lines: ['the meter ticks'], icon: check(), color: C.mint, d: .9 })}
        ${card(184, 178, 130, 52, { title: 'Stopped', lines: ['the meter stops'], d: 1.2 })}
      `, { label: 'A running server ticks up coins by the second; stopped, the meter stops' }),
    },
    {
      tag: 'Big idea',
      title: 'Commit and save',
      body: `<p>If a server will run day and night for a year, promise it and pay less:</p>
             <ul><li><b>[[Savings Plans|savings-plan]]</b>: you promise to spend a set amount per hour for <b>1 or 3 years</b>.</li>
             <li><b>[[Reserved Instances|reserved-instance]]</b>: an older style, where you commit to a particular server setup.</li></ul>
             <p>AWS advertises savings of <b>up to 72%</b>. But it’s a real promise: you pay even if you don’t use it.</p>`,
      key: 'A promise of 1 or 3 years buys a lower price.',
      scene: () => svg(`
        ${card(20, 28, 320, 60, { title: 'Your promise', lines: ['“I’ll spend $1 every hour for a year”'], icon: check(), color: C.lilac, d: .1 })}
        ${[['On-Demand', 150, C.coral, .4], ['With a plan', 70, C.mint, .8]].map(([t, h, c, d], i) => `<g class="rise" style="--d:${d}s"><rect x="${80 + i * 120}" y="${226 - h * .8}" width="80" height="${h * .8}" rx="10" fill="${c}"/></g>${txt(120 + i * 120, 244, t, { size: 11, d: d + .1 })}`).join('')}
        ${pill(240, 150, 'less per hour', { bg: C.mint, d: 1.1 })}
      `, { label: 'A one-year spending promise gives a lower hourly price than On-Demand' }),
    },
    {
      tag: 'Big idea',
      title: 'Spot: cheap, but on a timer',
      body: `<p>AWS often has servers nobody is using. It sells them as <b>[[Spot Instances|spot]]</b> for <b>up to 90% off</b>.</p>
             <p>The catch: when AWS needs them back, you get a <b>two-minute warning</b> and the server is gone. So use Spot only for work that can stop and restart, like processing a pile of photos.</p>`,
      key: 'Spot is for work that doesn’t mind being interrupted.',
      scene: () => svg(`${ground()}
        ${[0, 1, 2, 3].map((i) => at(24 + i * 62, 92, server({ off: i === 2 }), { s: 1.15, d: i * .15 })).join('')}
        ${at(296, 74, clock(C.coral), { s: 1.6, d: .8 })}${pill(316, 136, '2 minutes', { bg: C.coral, d: 1 })}
        ${pill(176, 62, 'taken back', { bg: C.ink2, d: 1.2 })}
        ${pill(120, 30, 'up to 90% off', { bg: C.mint, size: 13, d: .5 })}
        ${txt(138, 200, 'the other servers carry on', { size: 11, color: C.muted, d: 1.4 })}
      `, { label: 'Four cheap Spot servers; one is taken back after a two-minute warning, the rest carry on' }),
    },
    {
      tag: 'Try it',
      title: 'Which is cheapest for you?',
      body: `<p>This is one <code>m7i.large</code> server in Mumbai. Its On-Demand price is <b>$0.106 an hour</b> (December 2026). Slide to say how many hours a day it runs.</p>
             <p>The other two bars use <b>example discounts</b>: 40% for a commitment and 65% for Spot. Real ones change with the server type and time.</p>`,
      key: 'Runs all day? Commit. Only a few hours? On-Demand.',
      mount(el) {
        let hrs = 8;
        const paint = widget(el, {
          view: '0 0 360 180', label: 'Monthly cost bars for On-Demand, commitment and Spot',
          controls: '<div class="w-ctrl"><label for="hrs">Hours a day</label><input id="hrs" type="range" min="1" max="24" value="8"/><b id="hv">8</b></div>',
        }, (sv, ro) => {
          const od = RATE * hrs * DAYS, cm = RATE * 24 * DAYS * 0.6, sp = RATE * hrs * DAYS * 0.35, max = RATE * 24 * DAYS;
          const best = od <= cm ? 'od' : 'cm';
          sv.innerHTML = `${tx(180, 22, 'Cost for a 30-day month', { size: 12.5 })}
            ${bar(40, 'On-Demand', `$${od.toFixed(0)}`, od / max, C.sky, { w: 200, hi: best === 'od' })}
            ${bar(76, 'Commitment', `$${cm.toFixed(0)}`, cm / max, C.lilac, { w: 200, hi: best === 'cm' })}
            ${bar(112, 'Spot', `$${sp.toFixed(0)}`, sp / max, C.sun, { w: 200 })}
            ${tx(180, 160, 'A commitment costs the same however little you use', { size: 10.5, color: C.muted })}`;
          ro.innerHTML = (best === 'od' ? good('On-Demand beats committing') : good('Committing beats On-Demand')) + note('Spot: cheapest if it can be interrupted');
        });
        const r = el.querySelector('#hrs');
        r.oninput = () => { hrs = +r.value; el.querySelector('#hv').textContent = hrs; paint(); };
      },
    },
    {
      tag: 'Try it',
      title: 'Choose the plan',
      body: `<p>Now decide for real jobs. Ask two questions: does it run <b>all the time</b>? Can it be <b>interrupted</b>?</p>`,
      key: 'Steady: commit. Unsure: On-Demand. Interruptible: Spot.',
      mount: (el) => sortGame(el, {
        prompt: 'How would you pay?',
        bins: [{ id: 'od', name: 'On-Demand', sub: 'no promise' }, { id: 'cm', name: 'Commitment', sub: '1 or 3 years' }, { id: 'sp', name: 'Spot', sub: 'can be interrupted' }],
        items: [
          ['A company database that runs day and night for years', 'cm', 'Steady and predictable: the ideal case for a commitment.'],
          ['A student trying EC2 for one afternoon', 'od', 'A few hours, no promise needed.'],
          ['Shrinking 2 million photos, any time this week', 'sp', 'If a server disappears, another picks up the remaining photos.'],
          ['A brand new app. Nobody knows how busy it will be', 'od', 'Measure first. Commit later, once you know the pattern.'],
          ['The payment page of a busy shop, at peak time, on one server', 'od', 'It can’t vanish with two minutes’ notice, so Spot is wrong, and peaks come and go.'],
        ],
      }),
    },
    {
      tag: 'Big idea',
      title: 'Mix them like a pro',
      body: `<p>Real teams combine all three:</p>
             <ul><li>A <b>commitment</b> for the part that never sleeps.</li>
             <li><b>On-Demand</b> for the daily ups and downs.</li>
             <li><b>Spot</b> for background jobs.</li></ul>
             <p>Promise only the amount you’re sure about. Promising too much wastes money, just like buying too many servers.</p>`,
      key: 'Commit to the floor, not the peak.',
      scene: () => svg(`
        <g class="fadein"><rect x="40" y="150" width="284" height="60" fill="${C.lilac}" fill-opacity=".85"/></g>
        <path class="fadein" style="--d:.5s" d="M40 150 C 70 150, 80 80, 120 76 C 160 72, 170 140, 200 142 C 230 144, 240 60, 280 58 C 305 58, 312 130, 324 150z" fill="${C.sky}" fill-opacity=".7"/>
        <path d="M40 30 V210 H330" stroke="${C.ink2}" stroke-width="2" fill="none"/>
        ${txt(182, 185, 'Commitment: always on', { size: 12, color: '#fff', d: .3 })}
        ${pill(120, 60, 'On-Demand', { bg: C.sky, d: .8 })}
        ${txt(182, 230, 'one day', { size: 11, color: C.muted })}
        ${pill(236, 36, 'busy evening', { bg: C.ink2, d: 1, size: 10 })}
      `, { label: 'A chart of one day: a steady base covered by a commitment, with peaks on On-Demand' }),
    },
    {
      tag: 'Recap',
      title: 'Pay the smart way',
      body: `<ul><li><b>On-Demand</b>: flexible, full price.</li><li><b>Savings Plans</b> and <b>Reserved Instances</b>: 1 or 3 year promise, up to 72% off.</li><li><b>Spot</b>: up to 90% off, two-minute warning.</li><li>Start On-Demand, measure, then commit to the steady part.</li></ul>`,
      scene: () => svg(`
        ${list([{ title: 'On-Demand', lines: ['flexible'], icon: clock(C.sky), color: C.sky }, { title: 'Commit', lines: ['steady work'], icon: check(), color: C.lilac }, { title: 'Spot', lines: ['interruptible work'], icon: bolt(), color: C.sun, is: .8 }], { x: 20, y: 36, w: 210, h: 54 })}
        ${at(252, 86, nimbus({ mood: 'wow' }), { s: 1.1, anim: 'float', d: .9 })}
      `, { label: 'Recap: On-Demand, commitment and Spot' }),
    },
  ],
  quiz: [
    { q: 'You’re learning and will use a server for two hours. Which option?', options: ['3-year commitment', 'On-Demand', 'Buy a server', 'Reserved Instance'], answer: 1, why: 'On-Demand has no promise. You pay for the two hours and stop.' },
    { q: 'How much warning do you normally get before a Spot Instance is taken back?', options: ['Two minutes', 'Two days', 'Two weeks', 'It’s never taken back'], answer: 0, why: '[[Spot|spot]] gives a two-minute notice, so use it for work that can restart.' },
    { q: 'A server runs day and night for the next year. What cuts the bill most safely?', options: ['Spot', 'A Savings Plan or Reserved Instance', 'Turning it off at night', 'A bigger server'], answer: 1, why: 'Steady use is what a [[Savings Plan|savings-plan]] rewards. Spot could disappear on you.' },
    { q: 'What’s the risk of a 3-year commitment?', options: ['The server is slower', 'You pay even if you stop using it', 'AWS can cancel it in two minutes', 'It only works on weekends'], answer: 1, why: 'A commitment is a promise to pay. Commit only to what you’re sure you’ll use.' },
  ],
  recap: '<b>On-Demand</b> is flexible, <b>commitments</b> save on steady servers, and <b>Spot</b> is cheapest for work that can be interrupted.',
  sources: [
    { label: 'AWS Docs: EC2 billing and purchasing options', url: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-purchasing-options.html' },
    { label: 'AWS: EC2 On-Demand pricing (per second, 60-second minimum)', url: 'https://aws.amazon.com/ec2/pricing/on-demand/' },
    { label: 'AWS: Savings Plans (up to 72%)', url: 'https://aws.amazon.com/savingsplans/' },
    { label: 'AWS: EC2 Spot (up to 90%)', url: 'https://aws.amazon.com/ec2/spot/' },
    { label: 'AWS Docs: Spot interruption notices', url: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-instance-termination-notices.html' },
  ],
};
