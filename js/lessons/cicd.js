import { svg, at, C, server, person, laptop, phone, check, cross, warn, clock, gear, boxPkg, flow, pill, txt, nimbus, ground, lock } from '../art.js';
import { card, list, area, tx, widget, good, bad, note, code, versus, pills, press } from '../kit.js';
import { doc, crate, key, eye, shield } from '../icons.js';

const belt = (y = 190, w = 336, x = 12) => `<rect x="${x}" y="${y}" width="${w}" height="16" rx="8" fill="${C.ink2}"/>${Array.from({ length: Math.floor(w / 28) }, (_, i) => `<circle cx="${x + 14 + i * 28}" cy="${y + 8}" r="4" fill="#7079AE"/>`).join('')}`;

export default {
  id: 'cicd',
  title: 'CI/CD: from laptop to live',
  steps: [
    {
      tag: 'Story',
      title: 'Release night',
      body: `<p>Once every three months the team puts all its changes live. It’s midnight. Forty people are on a call. Something breaks, and nobody knows which of the 300 changes did it.</p>
             <p>Other teams release many times a day, calmly. Their secret is a <b>conveyor belt</b> that builds, tests and ships every small change by itself. It’s called a <b>[[pipeline]]</b>.</p>`,
      key: 'Small changes, moving on an automatic belt.',
      scene: () => svg(`
        ${belt(170)}${[['build', C.sky], ['test', C.sun], ['ship', C.mint]].map(([t, c], i) => `${at(56 + i * 96, 62, `<rect width="72" height="88" rx="15" fill="${c}"/><rect x="10" y="50" width="52" height="38" rx="6" fill="#fff" opacity=".3"/><g transform="translate(20 10)">${gear('#fff')}</g>`, { d: .1 + i * .2 })}${txt(92 + i * 96, 52, t, { size: 13, weight: 800, d: .2 + i * .2 })}`).join('')}
        ${[0, 1, 2, 3].map((i) => `<g><animateTransform attributeName="transform" type="translate" from="${-40}" to="${360}" dur="6s" begin="${i * -1.5}s" repeatCount="indefinite"/><g transform="translate(0 143)">${boxPkg()}</g></g>`).join('')}
        ${txt(160, 224, 'every change takes the same trip', { size: 12, color: C.muted, d: .9 })}
      `, { label: 'Boxes move along a belt through build, test and ship machines' }),
    },
    {
      tag: 'Big idea',
      title: 'CI: join up often',
      body: `<p><b>[[Continuous integration|ci]]</b> (CI) means everyone adds their code to the shared project often, and each time the computer <b>builds it and runs the tests</b>.</p>
             <p>If something is wrong you hear within minutes, while you still remember what you did. Not three months later.</p>`,
      key: 'Merge small, merge often, test every time.',
      scene: () => svg(`
        ${[C.coral, C.sky, C.mint].map((c, i) => `${at(16, 24 + i * 66, person({ color: c }), { s: 1, d: i * .12 })}${flow(`M56 ${54 + i * 66} C 90 ${54 + i * 66}, 90 120, 122 120`, { color: c, dur: 1.2, dots: 1, delay: .3 + i * .25 })}`).join('')}
        ${at(124, 88, `<rect width="72" height="64" rx="17" fill="${C.ink}"/><g transform="translate(23 12)">${doc(C.sky)}</g>`, { d: .3 })}${txt(160, 170, 'shared code', { size: 11, d: .4 })}${flow('M200 120 L 224 120', { color: C.ink2, dur: .7, dots: 1, delay: .7 })}
        ${[['builds', 1], ['34 tests pass', 1], ['1 test fails', 0]].map(([t, ok], i) => `<g transform="translate(228 ${46 + i * 50})"><g class="rise" style="--d:${.9 + i * .25}s"><rect width="122" height="42" rx="13" fill="#fff" stroke="${ok ? C.mint : C.coral}" stroke-width="2"/><g transform="translate(9 10.5) scale(.95)">${ok ? check() : cross()}</g>${tx(37, 26, t, { size: 11, anchor: 'start' })}</g></g>`).join('')}
        ${txt(289, 214, 'you know in minutes', { size: 10.5, color: C.muted, d: 1.7 })}
      `, { label: 'Three people merge code; it is built and tested, and one failing test is reported in minutes' }),
    },
    {
      tag: 'Big idea',
      title: 'CD: two meanings, one button',
      body: `<ul><li><b>Continuous delivery:</b> every change is prepared and tested automatically. A <b>person presses the last button</b> to go live.</li>
             <li><b>Continuous deployment:</b> no button. If all the tests pass, it goes live by itself.</li></ul>
             <p>That approval is the only difference. Teams usually start with delivery and remove the button once they trust their tests.</p>`,
      key: 'Delivery has a human button. Deployment doesn’t.',
      scene: () => svg(`
        ${['Delivery', 'Deployment'].map((t, i) => `${txt(22, 44 + i * 106, `Continuous ${t.toLowerCase()}`, { size: 13, anchor: 'start', weight: 800, d: i * .4 })}${['build', 'test'].map((s, k) => `<g transform="translate(${20 + k * 72} ${58 + i * 106})"><g class="rise" style="--d:${.1 + i * .4 + k * .12}s"><rect width="60" height="44" rx="13" fill="${[C.sky, C.sun][k]}"/>${tx(30, 27, s, { size: 12, color: k ? C.ink : '#fff' })}</g></g>`).join('')}
          ${flow(`M154 ${80 + i * 106} L ${i ? 258 : 176} ${80 + i * 106}`, { color: C.mint, dur: i ? 1 : .6, dots: 1, delay: .4 + i * .4 })}${i ? '' : `${at(180, 56, `<rect width="50" height="50" rx="16" fill="${C.coral}"/><circle cx="25" cy="25" r="14" fill="#fff"/><circle cx="25" cy="25" r="9" fill="${C.coral}"/>`, { d: .5 })}${flow('M234 80 L 258 80', { color: C.mint, dur: .6, dots: 1, delay: .8 })}`}
          ${at(262, 54 + i * 106, `<rect width="74" height="50" rx="15" fill="${C.mint}"/>${tx(37, 31, 'LIVE', { size: 14, color: '#fff', weight: 800 })}`, { d: .7 + i * .4 })}`).join('')}
        ${txt(205, 122, 'a person', { size: 10.5, color: '#B5321E', d: .7 })}
      `, { label: 'Continuous delivery has a manual button before live; continuous deployment goes straight to live' }),
    },
    {
      tag: 'Try it',
      title: 'Catch the bug',
      body: `<p>Put a change on the belt. Choose what’s wrong with it, and see where it gets stopped. The earlier it stops, the cheaper it is to fix.</p>`,
      key: 'Each stage catches a different kind of mistake.',
      mount(el) {
        const STOP = { none: 9, typo: 0, logic: 1, ugly: 2 };
        const MSG = { typo: 'Stopped at build: the code doesn’t even start', logic: 'Stopped at tests: 10% discount gave 90%', ugly: 'Stopped by a person: the button covers the price' };
        let k = 'none', n = -1, timer = null;
        const paint = widget(el, {
          view: '0 0 360 170', label: 'A change moving through build, test, review and live',
          controls: pills([['none', 'No bug'], ['typo', 'Typo'], ['logic', 'Wrong maths'], ['ugly', 'Looks wrong']], k),
        }, (sv, ro) => {
          const S = ['Build', 'Tests', 'Look', 'Live'], st = STOP[k], at_ = Math.min(n, 3), stopped = n >= st && st < 4;
          sv.innerHTML = `${S.map((s, i) => { const done = i < n && i < st + (st < 4 ? 0 : 9), here = i === Math.min(n, st), f = stopped && i === st ? C.coral2 : done || (i === 3 && n >= 3 && !stopped) ? C.mint2 : '#fff', c = stopped && i === st ? C.coral : done || (i === 3 && n >= 3 && !stopped) ? C.mint : here ? C.sun : '#D5DCF7'; return `<rect x="${8 + i * 88}" y="34" width="80" height="62" rx="16" fill="${f}" stroke="${c}" stroke-width="2.4"/>${tx(48 + i * 88, 62, s, { size: 13.5, weight: 800 })}${tx(48 + i * 88, 80, ['compile', 'automatic', 'a person', 'customers'][i], { size: 10, color: C.muted })}`; }).join('')}
            <rect x="8" y="132" width="344" height="14" rx="7" fill="${C.ink2}"/>${n >= 0 ? `<g transform="translate(${36 + Math.min(at_, st) * 88} 104)">${boxPkg(stopped ? C.coral : "#E8B77A")}</g>` : ''}`;
          ro.innerHTML = stopped ? good(MSG[k]) : n >= 3 ? good('Live! Every check passed') : note('Moving along…');
          press(el, k);
        });
        const run = () => { clearInterval(timer); n = -1; paint(); timer = setInterval(() => { n++; paint(); if (n >= 3 || n >= STOP[k]) clearInterval(timer); }, 700); };
        el.onclick = (e) => { const b = e.target.closest('[data-v]'); if (b) { k = b.dataset.v; run(); } };
        run();
        return () => { clearInterval(timer); el.onclick = null; };
      },
    },
    {
      tag: 'Try it',
      title: 'Why small releases are safer',
      body: `<p>A release breaks the site. Somewhere among the changes in it is the guilty one. How many suspects do you have?</p>
             <p>Slide from “one huge release” to “tiny ones”.</p>`,
      key: 'Fewer changes, fewer suspects, quicker fix.',
      mount(el) {
        let n = 60;
        const paint = widget(el, {
          view: '0 0 360 190', label: 'Number of changes to check after a broken release',
          controls: `<label class="w-ctrl">Changes in one release <input type="range" data-n min="1" max="60" value="${n}"></label>`,
        }, (sv, ro) => {
          sv.innerHTML = `${Array.from({ length: 60 }, (_, i) => `<g transform="translate(${18 + (i % 12) * 27.5} ${12 + Math.floor(i / 12) * 32})"><rect width="23" height="26" rx="6" fill="${i >= n ? '#EEF1FC' : C.sun}"/>${i < n ? tx(11.5, 18, n === 1 ? '!' : '?', { size: 13, color: C.ink, weight: 800 }) : ''}</g>`).join('')}${tx(180, 186, `${n} suspect${n > 1 ? 's' : ''}`, { size: 14, weight: 800 })}`;
          ro.innerHTML = n === 1 ? good('Only one change: it must be this one') : n <= 8 ? good('Found quickly') : n <= 25 ? note('This will take a while') : bad('A long night ahead');
        });
        el.oninput = (e) => { n = +e.target.value; paint(); };
        return () => { el.oninput = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'The tools',
      body: `<p>AWS has a tool for each part of the belt:</p>
             <ul><li><b>CodeBuild</b>: builds your code and runs tests.</li><li><b>CodeDeploy</b>: puts the new version on EC2, ECS or [[Lambda|lambda]].</li><li><b>CodePipeline</b>: joins the stages together, with approvals if you want them.</li></ul>
             <p>Many teams use <b>GitHub Actions</b> or similar tools instead, and these can deploy to AWS too. The idea is the same.</p>`,
      key: 'Build, deploy, and a pipeline to join them.',
      scene: () => svg(`
        ${area(14, 26, 332, 138, 'CodePipeline', { color: C.lilac, fill: C.lilac2, fo: .5, size: 12 })}
        ${[['Source', 'your code', doc(), C.sky], ['CodeBuild', 'build + test', gear(C.sun), C.sun], ['CodeDeploy', 'go live', crate(C.mint), C.mint]].map(([t, s, ic, c], i) => `<g transform="translate(${26 + i * 106} 58)"><g class="rise" style="--d:${.2 + i * .25}s"><rect width="96" height="94" rx="16" fill="#fff" stroke="${c}" stroke-width="2.2"/><g transform="translate(33 12) scale(1.1)">${ic}</g>${tx(48, 62, t, { size: 12.5, weight: 800 })}${tx(48, 79, s, { size: 10.5, color: C.muted })}</g></g>`).join('')}
        ${[122, 228].map((x, i) => flow(`M${x + 1} 105 L ${x + 9} 105`, { color: C.ink2, dur: .5, dots: 1, delay: .5 + i * .3, r: 3.5 })).join('')}
        ${card(54, 180, 230, 48, { title: 'or GitHub Actions', lines: ['same idea, another tool'], icon: gear(C.ink2), color: C.ink2, d: 1 })}
      `, { label: 'CodePipeline joins source, CodeBuild and CodeDeploy; GitHub Actions is an alternative' }),
    },
    {
      tag: 'Careful',
      title: 'The belt holds powerful keys',
      body: `<p>A pipeline can change your live system, so thieves love it. Protect it:</p>
             <ul><li><b>No long-lived keys.</b> Let it use a [[role|iam-role]] with temporary credentials. GitHub Actions can do this with a method called OIDC.</li>
             <li><b>Only the permissions it needs.</b></li><li><b>No passwords in the code.</b></li></ul>`,
      key: 'Give the pipeline a temporary badge, not a permanent key.',
      scene: () => svg(`
        ${[0, 1].map((i) => `<g transform="translate(${14 + i * 170} 26)"><g class="rise" style="--d:${i * .4}s"><rect width="162" height="190" rx="20" fill="#fff" stroke="${i ? C.mint : C.coral}" stroke-width="2.2"/>${tx(81, 34, i ? 'temporary badge' : 'permanent key', { size: 13, weight: 800 })}<g transform="translate(${i ? 49 : 48} ${i ? 54 : 62}) scale(${i ? 2.5 : 2.6})">${i ? shield() : key(C.coral)}</g>${tx(81, 148, i ? 'ends by itself' : 'works for years', { size: 11.5, color: C.ink2 })}${tx(81, 168, i ? 'stolen? soon useless' : 'stolen? big trouble', { size: 11.5, color: i ? '#0B7A60' : '#B5321E' })}</g></g>`).join('')}
      `, { label: 'A permanent key is dangerous if stolen; a temporary badge soon stops working' }),
    },
    {
      tag: 'Recap',
      title: 'The belt in short',
      body: `<ul><li><b>CI</b>: merge often, build and test each time.</li><li><b>CD</b>: always ready to go live, with or without a human button.</li><li>Small releases are easier to fix.</li><li>Guard the pipeline’s permissions.</li></ul>`,
      scene: () => svg(`${belt(186)}${[0, 1, 2, 3].map((i) => `<g><animateTransform attributeName="transform" type="translate" from="-40" to="360" dur="5s" begin="${i * -1.25}s" repeatCount="indefinite"/><g transform="translate(0 159)">${boxPkg()}</g></g>`).join('')}${at(128, 64, nimbus({ mood: 'wow' }), { s: 1.35, anim: 'float', d: .3 })}`, { label: 'Recap: changes moving smoothly along the belt' }),
    },
  ],
  quiz: [
    { q: 'What happens in continuous integration?', options: ['Code is merged often, then built and tested automatically', 'Servers are merged into one', 'Code is written by AWS', 'All changes wait for three months'], answer: 0, why: '[[CI|ci]] finds problems within minutes.' },
    { q: 'What’s the difference between continuous delivery and continuous deployment?', options: ['Nothing', 'Delivery has a manual approval before going live', 'Deployment has no tests', 'Delivery is only for phones'], answer: 1, why: 'With deployment, a change that passes its tests goes live without a button.' },
    { q: 'A typo stops your code from starting. Where should it be caught?', options: ['By customers', 'At the build stage', 'Next year', 'In the bill'], answer: 1, why: 'The earliest stage is the cheapest place to find a mistake.' },
    { q: 'How should a pipeline sign in to AWS?', options: ['With the root password', 'With a role and temporary credentials', 'With keys saved in the code', 'It doesn’t need to'], answer: 1, why: 'A [[role|iam-role]] leaves nothing permanent to steal.' },
  ],
  recap: 'A <b>CI/CD pipeline</b> builds, tests and ships every small change the same way, so going live becomes boring. That’s good.',
  sources: [
    { label: 'AWS: What is continuous integration?', url: 'https://aws.amazon.com/devops/continuous-integration/' },
    { label: 'AWS: What is continuous delivery?', url: 'https://aws.amazon.com/devops/continuous-delivery/' },
    { label: 'AWS Docs: What is CodePipeline?', url: 'https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome.html' },
    { label: 'AWS Docs: What is CodeBuild?', url: 'https://docs.aws.amazon.com/codebuild/latest/userguide/welcome.html' },
    { label: 'AWS Docs: What is CodeDeploy?', url: 'https://docs.aws.amazon.com/codedeploy/latest/userguide/welcome.html' },
    { label: 'GitHub Docs: OpenID Connect in AWS', url: 'https://docs.github.com/en/actions/how-tos/secure-your-work/security-harden-deployments/oidc-in-aws' },
  ],
};
