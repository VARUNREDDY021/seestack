import { svg, at, C, server, person, laptop, db, office, check, cross, warn, flow, pill, txt, nimbus, ground, panel } from '../art.js';
import { shield, key, core, doc } from '../art2.js';
import { tx, area, versus, widget, good, bad, note } from '../kit.js';

// Small pieces for this lesson (flat fills; light.js shades them).
/** Security arch (a body scanner), ~46 x 74. */
const arch = (c = C.sky) => `<path d="M0 74 V14 a14 14 0 0 1 14 -14 h18 a14 14 0 0 1 14 14 V74 h-9 V16 a6 6 0 0 0 -6 -6 h-16 a6 6 0 0 0 -6 6 V74z" fill="${c}"/><rect x="15" y="3" width="16" height="4" rx="2" fill="#fff" opacity=".6"/><circle cx="23" cy="5" r="2.2" fill="${C.mint}" class="blink"/>`;
/** Castle with a moat, ~110 x 84. */
const castle = () => `<path d="M-6 74 q61 -10 122 0 v10 h-122z" fill="${C.sky}" opacity=".7"/>
  <rect x="8" y="22" width="22" height="54" rx="2" fill="#C9D0EE"/><rect x="80" y="22" width="22" height="54" rx="2" fill="#C9D0EE"/><rect x="26" y="34" width="58" height="42" fill="#DCE2F8"/>
  ${[8, 80].map((x) => [0, 1, 2].map((k) => `<rect x="${x + k * 8}" y="14" width="6" height="9" fill="#C9D0EE"/>`).join('')).join('')}${[0, 1, 2, 3, 4].map((k) => `<rect x="${28 + k * 12}" y="27" width="7" height="8" fill="#DCE2F8"/>`).join('')}
  <path d="M45 76 v-16 a10 10 0 0 1 20 0 v16z" fill="${C.ink2}"/><rect x="15" y="40" width="8" height="12" rx="4" fill="${C.ink2}"/><rect x="87" y="40" width="8" height="12" rx="4" fill="${C.ink2}"/>
  <path d="M19 14 V0 l12 4 l-12 4" fill="${C.coral}" stroke="${C.ink2}" stroke-width="1.4"/>`;
