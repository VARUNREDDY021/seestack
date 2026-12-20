import { svg, at, C, server, rack, laptop, phone, flow, bubble, pill, txt, nimbus, bigCloud, datacenter, bolt, coin, crowd, ground, panel, tile, globe, check } from '../art.js';

/** Little house with a power meter, ~70 x 70 */
const house = (color = C.coral) => `<ellipse cx="35" cy="72" rx="38" ry="4" fill="#1B1F3B" opacity=".08"/>
  <path d="M4 32 L35 6 L66 32 Z" fill="${color}"/><rect x="10" y="30" width="50" height="42" rx="3" fill="#FFF3E2"/>
  <rect x="18" y="40" width="14" height="12" rx="2" fill="${C.sky2}"/><rect x="40" y="46" width="12" height="26" rx="2" fill="${C.ink2}"/>
  <circle cx="25" cy="64" r="5.5" fill="#fff" stroke="${C.ink}" stroke-width="1.5"/><path d="M25 64 l3 -3" stroke="${C.coral}" stroke-width="1.6" stroke-linecap="round"/>`;

/** Power station, ~90 x 80 */
const plant = () => `<ellipse cx="45" cy="80" rx="48" ry="5" fill="#1B1F3B" opacity=".08"/>
  <path d="M8 80 q6 -30 0 -60 h26 q-6 30 0 60z" fill="#AEBBEA"/><path d="M40 80 q6 -30 0 -60 h26 q-6 30 0 60z" fill="#AEBBEA"/>
  <rect x="60" y="44" width="30" height="36" rx="3" fill="${C.steel}"/><g transform="translate(66 50) scale(.7)">${bolt()}</g>
  <circle cx="22" cy="12" r="7" fill="#fff" class="float"/><circle cx="54" cy="10" r="8" fill="#fff" class="float" style="--d:.6s"/>`;

/** Usage meter dial, ~70 x 50 */
const dial = (val = '042.7') => `<rect width="80" height="52" rx="12" fill="${C.ink}"/><rect x="8" y="8" width="64" height="22" rx="5" fill="#0F122A"/>
  <text x="40" y="24" text-anchor="middle" font-family="monospace" font-size="13" font-weight="700" fill="${C.mint}">${val}</text>
  <text x="40" y="44" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="8" font-weight="700" fill="#B9C0EA">UNITS USED</text>`;

