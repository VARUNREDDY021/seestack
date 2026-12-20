import { svg, at, C, server, person, check, cross, wrench, coin, gear, flow, pill, txt, nimbus, ground, cloud } from '../art.js';
import { card, list, area, tx, widget, good, bad, note, versus, code, sortGame, bar } from '../kit.js';
import { crate, doc, fn } from '../icons.js';

const wheel = (c = C.sky) => `<g stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"><circle cx="13" cy="13" r="8.5"/><path d="M13 0 V26 M0 13 H26 M4 4 L22 22 M22 4 L4 22"/></g><circle cx="13" cy="13" r="3" fill="${c}"/>`;

export default {
  id: 'ecs-fargate',
  title: 'ECS, EKS and Fargate',
  steps: [
    {
      tag: 'Story',
      title: 'Five hundred boxes and one tired person',
      body: `<p>One [[container]] is easy. But what about 500 of them on 40 machines? Which box goes where? Who restarts the ones that crash at 3 am?</p>
             <p>A harbour has a <b>harbour master</b> for this. For containers the job is called <b>[[orchestration]]</b>. AWS offers two: <b>Amazon ECS</b> and <b>Amazon EKS</b>.</p>`,
      key: 'An orchestrator places, watches and restarts containers.',
      scene: () => svg(`
        <path d="M0 196 q30 -10 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 V260 H0z" fill="${C.sky}" opacity=".35"/>
        <g transform="translate(70 148)"><g class="float"><path d="M0 26 h224 l-26 42 h-176z" fill="${C.ink}"/>${Array.from({ length: 14 }, (_, i) => `<g transform="translate(${26 + (i % 7) * 25} ${2 - Math.floor(i / 7) * 20}) scale(.9)">${crate([C.sky, C.coral, C.mint, C.sun, C.lilac][(i * 3 + Math.floor(i / 7)) % 5])}</g>`).join('')}</g></g>
        ${at(34, 34, person({ color: C.coral }), { s: 1.25, d: .3 })}${card(88, 40, 240, 52, { title: 'Harbour master', lines: ['what goes where, what needs restarting'], d: .6 })}
      `, { label: 'A ship full of containers directed by a harbour master' }),
    },
    {
      tag: 'Big idea',
      title: 'Four ECS words',
      body: `<ul><li><b>Task definition</b>: the blueprint. Which image, how much CPU and memory.</li>
             <li><b>Task</b>: one running copy of that blueprint.</li>
             <li><b>Service</b>: “always keep 4 of these running”.</li>
             <li><b>Cluster</b>: the group it all belongs to.</li></ul>`,
      key: 'Blueprint → task → service keeps the count.',
      scene: () => svg(`
        ${at(16, 70, `<rect width="102" height="122" rx="15" fill="${C.ink}"/>${tx(51, 24, 'blueprint', { size: 11.5, color: '#FFD97A' })}${['image: shop:1.4', 'CPU: 0.5', 'memory: 1 GB'].map((t, i) => tx(11, 50 + i * 22, t, { size: 10, color: '#DCE2FF', anchor: 'start', weight: 600 })).join('')}`)}
        ${flow('M122 130 L 150 130', { color: C.sky, dur: .9, dots: 1, delay: .4 })}
        ${area(152, 24, 194, 196, 'CLUSTER', { color: C.lilac, d: .3 })}${area(166, 52, 166, 154, 'service: keep 4', { color: C.mint, fill: C.mint2, fo: .7, d: .6 })}
        ${[0, 1, 2, 3].map((i) => `${at(184 + (i % 2) * 74, 82 + Math.floor(i / 2) * 58, crate(C.sky), { s: 2, d: .9 + i * .15 })}`).join('')}${txt(249, 198, 'four tasks', { size: 10.5, color: '#0B6B54', d: 1.4 })}
      `, { label: 'A blueprint creates four tasks kept running by a service inside a cluster' }),
    },
    {
      tag: 'Try it',
      title: 'Break things. It heals.',
      body: `<p>Tap any running task to crash it. The service notices that the count is wrong and starts a replacement. Change the number too.</p>`,
      key: 'You say how many. The service keeps it true.',
      mount(el) {
        let want = 4, id = 0, healed = 0; const tasks = [];
        const add = (s) => tasks.push({ id: ++id, s });
        for (let i = 0; i < 4; i++) add('up');
        const paint = widget(el, {
          view: '0 0 360 190', label: 'Tasks kept at the wanted number; tap one to crash it',
          controls: `<label class="w-ctrl">Keep running <input type="range" data-n min="1" max="8" value="${want}"></label>`,
        }, (sv, ro) => {
          const up = tasks.filter((t) => t.s === 'up').length;
          sv.innerHTML = tasks.slice(0, 8).map((t, i) => { const x = 22 + (i % 4) * 82, y = 14 + Math.floor(i / 4) * 88, c = t.s === 'up' ? C.mint : t.s === 'new' ? C.sun : C.coral; return `<g data-t="${t.id}" style="cursor:pointer"><rect x="${x}" y="${y}" width="72" height="78" rx="15" fill="#fff" stroke="${c}" stroke-width="2.4"/><g transform="translate(${x + 14} ${y + 8}) scale(1.7)">${crate(c)}</g>${tx(x + 36, y + 66, t.s === 'up' ? `task ${t.id}` : t.s === 'new' ? 'starting…' : 'crashed', { size: 10.5 })}</g>`; }).join('');
          ro.innerHTML = up === want ? good(`Wanted ${want}, running ${up}`) + (healed ? note(`${healed} replaced for you`) : note('Tap a task to crash it')) : bad(`Wanted ${want}, running ${up}: fixing…`);
        });
        const timer = setInterval(() => {
          let ch = false;
          for (let i = tasks.length - 1; i >= 0; i--) { const t = tasks[i]; if (t.s === 'dead') { tasks[i] = { id: ++id, s: 'new' }; healed++; ch = true; } else if (t.s === 'new') { t.s = 'up'; ch = true; } }
          while (tasks.length < want) { add('new'); ch = true; }
          while (tasks.length > want) { tasks.pop(); ch = true; }
          if (ch) paint();
        }, 900);
        el.onclick = (e) => { const g = e.target.closest('[data-t]'); if (!g) return; const t = tasks.find((x) => x.id === +g.dataset.t); if (t && t.s === 'up') { t.s = 'dead'; paint(); } };
        el.oninput = (e) => { want = +e.target.value; paint(); };
        return () => { clearInterval(timer); el.onclick = null; el.oninput = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'Whose machines do they run on?',
      body: `<ul><li><b>On EC2:</b> you choose and look after the servers. More control, more work.</li>
             <li><b>On [[Fargate|fargate]]:</b> you only say “0.5 CPU and 1 GB”. AWS finds the space. No servers for you to see or update.</li></ul>
             <p>On Fargate each task has its own walls: it doesn’t share its kernel, CPU or memory with another task.</p>`,
      key: 'Fargate = containers without looking after servers.',
      scene: () => svg(`
        ${versus({ title: 'On EC2', color: C.coral, icon: `<g transform="translate(4 -4) scale(.78)">${server()}</g>`, lines: ['you pick servers', 'you update them', 'pay per server'] }, { title: 'On Fargate', color: C.mint, icon: `<g transform="translate(-4 4) scale(1.8)">${crate(C.mint)}</g>`, lines: ['no servers to see', 'AWS updates them', 'pay per task'] }, { y: 26, h: 184 })}
      `, { label: 'On EC2 you look after servers; on Fargate you only ask for CPU and memory' }),
    },
    {
      tag: 'Try it',
      title: 'What does Fargate cost?',
      body: `<p>You pay for the CPU and memory you ask for, by the second, with a one-minute minimum.</p>
             <p><small>Mumbai, Linux on x86, December 2026: $0.04256 per vCPU-hour and $0.004655 per GB-hour. A month here is 730 hours.</small></p>`,
      key: 'You pay for what you ask for, even if the app sits idle.',
      mount(el) {
        const S = [[0.25, 0.5], [0.5, 1], [1, 2], [2, 4]]; let s = 0, n = 2, h = 24;
        const paint = widget(el, {
          view: '0 0 360 150', label: 'Monthly Fargate cost',
          controls: `<label class="w-ctrl">Task size <input type="range" data-s min="0" max="3" value="${s}"></label><label class="w-ctrl">Tasks <input type="range" data-n min="1" max="10" value="${n}"></label><label class="w-ctrl">Hours a day <input type="range" data-h min="1" max="24" value="${h}"></label>`,
        }, (sv, ro) => {
          const [c, g] = S[s], hrs = 730 * h / 24, cost = n * hrs * (c * 0.04256 + g * 0.004655);
          sv.innerHTML = `${Array.from({ length: n }, (_, i) => `<g transform="translate(${30 + (i % 5) * 62} ${6 + Math.floor(i / 5) * 40}) scale(1.4)">${crate([C.sky, C.mint, C.coral, C.sun, C.lilac][i % 5])}</g>`).join('')}${tx(180, 104, `$${cost.toFixed(2)} a month`, { size: 24, weight: 800 })}${tx(180, 126, `${n} task${n > 1 ? 's' : ''} × ${c} vCPU and ${g} GB × ${h} h a day`, { size: 11.5, color: C.muted })}`;
          ro.innerHTML = h < 24 ? good(`Switching off at night saves $${(cost * 24 / h - cost).toFixed(2)}`) : note('Running all day, every day');
        });
        el.oninput = (e) => { const d = e.target.dataset, v = +e.target.value; if ('s' in d) s = v; else if ('n' in d) n = v; else h = v; paint(); };
        return () => { el.oninput = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'And EKS?',
      body: `<p><b>[[Kubernetes|kubernetes]]</b> is a very popular open-source orchestrator. Google made it public in <b>2014</b>, and it runs on any cloud or in your own building.</p>
             <p><b>Amazon EKS</b> runs Kubernetes for you. It’s powerful, but there’s more to learn, and each cluster has a fee: <b>$0.10 an hour</b>, about $73 a month, before any servers. ECS has no extra fee of its own.</p>
             <p>Containers on EKS can run on EC2 or on Fargate too.</p>`,
      key: 'ECS: simpler, AWS only. EKS: Kubernetes, works anywhere.',
      scene: () => svg(`
        ${versus({ title: 'ECS', color: C.coral, icon: `<g transform="translate(-4 4) scale(1.8)">${crate(C.coral)}</g>`, lines: ['made by AWS', 'quicker to learn', 'no extra fee'] }, { title: 'EKS', color: C.sky, icon: `<g transform="translate(1 2) scale(1.5)">${wheel()}</g>`, lines: ['runs Kubernetes', 'same on any cloud', '$0.10 an hour each'] }, { y: 26, h: 184 })}
      `, { label: 'ECS is simpler and has no extra fee; EKS runs Kubernetes and costs ten cents an hour per cluster' }),
    },
    {
      tag: 'Try it',
      title: 'What would you choose?',
      body: `<p>There’s often more than one good answer in real life. Pick the <b>simplest</b> fit for each story.</p>`,
      mount: (el) => sortGame(el, {
        prompt: 'Simplest fit?',
        bins: [{ id: 'lam', name: 'Lambda', sub: 'short jobs' }, { id: 'ecs', name: 'ECS + Fargate', sub: 'steady containers' }, { id: 'eks', name: 'EKS', sub: 'Kubernetes' }],
        items: [
          ['Make a small copy of each photo, 2 seconds of work', 'lam', 'Short, started by an event: Lambda.'],
          ['A small team runs one web app in containers, day and night', 'ecs', 'No servers to look after, and little to learn.'],
          ['A company already runs Kubernetes in two other clouds', 'eks', 'Same tools and skills everywhere.'],
          ['A 4-hour video job packed as a container', 'ecs', 'Too long for a Lambda function. A Fargate task doesn’t have that 30-minute limit.'],
          ['A tidy-up script for one minute every night', 'lam', 'One short run a day costs almost nothing.'],
        ],
      }),
    },
    {
      tag: 'Recap',
      title: 'The harbour in short',
      body: `<ul><li>An <b>orchestrator</b> places containers and restarts them.</li><li><b>ECS</b>: simple and AWS-made. <b>EKS</b>: Kubernetes.</li><li>Both can use <b>Fargate</b>, so there are no servers to look after.</li><li>A <b>service</b> keeps your number running.</li></ul>`,
      scene: () => svg(`${ground()}${at(30, 104, crate(C.sun), { s: 3 })}${txt(70, 194, 'ECS', { size: 14, d: .2 })}${at(144, 98, wheel(), { s: 2.6, d: .3 })}${txt(178, 194, 'EKS', { size: 14, d: .4 })}${at(246, 98, cloud(), { s: 1.25, d: .5 })}${at(262, 116, crate(C.mint), { s: 1.5, d: .7 })}${txt(288, 194, 'Fargate', { size: 14, d: .8 })}${at(142, 16, nimbus(), { s: 1, anim: 'float', d: 1 })}`, { label: 'Recap: ECS, EKS and Fargate' }),
    },
  ],
  quiz: [
    { q: 'An ECS service should keep 3 tasks running. One crashes. What happens?', options: ['Nothing until you log in', 'ECS starts a replacement', 'All three stop', 'You’re charged double'], answer: 1, why: 'The service keeps the number you asked for.' },
    { q: 'What do you look after when you use Fargate?', options: ['The physical servers', 'The operating system updates', 'Your containers and their settings', 'The power supply'], answer: 2, why: '[[Fargate|fargate]] takes care of the machines underneath.' },
    { q: 'Why might a company choose EKS over ECS?', options: ['It’s always cheaper', 'It already uses Kubernetes elsewhere', 'It has no fee', 'ECS can’t run containers'], answer: 1, why: 'EKS runs [[Kubernetes|kubernetes]], which works the same on other clouds.' },
    { q: 'You asked Fargate for 2 vCPU but the app uses almost none. What do you pay for?', options: ['Nothing', 'Only what it used', 'The 2 vCPU you asked for', 'A yearly fee'], answer: 2, why: 'You pay for what you ask for, so choose the size carefully.' },
  ],
  recap: '<b>ECS</b> and <b>EKS</b> keep your containers running. With <b>Fargate</b>, AWS looks after the machines underneath.',
  sources: [
    { label: 'AWS Docs: What is Amazon ECS?', url: 'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/Welcome.html' },
    { label: 'AWS Docs: ECS services', url: 'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_services.html' },
    { label: 'AWS Docs: Fargate for ECS', url: 'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html' },
    { label: 'AWS: Fargate pricing', url: 'https://aws.amazon.com/fargate/pricing/' },
    { label: 'AWS Docs: What is Amazon EKS?', url: 'https://docs.aws.amazon.com/eks/latest/userguide/what-is-eks.html' },
    { label: 'AWS: EKS pricing', url: 'https://aws.amazon.com/eks/pricing/' },
    { label: 'Kubernetes: Overview (open sourced by Google in 2014)', url: 'https://kubernetes.io/docs/concepts/overview/' },
  ],
};
