import { svg, at, C, server, flow, bubble, pill, txt, nimbus, tile, ground, panel, esc, bolt } from '../art.js';

const LAYERS = ['Applications', 'Data', 'Runtime', 'Middleware', 'Operating system', 'Virtualization', 'Servers', 'Storage', 'Networking'];
// how many layers (counted from the bottom) the provider manages
const MODELS = { 'On-prem': 0, IaaS: 4, PaaS: 7, SaaS: 9 };
const YOU = C.coral, PROV = C.sky;

/** The 9-layer stack. prov = layers managed by provider (from bottom). */
function stackSvg(prov, { x = 24, y = 18, w = 184, h = 20, gap = 3, anim = true } = {}) {
  return LAYERS.map((name, i) => {
    const provider = i >= LAYERS.length - prov;
    const col = provider ? PROV : YOU;
    const yy = y + i * (h + gap);
    return `<g transform="translate(${x} ${yy})"><g class="${anim ? 'rise' : ''}" style="--d:${(LAYERS.length - i) * .06}s">
      <rect width="${w}" height="${h}" rx="6" fill="${col}" style="transition:fill .35s ease"/>
      <text x="12" y="${h / 2 + 4}" font-size="10.5" font-weight="700" fill="#fff" font-family="DM Sans, sans-serif">${esc(name)}</text>
      <text x="${w - 10}" y="${h / 2 + 4}" text-anchor="end" font-size="9" font-weight="700" fill="#fff" opacity=".85" font-family="DM Sans, sans-serif">${provider ? 'provider' : 'you'}</text></g></g>`;
  }).join('');
}
const legend = (x, y) => `<rect x="${x}" y="${y}" width="12" height="12" rx="3" fill="${YOU}"/><text x="${x + 18}" y="${y + 10}" font-size="10" font-weight="700" fill="${C.ink}" font-family="DM Sans, sans-serif">You manage</text>
  <rect x="${x}" y="${y + 18}" width="12" height="12" rx="3" fill="${PROV}"/><text x="${x + 18}" y="${y + 28}" font-size="10" font-weight="700" fill="${C.ink}" font-family="DM Sans, sans-serif">Provider manages</text>`;

function modelScene(name, examples, note) {
  return svg(`
    ${stackSvg(MODELS[name])}
    ${txt(276, 40, name, { size: 30, head: true, d: .5 })}
    ${txt(276, 60, note, { size: 10, color: C.muted, d: .6 })}
    ${at(222, 76, legend(0, 0), { anim: 'fadein', d: .7 })}
    ${examples.map((e, i) => pill(276, 136 + i * 26, e, { bg: C.ink, d: .9 + i * .12 })).join('')}
  `, { label: `${name}: which layers you manage and which the provider manages` });
}

/** Pizza icons */
const pizza = (slices = 6) => `<circle cx="13" cy="13" r="13" fill="#F2B45A"/><circle cx="13" cy="13" r="10" fill="${C.coral}"/>
  ${[[9, 9], [17, 10], [12, 17], [18, 17], [7, 15]].slice(0, slices).map(([a, b]) => `<circle cx="${a}" cy="${b}" r="2" fill="#FFF1C9"/>`).join('')}`;