/** Coffee cup (a café), ~30 x 30. */
const cup = () => `<path d="M2 8 h20 v12 a8 8 0 0 1 -8 8 h-4 a8 8 0 0 1 -8 -8z" fill="${C.coral}"/><path d="M22 11 a5 5 0 0 1 0 10" stroke="${C.coral}" stroke-width="3" fill="none"/><path d="M8 1 q2 3 0 5 M14 1 q2 3 0 5" stroke="${C.muted}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
/** Small door with a sign, ~32 x 50. */
const door = (c = C.lilac) => `<rect width="32" height="50" rx="4" fill="${c}"/><rect x="4" y="4" width="24" height="42" rx="2" fill="#fff" opacity=".25"/><circle cx="25" cy="27" r="2.2" fill="#fff"/>`;
/** Numbered dot. */
const num = (n, c) => `<circle r="11" fill="${c}"/><text y="4.2" text-anchor="middle" font-size="12" font-weight="800" fill="#fff" font-family="DM Sans, sans-serif">${n}</text>`;

export default {
  id: 'net-zero-trust',
  title: 'Zero trust: never assume',
  steps: [
    {
      tag: 'Story',
      title: 'The airport problem',
      body: `<p>At an airport, everyone passes one security check. After that, passengers, crew and staff all mix in the terminal, and everyone inside is treated as trusted.</p>
             <p>That is how many company networks used to work: one strong check at the edge, and freedom inside. NIST uses this same airport picture to explain the weak spot.</p>`,
      key: 'One check at the door means trust for everyone inside.',
      scene: () => svg(`${ground()}
        ${area(124, 40, 226, 192, 'inside: trusted', { color: C.mint, fill: C.mint2, fo: .45, d: .2 })}
        ${at(8, 176, person({ color: C.sky }), { s: .95 })}${at(40, 180, person({ color: C.sun }), { s: .9, d: .1 })}
        ${at(86, 156, arch(), { d: .2 })}${pill(109, 140, 'one check', { bg: C.ink, size: 10, d: .5 })}
        ${flow('M70 210 L 140 210', { color: C.sky, dur: 1.2, dots: 1, delay: .4 })}
        ${at(150, 172, person({ color: C.mint }), { s: .95, d: .4 })}${at(192, 150, person({ color: C.pink }), { s: .85, d: .5 })}${at(230, 176, person({ color: C.lilac }), { s: .95, d: .6 })}
        ${at(306, 120, door(C.lilac), { d: .5 })}${txt(322, 110, 'staff only', { size: 10, color: C.ink2, d: .6 })}
        ${at(266, 176, person({ color: C.ink2, hair: '#1D1B2E' }), { s: .95, d: .8 })}
        ${flow('M282 172 C 290 150, 300 150, 308 150', { color: C.coral, dur: 1.2, dots: 1, delay: 1.1, r: 3.6, width: 1.8 })}
        ${at(180, 84, warn(), { d: 1.2 })}${txt(193, 128, 'nobody asks again', { size: 10.5, color: '#B5321E', d: 1.3 })}
      `, { label: 'Passengers pass one airport security check, then anyone inside, even a stranger, can walk to a staff-only door' }),
    },
    {
      tag: 'Big idea',
      title: 'Castle and moat, or zero trust?',
      body: `<p>The old model is a <b>castle and moat</b>: a strong wall, and trust for anyone inside. NIST notes that once attackers get past the wall, they can move around freely. That is <b>[[lateral movement|lateral-movement]]</b>.</p>
             <p><b>[[Zero trust|zero-trust]]</b> drops the idea of a trusted inside. Every request is checked, wherever it comes from.</p>`,
      key: 'Inside the network is not the same as trusted.',
      scene: () => svg(versus(
        { title: 'Castle and moat', color: C.coral, icon: `<g transform="translate(-35 -8) scale(.82)">${castle()}</g>`, lines: ['one strong wall', 'trusted once inside', 'free to wander'] },
        { title: 'Zero trust', color: C.mint, icon: `<g transform="translate(-30 -6)">${[0, 1, 2].map((i) => `<g transform="translate(${i * 34} ${i === 1 ? 0 : 10}) scale(.72)">${server()}</g><g transform="translate(${i * 34 + 18} ${i === 1 ? -6 : 4}) scale(.42)">${shield(C.mint)}</g>`).join('')}</g>`, lines: ['no trusted inside', 'check every request', 'least access'] },
        { y: 22, h: 216 }), { label: 'Castle and moat trusts everyone inside a wall; zero trust checks every request at every resource' }),
    },
    {
      tag: 'Big idea',
      title: 'A gatekeeper in front of every resource',
      body: `<p>In NIST’s model, a <b>[[policy engine|policy-engine]]</b> decides and a <b>[[policy enforcement point|policy-enforcement-point]]</b> (PEP) acts, opening or closing each connection.</p>
             <p>The engine asks: <b>who</b> is this, with <b>[[MFA|mfa]]</b>? Is their <b>device</b> healthy and up to date? Does this job <b>need</b> this resource? Any warning signs right now?</p>`,
      key: 'The engine decides, the gate enforces, for each request.',
      scene: () => svg(`
        ${at(12, 150, person({ color: C.sky }), { s: 1.05 })}${at(46, 176, laptop(), { s: .56, d: .1 })}
        ${flow('M92 196 L 150 196', { color: C.sky, dur: 1.1, dots: 1, delay: .4 })}
        <g class="pop" style="--d:.3s"><rect x="152" y="162" width="56" height="68" rx="14" fill="${C.ink}"/><rect x="164" y="176" width="32" height="40" rx="8" fill="${C.mint}" opacity=".9"/><path d="M172 196 l6 6 l11 -12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
        ${txt(180, 248, 'gate (PEP)', { size: 10.5, d: .5 })}
        ${flow('M210 196 L 268 196', { color: C.mint, dur: 1.1, dots: 1, delay: 1.2 })}
        ${at(276, 168, db(C.lilac), { s: 1.15, d: .4 })}${txt(296, 238, 'resource', { size: 10.5, d: .6 })}
        ${at(150, 40, core(C.lilac), { d: .5 })}${txt(180, 30, 'policy engine', { size: 11, weight: 800, d: .6 })}
        <path d="M180 102 V160" stroke="${C.lilac}" stroke-width="2.4" stroke-dasharray="5 5" class="dash"/>
        ${[[24, 40, key(C.sun), 'who?', 's'], [26, 92, shield(C.mint), 'device?', 'm'], [292, 52, warn(), 'threats?', 'w']].map(([x, y, ic, t], i) => `${at(x, y, ic, { s: i === 1 ? .72 : .9, d: .7 + i * .15 })}${txt(x + (i === 2 ? 13 : 18), y + (i === 1 ? 44 : 36), t, { size: 10.5, color: C.ink2, d: .8 + i * .15 })}`).join('')}
        ${flow('M70 56 C 100 56, 120 66, 146 70', { color: C.sun, dur: 1.3, dots: 1, delay: .9, r: 3.4, width: 1.6 })}
        ${flow('M58 108 C 100 108, 120 82, 146 78', { color: C.mint, dur: 1.3, dots: 1, delay: 1, r: 3.4, width: 1.6 })}
        ${flow('M290 66 C 260 66, 240 70, 214 72', { color: C.coral, dur: 1.3, dots: 1, delay: 1.1, r: 3.4, width: 1.6 })}
      `, { label: 'A user’s request reaches a gate; a policy engine above it weighs identity, device health and threats before the gate opens to the resource' }),
    },
    {
      tag: 'Fact',
      title: 'NIST’s rules, in plain words',
      body: `<p>NIST SP 800-207 (August 2020) lists seven tenets. The heart of them:</p>
             <ul><li>Network location alone does not mean trust.</li><li>Access is given per session, with the least needed.</li><li>Decisions use identity, device state and behaviour.</li><li>Every device is watched; none is trusted by default.</li><li>Checking never stops, and data from it improves the rules.</li></ul>`,
      key: 'Trust is never given automatically. It is earned, per request.',
      scene: () => svg(`
        ${at(26, 62, doc({ lines: 5, accent: C.sky }), { s: 2.1, anim: 'rise' })}${pill(68, 194, 'NIST SP 800-207', { bg: C.ink, size: 10, d: .3 })}${txt(68, 222, 'August 2020', { size: 10.5, color: C.muted, d: .4 })}
        ${[['location ≠ trust', C.coral], ['per session', C.sun], ['least access', C.lilac], ['check every device', C.mint], ['keep checking', C.sky]].map(([t, c], i) => `<g class="rise" style="--d:${.3 + i * .15}s"><rect x="146" y="${30 + i * 42}" width="200" height="34" rx="17" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/><g transform="translate(166 ${47 + i * 42})">${num(i + 1, c)}</g>${tx(186, 51 + i * 42, t, { size: 12, anchor: 'start', weight: 800 })}</g>`).join('')}
      `, { label: 'The NIST zero trust document with five key ideas: location is not trust, per session, least access, check every device, keep checking' }),
    },
    {
      tag: 'Try it',
      title: 'Walk through the gate',
      body: `<p>Asha works in <b>sales</b>. Pick a security model, then switch things on or off: <b>MFA</b> (she proved it’s her), <b>Updated</b> (her laptop), <b>Café</b> (working outside the office), <b>Payroll</b> (asking for payroll, not the wiki).</p>
             <p>Try a stolen password (MFA off) at the office in each model.</p>`,
      key: 'Castles trust places. Zero trust checks people, devices and need.',
      mount(el) {
        const s = { zt: false, mfa: true, upd: true, cafe: false, pay: false };
        const T = [['mfa', 'MFA'], ['upd', 'Updated'], ['cafe', 'Café'], ['pay', 'Payroll']];
        const paint = widget(el, {
          view: '0 0 360 210', label: 'Asha asks for a resource through a castle wall or a zero-trust gate',
          controls: `<div class="w-row"><button class="w-pill" data-m="0">Castle and moat</button><button class="w-pill" data-m="1">Zero trust</button></div><div class="w-row">${T.map(([k, l]) => `<button class="w-pill" data-t="${k}">${l}</button>`).join('')}</div>`,
        }, (sv, ro) => {
          const ok = s.zt ? s.mfa && s.upd && !s.pay : !s.cafe;
          const lights = [['who', s.mfa], ['device', s.upd], ['need', !s.pay]];
          sv.innerHTML = `
            <g transform="translate(20 64)">${person({ color: C.sky })}</g><g transform="translate(54 92) scale(.55)">${laptop()}</g>${s.upd ? '' : `<g transform="translate(88 82) scale(.8)">${cross()}</g>`}
            ${tx(50, 140, 'Asha · sales', { size: 11, weight: 800 })}
            ${s.cafe ? `<g transform="translate(36 156)">${cup()}</g>${tx(96, 178, 'café Wi-Fi', { size: 10.5, color: C.muted })}` : `<g transform="translate(30 150) scale(.42)">${office()}</g>${tx(96, 178, 'office', { size: 10.5, color: C.muted })}`}
            ${tx(50, 56, s.mfa ? 'password + MFA' : 'password only', { size: 10.5, color: s.mfa ? '#0B7A60' : '#B5321E' })}
            ${s.zt ? `<rect x="146" y="40" width="68" height="120" rx="16" fill="${C.ink}"/>${lights.map(([t, v], i) => `<circle cx="164" cy="${66 + i * 32}" r="8" fill="${v ? C.mint : C.coral}"/>${tx(178, 70 + i * 32, t, { size: 10.5, anchor: 'start', color: '#fff' })}`).join('')}${tx(180, 178, 'zero-trust gate', { size: 10.5, color: C.muted })}`
              : `<g transform="translate(132 62) scale(.88)">${castle()}</g>${tx(180, 178, s.cafe ? 'outside the wall' : 'inside the wall', { size: 10.5, color: C.muted })}`}
            ${flow('M110 100 L 140 100', { color: C.sky, dur: 1, dots: 1 })}
            ${ok ? flow('M218 100 L 270 100', { color: s.zt ? C.mint : C.sun, dur: 1, dots: 1 }) : ''}
            <g transform="translate(169 6) scale(1.0)">${ok ? check() : cross()}</g>
            ${s.pay ? `<g transform="translate(280 70)">${db(C.coral)}</g>${tx(298, 140, 'payroll', { size: 11, weight: 800 })}` : `<g transform="translate(278 64)">${doc({ accent: C.sky })}</g>${tx(298, 140, 'team wiki', { size: 11, weight: 800 })}`}`;
          ro.innerHTML = !s.zt
            ? (s.cafe ? bad('Blocked only because of where she is sitting')
              : !s.mfa || !s.upd ? bad('Let in just for being inside: a stolen password would work too')
              : s.pay ? bad('Let in to payroll: inside the wall, everything is open')
              : good('Let in, because she is inside the wall') + note('Location was the only check'))
            : (s.pay ? good('Denied: payroll is not part of her job') + note('least privilege')
              : !s.mfa ? good('Denied: identity not proven with MFA')
              : !s.upd ? good('Denied: laptop is missing updates')
              : good(`Let in${s.cafe ? ', even from the café' : ''}: right person, healthy device, real need`));
          el.querySelectorAll('[data-m]').forEach((b) => b.setAttribute('aria-pressed', String((b.dataset.m === '1') === s.zt)));
          el.querySelectorAll('[data-t]').forEach((b) => b.setAttribute('aria-pressed', String(s[b.dataset.t])));
        });
        el.onclick = (e) => {
          const m = e.target.closest('[data-m]'), t = e.target.closest('[data-t]');
          if (m) s.zt = m.dataset.m === '1'; else if (t) s[t.dataset.t] = !s[t.dataset.t]; else return;
          paint();
        };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'Many small rooms',
      body: `<p>NIST says the trusted zone behind each gate should be <b>as small as possible</b>. One way is <b>[[micro-segmentation|micro-segmentation]]</b>: give each server or app its own little zone and gate.</p>
             <p>If an attacker breaks into one server, the next door is still locked. The [[blast radius|blast-radius]] stays small.</p>`,
      key: 'Shrink the trusted zones until a breach can’t spread.',
      scene: () => svg(`
        ${[0, 1, 2, 3, 4, 5].map((i) => { const x = 18 + (i % 3) * 112, y = 22 + Math.floor(i / 3) * 116, hit = i === 0; return `${area(x, y, 100, 104, hit ? 'broken into' : `zone ${i + 1}`, { color: hit ? C.coral : C.mint, fill: hit ? C.coral2 : '#fff', fo: .7, d: i * .1 })}${at(x + 28, y + 30, server({ led: hit ? C.coral : C.mint }), { s: .9, d: .2 + i * .1 })}${hit ? at(x + 62, y + 26, warn(), { s: .8, d: .8 }) : at(x + 68, y + 24, shield(C.mint), { s: .52, d: .4 + i * .1 })}`; }).join('')}
        ${flow('M98 76 L 128 76', { color: C.coral, dur: 1, dots: 1, delay: 1 })}${at(120, 65, cross(), { d: 1.3 })}
        ${flow('M68 128 L 68 136', { color: C.coral, dur: .8, dots: 1, delay: 1.1 })}${at(57, 127, cross(), { d: 1.4 })}
      `, { label: 'Six servers each sit in their own small zone; one is broken into, but its moves to the next zones are blocked' }),
    },
    {
      tag: 'Careful',
      title: 'A journey, not a box you buy',
      body: `<p>No single product makes a company “zero trust”. NIST calls it a <b>plan</b>, and admits not every tenet can be fully met.</p>
             <p>The US agency CISA’s Zero Trust Maturity Model (version 2.0) describes four stages: <b>Traditional, Initial, Advanced, Optimal</b>. Teams climb one step at a time, starting with what matters most.</p>`,
      key: 'Step by step, most important things first.',
      scene: () => svg(`${ground(236)}
        ${['Traditional', 'Initial', 'Advanced', 'Optimal'].map((t, i) => `<g class="rise" style="--d:${i * .2}s"><rect x="${20 + i * 82}" y="${176 - i * 38}" width="78" height="${60 + i * 38}" rx="10" fill="${[C.coral, C.sun, C.sky, C.mint][i]}"/>${tx(59 + i * 82, 196 - i * 38, t, { size: 10.5, color: i === 1 ? C.ink : '#fff', weight: 800 })}</g>`).join('')}
        ${at(118, 82, nimbus({ mood: 'happy' }), { s: .78, anim: 'float', d: .9 })}
        ${at(282, 22, `<path d="M0 0 V40" stroke="${C.ink2}" stroke-width="2.4"/><path d="M0 2 h28 l-6 8 l6 8 h-28z" fill="${C.mint}"/>`, { d: 1.1 })}
        ${pill(84, 30, 'CISA maturity model', { bg: C.ink, size: 10, d: 1 })}
      `, { label: 'Four steps climbing from Traditional to Initial, Advanced and Optimal, with the mascot partway up' }),
    },
    {
      tag: 'Recap',
      title: 'Check at every door',
      body: `<ul><li><b>Castle and moat</b> trusts anyone inside, so attackers can move sideways.</li><li><b>Zero trust</b> checks who, which device and what is needed, on every request.</li><li>A <b>policy engine</b> decides; a <b>gate (PEP)</b> enforces. Keep trusted zones tiny.</li></ul>`,
      scene: () => svg(`${ground()}
        ${[0, 1, 2].map((i) => `${at(40 + i * 108, 146, arch([C.sky, C.lilac, C.mint][i]), { d: .2 + i * .2 })}${at(94 + i * 108 - 2, 180, server(), { s: .8, d: .3 + i * .2 })}${at(56 + i * 108, 120, check(), { d: .6 + i * .2 })}`).join('')}
        ${at(142, 24, nimbus({ mood: 'wink' }), { s: 1, anim: 'float', d: 1 })}
      `, { label: 'Recap: every resource has its own security gate, each showing a green tick' }),
    },
  ],
  quiz: [
    { q: 'In a castle-and-moat network, an attacker takes over one laptop inside. What is the danger?', options: ['Nothing, the wall stops them', 'They can move to other machines easily', 'The internet slows down', 'The laptop gets faster'], answer: 1, why: 'Inside a castle, machines trust each other, so [[lateral movement|lateral-movement]] is easy.' },
    { q: 'Under zero trust, does being on the office Wi-Fi give you access?', options: ['Yes, always', 'Yes, but only on Mondays', 'Only if you use Ethernet', 'No, location alone is not trust'], answer: 3, why: 'NIST’s tenet: network location alone does not imply trust.' },
    { q: 'Which part opens and closes the connection to the resource?', options: ['The policy enforcement point', 'The user’s browser', 'The DNS resolver', 'The policy engine'], answer: 0, why: 'The [[policy engine|policy-engine]] decides; the [[PEP|policy-enforcement-point]] carries out that decision.' },
    { q: 'A salesperson with MFA and an updated laptop asks for payroll files. What does zero trust do?', options: ['Allow, she passed MFA', 'Allow, she is an employee', 'Deny, her job doesn’t need it', 'Restart her laptop'], answer: 2, why: 'Access is given with [[least privilege|least-privilege]], only what the task needs.' },
  ],
  recap: '<b>Zero trust</b> never trusts a request just because of where it comes from. A <b>policy engine</b> checks identity, device and need, and a <b>gate (PEP)</b> enforces it for every request.',
  sources: [
    { label: 'NIST SP 800-207: Zero Trust Architecture (August 2020)', url: 'https://doi.org/10.6028/NIST.SP.800-207' },
    { label: 'CISA: Zero Trust Maturity Model (version 2.0)', url: 'https://www.cisa.gov/zero-trust-maturity-model' },
  ],
};
