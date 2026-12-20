import { svg, at, C, server, laptop, phone, person, check, cross, lock, flow, pill, txt, bubble, nimbus, ground, panel } from '../art.js';
import { packet, shield, key, robot, doc } from '../art2.js';
import { tx, widget, good, bad, note } from '../kit.js';
import { eye } from '../icons.js';

const MONO = 'font-family="ui-monospace, Menlo, monospace"';
const mono = (x, y, s, { size = 11, color = C.ink, anchor = 'middle' } = {}) => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="700" fill="${color}" ${MONO}>${s}</text>`;

// A postcard: anyone handling it can read it.
const postcard = () => `<rect width="92" height="40" rx="5" fill="#FFF9EC" stroke="#E2C98F" stroke-width="1.4"/><rect x="74" y="5" width="12" height="14" rx="2" fill="${C.coral}"/><path d="M68 6 V35" stroke="#E2C98F" stroke-width="1.2"/>
  <text x="6" y="17" font-size="10" font-weight="800" fill="${C.ink}" ${MONO}>user: ria</text><text x="6" y="31" font-size="10" font-weight="800" fill="${C.ink}" ${MONO}>pw: 4821</text>`;

// ID badge for "it's really them".
const badge = (c = C.sky) => `<rect width="34" height="26" rx="5" fill="#fff" stroke="${c}" stroke-width="2.4"/><circle cx="11" cy="12" r="4.5" fill="${c}"/><path d="M4.5 22 a6.5 5 0 0 1 13 0" fill="${c}"/><path d="M21 9 h8 M21 14 h8 M21 19 h5" stroke="${c}" stroke-width="2.2" stroke-linecap="round"/>`;

// Certificate tile for the chain of trust.
const certTile = (title, sub, c) => `<rect width="150" height="46" rx="12" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><rect x="8" y="8" width="30" height="30" rx="9" fill="${c}"/><path d="M15 17 h16 M15 23 h16 M15 29 h10" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
  ${tx(48, 21, title, { size: 12, anchor: 'start', weight: 800 })}${tx(48, 36, sub, { size: 10, anchor: 'start', color: C.muted, weight: 600 })}`;

// Paint pot.
const pot = (c, label) => `<ellipse cx="18" cy="30" rx="18" ry="6" fill="#3A3F63" opacity=".18"/><path d="M2 10 h32 v18 a16 6 0 0 1 -32 0z" fill="${c}"/><ellipse cx="18" cy="10" rx="16" ry="5.5" fill="${c}" stroke="#fff" stroke-width="1.6"/>${label ? tx(18, 50, label, { size: 10, color: C.ink2 }) : ''}`;

export default {
  id: 'net-https',
  title: 'HTTPS and TLS: the padlock',
  steps: [
    {
      tag: 'Story',
      title: 'Postcard or locked box?',
      body: `<p>Plain <b>HTTP</b> is like a <b>postcard</b>. Everyone who handles it on the way (the café Wi-Fi, your internet provider, every network in between) can read it, and even change it.</p>
             <p><b>[[HTTPS|https]]</b> puts the same message in a <b>locked box</b>. The lock is a protocol called <b>[[TLS|tls]]</b>. Only your browser and the website have the key.</p>`,
      key: 'HTTPS = HTTP inside a TLS-locked box.',
      scene: () => svg(`
        ${pill(48, 30, 'HTTP', { bg: C.coral, size: 11 })}${pill(52, 142, 'HTTPS', { bg: C.mint, size: 11, d: .5 })}
        ${at(10, 60, laptop(), { s: .82 })}${at(308, 54, server(), { s: .8, d: .1 })}${flow('M76 86 L 304 86', { color: C.coral, dur: 2, dots: 1, delay: .2 })}
        ${at(108, 65, postcard(), { d: .3 })}${at(214, 46, eye(C.coral), { s: 1.15, d: .4 })}${bubble(194, 12, ['I can read it!'], { w: 96, tail: 'bl', size: 10.5, d: .6 })}
        <path d="M14 122 H346" stroke="#C9D2F2" stroke-width="1.4" stroke-dasharray="5 5"/>
        ${at(10, 176, laptop(), { s: .82, d: .5 })}${at(308, 170, server(), { s: .8, d: .6 })}${flow('M76 202 L 304 202', { color: C.mint, dur: 2, dots: 1, delay: .7 })}
        ${at(126, 178, packet({ color: C.mint }), { s: 1.5, d: .8 })}${at(136, 160, lock(), { s: .9, d: 1 })}${at(214, 162, eye(C.muted), { s: 1.15, d: .9 })}${bubble(194, 128, ['just scrambled bytes'], { w: 124, tail: 'bl', size: 10.5, d: 1.1 })}
      `, { label: 'Over HTTP a postcard with a password is read by an eavesdropper; over HTTPS a locked box shows only scrambled bytes' }),
    },
    {
      tag: 'Big idea',
      title: 'Three promises',
      body: `<p>TLS gives a connection three things:</p>
             <ul><li><b>Private</b>: only the two ends can read the data.</li><li><b>Untouched</b>: if anyone changes a byte on the way, it’s noticed.</li><li><b>Really them</b>: the server proves it is the site you asked for.</li></ul>
             <p>The first two need a shared secret key. The third needs a <b>certificate</b>.</p>`,
      key: 'Private, untouched, and really them.',
      scene: () => svg(`
        ${[['Private', ['only you two', 'can read it'], C.lilac, lock(), 1.25], ['Untouched', ['changes', 'get caught'], C.mint, shield(C.mint), 1], ['Really them', ['the server', 'proves its name'], C.sky, badge(C.sky), 1.2]].map(([t, l, c, ic, sc], i) => `<g transform="translate(${12 + i * 114} 36)"><g class="rise" style="--d:${.1 + i * .25}s"><rect width="108" height="184" rx="18" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><rect width="108" height="8" rx="4" fill="${c}"/><circle cx="54" cy="62" r="34" fill="${c}" fill-opacity=".16"/><g transform="translate(${54 - (i === 0 ? 14 : 17) * sc} ${62 - (i === 0 ? 15 : i === 1 ? 20 : 13) * sc}) scale(${sc})">${ic}</g>${tx(54, 126, t, { size: 13.5, weight: 800 })}${l.map((x, k) => tx(54, 147 + k * 15, x, { size: 10.5, color: C.muted })).join('')}</g></g>`).join('')}
      `, { label: 'Three cards: private (a padlock), untouched (a shield) and really them (an ID badge)' }),
    },
    {
      tag: 'Big idea',
      title: 'A certificate is an ID card',
      body: `<p>A website’s <b>[[certificate|certificate]]</b> says: “this [[public key|public-key]] belongs to <code>shop.example</code>”. It lists who issued it and the dates it’s valid, and it’s <b>signed</b> by a <b>[[certificate authority|certificate-authority]]</b> (CA).</p>
             <p>Certificates expire on purpose. As of December 2026, Let’s Encrypt’s usually last <b>90 days</b>, and it plans 45 days by 2028. Servers renew them automatically.</p>`,
      key: 'Name + public key, signed by someone browsers trust.',
      scene: () => svg(`
        <g class="rise" style="--d:.1s"><rect x="30" y="24" width="300" height="200" rx="20" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/>
        <path d="M30 44 a20 20 0 0 1 20 -20 h260 a20 20 0 0 1 20 20 v14 h-300z" fill="${C.sky}"/>${tx(180, 47, 'Certificate', { size: 14, color: '#fff', weight: 800 })}</g>
        ${[['for', 'shop.example', 80], ['public key', '04:a7:3f:9c…', 112], ['issued by', 'Let’s Encrypt', 144], ['valid', '90 days', 176]].map(([a, b, y], i) => `<g class="fadein" style="--d:${.4 + i * .15}s">${tx(50, y + 4, a, { size: 10.5, anchor: 'start', color: C.muted })}${i === 1 ? mono(136, y + 4, b, { size: 11.5, anchor: 'start' }) : tx(136, y + 4, b, { size: 12.5, anchor: 'start', weight: 800 })}<path d="M50 ${y + 16} H226" stroke="#EEF1FB" stroke-width="1.4"/></g>`).join('')}
        ${at(232, 104, key(C.sun), { s: .9, d: .7 })}
        <g class="pop" style="--d:1.1s"><circle cx="284" cy="184" r="28" fill="${C.coral}"/><circle cx="284" cy="184" r="21" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="3 3"/><path d="M273 184 l7 7 l13 -14" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
        ${tx(284, 232, 'CA signature', { size: 10, color: C.muted, weight: 700 })}
      `, { label: 'A certificate card for shop.example with a public key, issuer, 90-day validity and the CA’s signature seal' }),
    },
    {
      tag: 'Big idea',
      title: 'A chain of trust',
      body: `<p>Your browser has never met <code>shop.example</code>, so why believe its certificate? Because of a chain:</p>
             <ul><li>The site’s certificate is signed by an <b>intermediate</b> CA.</li><li>The intermediate is signed by a <b>root</b> CA.</li><li>The root is already built into your device or browser.</li></ul>
             <p>The browser checks each signature up to a root it trusts. Root keys are kept offline.</p>`,
      key: 'Each link signs the next; the root lives on your device.',
      scene: () => svg(`
        ${at(196, 18, certTile('Root CA', 'kept offline', C.sun), { d: .1 })}
        ${at(196, 104, certTile('Intermediate', 'signs websites', C.lilac), { d: .3 })}
        ${at(196, 190, certTile('shop.example', 'the website', C.sky), { d: .5 })}
        ${[64, 150].map((y, i) => `<g class="fadein" style="--d:${.4 + i * .2}s"><ellipse cx="271" cy="${y + 9}" rx="6" ry="10" fill="none" stroke="${C.ink2}" stroke-width="3"/><ellipse cx="271" cy="${y + 27}" rx="6" ry="10" fill="none" stroke="${C.muted}" stroke-width="3"/></g>${tx(300, y + 23, 'signs ↓', { size: 10, anchor: 'start', color: C.muted })}`).join('')}
        ${at(26, 76, phone(), { s: 1.6, d: .2 })}
        <g class="rise" style="--d:.6s"><rect x="10" y="182" width="96" height="58" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>${tx(58, 200, 'trust store', { size: 10.5, color: C.muted })}<rect x="22" y="208" width="72" height="22" rx="8" fill="${C.sun}"/>${tx(58, 223, 'Root CA', { size: 10.5, color: C.ink, weight: 800 })}</g>
        ${flow('M100 140 C 150 140, 160 213, 192 213', { color: C.sky, dur: 1.4, dots: 1, delay: .9 })}
        ${flow('M106 210 C 150 200, 150 50, 192 42', { color: C.sun, dur: 1.6, dots: 1, delay: 1.2 })}${at(150, 112, check(), { s: .9, d: 1.6 })}
      `, { label: 'A phone checks shop.example’s certificate up through an intermediate to a root CA that is already in its trust store' }),
    },
    {
      tag: 'Fact',
      title: 'How a CA checks you',
      body: `<p>Before signing, a CA like <b>Let’s Encrypt</b> sets a small test: “put this token at a special address on your website” or “add this DNS record”. Only whoever controls the name can do it.</p>
             <p>Software using the <b>ACME</b> protocol does this for you, then fetches the certificate. Note what was checked: <b>control of the name</b>, not who you are.</p>`,
      key: 'The CA checks you control the name, nothing more.',
      scene: () => svg(`${ground()}
        ${at(26, 120, robot({ color: C.sun, mood: 'think' }), { s: 1.4 })}${pill(60, 214, 'CA', { bg: C.ink, size: 10.5, d: .2 })}
        ${bubble(14, 36, ['Put token k9Xq', 'on your site'], { w: 116, tail: 'bl', size: 10.5, d: .3 })}
        ${at(286, 110, server(), { s: 1.15, d: .3 })}${pill(312, 214, 'shop.example', { bg: C.sky, size: 10, d: .4 })}
        ${at(204, 118, doc({ accent: C.mint }), { s: 1.3, d: .6 })}${at(196, 100, `<rect width="64" height="20" rx="8" fill="${C.mint}"/>${mono(32, 14, 'k9Xq', { size: 11, color: '#fff' })}`, { d: .8 })}
        ${flow('M104 150 C 140 150, 160 140, 196 140', { color: C.sun, dur: 1.2, dots: 1, delay: 1 })}${at(238, 52, check(), { s: 1.2, d: 1.4 })}
        ${txt(250, 34, 'found it!', { size: 11.5, d: 1.5 })}
      `, { label: 'A CA robot asks shop.example to publish the token k9Xq, finds it on the site and approves' }),
    },
    {
      tag: 'Try it',
      title: 'The TLS 1.3 handshake',
      body: `<p>Before any page loads, browser and server run a short <b>handshake</b>. In TLS 1.3 it takes just <b>one round trip</b>. Step through it.</p>`,
      key: 'Hello, hello, prove it, finished. Then the page.',
      mount(el) {
        const S = [
          { n: 'ClientHello', to: 's', say: 'Hi! TLS 1.3, and here’s my half of a key', c: C.sky },
          { n: 'ServerHello', to: 'c', say: 'Hi! Here’s my half', c: C.mint },
          { n: 'Certificate', to: 'c', say: 'My certificate, and proof it’s mine', c: C.lilac },
          { n: 'Finished', to: 'b', say: 'Everything we said matches. Go!', c: C.coral },
        ];
        let i = 0;
        const paint = widget(el, {
          view: '0 0 360 220', label: 'The four stages of a TLS 1.3 handshake between a browser and a server',
          controls: `<div class="w-row">${S.map((s, k) => `<button class="w-pill" data-i="${k}">${k + 1}. ${s.n}</button>`).join('')}</div>`,
        }, (sv, ro) => {
          const s = S[i], enc = i >= 2, keys = i >= 1, toS = s.to === 's';
          sv.innerHTML = `
            <g transform="translate(12 104)">${laptop()}</g>${tx(50, 172, 'browser', { size: 10.5, color: C.muted })}
            <g transform="translate(300 94)">${server()}</g>${tx(322, 172, 'server', { size: 10.5, color: C.muted })}
            ${enc ? `<rect x="96" y="114" width="196" height="26" rx="13" fill="${C.lilac2}" stroke="${C.lilac}" stroke-width="1.6"/><g transform="translate(180 98) scale(.8)">${lock()}</g>` : `<rect x="96" y="114" width="196" height="26" rx="13" fill="#fff" stroke="#D5DCF7" stroke-width="1.6" stroke-dasharray="5 4"/>${tx(194, 158, 'in the open', { size: 10, color: C.muted })}`}
            ${s.to === 'b' ? `${flow('M100 122 L 288 122', { color: s.c, dur: 1.4, dots: 1 })}${flow('M288 132 L 100 132', { color: C.mint, dur: 1.4, dots: 1, delay: .7 })}` : flow(toS ? 'M100 127 L 288 127' : 'M288 127 L 100 127', { color: s.c, dur: 1.4, dots: 1 })}
            ${keys ? `<g transform="translate(30 186)">${key(C.sun)}</g><g transform="translate(298 186)">${key(C.sun)}</g>${tx(180, 200, 'both sides now hold the same secret', { size: 10.5, color: '#8A5A00' })}` : ''}
            <rect x="118" y="12" width="124" height="26" rx="13" fill="${s.c}"/>${tx(180, 29.5, `${i + 1}. ${s.n}`, { size: 12.5, color: '#fff', weight: 800 })}
            <rect x="40" y="50" width="280" height="32" rx="12" fill="#fff" stroke="#D5DCF7" stroke-width="1.4"/>${tx(180, 70.5, s.say, { size: 11.5 })}`;
          ro.innerHTML = [note('Sent in the open. Nothing secret in it'), good('Each side mixes the two halves into the same secret key'), note('Already encrypted. The browser checks the certificate chain'), good('One round trip, and the page can start loading')][i];
          el.querySelectorAll('[data-i]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.i === i)));
        });
        el.onclick = (e) => { const b = e.target.closest('[data-i]'); if (b) { i = +b.dataset.i; paint(); } };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'A shared secret, in public',
      body: `<p>How can two strangers agree a secret while others listen? Think of paint. Both start with the same <b>public</b> colour. Each adds a <b>secret</b> colour and swaps the mix. Then each adds their secret again. Both end with the <b>same</b> colour. A listener only saw the mixes and can’t unmix them.</p>
             <p>TLS 1.3 does this with maths, with fresh secrets every time. So stealing the server’s key later can’t unlock old recordings.</p>`,
      key: 'Swap mixes, never secrets: both get the same key.',
      scene: () => svg(`
        ${at(162, 12, pot(C.sun, 'public'), { d: .1 })}
        ${at(12, 70, person({ color: C.coral }), { s: 1.05 })}${at(318, 70, person({ color: C.sky }), { s: 1.05, d: .1 })}
        ${at(56, 64, pot(C.coral, 'secret'), { d: .3 })}${at(268, 64, pot(C.sky, 'secret'), { d: .4 })}
        ${at(100, 130, pot('#FF9B47', 'mix'), { d: .6 })}${at(224, 130, pot('#7FBF95', 'mix'), { d: .7 })}
        ${flow('M138 150 C 170 160, 196 186, 228 212', { color: '#FF9B47', dur: 1.4, dots: 1, delay: 1 })}${flow('M222 150 C 190 160, 164 186, 132 212', { color: '#7FBF95', dur: 1.4, dots: 1, delay: 1.1 })}
        ${at(166, 214, eye(C.muted), { s: 1.05, d: .9 })}
        ${at(56, 196, pot('#A06E4E', ''), { d: 1.3 })}${at(268, 196, pot('#A06E4E', ''), { d: 1.4 })}
        ${at(96, 198, check(), { s: .8, d: 1.6 })}${at(246, 198, check(), { s: .8, d: 1.7 })}
        ${txt(74, 250, 'same colour', { size: 10.5, d: 1.6 })}${txt(286, 250, 'same colour', { size: 10.5, d: 1.7 })}
      `, { label: 'Two people mix a public paint with their own secret paint, swap the mixes and both end with the same colour, while a watcher sees only the mixes' }),
    },
    {
      tag: 'Careful',
      title: 'A padlock is not a promise',
      body: `<p>The padlock means the connection is private and the site really controls that name. It says <b>nothing</b> about whether the site is honest.</p>
             <p>Google’s Chrome team says nearly all <b>[[phishing|phishing]]</b> sites use HTTPS. That’s partly why Chrome swapped its padlock for a neutral settings icon in 2023. Always read the name itself.</p>`,
      key: 'Check the name, not just the lock.',
      scene: () => svg(`
        <g class="rise" style="--d:.1s"><rect x="20" y="30" width="320" height="200" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/>
        <path d="M20 46 a16 16 0 0 1 16 -16 h288 a16 16 0 0 1 16 16 v20 h-320z" fill="#EEF1FB"/>
        ${[0, 1, 2].map((k) => `<circle cx="${38 + k * 13}" cy="48" r="4" fill="${[C.coral, C.sun, C.mint][k]}"/>`).join('')}
        <rect x="84" y="38" width="244" height="22" rx="11" fill="#fff" stroke="#D5DCF7"/>${mono(112, 53, 'secure-bank-login.example', { size: 10, anchor: 'start', color: C.ink2 })}</g>
        ${at(92, 40, lock(), { s: .58, d: .3 })}
        ${tx(180, 100, 'Bank login', { size: 15, weight: 800 })}
        <g class="fadein" style="--d:.4s"><rect x="100" y="114" width="160" height="26" rx="8" fill="#F5F7FF" stroke="#D5DCF7"/>${tx(112, 131, 'card number', { size: 10.5, anchor: 'start', color: C.muted, weight: 600 })}<rect x="100" y="148" width="160" height="26" rx="8" fill="#F5F7FF" stroke="#D5DCF7"/>${tx(112, 165, 'password', { size: 10.5, anchor: 'start', color: C.muted, weight: 600 })}<rect x="130" y="184" width="100" height="26" rx="13" fill="${C.sky}"/>${tx(180, 201, 'Log in', { size: 11, color: '#fff' })}</g>
        <g class="fadein" style="--d:.8s"><path d="M300 0 V150" stroke="${C.ink2}" stroke-width="1.8"/><path d="M300 150 v18 a10 10 0 0 1 -20 0 v-6" stroke="${C.ink2}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M280 162 l-4 6 l7 -2" fill="${C.ink2}"/></g>
        ${pill(180, 246, 'padlock shown, still a fake', { bg: C.coral, size: 10.5, d: 1.1 })}
      `, { label: 'A fake bank login page with a padlock in the address bar and a fishing hook hanging over it' }),
    },
    {
      tag: 'Recap',
      title: 'What the padlock means',
      body: `<ul><li><b>HTTPS</b> is HTTP inside <b>TLS</b>: private, untouched, really them.</li><li>A <b>certificate</b> ties a name to a public key, signed through a chain up to a trusted <b>root CA</b>.</li><li>The TLS 1.3 handshake takes one round trip.</li><li>A padlock doesn’t mean a site is honest.</li></ul>`,
      scene: () => svg(`${ground()}
        ${at(36, 140, laptop(), { s: 1.05 })}${at(290, 126, server(), { s: 1.1, d: .2 })}
        <rect x="118" y="160" width="164" height="24" rx="12" fill="${C.lilac2}" stroke="${C.lilac}" stroke-width="1.6" class="fadein" style="--d:.4s"/>
        ${flow('M122 172 L 278 172', { color: C.lilac, dur: 1.4, dots: 2, delay: .6 })}
        ${at(166, 82, lock(), { s: 1.9, d: .5 })}${at(246, 30, nimbus({ mood: 'happy' }), { s: .9, anim: 'float', d: .9 })}
      `, { label: 'Recap: a laptop and a server joined by a locked, encrypted tube' }),
    },
  ],
  quiz: [
    { q: 'On café Wi-Fi you log in to a site using plain http://. Who could read your password?', options: ['Nobody', 'Anyone who can see the traffic, like the Wi-Fi owner', 'Only the website', 'Only your phone company, and only with permission'], answer: 1, why: 'Without TLS the data travels like a postcard, readable on every network it crosses.' },
    { q: 'Your browser has never seen shop.example before. Why does it accept its certificate?', options: ['The site says so', 'It is signed, through an intermediate, by a root CA already in your trust store', 'All certificates are accepted', 'The site has a nice design'], answer: 1, why: 'The browser checks each signature up the chain to a [[root CA|certificate-authority]] it already trusts.' },
    { q: 'A phishing page shows a padlock. What does that prove?', options: ['The site is safe', 'The bank checked it', 'Only that the connection to that name is encrypted', 'Your antivirus approved it'], answer: 2, why: 'CAs check control of the name, not honesty. Nearly all [[phishing|phishing]] sites use HTTPS.' },
    { q: 'In the TLS 1.3 handshake, what is true right after ServerHello?', options: ['Nothing is encrypted yet', 'Both sides can compute the same secret, so the rest is encrypted', 'The user must type a password', 'The certificate has already been sent in plain text'], answer: 1, why: 'Both key shares have been swapped, so every later handshake message is encrypted.' },
  ],
  recap: '<b>HTTPS</b> wraps the web in <b>TLS</b>: a quick handshake agrees a secret key, and a <b>certificate</b> signed by a trusted <b>CA</b> proves the site’s name. The padlock proves privacy, not honesty.',
  sources: [
    { label: 'RFC 8446: The Transport Layer Security (TLS) Protocol Version 1.3', url: 'https://www.rfc-editor.org/rfc/rfc8446' },
    { label: 'Let’s Encrypt: How It Works (ACME, domain validation)', url: 'https://letsencrypt.org/how-it-works/' },
    { label: 'Let’s Encrypt: Chains of Trust (roots, intermediates, offline root keys)', url: 'https://letsencrypt.org/certificates/' },
    { label: 'Let’s Encrypt: Certificate Lifetime Rationale and Plans', url: 'https://letsencrypt.org/docs/cert-lifetimes/' },
    { label: 'Chromium Blog: An Update on the Lock Icon (May 2023)', url: 'https://blog.chromium.org/2023/05/an-update-on-lock-icon.html' },
  ],
};
