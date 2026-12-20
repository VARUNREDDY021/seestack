import { svg, at, C, server, pill, txt, nimbus, bubble, fire, ground, esc } from '../art.js';

// Example numbers only: monthly visitors (thousands) for a made-up snack app.
const MONTHS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
const DEMAND = [30, 28, 32, 35, 33, 30, 34, 38, 45, 92, 58, 40];
const PER_SERVER = 10; // each server handles 10k users (example)
const SALE = 9; // October: festival sale

const X = (i) => 36 + i * 26;
const Y = (v) => 190 - v * 1.5;
const cloudCaps = () => DEMAND.map((d) => Math.ceil(d / PER_SERVER) * PER_SERVER);

/** Bar chart of demand vs capacity. cap: number (flat), array (per month) or null. */
function chart(cap, { idle = true, lost = true, animate = true } = {}) {
  const caps = cap == null ? null : Array.isArray(cap) ? cap : DEMAND.map(() => cap);
  let s = `<line x1="28" y1="190" x2="346" y2="190" stroke="#C9D3F5" stroke-width="2"/>`;
  DEMAND.forEach((d, i) => {
    const c = caps ? caps[i] : Infinity;
    const served = Math.min(d, c);
    const cls = animate ? `class="grow-y" style="--d:${i * 0.04}s"` : '';
    s += `<rect x="${X(i)}" y="${Y(served)}" width="18" height="${190 - Y(served)}" rx="4" fill="${i === SALE ? C.sun : C.mint}" ${cls}/>`;
    if (caps && lost && d > c) s += `<rect x="${X(i)}" y="${Y(d)}" width="18" height="${Y(c) - Y(d)}" rx="4" fill="${C.coral}" ${cls}/>`;
    if (caps && idle && c > d) s += `<rect x="${X(i)}" y="${Y(c)}" width="18" height="${Y(d) - Y(c)}" rx="4" fill="${C.ink2}" fill-opacity=".13" ${animate ? `class="fadein" style="--d:${0.5 + i * 0.03}s"` : ''}/>`;
    s += `<text x="${X(i) + 9}" y="205" text-anchor="middle" font-size="10" font-weight="700" fill="${C.muted}" font-family="DM Sans, sans-serif">${MONTHS[i]}</text>`;
  });
  if (caps) {
    let d = '';
    caps.forEach((c, i) => { d += `${i ? 'L' : 'M'}${X(i) - 4} ${Y(c)} L${X(i) + 22} ${Y(c)} `; });
    s += `<path d="${d}" fill="none" stroke="${C.sky}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" ${animate ? 'class="fadein" style="--d:.6s"' : ''}/>`;
  }
  return s;
}

function stats(caps) {
  const paid = caps.reduce((a, c) => a + c / PER_SERVER, 0);
  const total = caps.reduce((a, c) => a + c, 0);
  const used = DEMAND.reduce((a, d, i) => a + Math.min(d, caps[i]), 0);
  const lost = DEMAND.reduce((a, d, i) => a + Math.max(0, d - caps[i]), 0);
  return { paid, idlePct: Math.round(((total - used) / total) * 100), lost };
}

function mount(el) {
  el.innerHTML = `<div class="w">
    <div class="w-readout" aria-live="polite"><span id="cg-paid"></span><span id="cg-idle"></span><span id="cg-lost"></span></div>
    <svg viewBox="0 0 360 214" id="cg-svg" role="img" aria-label="Demand versus capacity chart"></svg>
    <div class="w-ctrl"><label for="cg-n" style="white-space:nowrap">Servers: <b id="cg-v">4</b></label>
      <input id="cg-n" type="range" min="1" max="10" step="1" value="4" aria-label="Servers you buy" />
      <button class="w-pill" id="cg-cloud" aria-pressed="false">☁️ Cloud</button></div>
  </div>`;
  const $ = (q) => el.querySelector(q);
  let cloud = false;
  const draw = () => {
    const n = +$('#cg-n').value;
    const caps = cloud ? cloudCaps() : DEMAND.map(() => n * PER_SERVER);
    const st = stats(caps);
    $('#cg-v').textContent = cloud ? 'auto' : n;
    const tip = cloud ? 'Capacity follows demand ✨' : st.lost > 0 ? 'Site crashes during the sale! 🔥' : st.idlePct > 40 ? 'Most servers sit idle all year 💸' : 'Not bad, but can you do better?';
    $('#cg-svg').innerHTML = `<text x="180" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="${C.ink}" font-family="Bricolage Grotesque, sans-serif">${esc(tip)}</text>
      <text x="346" y="34" text-anchor="end" font-size="9" font-weight="700" fill="${C.muted}" font-family="DM Sans, sans-serif">example numbers</text>
      <g transform="translate(0 6)">${chart(caps, { animate: false })}</g>`;
    $('#cg-paid').textContent = `Paid: ${st.paid} server-months`;
    $('#cg-idle').textContent = `Idle: ${st.idlePct}%`;
    $('#cg-idle').className = st.idlePct > 30 ? 'bad' : 'good';
    $('#cg-lost').textContent = `Turned away: ${st.lost}k users`;
    $('#cg-lost').className = st.lost > 0 ? 'bad' : 'good';
    $('#cg-n').disabled = cloud;
  };
  const tg = $('#cg-cloud');
  tg.onclick = () => { cloud = !cloud; tg.setAttribute('aria-pressed', cloud); draw(); };
  $('#cg-n').addEventListener('input', draw);
  draw();
  return () => { el.innerHTML = ''; };
}