export default {
  id: 'what-is-cloud',
  title: 'Cloud computing, defined',
  steps: [
    {
      tag: 'Story',
      title: 'You don’t own a power plant',
      body: `<p>Your home has electricity, but you didn’t build a power plant. You plug in, use what you need, and pay for the units on your meter.</p>
             <p><b>[[Cloud computing|cloud-computing]]</b> does the same for computers: rent servers, storage and software over the internet, and pay for what you use.</p>`,
      key: 'Cloud = computing on tap, like electricity.',
      scene: () => svg(`${ground()}
        ${at(22, 128, plant(), { d: .1 })}
        ${flow('M112 150 C 160 120, 200 120, 246 150', { color: C.sun, dur: 1.4, dots: 3 })}
        ${at(250, 130, house(), { d: .3 })}
        ${at(132, 38, dial('042.7'), { d: .6 })}
        ${pill(66, 230, 'Power plant', { bg: C.ink2, d: .4 })}
        ${pill(232, 230, 'Your home', { bg: C.coral, d: .5 })}
      `, { label: 'A power plant sending electricity to a home with a meter' }),
    },
    {
      tag: 'Big idea',
      title: 'The official definition',
      body: `<p>In 2011 the U.S. standards agency <b>[[NIST|nist]]</b> published the definition most courses use. In plain words:</p>
             <p>Cloud computing gives you <b>convenient, on-demand access over a network to a shared pool</b> of computing resources (servers, storage, networks, apps) that can be <b>set up and released quickly</b>, with very little effort.</p>
             <p>NIST says a real cloud has <b>5 essential characteristics</b>. Let’s see each one.</p>`,
      key: 'Shared pool + on demand + over the network + quick to grow or shrink.',
      scene: () => svg(`
        ${at(105, 70, bigCloud(), { s: 1, anim: 'float' })}
        ${pill(70, 50, 'Servers', { bg: C.steel, d: .3 })}
        ${pill(290, 50, 'Storage', { bg: C.mint, d: .45 })}
        ${pill(56, 190, 'Networks', { bg: C.sky, d: .6 })}
        ${pill(300, 190, 'Apps', { bg: C.coral, d: .75 })}
        ${pill(180, 30, 'Databases', { bg: C.lilac, d: .9 })}
        ${txt(180, 228, 'one big shared pool you rent from', { size: 11, color: C.muted, d: 1.1 })}
      `, { label: 'A cloud surrounded by servers, storage, networks, apps and databases' }),
    },
    {
      tag: 'Fact',
      title: 'The cloud is a real place',
      body: `<p>The word “cloud” sounds fluffy, but there’s nothing up in the sky. The cloud is made of real servers in real <b>[[data centers|data-center]]</b>, owned and run by a provider.</p>
             <p>A popular joke says: <i>“The cloud is just someone else’s computer.”</i> It’s not the whole story, but it’s a good start.</p>`,
      key: 'Behind every cloud: buildings full of servers.',
      scene: () => svg(`${ground()}
        ${at(112, 10, bigCloud(), { s: .9, anim: 'fadein' })}
        ${`<path d="M180 96 V128" stroke="${C.ink2}" stroke-width="2.4" stroke-dasharray="4 5" class="dash"/>`}
        ${at(115, 140, datacenter(), { d: .5 })}
        ${pill(180, 240, 'Real buildings, real servers', { bg: C.ink, d: .9 })}
        ${at(274, 70, nimbus({ mood: 'wink' }), { s: .8, anim: 'float', d: 1 })}
      `, { label: 'Looking under the cloud reveals a data center' }),
    },
    {
      tag: 'Big idea',
      title: '1. On-demand self-service',
      body: `<p>You can get a server yourself, any time, with a few clicks or one command. No phone calls, no forms, no waiting for someone to approve it.</p>
             <p>NIST calls this <b>[[on-demand self-service|on-demand]]</b>.</p>`,
      key: 'Need a server? Click. Done.',
      scene: () => svg(`${ground()}
        ${at(40, 72, phone({ content: `<rect x="5" y="20" width="22" height="10" rx="4" fill="${C.sky}"/><text x="16" y="27.5" text-anchor="middle" font-size="5" font-weight="700" fill="#fff" font-family="DM Sans, sans-serif">LAUNCH</text>` }), { s: 2 })}
        ${flow('M116 132 L 210 132', { color: C.sky, dur: 1, dots: 1 })}
        ${at(226, 96, server(), { s: 1.3, d: .9 })}
        ${pill(254, 70, 'Ready in minutes', { bg: C.mint, d: 1.2 })}
        ${pill(124, 236, 'No phone call needed', { bg: C.ink2, d: 1.4 })}
      `, { label: 'Tapping Launch on a phone creates a server' }),
    },
    {
      tag: 'Big idea',
      title: '2. Broad network access',
      body: `<p>Cloud services are reached over the network from normal devices: your phone, laptop or tablet, at home, college or a café.</p>
             <p>That’s <b>[[broad network access|broad-network-access]]</b>.</p>`,
      key: 'Reachable from anywhere, on everyday devices.',
      scene: () => svg(`
        ${at(120, 20, bigCloud(), { s: .8, anim: 'float' })}
        ${flow('M66 190 C 80 140, 120 110, 150 92', { color: C.sky, dur: 1.6 })}
        ${flow('M180 196 L 180 100', { color: C.mint, dur: 1.4, delay: .3 })}
        ${flow('M280 166 C 270 130, 240 110, 210 92', { color: C.coral, dur: 1.7, delay: .2 })}
        ${at(36, 180, laptop(), { s: .9, d: .2 })}
        ${at(164, 190, phone(), { s: .9, d: .35 })}
        ${at(256, 160, `<rect width="50" height="64" rx="7" fill="${C.ink}"/><rect x="4" y="5" width="42" height="52" rx="3" fill="${C.sky2}"/>`, { d: .5 })}
        ${txt(80, 250, 'Laptop', { size: 10, d: .6 })}${txt(180, 254, 'Phone', { size: 10, d: .7 })}${txt(281, 240, 'Tablet', { size: 10, d: .8 })}
      `, { label: 'A laptop, a phone and a tablet all connecting to the cloud' }),
    },
    {
      tag: 'Big idea',
      title: '3. Resource pooling',
      body: `<p>The provider owns a giant pool of hardware and shares it among <b>many customers</b>, handing out resources as each one needs them.</p>
             <p>You usually don’t know which exact machine you’re on, but you can choose the general location, like a country or city. This is <b>[[resource pooling|resource-pooling]]</b>.</p>`,
      key: 'One huge shared pool, many customers.',
      scene: () => {
        const cols = [C.sky, C.coral, C.mint, C.lilac];
        let blocks = '';
        for (let i = 0; i < 16; i++) blocks += at(70 + (i % 8) * 28, 100 + Math.floor(i / 8) * 34, `<rect width="22" height="26" rx="5" fill="${cols[(i * 7) % 4]}"/><rect x="4" y="5" width="14" height="3" rx="1.5" fill="#fff" opacity=".7"/>`, { d: .3 + i * .05 });
        return svg(`
          ${panel(56, 84, 248, 86, { fill: '#fff', stroke: '#CBD5FA', r: 16 })}
          ${blocks}
          ${txt(180, 74, 'The provider’s pool', { size: 12, d: .2 })}
          ${['Shop', 'College', 'Bank', 'Game'].map((n, i) => pill(70 + i * 74, 208, n, { bg: cols[i], d: 1.2 + i * .1 })).join('')}
          ${txt(180, 238, 'colours = different customers', { size: 10, color: C.muted, d: 1.6 })}
        `, { label: 'A pool of resources shared by four customers' });
      },
    },
    {
      tag: 'Try it',
      title: '4. Rapid elasticity',
      body: `<p>Tap <b>More users</b>. The servers <b>scale out</b> automatically. Tap <b>Fewer users</b> and they <b>scale in</b>, so you stop paying for them.</p>
             <p>Growing and shrinking quickly, often automatically, is <b>[[rapid elasticity|elasticity]]</b>. Numbers here are just for illustration.</p>`,
      key: 'Capacity follows demand, up and down.',
      mount(el) {
        el.innerHTML = `<div class="w">
          <svg viewBox="0 0 340 150" role="img" aria-label="Users and the servers that scale to match them"></svg>
          <div class="w-readout" aria-live="polite"></div>
          <div class="w-row"><button class="w-pill" data-d="-1">− Fewer users</button><button class="w-pill" data-d="1">+ More users</button></div>
        </div>`;
        const s = el.querySelector('svg'), out = el.querySelector('.w-readout');
        let users = 1, servers = 1, timer = null;
        const need = () => Math.max(1, Math.ceil(users / 2));
        const draw = (status) => {
          let ppl = '';
          for (let i = 0; i < users; i++) ppl += `<g transform="translate(${12 + (i % 4) * 36} ${20 + Math.floor(i / 4) * 52})">${crowd(2)}</g>`;
          let sv = '';
          for (let i = 0; i < 4; i++) {
            const x = 196 + (i % 2) * 64, y = 14 + Math.floor(i / 2) * 66;
            sv += i < servers ? `<g transform="translate(${x} ${y}) scale(.8)"><g class="pop">${server()}</g></g>` : `<rect x="${x}" y="${y}" width="35" height="50" rx="7" fill="none" stroke="#B9C0EA" stroke-dasharray="4 4"/>`;
          }
          s.innerHTML = `<text x="80" y="12" text-anchor="middle" font-size="10" font-weight="700" fill="${C.ink}" font-family="DM Sans, sans-serif">Users</text>
            <text x="260" y="10" text-anchor="middle" font-size="10" font-weight="700" fill="${C.ink}" font-family="DM Sans, sans-serif">Servers</text>
            <path d="M168 20 V140" stroke="#DCE2F5" stroke-width="2" stroke-dasharray="4 5"/>${ppl}${sv}`;
          const ok = servers >= need();
          out.innerHTML = `<span>${users * 500} users</span><span>${servers} server${servers > 1 ? 's' : ''}</span><span class="${status ? '' : ok ? 'good' : 'bad'}">${status || (ok ? 'Matched to demand' : 'Too busy!')}</span>`;
        };
        const onClick = (e) => {
          const b = e.target.closest('[data-d]'); if (!b) return;
          users = Math.min(8, Math.max(1, users + +b.dataset.d));
          const target = need();
          draw(target > servers ? 'Scaling out…' : target < servers ? 'Scaling in…' : '');
          clearTimeout(timer);
          timer = setTimeout(() => { servers = need(); draw(); }, 700);
        };
        el.addEventListener('click', onClick); draw();
        return () => { clearTimeout(timer); el.removeEventListener('click', onClick); };
      },
    },
    {
      tag: 'Big idea',
      title: '5. Measured service',
      body: `<p>The cloud keeps a <b>meter</b> running, just like your electricity meter. It records how much compute time, storage and data transfer you use.</p>
             <p>You can see your usage and you pay for what you used. NIST calls this <b>[[measured service|measured-service]]</b>.</p>`,
      key: 'Use more, pay more. Use less, pay less.',
      scene: () => svg(`${ground()}
        ${at(36, 110, server(), { s: 1.3, d: .1 })}
        ${flow('M102 150 L 140 150', { color: C.sky, dur: 1, dots: 1 })}
        ${at(144, 120, dial('128.4'), { s: 1.1, d: .3 })}
        ${[0, 1, 2].map((i) => at(262 + i * 10, 168 - i * 14, coin(), { d: .8 + i * .2 })).join('')}
        ${pill(190, 96, 'Every hour, every GB counted', { bg: C.ink, d: .6 })}
        ${pill(284, 124, 'Your bill', { bg: C.sun, fg: C.ink, d: 1.4 })}
      `, { label: 'A server feeding a usage meter that turns into a bill' }),
    },
    {
      tag: 'Recap',
      title: 'The 5 signs of a real cloud',
      body: `<ul><li><b>On-demand self-service</b>: get resources yourself, instantly.</li>
        <li><b>Broad network access</b>: reach them from any normal device.</li>
        <li><b>Resource pooling</b>: one big pool shared by many customers.</li>
        <li><b>Rapid elasticity</b>: grow and shrink quickly.</li>
        <li><b>Measured service</b>: usage is metered; pay for what you use.</li></ul>`,
      scene: () => svg(`
        ${['Self-service', 'Network access', 'Pooling', 'Elasticity', 'Measured'].map((n, i) => `${at(34, 26 + i * 42, `<circle cx="14" cy="14" r="14" fill="${[C.sky, C.coral, C.mint, C.lilac, C.sun][i]}"/><text x="14" y="19" text-anchor="middle" font-size="13" font-weight="800" fill="#fff" font-family="DM Sans, sans-serif">${i + 1}</text>`, { d: .15 * i })}${txt(74, 45 + i * 42, n, { size: 14, anchor: 'start', head: true, d: .15 * i + .1 })}`).join('')}
        ${at(232, 90, nimbus({ mood: 'happy' }), { s: 1.2, anim: 'float', d: .9 })}
      `, { label: 'The five essential characteristics of cloud computing' }),
    },
  ],
  quiz: [
    { q: 'Where does “the cloud” actually live?', options: ['In the sky, on satellites', 'In real data centers full of servers', 'Inside your phone', 'Nowhere, it’s just software'], answer: 1, why: 'The cloud is real hardware in real [[data centers|data-center]], owned and run by a provider.' },
    { q: 'An online shop gets a sudden rush of buyers and its servers grow automatically, then shrink later. Which characteristic is this?', options: ['Measured service', 'Broad network access', 'Rapid elasticity', 'Resource pooling'], answer: 2, why: 'Growing and shrinking quickly to match demand is [[rapid elasticity|elasticity]].' },
    { q: 'You launch a server yourself in minutes, without talking to anyone. That is…', options: ['On-demand self-service', 'Resource pooling', 'Measured service', 'Virtualization'], answer: 0, why: 'Getting resources yourself, whenever you want, is [[on-demand self-service|on-demand]].' },
    { q: 'Which everyday thing is the best comparison for cloud computing?', options: ['Buying a house', 'Electricity from the grid, paid by the unit', 'A photo album', 'A library card'], answer: 1, why: 'Like electricity, you don’t build the power plant: you use what you need and pay for what you use.' },
  ],
  recap: '<b>Cloud computing</b> is renting computing from a shared pool over the network, on demand, growing and shrinking quickly, and paying for what you use.',
  sources: [
    { label: 'NIST SP 800-145: The NIST Definition of Cloud Computing (2011)', url: 'https://csrc.nist.gov/pubs/sp/800/145/final' },
    { label: 'AWS: What is cloud computing?', url: 'https://aws.amazon.com/what-is-cloud-computing/' },
    { label: 'AWS Auto Scaling', url: 'https://aws.amazon.com/autoscaling/' },
  ],
};
