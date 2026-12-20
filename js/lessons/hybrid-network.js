import { svg, at, C, server, db, person, office, datacenter, lock, check, cross, warn, coin, clock, globe, flow, pill, txt, nimbus, ground } from '../art.js';
import { card, list, area, tx, widget, good, bad, note, pills, press, versus, sortGame } from '../kit.js';
import { shield } from '../icons.js';

const tunnel = (w = 120, c = C.ink2) => `<rect width="${w}" height="30" rx="15" fill="${c}"/><rect x="5" y="5" width="${w - 10}" height="20" rx="10" fill="#fff" opacity=".2"/>`;

export default {
  id: 'hybrid-network',
  title: 'Joining your building to AWS',
  steps: [
    {
      tag: 'Story',
      title: 'Half here, half there',
      body: `<p>A hospital keeps its scanners and some old systems in its own building. Its new apps run on AWS. The two halves need to talk all day, <b>privately</b>.</p>
             <p>Using both together is called <b>[[hybrid cloud|hybrid-cloud]]</b>, and it’s how many large companies really work. There are two main roads between the halves.</p>`,
      key: 'Your building + AWS = hybrid.',
      scene: () => svg(`${ground()}
        ${at(18, 76, office({ accent: C.coral }), { s: 1.45 })}${txt(70, 224, 'hospital', { size: 13, d: .1 })}
        ${at(236, 76, `<path d="M22 74 a24 24 0 0 1 4 -47 a32 32 0 0 1 60 -4 a27 27 0 0 1 4 51z" fill="#fff" stroke="${C.sky}" stroke-width="2.6"/>`, { d: .2 })}${at(270, 100, server(), { s: .8, d: .5 })}${txt(292, 180, 'AWS', { size: 13, d: .3 })}
        <path d="M130 130 H232" stroke="#CBD3F0" stroke-width="14" stroke-linecap="round"/>${flow('M132 130 H 230', { color: C.mint, dur: 1.3, dots: 3, delay: .6 })}${pill(181, 104, 'private road', { bg: C.mint, d: .9 })}
      `, { label: 'A hospital building connected to AWS by a private road' }),
    },
    {
      tag: 'Big idea',
      title: 'Road 1: a locked tunnel',
      body: `<p><b>AWS Site-to-Site [[VPN|vpn]]</b> makes an <b>encrypted tunnel</b> through the ordinary internet. Others may see that something passes, but they can’t read it.</p>
             <ul><li>You can set it up quickly: no new cables.</li><li>Each connection has <b>two tunnels</b>, in case one fails.</li><li>A standard tunnel carries up to <b>1.25 Gbps</b>.</li><li>But the internet has traffic jams, so speed can change.</li></ul>`,
      key: 'VPN: quick, cheap and encrypted, on a public road.',
      scene: () => svg(`
        ${at(12, 92, office(), { s: .95 })}${at(296, 100, server(), { s: 1.1 })}${txt(46, 194, 'your building', { size: 11 })}${txt(322, 186, 'AWS', { size: 12 })}
        <g class="fadein" style="--d:.2s"><path d="M92 176 a34 34 0 0 1 14 -62 a50 50 0 0 1 92 -22 a40 40 0 0 1 68 34 a30 30 0 0 1 -8 52z" fill="#D3DAF2"/></g>${txt(182, 46, 'the internet', { size: 12, color: C.muted, d: .3 })}
        ${[112, 146].map((y, i) => `${at(94, y, tunnel(186, i ? C.lilac : C.sky), { d: .4 + i * .2 })}${flow(`M104 ${y + 15} H 272`, { color: C.sun, dur: 1.6 + i * .3, dots: 2, delay: .9 })}`).join('')}${at(174, 120, lock(), { s: .95, d: 1 })}${pill(184, 206, 'two encrypted tunnels', { bg: C.ink, d: 1.2 })}
      `, { label: 'Two encrypted tunnels cross the internet between a building and AWS' }),
    },
    {
      tag: 'Big idea',
      title: 'Road 2: your own cable',
      body: `<p><b>AWS [[Direct Connect|direct-connect]]</b> uses a <b>fibre cable</b> from your network to a special AWS meeting point, called a Direct Connect location. Your data doesn’t travel over the public internet.</p>
             <ul><li>Steady speed: dedicated ports of <b>1, 10, 100 or 400 Gbps</b>.</li><li>You pay for each hour the port exists, even if it’s idle.</li><li>A real cable has to be ordered and connected, so start early.</li></ul>`,
      key: 'Direct Connect: steady and fast, but it needs planning.',
      scene: () => svg(`${ground()}
        ${at(10, 102, office(), { s: 1.05 })}${at(140, 128, `<rect width="86" height="66" rx="12" fill="#fff" stroke="${C.sun}" stroke-width="3"/>${tx(43, 29, 'meeting', { size: 12 })}${tx(43, 45, 'point', { size: 12 })}`, { d: .3 })}${at(290, 130, server(), { s: 1.05, d: .5 })}${txt(314, 118, 'AWS', { size: 12.5, d: .5 })}${txt(183, 118, 'Direct Connect location', { size: 11, d: .4 })}
        <path d="M88 162 H140 M226 162 H290" stroke="${C.ink2}" stroke-width="9"/><path d="M88 162 H140 M226 162 H290" stroke="${C.sun}" stroke-width="3"/>${flow('M88 162 H 140', { color: '#fff', dur: .5, dots: 2, delay: .6 })}${flow('M226 162 H 290', { color: '#fff', dur: .5, dots: 2, delay: .6 })}${pill(180, 60, 'no public internet on the way', { bg: C.mint, d: 1 })}
      `, { label: 'A fibre cable runs from an office through a meeting point to AWS' }),
    },
    {
      tag: 'Try it',
      title: 'How long does it take?',
      body: `<p>You need to send a lot of data to AWS. Choose the size and the road. (We assume a busy link that reaches 80% of its top speed.)</p>`,
      key: 'Know your data size before you choose the road.',
      mount(el) {
        const S = [[100, '100 GB'], [1e3, '1 TB'], [1e4, '10 TB'], [1e5, '100 TB'], [1e6, '1,000 TB']], R = { home: ['100 Mbps office line', .1], vpn: ['VPN, 1.25 Gbps', 1.25], dx: ['Direct Connect, 10 Gbps', 10] };
        let i = 2, k = 'home';
        const fmt = (s) => s < 90 ? `${Math.max(1, Math.round(s))} seconds` : s < 5400 ? `${Math.round(s / 60)} minutes` : s < 172800 ? `${Math.round(s / 3600)} hours` : s < 86400 * 730 ? `${Math.round(s / 86400).toLocaleString('en-IN')} days` : `${(s / 86400 / 365).toFixed(1)} years`;
        const paint = widget(el, {
          view: '0 0 360 160', label: 'Time to transfer data over different roads',
          controls: `${pills([['home', '100 Mbps'], ['vpn', 'VPN'], ['dx', '10 Gbps cable']], k)}<label class="w-ctrl">Data <input type="range" data-i min="0" max="4" value="${i}"></label>`,
        }, (sv, ro) => {
          const s = S[i][0] * 8 / (R[k][1] * .8), w = { home: 8, vpn: 20, dx: 44 }[k];
          sv.innerHTML = `${tx(180, 20, R[k][0], { size: 13, color: C.ink2 })}<g transform="translate(10 44) scale(.75)">${office()}</g><g transform="translate(300 50)">${server()}</g><rect x="72" y="${78 - w / 2}" width="220" height="${w}" rx="${Math.min(12, w / 2)}" fill="${k === 'dx' ? C.sun : k === 'vpn' ? C.sky : '#A5ABD0'}"/>${flow('M78 78 H 286', { color: '#fff', dur: { home: 4, vpn: 1.8, dx: .6 }[k], dots: 3, r: k === 'home' ? 2.5 : 4 })}${tx(180, 136, `${S[i][1]}  →  ${fmt(s)}`, { size: 18, weight: 800 })}`;
          const d = s / 86400; ro.innerHTML = d > 30 ? bad('Too slow: look for another way') : d > 3 ? note('Possible, if you can wait') : good('That works'); press(el, k);
        });
        el.onclick = (e) => { const b = e.target.closest('[data-v]'); if (b) { k = b.dataset.v; paint(); } };
        el.oninput = (e) => { i = +e.target.value; paint(); };
        return () => { el.onclick = null; el.oninput = null; };
      },
    },
    {
      tag: 'Careful',
      title: 'Private doesn’t mean encrypted',
      body: `<p>Here’s one that surprises people: Direct Connect <b>doesn’t encrypt</b> your data by default. The road is private, but the lorry has no lock.</p>
             <p>For sensitive data, add a lock: run a VPN over the cable, or use <b>MACsec</b>, an encryption option on some connections. And as always, use [[HTTPS|https]] between your apps.</p>`,
      key: 'A private road still needs locked boxes.',
      scene: () => svg(`
        ${[['Cable only', 'private, not encrypted', C.sun2, '#C98A00', warn()], ['Cable + VPN or MACsec', 'private and encrypted', C.mint2, '#0B7A60', lock()]].map(([a, b, f, c, ic], i) => `<g transform="translate(24 ${28 + i * 104})"><g class="rise" style="--d:${.1 + i * .4}s"><rect width="312" height="90" rx="20" fill="${f}"/>${tx(20, 29, a, { size: 14, anchor: 'start', weight: 800 })}${tx(20, 47, b, { size: 11.5, anchor: 'start', color: C.ink2 })}<path d="M20 69 H226" stroke="${c}" stroke-width="10" stroke-linecap="round"/><g transform="translate(258 27) scale(1.2)">${ic}</g></g></g>${flow(`M48 ${97 + i * 104} H 246`, { color: '#fff', dur: 1.2, dots: 3, delay: .6 + i * .4 })}`).join('')}
      `, { label: 'A cable alone is private but not encrypted; with VPN or MACsec it is both' }),
    },
    {
      tag: 'Try it',
      title: 'A digger cuts the cable!',
      body: `<p>Build the connection, then send in the digger. Does the hospital stay online?</p>`,
      key: 'One road is a single point of failure, however good the road is.',
      mount(el) {
        const K = { one: ['one cable'], vpn: ['cable', 'VPN backup'], two: ['cable, place 1', 'cable, place 2'] }; let k = 'one', cut = false;
        const paint = widget(el, {
          view: '0 0 360 190', label: 'Connection between a hospital and AWS with one or two roads',
          controls: `${pills([['one', 'One cable'], ['vpn', 'Cable + VPN'], ['two', 'Two cables']], k)}<div class="w-row"><button class="w-pill" data-a="cut"></button></div>`,
        }, (sv, ro) => {
          const R = K[k], ys = R.length === 1 ? [92] : [60, 128];
          sv.innerHTML = `<g transform="translate(6 54) scale(.95)">${office({ accent: C.coral })}</g><g transform="translate(298 62) scale(1.1)">${server({ led: cut && R.length === 1 ? C.coral : C.mint })}</g>${R.map((t, i) => { const y = ys[i], c = cut && i === 0, vp = k === 'vpn' && i === 1, col = vp ? C.lilac : C.sun; return `${c ? `<path d="M80 ${y} H164 M204 ${y} H292" stroke="#A5ABD0" stroke-width="9" stroke-linecap="round"/><g transform="translate(173 ${y - 11})">${cross()}</g>` : `<path d="M80 ${y} H292" stroke="${C.ink2}" stroke-width="10" stroke-linecap="round"/><path d="M80 ${y} H292" stroke="${col}" stroke-width="4" ${vp ? 'stroke-dasharray="9 6"' : ''}/>${(cut ? i === 1 : i === 0 || k === 'two') ? flow(`M84 ${y} H 288`, { color: '#fff', dur: vp ? 1.7 : .8, dots: 3 }) : ''}`}${tx(186, y - 16, t, { size: 11.5, color: c ? C.muted : C.ink })}`; }).join('')}`;
          ro.innerHTML = !cut ? good('Online') : R.length === 1 ? bad('Offline! Nothing else connects them') : k === 'vpn' ? good('Still online, but slower on the VPN') : good('Still online at full speed');
          const b = el.querySelector('[data-a]'); if (b) b.textContent = cut ? '🔧 Repair the cable' : '🚜 Cut the cable'; press(el, k);
        });
        paint();
        el.onclick = (e) => { const b = e.target.closest('[data-v]'); if (b) k = b.dataset.v; else if (e.target.closest('[data-a]')) cut = !cut; else return; paint(); };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'Or bring AWS to your building',
      body: `<p>Sometimes the systems must stay close: a factory robot can’t wait for a distant Region, or a law says the data stays on site.</p>
             <p><b>AWS [[Outposts|outposts]]</b> puts AWS’s own hardware <b>in your building</b>. AWS owns it and looks after it, and you use the same tools as in the cloud. It needs a connection back to an AWS Region.</p>`,
      key: 'Outposts: a small piece of AWS inside your own building.',
      scene: () => svg(`${ground()}
        <path d="M30 92 L130 46 L230 92 V202 H30z" fill="#fff" stroke="${C.ink2}" stroke-width="3" stroke-linejoin="round"/>${txt(130, 86, 'your factory', { size: 12 })}
        ${at(52, 108, `<rect width="62" height="88" rx="9" fill="${C.ink}"/>${[0, 1, 2, 3].map((i) => `<rect x="8" y="${9 + i * 19}" width="46" height="14" rx="4" fill="${C.ink2}"/><circle cx="16" cy="${16 + i * 19}" r="3" fill="${C.mint}" class="blink"/><path d="M26 ${16 + i * 19} h22" stroke="${C.sun}" stroke-width="3"/>`).join('')}`, { d: .3 })}${txt(83, 218, 'Outposts', { size: 11.5, d: .4 })}
        ${at(154, 136, `<rect x="4" y="46" width="44" height="14" rx="4" fill="${C.ink2}"/><path d="M26 46 V24 L48 8" stroke="${C.coral}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="26" cy="24" r="6" fill="${C.sun}"/><path d="M48 8 l8 -4 M48 8 l7 5" stroke="${C.ink2}" stroke-width="3.5" stroke-linecap="round"/>`, { d: .5 })}${txt(180, 218, 'robot', { size: 11.5, d: .6 })}${flow('M116 152 H 152', { color: C.mint, dur: .35, dots: 1, delay: .8 })}
        ${card(258, 60, 88, 50, { title: 'Region', lines: ['in the cloud'], d: .8, size: 12, fill: C.sky2 })}<path d="M232 130 Q 290 148 300 112" fill="none" stroke="${C.sky}" stroke-width="3" stroke-dasharray="6 5" class="fadein" style="--d:1s"/>
      `, { label: 'An AWS rack inside a factory next to a robot, linked to a Region' }),
    },
    {
      tag: 'Recap',
      title: 'Choose your road',
      body: `<ul><li><b>Site-to-Site VPN</b>: an encrypted tunnel over the internet. Quick to start.</li><li><b>Direct Connect</b>: your own cable. Steady, but not encrypted by default.</li><li>Always have a <b>second road</b>.</li><li><b>Outposts</b> brings AWS into your building.</li></ul>
             <p>A common plan: start with a VPN today, order the cable, and keep the VPN as a backup.</p>`,
      scene: () => svg(`${ground()}${at(26, 92, office(), { s: 1.25 })}${at(270, 110, server(), { s: 1.35, d: .2 })}<path d="M120 128 H266" stroke="${C.ink2}" stroke-width="11" stroke-linecap="round"/><path d="M120 128 H266" stroke="${C.sun}" stroke-width="4"/><path d="M120 170 H266" stroke="${C.lilac}" stroke-width="7" stroke-dasharray="12 8"/>${flow('M122 128 H 262', { color: '#fff', dur: .9, dots: 3, delay: .4 })}${txt(192, 112, 'cable', { size: 12, d: .4 })}${txt(192, 194, 'VPN backup', { size: 12, d: .6 })}${at(148, 22, nimbus({ mood: 'wink' }), { s: 1, anim: 'float', d: .8 })}`, { label: 'Recap: a cable and a VPN backup join a building to AWS' }),
    },
  ],
  quiz: [
    { q: 'You need a private link to AWS this week, and a cable takes too long. What do you choose?', options: ['Site-to-Site VPN', 'Direct Connect', 'Outposts', 'Post the data'], answer: 0, why: 'A [[VPN|vpn]] uses the internet connection you already have.' },
    { q: 'Is data on Direct Connect encrypted by default?', options: ['Yes, always', 'No, you add VPN or MACsec for that', 'Only at night', 'Only in Mumbai'], answer: 1, why: 'The road is private, but private isn’t the same as encrypted.' },
    { q: 'A company has one Direct Connect cable and no backup. What’s the risk?', options: ['None, cables never fail', 'One cut cable disconnects everything', 'It becomes too fast', 'AWS will remove it'], answer: 1, why: 'It’s a [[single point of failure|spof]]. Add a second cable in another place, or a VPN.' },
    { q: 'A factory robot needs answers without travelling to a distant Region. What fits?', options: ['AWS Outposts', 'CloudFront', 'A bigger VPN', 'S3'], answer: 0, why: 'AWS hardware sits right there in the building.' },
  ],
  recap: 'Join your building to AWS with a <b>VPN</b> (quick) or <b>Direct Connect</b> (steady). Keep two roads, and lock what travels on them.',
  sources: [
    { label: 'AWS Docs: What is AWS Site-to-Site VPN?', url: 'https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html' },
    { label: 'AWS Docs: Site-to-Site VPN quotas (bandwidth)', url: 'https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-limits.html' },
    { label: 'AWS Docs: What is AWS Direct Connect?', url: 'https://docs.aws.amazon.com/directconnect/latest/UserGuide/Welcome.html' },
    { label: 'AWS Docs: Encryption in Direct Connect', url: 'https://docs.aws.amazon.com/directconnect/latest/UserGuide/encryption-in-transit.html' },
    { label: 'AWS: Direct Connect resiliency recommendations', url: 'https://aws.amazon.com/directconnect/resiliency-recommendation/' },
    { label: 'AWS Docs: What is AWS Outposts?', url: 'https://docs.aws.amazon.com/outposts/latest/userguide/what-is-outposts.html' },
  ],
};