const legend = (items) => items.map(([c, l], i) => `<rect x="${30 + i * 104}" y="236" width="12" height="12" rx="3" fill="${c}" ${c === C.ink2 ? 'opacity=".25"' : ''}/><text x="${46 + i * 104}" y="246" font-size="10" font-weight="700" fill="${C.ink2}" font-family="DM Sans, sans-serif">${l}</text>`).join('');

export default {
  id: 'capacity-game',
  title: 'The capacity guessing game',
  steps: [
    {
      tag: 'Story',
      title: 'Your app’s year, in visitors',
      body: `<p>Back to <b>ChaiCart</b>. Most months bring a similar number of visitors. Then comes the big <b>festival sale</b> in October, and traffic more than doubles for a few days.</p>
             <p>(These are <b>example numbers</b> to show the idea.)</p>`,
      key: 'Demand goes up and down, and spikes are hard to predict.',
      scene: () => svg(`<g transform="translate(0 20)">${chart(null)}</g>
        ${pill(X(SALE) + 9, 52, 'Festival sale!', { bg: C.coral, d: .8 })}
        ${txt(40, 30, 'Visitors per month', { size: 12, anchor: 'start', head: true })}
        ${legend([[C.mint, 'Normal month'], [C.sun, 'Sale month']])}
      `, { label: 'Bar chart of visitors per month with a big spike in October' }),
    },
    {
      tag: 'Big idea',
      title: 'On-prem means guessing in advance',
      body: `<p>With your own servers, you must decide how many to buy <b>months before</b> you need them, because ordering and setting them up takes weeks.</p>
             <p>Each server can handle a certain number of users. Buy too few or too many, and you’re stuck with that choice.</p>`,
      key: 'You must predict the future to buy the right number of servers.',
      scene: () => svg(`${ground()}
        ${at(30, 60, nimbus({ mood: 'worried' }), { s: 1.2, anim: 'float' })}
        ${bubble(30, 14, ['How many do', 'we need?'], { w: 100, d: .3 })}
        ${[0, 1, 2, 3, 4].map((i) => at(150 + i * 40, 120 + (i % 2) * 14, server({ off: i > 2 }), { s: .75, d: .3 + i * .12 })).join('')}
        ${[3, 4].map((i) => txt(150 + i * 40 + 16, 116 + (i % 2) * 14, '?', { size: 22, color: C.coral, d: 1, head: true })).join('')}
        ${pill(250, 70, 'Order now, arrives in weeks', { bg: C.ink, d: 1.1 })}
      `, { label: 'Nimbus wondering how many servers to buy' }),
    },
    {
      tag: 'Careful',
      title: 'Guess high: money sitting idle',
      body: `<p>Buy enough servers for the festival peak (here, 10 servers), and the sale goes smoothly.</p>
             <p>But for the other eleven months, most of that capacity does nothing. You paid for it anyway. This is <b>[[over-provisioning]]</b>.</p>`,
      key: 'Too many servers = wasted money.',
      scene: () => svg(`<g transform="translate(0 20)">${chart(100)}</g>
        ${pill(110, 34, '10 servers bought', { bg: C.sky, d: .7 })}
        ${pill(250, 34, 'Grey = paid but idle', { bg: C.ink2, d: 1 })}
        ${legend([[C.mint, 'Used'], ['rgba(58,63,99,.2)', 'Idle'], [C.sky, 'Capacity']])}
      `, { label: 'Chart where capacity is far above demand most of the year' }),
    },
    {
      tag: 'Careful',
      title: 'Guess low: the site crashes',
      body: `<p>Buy for an average month instead (here, 4 servers), and you save money… until the sale.</p>
             <p>Then demand blows past capacity. Pages time out, payments fail, customers leave, and you lose sales on your biggest day. This is <b>[[under-provisioning]]</b>.</p>`,
      key: 'Too few servers = unhappy users and lost sales.',
      scene: () => svg(`<g transform="translate(0 20)">${chart(40)}</g>
        ${at(X(SALE) - 2, 26, fire(), { s: 1, d: .9, anim: 'pop' })}
        ${pill(120, 44, '4 servers bought', { bg: C.sky, d: .7 })}
        ${legend([[C.mint, 'Served'], [C.coral, 'Turned away'], [C.sky, 'Capacity']])}
      `, { label: 'Chart where demand in October goes far above capacity' }),
    },
    {
      tag: 'Try it',
      title: 'Your turn: pick the server count',
      body: `<p>Drag the slider to choose how many servers to buy for the whole year. Watch three things: <b>what you pay</b>, how much is <b>idle</b>, and how many users get <b>turned away</b>.</p>
             <p>Can you find a number with no waste <b>and</b> no crashes? Then tap <b>☁️ Cloud</b> to see a different way.</p>`,
      key: 'With fixed servers, you can’t win on both waste and crashes.',
      mount,
    },
    {
      tag: 'Big idea',
      title: 'The cloud way: capacity that follows demand',
      body: `<p>In the cloud you don’t buy servers months ahead. You <b>rent</b> them when needed and hand them back when you don’t, sometimes automatically.</p>
             <p>Capacity rises for the sale and shrinks after it. This is called <b>[[elasticity]]</b>, and it’s one of the biggest reasons companies moved to the cloud.</p>`,
      key: 'Cloud: scale up for the spike, scale down after.',
      scene: () => svg(`<g transform="translate(0 20)">${chart(cloudCaps())}</g>
        ${pill(92, 34, 'Rented as needed', { bg: C.sky, d: .7 })}
        ${pill(240, 34, 'No crash, little waste', { bg: C.mint, d: 1 })}
        ${legend([[C.mint, 'Used'], ['rgba(58,63,99,.2)', 'Idle'], [C.sky, 'Capacity']])}
      `, { label: 'Chart where capacity steps up and down to just above demand' }),
    },
    {
      tag: 'Recap',
      title: 'Why guessing is the problem',
      body: `<ul><li>Demand changes, and big spikes are hard to predict.</li>
        <li>Buy for the peak → <b>idle, wasted</b> servers most of the year.</li>
        <li>Buy for the average → <b>crashes</b> when it matters most.</li>
        <li>Cloud lets capacity <b>grow and shrink</b> with demand.</li></ul>
        <p>So how did we get from owning servers to renting them? Let’s travel through 60 years of history.</p>`,
      scene: () => svg(`${ground()}
        ${at(36, 112, server({ off: true }), { s: .9 })}${at(80, 112, server({ off: true }), { s: .9, d: .1 })}
        ${pill(80, 96, 'Too many', { bg: C.ink2, d: .3 })}
        ${at(150, 116, server(), { s: .9, d: .2 })}${at(180, 84, fire(), { s: .9, d: .5 })}
        ${pill(170, 196, 'Too few', { bg: C.coral, d: .4 })}
        ${at(232, 88, `<path d="M12 38 a11 11 0 0 1 -1 -22 a15 15 0 0 1 27 -8 a12 12 0 0 1 19 9 a10.5 10.5 0 0 1 -2 21 z" fill="#fff" stroke="#CBD5FA" stroke-width="2"/>`, { s: 1.4, d: .5, anim: 'float' })}
        ${pill(272, 166, 'Just right', { bg: C.mint, d: .7 })}
      `, { label: 'Too many servers, too few servers, and the cloud getting it right' }),
    },
  ],
  quiz: [
    { q: 'You bought enough servers for your busiest day of the year. What happens the rest of the year?', options: ['Nothing, it’s perfect', 'Many servers sit idle, so money is wasted', 'The site crashes', 'The servers get faster'], answer: 1, why: 'That’s [[over-provisioning]]: you paid for peak capacity that mostly does nothing.' },
    { q: 'What is under-provisioning?', options: ['Having less capacity than demand', 'Having more capacity than demand', 'Buying servers on a payment plan', 'Turning servers off at night'], answer: 0, why: '[[under-provisioning]] means demand is higher than what your servers can handle, so users get errors or slow pages.' },
    { q: 'Why is guessing capacity hard with on-prem servers?', options: ['Servers are always broken', 'You must buy weeks or months ahead, before you know the real demand', 'Servers can only be bought once a year', 'Because of DNS'], answer: 1, why: 'Hardware takes time to buy and set up, so you commit to a number before knowing future demand.' },
    { q: 'What does elasticity let you do in the cloud?', options: ['Stretch cables', 'Grow and shrink capacity to match demand', 'Get free servers forever', 'Avoid using the internet'], answer: 1, why: '[[elasticity]] means capacity can quickly go up and down, so you pay for roughly what you need.' },
  ],
  recap: 'With owned servers you must guess capacity in advance: too many wastes money, too few crashes your app. The cloud’s <b>elasticity</b> lets capacity follow demand.',
  sources: [
    { label: 'AWS whitepaper: Six advantages of cloud computing (“Stop guessing capacity”)', url: 'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html' },
    { label: 'NIST SP 800-145: The NIST Definition of Cloud Computing (rapid elasticity)', url: 'https://csrc.nist.gov/pubs/sp/800/145/final' },
    { label: 'AWS whitepaper: What is cloud computing?', url: 'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/what-is-cloud-computing.html' },
  ],
};
