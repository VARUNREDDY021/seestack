import { svg, at, C, server, laptop, phone, flow, bubble, pill, txt, nimbus, datacenter, globe, ground, panel, crowd, clock, lock, coin, check, bolt, cloud, worldMap, pin } from '../art.js';
import { onGlobe, onMap } from '../geo.js';

/** A Region box with 3 AZ boxes inside. */
function regionDiagram({ x = 20, y = 30, w = 320, h = 170, label = 'Region', azLabels = ['AZ a', 'AZ b', 'AZ c'], d = 0 } = {}) {
  const azW = (w - 40) / 3, azS = Math.min(.62, (azW - 10) / 136);
  return `${panel(x, y, w, h, { fill: '#F4F7FF', stroke: C.sky, dash: true, r: 20, d })}
    ${pill(x + 50, y, label, { bg: C.sky, d: d + .1 })}
    ${azLabels.map((l, i) => {
      const ax = x + 10 + i * (azW + 10);
      return `${panel(ax, y + 26, azW, h - 40, { fill: '#fff', stroke: '#C9D3F5', r: 14, d: d + .2 + i * .15 })}
        ${txt(ax + azW / 2, y + 46, l, { size: 11, color: C.ink2, d: d + .3 + i * .15 })}
        ${at(ax + azW / 2 - 65 * azS, y + 64, datacenter(), { s: azS, d: d + .4 + i * .15 })}`;
    }).join('')}`;
}