export default {
  id: 'service-models',
  title: 'IaaS, PaaS and SaaS',
  steps: [
    {
      tag: 'Story',
      title: 'Four ways to eat a pizza',
      body: `<p>Craving pizza? You could <b>make it at home</b>, buy a <b>ready-to-bake</b> one, order <b>delivery</b>, or <b>eat out</b> at a restaurant.</p>
             <p>Each option means doing less work yourself and letting someone else do more. Cloud services work exactly the same way. Keep this pizza in mind!</p>`,
      key: 'The question is always: who does which part of the work?',
      scene: () => svg(`
        ${[['Homemade', C.coral2], ['Take & bake', C.sun2], ['Delivery', C.sky2], ['Dine out', C.mint2]].map(([n, bg], i) => `
          ${tile(22 + i * 82, 56, `<g transform="translate(-6 -6) scale(1.4)">${pizza()}</g>`, { bg, size: 70, d: i * .15 })}
          ${txt(57 + i * 82, 148, n, { size: 12, d: .2 + i * .15 })}`).join('')}
        ${`<path d="M40 176 H320" stroke="${C.ink2}" stroke-width="2.4" stroke-linecap="round" class="draw" style="--len:290;--d:.8s"/><path d="M312 170 l8 6 l-8 6" stroke="${C.ink2}" stroke-width="2.4" fill="none" stroke-linecap="round" class="fadein" style="--d:1.6s"/>`}
        ${txt(180, 198, 'you do less work →', { size: 11, color: C.muted, d: 1.2 })}
      `, { label: 'Four ways to get pizza, from homemade to dining out' }),
    },
    {
      tag: 'Big idea',
      title: 'Every app sits on a stack',
      body: `<p>Any app runs on layers, like floors in a building. At the bottom are physical things: <b>networking, storage, servers</b>. Then <b>virtualization</b>, the <b>[[operating system|os]]</b>, helper software (middleware, runtime), and finally your <b>data</b> and the <b>app</b> itself.</p>
             <p>Running everything yourself is <b>[[on-premises]]</b>: you manage all nine layers.</p>`,
      key: 'On-premises: every layer is your job.',
      scene: () => modelScene('On-prem', ['Your own hardware'], 'you run everything'),
    },
    {
      tag: 'Big idea',
      title: 'IaaS: rent the building blocks',
      body: `<p>With <b>[[IaaS|iaas]]</b> (Infrastructure as a Service), the provider runs the physical hardware and virtualization. You rent <b>virtual servers, storage and networks</b>.</p>
             <p>You still install and look after the operating system, your software and your data.</p>
             <p>Example: <b>[[Amazon EC2|ec2]]</b>.</p>`,
      key: 'IaaS: they give you the machine, you set it up.',
      scene: () => modelScene('IaaS', ['Amazon EC2'], 'rent raw infrastructure'),
    },
    {
      tag: 'Big idea',
      title: 'PaaS: just bring your code',
      body: `<p>With <b>[[PaaS|paas]]</b> (Platform as a Service), the provider also runs the operating system and the runtime. You upload your <b>code</b> and look after your <b>data</b>.</p>
             <p>No patching servers, no installing software.</p>
             <p>Examples: <b>AWS Elastic Beanstalk</b>, <b>Google App Engine</b>, <b>Heroku</b>.</p>`,
      key: 'PaaS: you write the app, they run it.',
      scene: () => modelScene('PaaS', ['Elastic Beanstalk', 'Google App Engine', 'Heroku'], 'bring only your code'),
    },
    {
      tag: 'Big idea',
      title: 'SaaS: just use it',
      body: `<p>With <b>[[SaaS|saas]]</b> (Software as a Service), you use a finished app through a browser or app. The provider runs <b>everything</b>.</p>
             <p>You’ve used SaaS today: <b>Gmail</b>, <b>Zoom</b>, <b>Salesforce</b>. Your part is using it well: your settings, who has access, and the data you put in.</p>`,
      key: 'SaaS: open it and use it.',
      scene: () => modelScene('SaaS', ['Gmail', 'Zoom', 'Salesforce'], 'a finished app'),
    },
    {
      tag: 'Try it',
      title: 'Who manages what?',
      body: `<p>Tap each option and watch the stack change colour. <b style="color:#FF6F59">Coral</b> is your job; <b style="color:#4D7CFE">blue</b> is the provider’s.</p>
             <p>Notice how the blue climbs higher as you go from On-prem to SaaS.</p>`,
      key: 'On-prem → IaaS → PaaS → SaaS: less for you to manage each step.',
      mount(el) {
        el.innerHTML = `<div class="w">
          <svg viewBox="0 0 340 214" role="img" aria-label="Stack showing who manages each layer"></svg>
          <div class="w-row" role="group" aria-label="Service model">${Object.keys(MODELS).map((m, i) => `<button class="w-pill" aria-pressed="${i === 0}" data-m="${m}">${m}</button>`).join('')}</div>
        </div>`;
        const s = el.querySelector('svg');
        const draw = (m) => {
          s.innerHTML = stackSvg(MODELS[m], { x: 8, y: 4, w: 200, h: 20, gap: 3, anim: false }) + legend(222, 8)
            + `<text x="276" y="100" text-anchor="middle" font-size="26" font-weight="800" fill="${C.ink}" font-family="Bricolage Grotesque, sans-serif">${m}</text>
               <text x="276" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="${C.muted}" font-family="DM Sans, sans-serif">You manage ${9 - MODELS[m]} of 9</text>`;
          el.querySelectorAll('[data-m]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.m === m));
        };
        const onClick = (e) => { const b = e.target.closest('[data-m]'); if (b) draw(b.dataset.m); };
        el.addEventListener('click', onClick); draw('On-prem');
        return () => el.removeEventListener('click', onClick);
      },
    },
    {
      tag: 'Fact',
      title: 'Back to the pizza',
      body: `<p>This popular comparison makes it stick:</p>
        <ul><li><b>Homemade</b> = On-premises: you do everything, even buy the oven.</li>
        <li><b>Take & bake</b> = IaaS: someone gives you the ingredients and base; you bake it.</li>
        <li><b>Delivery</b> = PaaS: it arrives ready; you provide the table and drinks.</li>
        <li><b>Dine out</b> = SaaS: just show up and eat.</li></ul>`,
      key: 'More convenience means less control, and the other way round.',
      scene: () => svg(`
        ${[['Homemade', 'On-prem', C.coral2], ['Take & bake', 'IaaS', C.sun2], ['Delivery', 'PaaS', C.sky2], ['Dine out', 'SaaS', C.mint2]].map(([n, m, bg], i) => `
          ${tile(22 + i * 82, 30, `<g transform="translate(-4 -4) scale(1.3)">${pizza(5 - i)}</g>`, { bg, size: 66, d: i * .15 })}
          ${txt(55 + i * 82, 118, n, { size: 11, d: .2 + i * .15 })}
          ${`<path d="M${55 + i * 82} 128 v18" stroke="${C.muted}" stroke-width="2" stroke-dasharray="3 4" class="fadein" style="--d:${.5 + i * .15}s"/>`}
          ${pill(55 + i * 82, 166, m, { bg: [C.coral, C.sun, C.sky, C.mint][i], fg: i === 1 ? C.ink : '#fff', size: 13, d: .7 + i * .15 })}`).join('')}
        ${txt(180, 214, 'control ←→ convenience', { size: 11, color: C.muted, d: 1.4 })}
      `, { label: 'Pizza options mapped to on-prem, IaaS, PaaS and SaaS' }),
    },
    {
      tag: 'Fact',
      title: 'Bonus: serverless',
      body: `<p>Newer services go even further than PaaS. With <b>[[serverless]]</b> tools like <b>[[AWS Lambda|lambda]]</b>, you upload a small function and it runs only when something triggers it, like a photo upload or a button tap.</p>
             <p>You never think about servers, and you pay only for the time your code actually runs. (The servers still exist; the provider handles them.)</p>`,
      key: 'Serverless: write a function, the cloud runs it when needed.',
      scene: () => svg(`${ground()}
        ${at(30, 90, `<rect width="96" height="70" rx="12" fill="${C.ink}"/><text x="12" y="24" font-family="monospace" font-size="9" fill="${C.mint}">function</text><text x="12" y="38" font-family="monospace" font-size="9" fill="#fff">resize(photo)</text><text x="12" y="52" font-family="monospace" font-size="9" fill="${C.sun}">{ … }</text>`, { d: .1 })}
        ${flow('M130 125 L 200 125', { color: C.sun, dur: 1.1, dots: 1, delay: .5 })}
        ${at(206, 78, nimbus({ mood: 'wow' }), { s: 1.2, d: .6 })}
        ${at(232, 84, `<g transform="scale(.9)">${bolt()}</g>`, { d: 1 })}
        ${pill(78, 186, 'Your code', { bg: C.ink2, d: .3 })}
        ${pill(250, 186, 'Runs on demand', { bg: C.sun, fg: C.ink, d: 1.1 })}
      `, { label: 'A small function uploaded to the cloud and run on demand' }),
    },
    {
      tag: 'Recap',
      title: 'Three letters, one question',
      body: `<ul><li><b>IaaS</b>: rent infrastructure; you manage the OS and up (e.g. EC2).</li>
        <li><b>PaaS</b>: bring your code; they run the platform (e.g. Elastic Beanstalk).</li>
        <li><b>SaaS</b>: use a finished app (e.g. Gmail).</li>
        <li>The question is always: <b>who manages which layer?</b></li></ul>`,
      scene: () => svg(`
        ${['IaaS', 'PaaS', 'SaaS'].map((m, i) => `${at(28 + i * 108, 40, `<rect width="88" height="120" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/>${LAYERS.map((_, k) => `<rect x="10" y="${10 + k * 11}" width="68" height="8" rx="3" fill="${k >= 9 - MODELS[m] ? PROV : YOU}"/>`).join('')}`, { d: i * .2 })}${txt(72 + i * 108, 186, m, { size: 18, head: true, d: .3 + i * .2 })}`).join('')}
        ${at(248, 190, nimbus({ mood: 'wink' }), { s: .7, anim: 'float', d: 1 })}
      `, { label: 'Recap: three mini stacks for IaaS, PaaS and SaaS' }),
    },
  ],
  quiz: [
    { q: 'You use Gmail in your browser. Which model is that?', options: ['IaaS', 'PaaS', 'SaaS', 'On-premises'], answer: 2, why: 'Gmail is a finished app the provider runs completely: [[SaaS|saas]].' },
    { q: 'You rent a virtual server and install your own operating system updates and software. Which model?', options: ['IaaS', 'PaaS', 'SaaS', 'Serverless'], answer: 0, why: 'With [[IaaS|iaas]] the provider runs the hardware and virtualization; the OS and everything above are yours.' },
    { q: 'In PaaS, which of these is still YOUR job?', options: ['Patching the operating system', 'Replacing broken disks', 'Your application code and data', 'Cooling the data center'], answer: 2, why: 'With [[PaaS|paas]] the provider runs the platform. You bring your app and look after your data.' },
    { q: 'In the pizza analogy, “delivery” matches which model?', options: ['On-premises', 'IaaS', 'PaaS', 'SaaS'], answer: 2, why: 'Delivery arrives ready, but you supply the table: that’s PaaS. Dining out is SaaS.' },
  ],
  recap: '<b>IaaS</b>, <b>PaaS</b> and <b>SaaS</b> differ in one thing: how many layers of the stack the provider manages for you.',
  sources: [
    { label: 'NIST SP 800-145: service models (2011)', url: 'https://csrc.nist.gov/pubs/sp/800/145/final' },
    { label: 'AWS: Types of cloud computing', url: 'https://aws.amazon.com/types-of-cloud-computing/' },
    { label: 'IBM: IaaS vs PaaS vs SaaS', url: 'https://www.ibm.com/think/topics/iaas-paas-saas' },
    { label: 'AWS: Serverless on AWS', url: 'https://aws.amazon.com/serverless/' },
  ],
};
