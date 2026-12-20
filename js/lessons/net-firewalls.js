import { svg, at, C, person, laptop, office, globe, check, cross, warn, lock, flow, pill, txt, bubble, nimbus, ground, drawLine } from '../art.js';
import { firewall, packet, terminal, doc, shield } from '../art2.js';
import { tone } from '../light.js';
import { tx, widget, good, bad, note, code } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
const F = 'font-family="DM Sans, sans-serif"';

/** A rule row: number badge, text, colour strip. Origin top-left, w x 34. state: '' | 'skip' | 'hit' | 'dim'. */
const row = (n, text, c, { w = 300, state = '', d = 0, anim = 'rise' } = {}) => {
  const bg = state === 'hit' ? tone(c, 36) : '#fff', op = state === 'dim' ? 0.45 : 1;
  return `<g class="${anim}" style="--d:${d}s" opacity="${op}"><rect width="${w}" height="34" rx="10" fill="${bg}" stroke="${state === 'hit' ? c : '#D5DCF7'}" stroke-width="${state === 'hit' ? 2.4 : 1.6}"/>
  <rect x="7" y="7" width="20" height="20" rx="6" fill="${c}"/><text x="17" y="21.5" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" ${F}>${n}</text>
  <text x="36" y="21.5" font-size="11" font-weight="700" fill="${C.ink}" ${F}>${text}</text></g>`;
};