export default {
  id: 'global-infra',
  title: 'Regions, AZs and edge locations',
  steps: [
    {
      tag: 'Story',
      title: 'Why is my app slow in Hyderabad?',
      body: `<p>Imagine your app’s servers sit in the USA, and your users are in Hyderabad. Every tap has to cross the world and come back.</p>
             <p>Even at the speed of light through fibre, that trip adds a noticeable delay, called <b>[[latency]]</b>. So AWS builds data centers in many parts of the world, letting you run your app <b>close to your users</b>.</p>`,
      key: 'Distance = delay. Put servers near your users.',
      scene: () => {
        // Real positions, seen from above the Arctic side so both places are in view.
        const face = [42, 10], u = onGlobe([39, -77.5], face, 84), v = onGlobe([17.4, 78.5], face, 84);
        const [ux, uy, vx, vy] = [180 + u.x, 118 + u.y, 180 + v.x, 118 + v.y], arc = `M${vx} ${vy} C ${vx + 6} ${vy - 110}, ${ux - 6} ${uy - 96}, ${ux} ${uy}`;
        return svg(`
        ${at(180, 118, globe(84, { face }), { anim: 'fadein' })}
        ${flow(arc, { color: C.coral, dur: 2.6, dots: 1, delay: .6, width: 3, r: 5.5 })}
        ${at(ux, uy, pin(C.ink2), { d: .3 })}${at(vx, vy, pin(C.coral), { d: .4 })}
        ${pill(ux - 44, uy + 4, 'USA', { bg: C.ink, d: .3 })}
        ${pill(vx + 48, vy + 20, 'Hyderabad', { bg: C.coral, d: .4 })}
        ${at(22, 160, clock(C.coral), { s: 1.3, d: .9 })}
        ${pill(70, 218, 'Long trip = slow', { bg: C.coral, d: 1.1 })}
      `, { label: 'Data travelling from Hyderabad to a server in the USA and back' });
      },
    },
    {
      tag: 'Big idea',
      title: 'Regions: AWS’s home cities',
      body: `<p>A <b>[[region]]</b> is a separate geographic area where AWS runs data centers, such as <b>Mumbai</b>, <b>Hyderabad</b>, Frankfurt or Tokyo.</p>
             <p>Regions are independent of each other. When you create something in AWS, you choose which Region it lives in, and your data stays there unless you move it.</p>`,
      key: 'You pick the Region. Your stuff lives there.',
      scene: () => {
        const W = 336, pins = [[[-23.55, -46.63], 'São Paulo'], [[50.11, 8.68], 'Frankfurt'], [[19.08, 72.88], 'Mumbai'], [[35.68, 139.69], 'Tokyo'], [[-33.87, 151.21], 'Sydney']];
        return svg(`
          ${at(12, 62, worldMap(W), { anim: 'fadein' })}
          ${pins.map(([c, n], i) => { const p = onMap(c, W), x = 12 + p.x, y = 62 + p.y; return `${at(x, y, pin(), { d: .2 + i * .15 })}${pill(x, y - 17, n, { bg: C.ink, size: 10, d: .3 + i * .15 })}`; }).join('')}
        `, { label: 'A world map with example Region pins: São Paulo, Frankfurt, Mumbai, Tokyo, Sydney' });
      },
    },
    {
      tag: 'Big idea',
      title: 'Availability Zones: not all eggs in one basket',
      body: `<p>Each Region is made of several <b>[[availability zones|az]]</b> (AZs). An AZ is <b>one or more data centers</b> with their own power, cooling and network.</p>
             <p>AZs in a Region are kept physically apart, far enough that a fire, flood or power cut in one shouldn’t hit the others, yet joined by fast, low-latency links. Every Region has <b>at least three</b> AZs.</p>`,
      key: 'Region = several AZs. AZ = one or more data centers.',
      scene: () => svg(`
        ${regionDiagram({ x: 16, y: 34, w: 328, h: 168 })}
        ${flow('M117 170 L 129 170', { color: C.mint, dur: .8, dots: 1, r: 3 })}
        ${flow('M231 170 L 243 170', { color: C.mint, dur: .8, dots: 1, r: 3, delay: .3 })}
        ${txt(180, 224, 'Fast private links connect the AZs', { size: 11, color: C.muted, d: 1.2 })}
      `, { label: 'A Region containing three Availability Zones, each with its own data center' }),
    },
    {
      tag: 'Try it',
      title: 'Break a zone, keep the app alive',
      body: `<p>Your app runs a copy in <b>each of the three AZs</b>. Tap the buttons to knock out zones with a power cut.</p>
             <p>Watch what happens to users as you break one, two, then all three. This idea is called <b>[[high availability|high-availability]]</b>.</p>`,
      key: 'Run copies in 2+ AZs so one failure doesn’t take you down.',
      mount(el) {
        const down = [false, false, false];
        el.innerHTML = `<div class="w"><svg viewBox="0 0 360 200" aria-label="Region with three AZs; tap buttons to fail them" role="img"></svg>
          <div class="w-readout" id="ro"></div>
          <div class="w-row">${['a', 'b', 'c'].map((l, i) => `<button class="w-pill" data-i="${i}" aria-pressed="false">⚡ AZ ${l}</button>`).join('')}<button class="w-pill" data-reset>↺ Reset</button></div></div>`;
        const sv = el.querySelector('svg'), ro = el.querySelector('#ro');
        function draw() {
          const alive = down.filter((x) => !x).length;
          const zones = [0, 1, 2].map((i) => {
            const x = 22 + i * 110;
            const dn = down[i];
            return `<rect x="${x}" y="96" width="96" height="92" rx="14" fill="${dn ? '#2A2D45' : '#fff'}" stroke="${dn ? C.coral : '#C9D3F5'}" stroke-width="2"/>
              <text x="${x + 48}" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="${dn ? '#FF9A8A' : C.ink2}" font-family="DM Sans, sans-serif">AZ ${'abc'[i]} ${dn ? '· power cut' : ''}</text>
              <g transform="translate(${x + 26} 122) scale(.8)">${server({ off: dn, led: C.mint })}</g>
              ${dn ? `<g transform="translate(${x + 66} 126)" class="pop">${bolt(C.coral)}</g>` : `<g transform="translate(${x + 68} 130)"><circle r="7" fill="${C.mint}"/><path d="M-3 0 l2 2.5 l4 -5" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></g>`}
              ${dn ? '' : flow(`M180 46 C 180 70, ${x + 48} 70, ${x + 48} 96`, { color: C.sky, dur: 1.2, dots: 1, r: 3.5 })}`;
          }).join('');
          sv.innerHTML = `<rect x="12" y="84" width="336" height="112" rx="18" fill="none" stroke="${C.sky}" stroke-dasharray="6 5" stroke-width="1.8"/>
            <text x="24" y="80" font-size="10" font-weight="700" fill="${C.sky}" font-family="DM Sans, sans-serif">REGION</text>
            <g transform="translate(142 8)">${crowd(5)}</g>
            <text x="180" y="58" text-anchor="middle" font-size="10" font-weight="700" fill="${C.muted}" font-family="DM Sans, sans-serif">your users</text>
            ${zones}
            ${alive === 0 ? `<rect x="90" y="38" width="180" height="30" rx="15" fill="${C.coral}" class="pop"/><text x="180" y="58" text-anchor="middle" font-size="13" font-weight="800" fill="#fff" font-family="DM Sans, sans-serif" class="pop">App is DOWN 😱</text>` : ''}`;
          ro.innerHTML = alive === 0
            ? `<span class="bad">❌ All zones down: users see errors</span>`
            : `<span class="good">✅ App online</span><span>${alive} of 3 zones serving</span>`;
          el.querySelectorAll('[data-i]').forEach((b) => b.setAttribute('aria-pressed', String(down[+b.dataset.i])));
        }
        el.addEventListener('click', (e) => {
          const b = e.target.closest('button'); if (!b) return;
          if (b.hasAttribute('data-reset')) down.fill(false); else down[+b.dataset.i] = !down[+b.dataset.i];
          draw();
        });
        draw();
      },
    },
    {
      tag: 'Fact',
      title: 'AWS in India',
      body: `<p>India has two AWS Regions:</p>
             <ul><li><b>Asia Pacific (Mumbai)</b>, code <code>ap-south-1</code>, opened in <b>June 2016</b>.</li>
             <li><b>Asia Pacific (Hyderabad)</b>, code <code>ap-south-2</code>, opened in <b>November 2022</b> with three AZs.</li></ul>
             <p>Every Region has a short code like this. You’ll see it all over the AWS Console.</p>`,
      key: 'Mumbai = ap-south-1, Hyderabad = ap-south-2.',
      scene: () => svg(`
        ${[[24, 'Mumbai', 'ap-south-1', 'Opened June 2016', C.sky, .1], [188, 'Hyderabad', 'ap-south-2', 'Opened Nov 2022', C.coral, .4]].map(([x, n, code, when, c, d]) => `
          <g transform="translate(${x} 40)"><g class="rise" style="--d:${d}s">
            <rect width="148" height="160" rx="20" fill="#fff" stroke="#D5DCF7" stroke-width="2"/>
            <path d="M0 56 V20 a20 20 0 0 1 20 -20 H128 a20 20 0 0 1 20 20 V56z" fill="${c}"/>
            <text x="74" y="36" text-anchor="middle" font-size="18" font-weight="800" fill="#fff" font-family="Bricolage Grotesque, sans-serif">${n}</text>
            <rect x="24" y="70" width="100" height="24" rx="12" fill="${C.ink}"/>
            <text x="74" y="86" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fff" font-family="monospace">${code}</text>
            <text x="74" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="${C.muted}" font-family="DM Sans, sans-serif">${when}</text>
            ${[0, 1, 2].map((k) => `<rect x="${34 + k * 28}" y="128" width="22" height="18" rx="4" fill="${C.steel}"/><circle cx="${40 + k * 28}" cy="137" r="2" fill="${C.mint}" class="blink" style="--d:${k * .3}s"/>`).join('')}
          </g></g>`).join('')}
        ${txt(180, 222, 'Two Regions in India', { size: 12, color: C.muted, d: .8 })}
      `, { label: 'Cards for the Mumbai (ap-south-1, 2016) and Hyderabad (ap-south-2, 2022) Regions' }),
    },
    {
      tag: 'Fact',
      title: 'How big is it?',
      body: `<p>At the time of writing (December 2026), AWS lists <b>39 Regions</b> and about <b>124 Availability Zones</b> worldwide, with more announced.</p>
             <p>These numbers grow almost every year, so always check AWS’s official map for the latest count.</p>`,
      key: 'Dozens of Regions, over a hundred AZs, and growing.',
      scene: () => svg(`
        ${at(180, 118, globe(70), { anim: 'fadein' })}
        <g transform="translate(26 70)"><g class="pop" style="--d:.3s"><rect width="96" height="80" rx="18" fill="#fff" stroke="#D5DCF7" stroke-width="2"/>
          <text x="48" y="42" text-anchor="middle" font-size="30" font-weight="800" fill="${C.sky}" font-family="Bricolage Grotesque, sans-serif">39</text>
          <text x="48" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="${C.ink2}" font-family="DM Sans, sans-serif">Regions</text></g></g>
        <g transform="translate(238 70)"><g class="pop" style="--d:.5s"><rect width="96" height="80" rx="18" fill="#fff" stroke="#D5DCF7" stroke-width="2"/>
          <text x="48" y="42" text-anchor="middle" font-size="30" font-weight="800" fill="${C.coral}" font-family="Bricolage Grotesque, sans-serif">~124</text>
          <text x="48" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="${C.ink2}" font-family="DM Sans, sans-serif">AZs</text></g></g>
        ${txt(180, 222, 'At time of writing · Dec 2026 · source: AWS', { size: 11, color: C.muted, d: .9 })}
      `, { label: '39 Regions and about 124 Availability Zones, December 2026' }),
    },
    {
      tag: 'Big idea',
      title: 'Edge locations: copies near you',
      body: `<p>Regions are few, but users are everywhere. So AWS also runs <b>[[edge locations|edge-location]]</b> in hundreds of locations in many cities.</p>
             <p>Services like <b>[[CloudFront|cloudfront]]</b> keep copies of popular files (images, videos, web pages) there. The first person in a city waits for the file from the Region. Everyone after gets the nearby copy, much faster.</p>`,
      key: 'Edge = a nearby copy shop for popular files.',
      scene: () => svg(`${ground()}
        ${at(18, 40, datacenter(), { s: .75 })}
        ${pill(66, 30, 'Region', { bg: C.sky, d: .2 })}
        ${at(170, 120, datacenter({ roof: C.mint }), { s: .45, d: .4 })}
        ${pill(200, 112, 'Edge', { bg: C.mint, d: .5 })}
        ${flow('M110 90 C 150 90, 170 110, 190 120', { color: C.sky, dur: 2.2, dots: 1, delay: .6 })}
        ${at(258, 160, phone(), { s: .8, d: .6 })}
        ${at(298, 168, phone(), { s: .8, d: .7 })}
        ${flow('M224 160 L 262 176', { color: C.mint, dur: .7, dots: 2, delay: 1, r: 3.5 })}
        ${bubble(232, 96, ['Fast! It came', 'from nearby'], { w: 100, d: 1.2, tail: 'bl' })}
      `, { label: 'A Region sends a file once to a nearby edge location, which serves local phones quickly' }),
    },
    {
      tag: 'Big idea',
      title: 'Choosing your Region',
      body: `<p>Four questions help you pick:</p>
             <ul><li><b>Where are my users?</b> Closer means lower latency.</li>
             <li><b>Are there data rules?</b> Some laws or customers require data to stay in a country.</li>
             <li><b>Is the service available there?</b> New services don’t reach every Region on day one.</li>
             <li><b>What does it cost?</b> Prices differ a little between Regions.</li></ul>`,
      key: 'Users, rules, services, price.',
      scene: () => svg(`
        ${[[30, 36, 'Near users?', C.sky, `<g transform="translate(-2 -6) scale(.5)">${crowd(4)}</g>`], [190, 36, 'Data rules?', C.lilac, `<g transform="translate(0 -2) scale(.8)">${lock()}</g>`], [30, 132, 'Available?', C.mint, `<g transform="translate(1 1)">${check()}</g>`], [190, 132, 'Price?', C.sun, `<g transform="translate(0 0)">${coin('$')}</g>`]].map(([x, y, t, c, ic], i) => `
          <g transform="translate(${x} ${y})"><g class="pop" style="--d:${i * .15}s">
            <rect width="140" height="80" rx="18" fill="#fff" stroke="#D5DCF7" stroke-width="2"/>
            <rect x="12" y="20" width="40" height="40" rx="12" fill="${c}" opacity=".18"/>
            <g transform="translate(19 27)">${ic}</g>
            <text x="62" y="45" font-size="12.5" font-weight="800" fill="${C.ink}" font-family="DM Sans, sans-serif">${t}</text>
          </g></g>`).join('')}
      `, { label: 'Four questions: near users, data rules, service availability, price' }),
    },
    {
      tag: 'Recap',
      title: 'AWS’s world map, in your head',
      body: `<ul><li><b>Region</b>: a geographic area, like Mumbai, with 3+ AZs.</li>
             <li><b>Availability Zone</b>: one or more separate data centers.</li>
             <li><b>Edge location</b>: nearby copies of popular content.</li>
             <li>Run in 2+ AZs to survive failures. Pick Regions near users and within the rules.</li></ul>`,
      scene: () => svg(`
        ${regionDiagram({ x: 14, y: 44, w: 230, h: 150, azLabels: ['AZ', 'AZ', 'AZ'] })}
        ${at(262, 110, datacenter({ roof: C.mint }), { s: .55, d: 1 })}
        ${pill(298, 100, 'Edge', { bg: C.mint, d: 1.1 })}
        ${at(266, 22, nimbus({ mood: 'happy' }), { s: .8, anim: 'float', d: .6 })}
      `, { label: 'Recap: a Region with three AZs and a nearby edge location' }),
    },
  ],
  quiz: [
    { q: 'What is an Availability Zone?', options: ['A whole country', 'One or more separate data centers inside a Region', 'A single server rack', 'A type of internet cable'], answer: 1, why: 'An [[Availability Zone|az]] is one or more data centers with their own power and network. Several AZs make up a [[region]].' },
    { q: 'Why run your app in more than one AZ?', options: ['It’s required by law', 'So one zone failing doesn’t take your app down', 'It makes the app look nicer', 'AZs are free'], answer: 1, why: 'If one AZ has a power cut or flood, copies in the other AZs keep serving users. That’s [[high availability|high-availability]].' },
    { q: 'Your users are mostly in India and the law says the data must stay in India. Good choice?', options: ['A US Region', 'Mumbai or Hyderabad Region', 'Any edge location', 'It doesn’t matter'], answer: 1, why: 'Mumbai (ap-south-1) and Hyderabad (ap-south-2) are close to users and keep the data in India.' },
    { q: 'What do edge locations mostly do?', options: ['Store your only copy of the database', 'Keep nearby copies of popular content so it loads fast', 'Replace Regions', 'Run billing'], answer: 1, why: '[[edge locations|edge-location]] cache content close to users, used by services like [[CloudFront|cloudfront]].' },
  ],
  recap: 'AWS has <b>Regions</b> (areas like Mumbai), each with <b>3+ Availability Zones</b> (separate data centers), plus <b>edge locations</b> that serve content close to users.',
  sources: [
    { label: 'AWS: Regions and Availability Zones (official map and counts)', url: 'https://aws.amazon.com/about-aws/global-infrastructure/regions_az/' },
    { label: 'AWS Docs: Availability Zones', url: 'https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-availability-zones.html' },
    { label: 'Amazon press release: AWS launches second region in India (Hyderabad, Nov 2022)', url: 'https://press.aboutamazon.com/2022/11/aws-launches-second-infrastructure-region-in-india' },
    { label: 'AWS: Amazon CloudFront key features (edge locations)', url: 'https://aws.amazon.com/cloudfront/features/' },
  ],
};
