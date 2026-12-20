import { svg, at, C, server, db, globe, person, crowd, check, cross, warn, clock, fire, gear, flow, pill, txt, nimbus, ground } from '../art.js';
import { card, list, area, tx, widget, good, bad, note, pills, press } from '../kit.js';

const lb = (c = C.lilac) => `<rect width="56" height="56" rx="18" fill="${c}"/><path d="M12 28 H24 M24 28 L40 14 M24 28 H42 M24 28 L40 42" stroke="#fff" stroke-width="3.6" fill="none" stroke-linecap="round"/>`;
const down = (a) => { const m = (1 - a) * 365 * 24 * 60; return m >= 1440 ? `${(m / 1440).toFixed(1)} days` : m >= 60 ? `${(m / 60).toFixed(1)} hours` : m >= 1 ? `${Math.round(m)} minutes` : `${Math.max(1, Math.round(m * 60))} seconds`; };
const pct = (a) => { const s = (a * 100).toFixed(6); return `${s.replace(/0+$/, '').replace(/\.$/, '')}%`; };

export default {
  id: 'high-availability',
  title: 'High availability: always open',
  steps: [
    {
      tag: 'Story',
      title: 'Why planes have two engines',
      body: `<p>A big passenger plane can keep flying if one engine stops. Nobody hopes an engine never fails. They <b>plan</b> for it.</p>
             <p>Good cloud systems think the same way. Disks break, servers crash, a whole data centre can lose power. <b>[[High availability|high-availability]]</b> means visitors hardly notice.</p>`,
      key: 'Don’t hope nothing breaks. Plan for when it does.',
      scene: () => svg(`
        <g transform="translate(60 40)"><g class="float"><path d="M84 56 l48 -48 h20 l-16 50z" fill="#8FAAFF"/><rect x="76" y="22" width="38" height="18" rx="9" fill="${C.mint}"/></g></g>${at(60, 40, `<path d="M0 30 a25 17 0 0 1 25 -17 h130 a12 12 0 0 1 12 12 v14 a12 12 0 0 1 -12 12 h-130 a25 17 0 0 1 -25 -21z" transform="translate(0 30) scale(1.4)" fill="#fff" stroke="#C9D3F5" stroke-width="2"/>`, { anim: 'float' })}
        <g transform="translate(60 40)"><g class="float"><path d="M196 66 l34 -44 h20 l-14 56z" fill="${C.sky}"/><path d="M92 106 l70 62 h26 l-30 -62z" fill="${C.sky}"/>${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${50 + i * 24}" y="66" width="13" height="15" rx="5" fill="${C.sky2}"/>`).join('')}<rect x="104" y="140" width="38" height="18" rx="9" fill="${C.coral}"/><g transform="translate(140 134) scale(.9)">${fire()}</g></g></g>
        ${pill(92, 48, 'still working', { bg: C.mint, size: 10.5, d: .6 })}${pill(212, 226, 'stopped: we land safely', { bg: C.coral, size: 10.5, d: .9 })}
      `, { label: 'A plane with one broken engine keeps flying on the other' }),
    },
    {
      tag: 'Big idea',
      title: 'Counting the nines',
      body: `<p><b>Availability</b> is the share of time your system works. It sounds high until you turn it into time lost each year.</p>
             <p>Every extra nine costs more work and money. Ask what the business really needs. An internal tool may be fine with 99.9%.</p>`,
      key: 'Each extra nine: about ten times less downtime.',
      scene: () => svg(`
        ${txt(60, 30, 'working', { size: 11, color: C.muted })}${txt(216, 30, 'down each year', { size: 11, color: C.muted })}
        ${[['99%', '3 days 15 hours', 1, C.coral], ['99.9%', '8 hours 45 min', .52, C.sun], ['99.99%', '52 minutes', .2, C.sky], ['99.999%', '5 minutes', .06, C.mint]].map(([a, b, w, c], i) => `<g transform="translate(20 ${40 + i * 46})"><g class="rise" style="--d:${i * .25}s"><rect width="300" height="40" rx="13" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/>${tx(14, 26, a, { size: 14.5, anchor: 'start', weight: 800 })}<rect x="94" y="12" width="${8 + w * 76}" height="16" rx="8" fill="${c}"/>${tx(286, 25, b, { size: 11.5, anchor: 'end' })}</g></g>`).join('')}
        ${txt(160, 244, 'bars are not to scale', { size: 9.5, color: C.muted, d: 1.2 })}
      `, { label: '99 percent is 3 days 15 hours down a year; 99.999 percent is about 5 minutes' }),
    },
    {
      tag: 'Try it',
      title: 'Chains and spares',
      body: `<p><b>Chain:</b> if every part must work, each new part makes the whole <b>weaker</b>.<br><b>Spares:</b> if any one copy is enough, each copy makes it much <b>stronger</b>.</p>
             <p>Each part here works 99% of the time. This simple maths assumes that parts fail independently.</p>`,
      key: 'Chains multiply the risk. Spares shrink it.',
      mount(el) {
        let ch = 3, sp = 1;
        const paint = widget(el, {
          view: '0 0 360 170', label: 'Availability of a chain of parts with spare copies',
          controls: `<label class="w-ctrl">Parts in the chain <input type="range" data-c min="1" max="5" value="${ch}"></label><label class="w-ctrl">Copies of each <input type="range" data-s min="1" max="3" value="${sp}"></label>`,
        }, (sv, ro) => {
          const one = 1 - Math.pow(.01, sp), a = Math.pow(one, ch), gap = 66, x0 = 180 - (ch * gap - 14) / 2;
          sv.innerHTML = `${ch > 1 ? `<path d="M${x0 + 20} 56 H${x0 + (ch - 1) * gap + 30}" stroke="#CBD3F0" stroke-width="5"/>` : ''}${Array.from({ length: ch }, (_, i) => Array.from({ length: sp }, (_, k) => `<rect x="${x0 + i * gap}" y="${56 - sp * 16 + k * 32}" width="52" height="28" rx="9" fill="${[C.sky, C.mint, C.lilac, C.sun, C.coral][i]}"/>${tx(x0 + i * gap + 26, 56 - sp * 16 + k * 32 + 18, '99%', { size: 11, color: i === 3 ? C.ink : '#fff' })}`).join('')).join('')}${tx(180, 136, pct(a), { size: 25, weight: 800 })}${tx(180, 158, `down about ${down(a)} a year`, { size: 12.5, color: C.muted })}`;
          ro.innerHTML = sp === 1 ? (ch > 1 ? bad('One failure anywhere stops everything') : bad('One part, no spare')) : good(sp === 2 ? 'A spare for every part' : 'Two spares for every part');
        });
        el.oninput = (e) => { if ('c' in e.target.dataset) ch = +e.target.value; else sp = +e.target.value; paint(); };
        return () => { el.oninput = null; };
      },
    },
    {
      tag: 'Try it',
      title: 'Find the weak link',
      body: `<p>A <b>[[single point of failure|spof]]</b> is one part that takes everything down with it. Zone A is about to lose power. Fix this system first, then press the button.</p>`,
      key: 'Ask of each part: what if this one disappears?',
      mount(el) {
        const s = { web: false, db: false }; let boom = false;
        const paint = widget(el, {
          view: '0 0 360 190', label: 'A system over two zones; zone A can fail',
          controls: `<div class="w-row"><button class="w-pill" data-a="web">+ Web server in B</button><button class="w-pill" data-a="db">Database Multi-AZ</button></div><div class="w-row"><button class="w-pill" data-a="boom">💥 Zone A loses power</button></div>`,
        }, (sv, ro) => {
          const webOK = !boom || s.web, dbOK = !boom || s.db, okAll = webOK && dbOK;
          const Z = (x, t, off) => `<rect x="${x}" y="10" width="126" height="172" rx="16" fill="${off ? '#E6E8F3' : '#fff'}" stroke="${off ? C.coral : C.sky}" stroke-width="2.2" stroke-dasharray="7 5"/>${tx(x + 12, 27, t, { size: 11, anchor: 'start', color: off ? '#B5321E' : C.sky, weight: 800 })}`;
          const dbg = (off, stand) => `<g opacity="${off ? .4 : 1}">${db(off ? '#A5ABD0' : stand ? '#B9C0DE' : C.lilac)}</g>`;
          sv.innerHTML = `${Z(90, boom ? 'ZONE A: no power' : 'ZONE A', boom)}${Z(226, 'ZONE B', false)}<g transform="translate(8 64) scale(.95)">${lb()}</g>${tx(35, 132, 'balancer', { size: 10.5 })}
            <g transform="translate(131 36) scale(.95)">${server({ off: boom })}</g><g transform="translate(134 122)">${dbg(boom)}</g>
            ${s.web ? `<g transform="translate(267 36) scale(.95)">${server()}</g>` : `<rect x="262" y="38" width="52" height="58" rx="10" fill="none" stroke="#CBD3F0" stroke-width="2" stroke-dasharray="5 5"/>`}${s.db ? `<g transform="translate(270 122)">${dbg(false, !boom)}</g>${tx(289, 180, boom ? 'now main' : 'standby', { size: 9.5, color: C.muted })}` : `<rect x="266" y="124" width="44" height="46" rx="10" fill="none" stroke="#CBD3F0" stroke-width="2" stroke-dasharray="5 5"/>`}
            ${!boom ? flow('M62 88 L 128 66', { color: C.mint, dur: .9, dots: 2 }) : ''}${s.web ? flow('M62 92 C 150 110, 210 100, 264 70', { color: C.mint, dur: 1.2, dots: 2 }) : ''}`;
          ro.innerHTML = !boom ? (s.web && s.db ? good('Ready. Now cut the power') : note(`${2 - s.web - s.db} weak link${s.web || s.db ? '' : 's'} left`)) : okAll ? good('Still open! Visitors hardly noticed') : bad(!webOK && !dbOK ? 'Site down: no server, no database' : !webOK ? 'Site down: no web server left' : 'Site down: the database is gone');
          for (const a of ['web', 'db']) el.querySelector(`[data-a=${a}]`)?.setAttribute('aria-pressed', String(s[a]));
          const b = el.querySelector('[data-a=boom]'); if (b) b.textContent = boom ? '🔌 Power back on' : '💥 Zone A loses power';
        });
        paint();
        el.onclick = (e) => { const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return; if (a === 'boom') boom = !boom; else { s[a] = !s[a]; } paint(); };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'Have the spare ready before',
      body: `<p>You need <b>4 servers</b> at your busiest time. How many do you run, so that losing a whole [[zone|az]] changes nothing?</p>
             <ul><li><b>Two zones:</b> 4 + 4 = <b>8</b></li><li><b>Three zones:</b> 2 + 2 + 2 = <b>6</b></li></ul>
             <p>With three zones you pay for fewer spares. And don’t count on starting new servers <b>during</b> the trouble, because everyone else is trying too. Already having enough is called <b>[[static stability|static-stability]]</b>.</p>`,
      key: 'Enough should still be running after a zone is lost.',
      scene: () => svg(`
        ${[[2, 4, 8], [3, 2, 6]].map(([z, n, tot], r) => `${txt(18, 34 + r * 116, `${z} zones: ${tot} servers`, { size: 12.5, anchor: 'start', weight: 800, d: r * .4 })}${Array.from({ length: z }, (_, i) => { const w = r ? 100 : 154, x = 16 + i * (w + 10), off = i === 0; return `<g transform="translate(${x} ${42 + r * 116})"><g class="rise" style="--d:${r * .4 + i * .12}s"><rect width="${w}" height="66" rx="13" fill="${off ? '#E6E8F3' : '#fff'}" stroke="${off ? C.coral : C.mint}" stroke-width="2" ${off ? 'stroke-dasharray="6 5"' : ''}/>${Array.from({ length: n }, (_, k) => `<g transform="translate(${(w - n * 34 + 4) / 2 + k * 34} 11) scale(.68)">${server({ off })}</g>`).join('')}</g></g>`; }).join('')}`).join('')}
      `, { label: 'Losing one of two zones leaves 4 of 8 servers; losing one of three leaves 4 of 6' }),
    },
    {
      tag: 'Careful',
      title: 'When kindness makes it worse',
      body: `<p>A database is slow. Ten thousand apps ask again, and again, all at once. Now it’s drowning. This is a <b>retry storm</b>. Be polite:</p>
             <ul><li>Set a <b>timeout</b>: stop waiting after a moment.</li><li>Wait <b>longer each time</b> before you ask again ([[backoff]]).</li><li>Use a <b>[[circuit breaker|circuit-breaker]]</b>: after many failures, stop asking for a while and show something simpler.</li></ul>`,
      key: 'Give a struggling system room to recover.',
      scene: () => svg(`
        ${[0, 1].map((r) => `<g transform="translate(14 ${20 + r * 106})"><g class="rise" style="--d:${r * .5}s"><rect width="332" height="96" rx="18" fill="#fff" stroke="${r ? C.mint : C.coral}" stroke-width="2"/>${tx(16, 22, r ? 'Polite' : 'Retry storm', { size: 12.5, anchor: 'start', weight: 800, color: r ? '#0B6B54' : '#B5321E' })}</g></g>${at(30, 48 + r * 106, `<g transform="scale(1.1)">${crowd(4)}</g>`, { d: .1 + r * .5 })}${Array.from({ length: r ? 1 : 5 }, (_, i) => flow(`M106 ${r ? 178 : 50 + i * 11} L 264 ${r ? 178 : 50 + i * 11}`, { color: r ? C.mint : C.coral, dur: r ? 2 : .7, dots: r ? 2 : 3, delay: .3 + r * .5 })).join('')}${at(276, 44 + r * 106, db(r ? C.mint : C.coral), { s: 1.1, d: .2 + r * .5 })}`).join('')}${at(306, 34, fire(), { s: 1.1, d: .9 })}
      `, { label: 'A storm of retries overloads a database; polite retries let it recover' }),
    },
    {
      tag: 'Big idea',
      title: 'Practise the bad day',
      body: `<p>A spare you’ve never tested might not work. So strong teams break things <b>on purpose</b>, in a planned and careful way, and watch what happens. This is called <b>[[chaos engineering|chaos-engineering]]</b>.</p>
             <p><b>AWS Fault Injection Service</b> can do it for you: stop servers, or add delays. You set a stop condition, so the test ends if it goes too far.</p>`,
      key: 'Test failures in daylight, not at 3 am.',
      scene: () => svg(`
        ${[['Guess', '“If one server dies, nobody will notice.”', C.sky], ['Break', 'Stop one server on purpose.', C.coral], ['Watch', 'Were visitors fine?', C.sun], ['Fix', 'Repair what surprised you.', C.mint]].map(([t, s, c], i) => `<g transform="translate(22 ${16 + i * 54})"><g class="rise" style="--d:${i * .25}s"><rect width="296" height="46" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><rect x="8" y="9" width="58" height="28" rx="10" fill="${c}"/>${tx(37, 27, t, { size: 12, color: i === 2 ? C.ink : '#fff' })}${tx(76, 27, s, { size: 10.5, anchor: 'start', weight: 600 })}</g></g>`).join('')}
      `, { label: 'Guess, break, watch, fix' }),
    },
    {
      tag: 'Recap',
      title: 'Always open',
      body: `<ul><li>Turn the <b>nines</b> into minutes, and choose what you need.</li><li>Remove each <b>single point of failure</b>.</li><li>Use at least two zones, with enough servers already running.</li><li>Retry politely, and practise failures.</li></ul>`,
      scene: () => svg(`${ground()}${[0, 1, 2].map((i) => `${area(22 + i * 108, 82, 100, 118, `AZ ${'abc'[i]}`, { color: [C.sky, C.mint, C.lilac][i], d: i * .2 })}${at(50 + i * 108, 114, server(), { s: 1, d: .2 + i * .2 })}`).join('')}${at(140, 12, nimbus(), { s: 1.05, anim: 'float', d: .8 })}`, { label: 'Recap: servers spread over three zones' }),
    },
  ],
  quiz: [
    { q: 'About how long may a 99.9% system be down each year?', options: ['5 minutes', '8 hours 45 minutes', '3 days', '1 month'], answer: 1, why: '0.1% of a year is roughly 8¾ hours.' },
    { q: 'Your request must pass through three parts, and each works 99% of the time. The whole is…', options: ['better than 99%', 'exactly 99%', 'worse than 99%', '100%'], answer: 2, why: '0.99 × 0.99 × 0.99 is about 97%. Chains get weaker.' },
    { q: 'You have five web servers and one single database. What is the database?', options: ['A spare', 'A single point of failure', 'A load balancer', 'A cache'], answer: 1, why: 'If it fails, everything stops. Multi-AZ fixes that. See [[single point of failure|spof]].' },
    { q: 'You need 6 servers at peak and use 3 zones. How many should run, so you can lose one zone?', options: ['6', '7', '9', '18'], answer: 2, why: '3 in each zone. Lose one zone and 6 remain.' },
    { q: 'A service is struggling. What should callers do?', options: ['Retry as fast as possible', 'Wait longer between tries', 'Open more connections', 'Restart everything'], answer: 1, why: '[[Backoff|backoff]] gives it room to recover.' },
  ],
  recap: '<b>High availability</b> means planning for failure: no single weak link, at least two zones, and enough already running.',
  sources: [
    { label: 'AWS Well-Architected: Availability (the nines)', url: 'https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/availability.html' },
    { label: 'AWS whitepaper: Availability with redundancy', url: 'https://docs.aws.amazon.com/whitepapers/latest/availability-and-beyond-improving-resilience/availability-with-redundancy.html' },
    { label: 'AWS whitepaper: Static stability', url: 'https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/static-stability.html' },
    { label: 'AWS guidance: Retry with backoff', url: 'https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/retry-backoff.html' },
    { label: 'AWS guidance: Circuit breaker', url: 'https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/circuit-breaker.html' },
    { label: 'AWS Docs: Fault Injection Service', url: 'https://docs.aws.amazon.com/fis/latest/userguide/what-is.html' },
  ],
};
