import { svg, at, C, server, person, crowd, check, cross, warn, clock, gear, flow, pill, txt, nimbus, ground, db } from '../art.js';
import { card, list, area, tx, widget, good, bad, note, pills, press } from '../kit.js';

const bird = (c = C.sun) => `<ellipse cx="14" cy="15" rx="11" ry="9" fill="${c}"/><circle cx="22" cy="8" r="6" fill="${c}"/><path d="M27 8 l6 2 l-6 2z" fill="${C.coral}"/><circle cx="23.500" cy="7" r="1.300" fill="${C.ink}"/><path d="M4 14 l-8 -4 l2 8z" fill="#E0A21B"/><path d="M8 13 q6 8 12 1" fill="#E0A21B" opacity=".6"/><path d="M12 24 v5 M17 24 v5" stroke="${C.coral}" stroke-width="1.800"/>`.replace(/(\d\.\d)00/g, '$1');
const v = (n, x, y, s = .8, d = 0) => at(x, y, `${server({ led: n === 2 ? C.mint : C.sky, color: n === 2 ? '#14594A' : C.steel })}<rect x="10" y="68" width="24" height="15" rx="7.5" fill="${n === 2 ? C.mint : C.sky}"/>${tx(22, 79.500, `v${n}`, { size: 10, color: '#fff' })}`, { s, d });