export default {
  id: 'net-firewalls',
  title: 'Firewalls',
  steps: [
    {
      tag: 'Story',
      title: 'The guard with a list',
      body: `<p>An office building has a guard at the gate with a list: who may come in, through which door. Anyone not on the list is turned away.</p>
             <p>A <b>[[firewall]]</b> is that guard for network traffic. It can be a box at the edge of a network, or software on one computer, called a <b>host firewall</b>. It checks every [[packet]] against its rules.</p>`,
      key: 'A firewall checks traffic against rules and blocks the rest.',
      scene: () => svg(`${ground()}
        ${at(42, 104, globe(30), { anim: 'fadein' })}
        ${at(144, 150, firewall(), { s: 1.05, d: 0.1 })}
        ${at(272, 116, office({ accent: C.mint }), { s: 1, d: 0.2 })}
        ${at(112, 154, person({ color: C.sun }), { s: 1, d: 0.3 })}${at(100, 128, doc({ lines: 3, accent: C.sun }), { s: 0.6, d: 0.5 })}
        ${flow('M74 112 C120 112, 150 120, 268 160', { color: C.mint, dur: 1.6, dots: 2, delay: 0.7 })}
        ${flow('M74 96 C110 80, 130 90, 150 132', { color: C.coral, dur: 1.2, dots: 1, delay: 1 })}
        ${at(160, 104, cross(), { d: 1.3 })}${at(224, 120, check(), { d: 1.2 })}
        ${pill(180, 34, 'only listed traffic gets in', { bg: C.ink, size: 10.5, d: 1.4 })}
      `, { label: 'A guard with a list stands at a firewall wall: allowed traffic reaches the office, other traffic is turned away' }),
    },
    {
      tag: 'Big idea',
      title: 'What a packet filter reads',
      body: `<p>The simplest firewall is a <b>[[packet filter|packet-filter]]</b>. It reads a packet’s outside label only:</p>
             <ul><li>source and destination IP address</li><li>protocol (TCP, UDP, ICMP…)</li><li>source and destination [[port]]</li><li>direction: coming in or going out</li></ul>
             <p>It does <b>not</b> read what is inside the packet.</p>`,
      key: 'A packet filter judges the label, not the contents.',
      scene: () => svg(`
        <g class="rise" style="--d:.1s"><rect x="16" y="18" width="210" height="208" rx="18" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/>
        <rect x="16" y="18" width="210" height="36" rx="18" fill="${C.sky}"/><rect x="16" y="38" width="210" height="16" fill="${C.sky}"/></g>
        ${txt(121, 42, 'packet label', { size: 12.5, color: '#fff', d: 0.2 })}
        ${[['from', '198.51.100.7'], ['to', '203.0.113.10'], ['protocol', 'TCP'], ['to port', '443'], ['direction', 'inbound']].map(([k, v], i) => `
          <g class="fadein" style="--d:${(0.3 + i * 0.15).toFixed(2)}s"><text x="32" y="${82 + i * 30}" font-size="10.5" font-weight="700" fill="${C.muted}" ${F}>${k}</text>
          <text x="104" y="${82 + i * 30}" font-size="11" font-weight="700" fill="${C.ink}" ${MONO}>${v}</text></g>
          ${at(196, 70 + i * 30, check(), { s: 0.72, d: 0.4 + i * 0.15 })}`).join('')}
        <g class="rise" style="--d:.9s"><rect x="244" y="62" width="102" height="122" rx="16" fill="#EEF1FB" stroke="#C3CAEA" stroke-width="1.6" stroke-dasharray="5 4"/>
        ${[0, 1, 2, 3].map((i) => `<rect x="258" y="${80 + i * 14}" width="${[72, 58, 66, 40][i]}" height="6" rx="3" fill="#CDD3EC"/>`).join('')}</g>
        ${at(281, 140, lock(C.ink2), { s: 1, d: 1.1 })}
        ${pill(295, 206, 'contents: not read', { bg: C.ink2, size: 10, d: 1.2 })}
      `, { label: 'A packet’s label shows source, destination, protocol, port and direction, all checked; the contents are not read' }),
    },
    {
      tag: 'Big idea',
      title: 'Top to bottom, first match wins',
      body: `<p>Rules form an ordered list called a <b>[[ruleset|firewall-ruleset]]</b>. Many firewalls check a packet against rule 1, then rule 2, and so on. The <b>first rule that matches</b> decides, and the rest are ignored.</p>
             <p>Here, a packet to port 22 from an unknown address misses rules 1 and 2, then hits rule 3: denied.</p>`,
      key: 'Order matters: the first matching rule wins.',
      scene: () => svg(`
        ${pill(118, 20, 'from 198.51.100.7 → port 22', { bg: C.coral, size: 10.5, d: 0 })}
        ${flow('M330 30 C350 70, 350 160, 330 206', { color: C.coral, dur: 1.8, dots: 1, delay: 0.5, r: 4.4 })}
        ${at(14, 46, row(1, 'Allow TCP 443 from anyone', C.mint, { d: 0.2 }))}
        ${at(14, 98, row(2, 'Allow TCP 22 from 192.0.2.0/24', C.mint, { d: 0.35 }))}
        ${at(14, 150, row(3, 'Deny everything else', C.coral, { d: 0.5, state: 'hit' }))}
        ${pill(258, 88, 'no match', { bg: C.muted, size: 10, d: 0.8 })}${pill(258, 140, 'no match', { bg: C.muted, size: 10, d: 1 })}
        ${at(276, 156, cross(), { d: 1.3 })}
        ${pill(180, 226, 'rule 3 matches: dropped', { bg: C.ink, size: 10.5, d: 1.4 })}
      `, { label: 'A packet to port 22 from 198.51.100.7 is checked against three rules in order and matched by the last one, deny everything else' }),
    },
    {
      tag: 'Try it',
      title: 'Put the rules in order',
      body: `<p>You want to block a known bad network, <code>198.51.100.0/24</code>, and let everyone else reach your website on port 443.</p>
             <p>Send each test packet. Then move the block rule below the allow rule and try again.</p>`,
      key: 'Put specific blocks above broad allows.',
      mount(el) {
        const P = [{ src: '203.0.113.5', port: 443, name: 'Customer → 443' }, { src: '198.51.100.9', port: 443, name: 'Bad network → 443' }, { src: '203.0.113.5', port: 3389, name: 'Anyone → 3389' }];
        const R = {
          block: { text: 'Deny from 198.51.100.0/24', c: C.coral, allow: false, m: (p) => p.src.startsWith('198.51.100.') },
          web: { text: 'Allow TCP 443 from anyone', c: C.mint, allow: true, m: (p) => p.port === 443 },
          rest: { text: 'Deny everything else', c: C.coral, allow: false, m: () => true },
        };
        const st = { p: 1, blockFirst: true };
        const paint = widget(el, {
          view: '0 0 360 200', label: 'Three firewall rules checked in order against a test packet',
          controls: `<div class="w-row">${P.map((p, i) => `<button class="w-pill" data-p="${i}">${p.name}</button>`).join('')}</div>
                     <div class="w-row"><button class="w-pill" data-o>Move block rule down</button></div>`,
        }, (sv, ro) => {
          const order = st.blockFirst ? ['block', 'web', 'rest'] : ['web', 'block', 'rest'];
          const p = P[st.p], hit = order.findIndex((k) => R[k].m(p)), r = R[order[hit]];
          sv.innerHTML = `<rect x="12" y="8" width="336" height="30" rx="15" fill="${C.ink}"/>
            <text x="180" y="28" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fff" ${MONO}>from ${p.src}  to port ${p.port}</text>
            ${order.map((k, i) => `<g transform="translate(12 ${52 + i * 46})">${row(i + 1, R[k].text, R[k].c, { w: 270, state: i === hit ? 'hit' : i > hit ? 'dim' : '', anim: 'none' })}</g>
              ${tx(318, 74 + i * 46, i < hit ? 'no match' : i === hit ? (R[k].allow ? 'ALLOW' : 'DENY') : 'not checked', { size: 10.5, color: i === hit ? (R[k].allow ? '#0B7A60' : '#B5321E') : C.muted, weight: 800 })}`).join('')}`;
          const msg = `Rule ${hit + 1} matched first: ${r.allow ? 'allowed' : 'blocked'}.`;
          const leak = st.p === 1 && r.allow;
          ro.innerHTML = leak ? bad(`${msg} The bad network got in, because the allow rule came first.`) : r.allow ? good(msg) : st.p === 1 ? good(`${msg} The bad network is kept out.`) : note(msg);
          el.querySelectorAll('[data-p]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.p === st.p)));
          const o = el.querySelector('[data-o]'); o.textContent = st.blockFirst ? 'Move block rule down' : 'Move block rule up'; o.setAttribute('aria-pressed', String(!st.blockFirst));
        });
        el.onclick = (e) => {
          const b = e.target.closest('[data-p]'); if (b) { st.p = +b.dataset.p; paint(); }
          if (e.target.closest('[data-o]')) { st.blockFirst = !st.blockFirst; paint(); }
        };
      },
    },
    {
      tag: 'Big idea',
      title: 'Deny by default',
      body: `<p>The safest starting point is <b>[[deny by default|default-deny]]</b>: block everything, then allow only what you need. NIST’s firewall guide recommends this for traffic in <b>and</b> out.</p>
             <p>On Ubuntu, <code>sudo ufw default deny incoming</code> blocks what comes in, <code>sudo ufw allow 443/tcp</code> opens the web port, and <code>sudo ufw enable</code> switches it on. <code>sudo ufw status numbered</code> then lists the rules in order.</p>`,
      key: 'Start from “no”, then open only what you need.',
      scene: () => svg(`
        ${at(10, 12, terminal(['$ sudo ufw status numbered', 'Status: active', '', '     To                         Action      From', '     --                         ------      ----', ['[ 1] 443/tcp                    ALLOW IN    Anywhere', '#5BE3B5'], ['[ 2] 443/tcp (v6)               ALLOW IN    Anywhere (v6)', '#5BE3B5']].map((l) => (Array.isArray(l) ? [l[0].replace(/ (?= )/g, '\u00a0'), l[1]] : l.replace(/ (?= )/g, '\u00a0'))), { w: 340, h: 150, size: 9.5, cursor: false }))}
        ${at(26, 186, firewall({ color: C.coral }), { s: 0.8, d: 1.6 })}
        ${at(110, 182, packet({ color: C.mint, label: '443' }), { s: 1.4, d: 1.8 })}${at(160, 186, check(), { d: 1.9 })}
        ${at(220, 182, packet({ color: C.muted, label: 'other' }), { s: 1.4, d: 2 })}${at(270, 186, cross(), { d: 2.1 })}
      `, { label: 'ufw status numbered shows two rules, 443/tcp ALLOW IN from anywhere for IPv4 and IPv6; 443 gets through, everything else is blocked' }),
    },
    {
      tag: 'Big idea',
      title: 'Stateful: it remembers conversations',
      body: `<p>A <b>[[stateful]]</b> firewall keeps a <b>state table</b>: a list of open connections, with addresses, ports and how far each has got.</p>
             <p>When your laptop opens a connection to a website, the reply is let back in because it matches the table. A packet that only <b>pretends</b> to be a reply has no entry, so it is dropped.</p>`,
      key: 'Replies to your own connections come in. Strangers don’t.',
      scene: () => svg(`
        ${at(12, 108, laptop(), { s: 0.9 })}${pill(46, 170, '192.168.1.100', { bg: C.ink2, size: 10, d: 0.1 })}
        ${at(132, 116, firewall({ color: C.lilac }), { s: 0.9, d: 0.1 })}
        <g class="rise" style="--d:.3s"><rect x="94" y="14" width="172" height="62" rx="12" fill="#fff" stroke="${C.lilac}" stroke-width="1.8"/>
        <text x="180" y="32" text-anchor="middle" font-size="10" font-weight="800" fill="${C.lilac}" ${F}>state table</text>
        <text x="180" y="49" text-anchor="middle" font-size="9.5" font-weight="700" fill="${C.ink}" ${MONO}>.100:1030 → 192.0.2.71:80</text>
        <text x="180" y="65" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0B7A60" ${MONO}>established</text></g>
        ${drawLine('M180 78 L176 112', { color: C.lilac, width: 1.8, d: 0.5, len: 40 })}
        ${flow('M300 126 C250 120, 220 124, 92 130', { color: C.mint, dur: 1.4, dots: 1, delay: 0.8 })}${pill(274, 104, 'reply from 192.0.2.71', { bg: C.mint, size: 10, d: 0.8 })}
        ${flow('M300 210 C260 210, 230 196, 204 170', { color: C.coral, dur: 1.2, dots: 1, delay: 1.1 })}${pill(256, 234, 'fake “reply” from 203.0.113.9', { bg: C.coral, size: 10, d: 1.1 })}
        ${at(88, 100, check(), { s: 0.85, d: 1.3 })}${at(192, 170, cross(), { d: 1.4 })}
      `, { label: 'The firewall’s state table lists the laptop’s connection to 192.0.2.71, so that reply gets in; a fake reply from 203.0.113.9 has no entry and is dropped' }),
    },
    {
      tag: 'Careful',
      title: 'An open door is open to everyone',
      body: `<p>Allowing port 443 lets in <b>anything</b> sent to port 443, including a harmful request hidden inside. A packet filter can’t see it, because it never reads the contents.</p>
             <p>Firewalls that understand applications can look deeper. Keep the software behind the door patched too, and filter <b>outgoing</b> traffic, so a hacked machine can’t freely call out.</p>`,
      key: 'A firewall narrows the way in. It doesn’t make what’s behind it safe.',
      scene: () => svg(`${ground()}
        ${at(130, 126, firewall({ color: C.coral }), { s: 1.4, d: 0 })}
        <rect x="170" y="126" width="26" height="70" fill="#EEF2FF" class="fadein" style="--d:.2s"/>
        ${pill(183, 112, 'port 443 open', { bg: C.mint, size: 10, d: 0.3 })}
        ${flow('M40 168 L300 168', { color: C.sun, dur: 2, dots: 2, delay: 0.6, r: 5 })}
        ${at(26, 150, packet({ color: C.sun, label: '443' }), { s: 1.3, d: 0.4 })}
        ${at(274, 120, warn(), { s: 1.3, d: 1.2 })}
        ${bubble(212, 52, ['harmful request', 'inside!'], { w: 122, d: 1.3, size: 10.5, tail: 'br' })}
        ${at(36, 34, shield(C.mint), { s: 1, d: 0.8 })}${pill(54, 92, 'patch the app', { bg: tone(C.mint, -16), size: 10, d: 0.9 })}
      `, { label: 'A packet on allowed port 443 passes the firewall even though it hides a harmful request' }),
    },
    {
      tag: 'Recap',
      title: 'The guard at the gate',
      body: `<ul><li>A <b>packet filter</b> checks addresses, protocol, ports and direction.</li><li>Rules are read <b>top to bottom</b>; the first match wins.</li><li>Start from <b>deny by default</b>.</li><li><b>Stateful</b> firewalls let replies back in.</li><li>An allowed port still needs safe software behind it.</li></ul>`,
      scene: () => svg(`${ground()}
        ${at(118, 140, firewall({ color: C.coral }), { s: 1.6 })}
        ${flow('M20 176 L110 176', { color: C.mint, dur: 1, dots: 2, delay: 0.5 })}${flow('M238 176 L340 176', { color: C.mint, dur: 1, dots: 2, delay: 0.8 })}
        ${at(148, 14, nimbus({ mood: 'wink' }), { s: 1, anim: 'float', d: 0.8 })}
      `, { label: 'Recap: allowed traffic passes through a firewall wall, with Nimbus above' }),
    },
  ],
  quiz: [
    { q: 'Rule 1 allows TCP 443 from anyone. Rule 2 blocks 198.51.100.0/24. A packet from 198.51.100.9 to port 443 arrives. What happens?', options: ['It is blocked by rule 2', 'It is allowed by rule 1', 'Both rules apply', 'The firewall asks the user'], answer: 1, why: 'First match wins. Rule 1 matches first, so rule 2 is never checked. Put the block above the allow.' },
    { q: 'What does a plain packet filter look at?', options: ['The words inside a web page', 'Who is sitting at the computer', 'Addresses, protocol, ports and direction', 'The file names on the server'], answer: 2, why: 'A [[packet filter|packet-filter]] reads the packet’s label, not its contents.' },
    { q: 'Your laptop opens a connection to a website. Why does a stateful firewall let the reply in, with no rule for it?', options: ['The reply matches a connection in its state table', 'Replies are never checked', 'The website has a password', 'Port 443 is always open'], answer: 0, why: 'A [[stateful]] firewall remembers connections you started and accepts their replies.' },
    { q: 'You run a web server. What is the safest starting point for incoming traffic?', options: ['Allow all, then block bad things', 'Allow all ports above 1024', 'Turn the firewall off for speed', 'Deny all, then allow port 443'], answer: 3, why: '[[Deny by default|default-deny]] means anything you forgot about stays closed.' },
  ],
  recap: 'A firewall checks traffic against <b>rules</b>, read <b>top to bottom</b> until one matches. Start from <b>deny by default</b>; <b>stateful</b> firewalls remember connections, and allowed ports still need safe software behind them.',
  sources: [
    { label: 'NIST SP 800-41 Rev. 1: Guidelines on Firewalls and Firewall Policy (PDF)', url: 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-41r1.pdf' },
    { label: 'Ubuntu manpage: ufw(8)', url: 'https://manpages.ubuntu.com/manpages/noble/en/man8/ufw.8.html' },
  ],
};