export default {
  id: 'deploy-strategies',
  title: 'Going live safely',
  steps: [
    {
      tag: 'Story',
      title: 'The new menu',
      body: `<p>A restaurant has a new recipe. It could switch every table tonight and hope. Or it could let <b>two tables</b> try it first and watch their faces.</p>
             <p>Putting new code live is the same. How you switch from the old version to the new decides <b>how many people suffer</b> if it’s bad. This is your <b>[[deployment strategy|deployment]]</b>.</p>`,
      key: 'Every release can go wrong. Plan for it.',
      scene: () => svg(`${ground()}
        ${[0, 1, 2, 3, 4, 5].map((i) => { const x = 36 + (i % 3) * 106, y = 44 + Math.floor(i / 3) * 88, t = i === 1; return `${at(x, y, `<ellipse cx="38" cy="40" rx="38" ry="15" fill="${t ? C.sun : '#CBD3F0'}"/><rect x="35" y="44" width="6" height="26" fill="${t ? '#E0A21B' : '#A5ABD0'}"/><ellipse cx="38" cy="37" rx="15" ry="5.5" fill="#fff"/><circle cx="38" cy="33" r="6" fill="${t ? C.coral : C.mint}"/>`, { d: i * .08 })}`; }).join('')}
        ${pill(180, 34, 'tries the new recipe', { bg: C.coral, size: 10.5, d: .7 })}
      `, { label: 'Six restaurant tables; only one tries the new recipe' }),
    },
    {
      tag: 'Big idea',
      title: 'All at once, or one by one',
      body: `<ul><li><b>All at once:</b> stop the old version everywhere and start the new one. Simple and quick, but the site may be down for a moment, and a bug hits everybody.</li>
             <li><b>[[Rolling|rolling]]:</b> replace a few servers at a time. The site stays up. For a while, old and new run side by side.</li></ul>`,
      key: 'Rolling keeps you online while you change.',
      scene: () => svg(`
        ${txt(22, 34, 'All at once', { size: 13, anchor: 'start', weight: 800 })}${[0, 1, 2, 3].map((i) => v(2, 24 + i * 58, 44, .78, .1)).join('')}${pill(298, 72, 'gap!', { bg: C.coral, d: .6 })}
        ${txt(22, 146, 'Rolling', { size: 13, anchor: 'start', weight: 800, d: .5 })}${[2, 2, 1, 1].map((n, i) => v(n, 24 + i * 58, 156, .78, .6 + i * .2)).join('')}${pill(298, 184, 'stays up', { bg: C.mint, d: 1.4 })}
      `, { label: 'All at once switches every server; rolling replaces two of four so far' }),
    },
    {
      tag: 'Big idea',
      title: 'Blue and green',
      body: `<p>Build a <b>second, complete copy</b> with the new version. The old one is <b>blue</b>, the new one is <b>green</b>. Test green quietly, then move all visitors over.</p>
             <p>Problem? Move them straight back, because blue is still there. The price: for a while you pay for two copies.</p>`,
      key: 'Blue/green: switch over fast, switch back fast.',
      scene: () => svg(`
        ${at(140, 14, crowd(6), { s: 1 })}${at(156, 66, `<rect width="52" height="34" rx="11" fill="${C.ink}"/>${tx(26, 22, 'switch', { size: 11, color: '#fff' })}`, { d: .2 })}
        ${area(18, 122, 152, 104, 'BLUE', { color: C.sky, fill: C.sky2, d: .3 })}${[0, 1].map((i) => v(1, 46 + i * 56, 142, .8, .4 + i * .1)).join('')}
        ${area(190, 122, 130, 104, 'GREEN', { color: C.mint, fill: C.mint2, d: .5 })}${[0, 1].map((i) => v(2, 206 + i * 52, 142, .8, .6 + i * .1)).join('')}
        <path d="M164 102 C 140 112, 110 108, 98 120" stroke="${C.sky}" stroke-opacity=".35" stroke-width="2.6" stroke-dasharray="3 6" fill="none" stroke-linecap="round"/>${flow('M198 102 C 220 112, 244 108, 254 120', { color: C.mint, dur: .9, dots: 3, delay: .8 })}${txt(66, 108, 'ready to go back', { size: 10.5, color: C.muted, d: 1 })}
      `, { label: 'Visitors are switched from the blue copy to the green copy, with blue kept ready' }),
    },
    {
      tag: 'Big idea',
      title: 'The canary',
      body: `<p>Miners once took a canary underground. The bird felt bad air before people did, and that gave them time to get out.</p>
             <p>In a <b>[[canary]]</b> release, a small group gets the new version first, say <b>10%</b>. You watch errors and speed. All good? Give it to everyone. Not good? Only a few people ever saw it.</p>`,
      key: 'Canary: a few people first, then everybody.',
      scene: () => svg(`
        ${at(24, 94, `<g transform="scale(1.5)">${crowd(5)}</g>`)}${flow('M140 118 C 170 118, 180 74, 214 74', { color: C.sky, dur: .9, dots: 4, delay: .3 })}${flow('M140 122 C 170 122, 180 176, 214 176', { color: C.sun, dur: 1.8, dots: 1, delay: .5 })}
        ${pill(178, 70, '90%', { bg: C.sky, d: .4 })}${pill(178, 176, '10%', { bg: C.sun, fg: C.ink, d: .6 })}
        ${v(1, 222, 34, 1, .2)}${v(1, 276, 34, 1, .3)}${v(2, 222, 140, 1, .7)}${at(284, 158, bird(), { s: 1.5, d: 1 })}
      `, { label: 'Ninety percent of visitors go to version one, ten percent to the new version with a canary' }),
    },
    {
      tag: 'Try it',
      title: 'Release a bad version',
      body: `<p>Version 2 has a nasty bug. An [[alarm]] notices about 3 moments after the first person hits it. Each dot is one of 100 visitors. Pick a strategy and release.</p>`,
      key: 'Same bug, very different damage.',
      mount(el) {
        const S = { all: [100, 100, 100, 100], roll: [25, 50, 75, 100], bg: [100, 100, 100, 100], can: [10, 10, 10, 10] };
        const BACK = { all: 'Then 10 more minutes to put the old version back', roll: 'Then each server has to be changed back', bg: 'Switched back at once: blue was waiting', can: 'Switched back at once' };
        let k = 'all', n = -1, timer = null;
        const paint = widget(el, {
          view: '0 0 360 178', label: 'One hundred visitors, showing who meets the bug',
          controls: `${pills([['all', 'All at once'], ['roll', 'Rolling'], ['bg', 'Blue/green'], ['can', 'Canary']], k)}<div class="w-row"><button class="w-pill" data-go>🚀 Release version 2</button></div>`,
        }, (sv, ro) => {
          const hit = n < 0 ? 0 : S[k][Math.min(n, 2)], end = n >= 3;
          sv.innerHTML = Array.from({ length: 100 }, (_, i) => { const on = ((i * 37) % 100) < hit; return `<circle cx="${27 + (i % 20) * 16.1}" cy="${18 + Math.floor(i / 20) * 26}" r="6.4" fill="${on ? C.coral : end ? C.mint : C.sky}"/>`; }).join('') + `${tx(180, 160, n < 0 ? 'everyone is happy on version 1' : `${hit} of 100 met the bug`, { size: 14, weight: 800, color: n < 0 ? C.ink : '#B5321E' })}`;
          ro.innerHTML = n < 0 ? note('Press Release') : !end ? note(`Watching… ${n + 1}`) : (k === 'can' || k === 'bg' ? good : bad)(BACK[k]);
          press(el, k);
        });
        el.onclick = (e) => {
          const b = e.target.closest('[data-v]'); if (b) { clearInterval(timer); k = b.dataset.v; n = -1; paint(); return; }
          if (e.target.closest('[data-go]')) { clearInterval(timer); n = -1; paint(); timer = setInterval(() => { n++; paint(); if (n >= 3) clearInterval(timer); }, 800); }
        };
        return () => { clearInterval(timer); el.onclick = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'Let an alarm do the undo',
      body: `<p>At 3 am nobody is watching. So join the release to a [[CloudWatch|cloudwatch]] [[alarm]]. If errors climb, the old version comes back by itself. That’s an <b>automatic [[rollback]]</b>.</p>
             <p>AWS CodeDeploy can do this, and it has ready-made canary and step-by-step settings for [[Lambda|lambda]] and ECS.</p>`,
      key: 'A good release knows how to undo itself.',
      scene: () => svg(`
        <path d="M34 30 V176 H330" stroke="${C.ink2}" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M34 96 H330" stroke="${C.coral}" stroke-width="2.2" stroke-dasharray="7 6"/>${txt(60, 88, 'alarm', { size: 10.5, color: '#B5321E', d: .2 })}
        <path d="M36 158 L80 154 L120 157 L150 152 L178 112 L198 66 L214 60 L238 118 L262 152 L300 157 L328 154" stroke="${C.sky}" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round" class="draw" style="--len:480;--d:.3s"/>
        ${pill(146, 196, 'new version', { bg: C.ink, size: 10, d: .7 })}<path d="M150 176 V186" stroke="${C.ink}" stroke-width="2"/>${at(186, 70, warn(), { s: .95, d: 1.2 })}${pill(258, 196, 'old one is back', { bg: C.mint, size: 10, d: 1.6 })}<path d="M240 176 V186" stroke="${C.mint}" stroke-width="2"/>
        ${txt(96, 48, 'errors', { size: 12, color: C.sky, d: .4 })}
      `, { label: 'Errors rise after a release, cross the alarm line, and fall after an automatic rollback' }),
    },
    {
      tag: 'Careful',
      title: 'The database can’t be in two versions',
      body: `<p>During a rolling, blue/green or canary release, old and new code use the <b>same database</b>. If version 2 renames a column, version 1 breaks at once.</p>
             <p>So change it in small steps that both versions accept: <b>add</b> the new column first, move the code over, and <b>remove</b> the old column later.</p>`,
      key: 'Add first. Remove much later.',
      scene: () => svg(`
        ${v(1, 30, 40, 1.1, .1)}${v(2, 96, 40, 1.1, .2)}${at(60, 156, db(C.lilac), { s: 1.35, d: .3 })}${flow('M54 134 L 76 154', { color: C.sky, dur: .7, dots: 1, delay: .5 })}${flow('M120 134 L 98 154', { color: C.mint, dur: .7, dots: 1, delay: .7 })}
        ${[['1', 'Add the new column'], ['2', 'Move the code over'], ['3', 'Later: remove the old']].map(([n, t], i) => `<g transform="translate(164 ${38 + i * 58})"><g class="rise" style="--d:${.6 + i * .3}s"><rect width="184" height="46" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><circle cx="24" cy="23" r="13" fill="${[C.mint, C.sky, C.coral][i]}"/>${tx(24, 28, n, { size: 13, color: '#fff', weight: 800 })}${tx(45, 27, t, { size: 11, anchor: 'start' })}</g></g>`).join('')}
      `, { label: 'Two versions share one database; change it in three safe steps' }),
    },
    {
      tag: 'Recap',
      title: 'Four ways to go live',
      body: `<ul><li><b>All at once</b>: quick and risky.</li><li><b>Rolling</b>: a few servers at a time.</li><li><b>Blue/green</b>: a second copy, with an instant way back.</li><li><b>Canary</b>: a few people first.</li></ul>
             <p>Add an alarm that undoes a bad release by itself.</p>`,
      scene: () => svg(`${ground()}${at(62, 108, bird(), { s: 3.2 })}${at(196, 92, nimbus({ mood: 'wow' }), { s: 1.5, anim: 'float', d: .4 })}`, { label: 'Recap: a canary and Nimbus' }),
    },
  ],
  quiz: [
    { q: 'You want only 5% of visitors to try the new version first. Which strategy?', options: ['All at once', 'Canary', 'Blue/green, all traffic at once', 'None'], answer: 1, why: 'A [[canary]] release starts with a small share.' },
    { q: 'What’s the main advantage of blue/green?', options: ['It costs nothing extra', 'You can switch back quickly, because the old copy is still there', 'It needs no tests', 'It works without servers'], answer: 1, why: 'You pay for two copies for a while, and get a quick way back.' },
    { q: 'During a rolling update, what must be true?', options: ['Old and new versions can run side by side', 'The site must be closed', 'All users log out', 'The database is empty'], answer: 0, why: 'For a while both versions serve visitors.' },
    { q: 'Errors jump right after a 3 am release. What’s the best setup?', options: ['Wait for customers to call', 'An alarm that rolls back automatically', 'Switch off the alarms', 'Release again'], answer: 1, why: 'Automatic [[rollback]] brings the old version back without waking anyone.' },
  ],
  recap: 'Go live in a way you can undo: <b>rolling</b>, <b>blue/green</b> or <b>canary</b>, with an alarm that brings the old version back.',
  sources: [
    { label: 'AWS whitepaper: Deployment strategies', url: 'https://docs.aws.amazon.com/whitepapers/latest/overview-deployment-options/deployment-strategies.html' },
    { label: 'AWS whitepaper: Blue/green deployments', url: 'https://docs.aws.amazon.com/whitepapers/latest/overview-deployment-options/bluegreen-deployments.html' },
    { label: 'AWS whitepaper: Canary deployments', url: 'https://docs.aws.amazon.com/whitepapers/latest/overview-deployment-options/canary-deployments.html' },
    { label: 'AWS Docs: CodeDeploy configurations (canary, linear)', url: 'https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html' },
    { label: 'AWS Docs: Automatic rollbacks', url: 'https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html' },
  ],
};
