import { svg, at, C, person, nimbus, boxPkg, truck, flow, pill, txt, ground, check } from '../art.js';
import { doc, wifi } from '../art2.js';
import { tone } from '../light.js';
import { tx, widget, good, note, sortGame, card } from '../kit.js';

/** A thick 3D slab, w x h front face plus a lit top and a darker side. Origin top-left. */
const slab = (w, h, c, label = '', { size = 11.5, dx = 12, dy = 8, sub = '' } = {}) => `
  <path d="M0 ${dy} L${dx} 0 H${w + dx} L${w} ${dy}z" fill="${tone(c, 16)}"/>
  <path d="M${w} ${dy} L${w + dx} 0 V${h} L${w} ${h + dy}z" fill="${tone(c, -16)}"/>
  <rect y="${dy}" width="${w}" height="${h}" rx="3" fill="${c}"/>
  ${label ? tx(w / 2, dy + h / 2 + size * 0.36 - (sub ? 5 : 0), label, { size, color: '#fff', weight: 800 }) : ''}
  ${sub ? tx(w / 2, dy + h / 2 + 11, sub, { size: 9.5, color: '#fff', weight: 600 }) : ''}`;

/** Colours for the 7 OSI layers, top (7) to bottom (1). */
const OSI = [
  ['7', 'Application', C.lilac], ['6', 'Presentation', '#A27BF2'], ['5', 'Session', C.pink],
  ['4', 'Transport', C.coral], ['3', 'Network', C.sun], ['2', 'Data link', C.mint], ['1', 'Physical', C.sky],
];
const TCPIP = [['Application', C.lilac, 'web, email, DNS'], ['Transport', C.coral, 'TCP, UDP'], ['Internet', '#E9A400', 'IP'], ['Link', C.mint, 'Ethernet, Wi-Fi']];

export default {
  id: 'net-layers',
  title: 'The layer cake: OSI and TCP/IP',
  steps: [
    {
      tag: 'Story',
      title: 'Sending a gift by post',
      body: `<p>You write a letter. You put it in a box. The shop writes the address on the box. A van carries it. Each person does <b>one job</b> and never needs to know how the others do theirs.</p>
             <p>Networks work the same way. Sending data is split into <b>layers</b>, and each layer wraps the data a little more before it leaves.</p>`,
      key: 'Each layer does one job and hands the result on.',
      scene: () => svg(`${ground(214)}
        ${at(22, 104, doc({ lines: 4, accent: C.coral }), { s: 1.25, d: .1 })}
        ${at(108, 108, boxPkg(), { s: 1.9, d: .45 })}
        ${at(186, 106, boxPkg(), { s: 1.9, d: .8 })}${at(194, 128, `<rect width="34" height="14" rx="3" fill="#fff" stroke="#CBD3F1" stroke-width="1"/><path d="M5 5 h20 M5 9.5 h14" stroke="${C.ink2}" stroke-width="1.6" stroke-linecap="round"/>`, { d: 1 })}
        ${at(268, 118, truck(), { s: 1.05, d: 1.15 })}
        ${flow('M76 140 H 100', { color: C.coral, dur: .8, dots: 1, delay: .4 })}${flow('M162 140 H 180', { color: C.sun, dur: .8, dots: 1, delay: .7 })}${flow('M242 140 H 262', { color: C.mint, dur: .8, dots: 1, delay: 1 })}
        ${pill(47, 80, 'letter', { bg: C.coral, d: .2 })}${pill(133, 80, 'boxed', { bg: '#C98A3E', d: .55 })}${pill(213, 80, 'addressed', { bg: C.ink2, d: .9 })}${pill(309, 80, 'carried', { bg: C.mint, d: 1.25 })}
        ${txt(180, 36, 'each step adds a layer of wrapping', { size: 13, head: true, d: 1.4 })}
      `, { label: 'A letter is boxed, addressed and carried by a van: four people, four jobs' }),
    },
    {
      tag: 'Big idea',
      title: 'Why split it into layers?',
      body: `<p>Each layer only talks to the layer just above it and the one just below it. So you can <b>change one layer without touching the others</b>.</p>
             <p>Move your laptop from Wi-Fi to a cable and your browser doesn’t notice. Only the bottom layer changed.</p>`,
      key: 'Swap one layer, the rest keep working.',
      scene: () => svg(`
        ${at(70, 30, slab(150, 30, C.lilac, 'your browser'), { d: .1 })}
        ${at(70, 74, slab(150, 30, C.coral, 'delivery rules'), { d: .25 })}
        ${at(70, 118, slab(150, 30, '#E9A400', 'addresses'), { d: .4 })}
        ${at(24, 172, slab(110, 34, C.mint, 'Wi-Fi'), { d: .6 })}
        ${at(206, 172, slab(110, 34, C.sky, 'cable'), { d: .8 })}
        ${at(66, 222, wifi(C.mint), { s: .8, d: .7 })}
        ${at(242, 220, `<path d="M0 14 H26 M26 6 h12 v16 h-12z M38 10 h6 M38 18 h6" stroke="${C.ink2}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, { d: .9 })}
        <path d="M154 194 C 166 182, 184 182, 196 194" stroke="${C.ink2}" stroke-width="2.4" fill="none" stroke-linecap="round" class="fadein" style="--d:1s"/><path d="M190 187 l6 7 l-9 2" stroke="${C.ink2}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round" class="fadein" style="--d:1s"/>
        ${pill(170, 236, 'swap the bottom', { bg: C.ink, size: 10, d: 1.1 })}
        ${at(268, 46, nimbus({ mood: 'wink' }), { s: .95, anim: 'float', d: 1.2 })}
      `, { label: 'A stack of layers. The bottom layer can be Wi-Fi or a cable, and the layers above stay the same' }),
    },
    {
      tag: 'Big idea',
      title: 'The OSI model: seven layers',
      body: `<p>The <b>[[OSI model|osi-model]]</b> splits networking into <b>seven layers</b>, from the wires at the bottom (1) to your apps at the top (7).</p>
             <p>It’s mostly used to <b>teach and talk about</b> networks. It describes each layer’s job, not which exact software must do it.</p>`,
      key: 'OSI: 7 layers, numbered from the bottom.',
      scene: () => svg(`
        ${OSI.map(([n, name, c], i) => at(96, 18 + i * 31, slab(150, 25, c, name, { size: 11.5, dy: 6, dx: 10 }), { d: .1 + (6 - i) * .12, anim: 'rise' })
          + at(60, 26 + i * 31, `<circle cx="12" cy="12" r="12" fill="${c}"/>${tx(12, 16.5, n, { size: 12, color: '#fff', weight: 800 })}`, { d: .2 + (6 - i) * .12 })).join('')}
        ${pill(306, 40, 'your apps', { bg: C.lilac, size: 10, d: 1.1 })}<path d="M272 40 H260" stroke="${C.lilac}" stroke-width="2" stroke-linecap="round"/>
        ${pill(306, 226, 'signals', { bg: C.sky, size: 10, d: 1.1 })}<path d="M278 226 H260" stroke="${C.sky}" stroke-width="2" stroke-linecap="round"/>
      `, { label: 'The seven OSI layers stacked: physical at the bottom, then data link, network, transport, session, presentation and application on top' }),
    },
    {
      tag: 'Big idea',
      title: 'TCP/IP: the layers the internet runs on',
      body: `<p>The internet’s own standards describe <b>four layers</b>: application, transport, internet and link. This is the <b>[[TCP/IP model|tcp-ip-model]]</b>.</p>
             <p>It squeezes OSI’s top three into one, and its bottom two into one. Some books split the link layer back into two and count five. Both describe the same thing.</p>`,
      key: 'TCP/IP: 4 layers. OSI: 7. Same job, different slicing.',
      scene: () => {
        const top = 40, r = 26;
        const map = [[0, 3], [3, 1], [4, 1], [5, 2]];
        return svg(`
          ${pill(78, 22, 'OSI · 7', { bg: C.ink2, d: 0 })}${pill(276, 22, 'TCP/IP · 4', { bg: C.ink, d: .2 })}
          ${OSI.map(([n, name, c], i) => at(18, top + i * r, `<rect width="122" height="${r - 4}" rx="6" fill="${c}"/>${tx(10, 15, n, { size: 10.5, color: '#fff', weight: 800, anchor: 'start' })}${tx(24, 15, name, { size: 10.5, color: '#fff', anchor: 'start' })}`, { d: .1 + i * .06, anim: 'rise' })).join('')}
          ${map.map(([s, k], j) => {
            const y0 = top + s * r, y1 = top + (s + k) * r - 4, c = TCPIP[j][1];
            return `<path d="M142 ${y0} C 180 ${y0}, 180 ${y0}, 216 ${y0} V ${y1} C 180 ${y1}, 180 ${y1}, 142 ${y1}z" fill="${c}" fill-opacity=".18" class="fadein" style="--d:${.7 + j * .15}s"/>`
              + at(216, y0, `<rect width="126" height="${y1 - y0}" rx="8" fill="${c}"/>${tx(63, (y1 - y0) / 2 + (k > 1 ? -2 : 4), TCPIP[j][0], { size: 12, color: '#fff', weight: 800 })}${k > 1 ? tx(63, (y1 - y0) / 2 + 13, TCPIP[j][2], { size: 9.5, color: '#fff', weight: 600 }) : ''}`, { d: .8 + j * .15, anim: 'rise' });
          }).join('')}
        `, { label: 'OSI seven layers mapped to TCP/IP four: top three become application, transport stays, network becomes internet, bottom two become link' });
      },
    },
    {
      tag: 'Try it',
      title: 'Wrap it, send it, unwrap it',
      body: `<p>Step through a web request leaving your laptop. Going down, each layer adds its own label in front, called a <b>[[header]]</b>. This wrapping is called <b>[[encapsulation]]</b>.</p>
             <p>At the other end, each layer reads its own header and peels it off.</p>`,
      key: 'Down the stack: add headers. Up the stack: remove them.',
      mount(el) {
        let st = 0;
        const steps = [
          ['Application', 'Your browser writes the request: the data.'],
          ['Transport', 'TCP adds a header with port numbers, so the right app gets it.'],
          ['Internet', 'IP adds a header with the from and to IP addresses.'],
          ['Link', 'Ethernet or Wi-Fi adds the next device’s MAC address, plus a check at the end.'],
          ['Physical', 'The whole frame leaves as signals: electricity, light or radio.'],
          ['Arrived', 'The receiver works back up, each layer removing its own header.'],
        ];
        const rows = [['data', C.lilac], ['TCP', C.coral], ['IP', '#E9A400'], ['MAC', C.mint]];
        const paint = widget(el, {
          view: '0 0 360 222', label: 'A request getting a new header at each layer on the way down',
          controls: `<div class="w-row"><button class="w-pill" data-s="-1">◀ Back</button><button class="w-pill" data-s="1">Next layer ▶</button></div>`,
        }, (sv, ro) => {
          const shown = Math.min(st, 3), done = st === 5;
          let o = '';
          TCPIP.forEach(([name, c], i) => {
            const on = (st === i) || (st >= 4 && i === 3 && st === 4);
            o += `<rect x="10" y="${14 + i * 44}" width="92" height="34" rx="10" fill="${i <= shown || done ? c : '#E7EAF7'}" ${on ? `stroke="${C.ink}" stroke-width="2.5"` : ''}/>${tx(56, 35 + i * 44, name, { size: 11, color: i <= shown || done ? '#fff' : C.muted })}`;
          });
          // Ghost outlines show where each layer's wrapped packet will appear.
          for (let i = shown + 1; i <= 3; i++) {
            const y = 14 + i * 44, x0 = 254 - i * 42, w = 66 + i * 42 + (i === 3 ? 30 : 0);
            o += `<rect x="${x0}" y="${y}" width="${w}" height="34" rx="7" fill="#fff" fill-opacity=".5" stroke="#C3CBEB" stroke-width="1.6" stroke-dasharray="5 4"/>`;
          }
          // Staircase: data column fixed on the right, headers stack to the left.
          for (let i = 0; i <= shown; i++) {
            const y = 14 + i * 44;
            const parts = [];
            for (let k = i; k >= 1; k--) parts.push(rows[k]);
            let x = 254 - i * 42;
            parts.forEach(([l, c]) => { o += `<rect x="${x}" y="${y}" width="40" height="34" rx="7" fill="${c}"/>${tx(x + 20, y + 21, l, { size: 10.5, color: '#fff' })}`; x += 42; });
            o += `<rect x="254" y="${y}" width="66" height="34" rx="7" fill="${C.lilac}"/>${tx(287, y + 21, 'data', { size: 11, color: '#fff' })}`;
            if (i === 3) o += `<rect x="322" y="${y}" width="28" height="34" rx="7" fill="${tone(C.mint, -12)}"/>${tx(336, y + 21, 'chk', { size: 9.5, color: '#fff' })}`;
            if (i < shown) o += `<path d="M287 ${y + 36} V ${y + 42}" stroke="${C.muted}" stroke-width="2" stroke-linecap="round"/>`;
          }
          if (st >= 4) {
            const bits = '0110100111010010110101100101';
            o += `<rect x="112" y="190" width="238" height="26" rx="13" fill="${C.ink}"/>${tx(231, 207.5, bits, { size: 10.5, color: '#9FB2FF' })}`;
          }
          if (done) o += `<g transform="translate(76 186)">${check()}</g>`;
          sv.innerHTML = o;
          const [name, what] = steps[st];
          ro.innerHTML = done ? good(`${name}: ${what}`) : note(`${name}: ${what}`);
          el.querySelector('[data-s="-1"]').disabled = st === 0;
          el.querySelector('[data-s="1"]').textContent = st === 5 ? '↺ Start again' : st === 4 ? 'Receive ▶' : 'Next layer ▶';
        });
        el.onclick = (e) => {
          const b = e.target.closest('[data-s]'); if (!b) return;
          const d = +b.dataset.s;
          st = d > 0 ? (st === 5 ? 0 : st + 1) : Math.max(0, st - 1);
          paint();
        };
      },
    },
    {
      tag: 'Try it',
      title: 'Which layer does it belong to?',
      body: `<p>Sort each thing into its <b>TCP/IP layer</b>. Think about the job it does: an app’s message, delivery between two programs, finding the way across networks, or the hop to the next device.</p>`,
      key: 'Apps on top, then ports, then IP addresses, then the local link.',
      mount: (el) => sortGame(el, {
        prompt: 'Which layer?',
        bins: [{ id: 'a', name: 'Application', sub: 'what the app says' }, { id: 't', name: 'Transport', sub: 'program to program' }, { id: 'i', name: 'Internet', sub: 'across networks' }, { id: 'l', name: 'Link', sub: 'to the next device' }],
        items: [
          ['HTTP, the language of web pages', 'a', 'HTTP is what your browser and the web server say to each other.'],
          ['TCP', 't', 'TCP carries data reliably between two programs.'],
          ['An IP address', 'i', 'IP addresses let packets find their way across many networks.'],
          ['Wi-Fi', 'l', 'Wi-Fi only carries data to the next device, like your router.'],
          ['A port number, like 443', 't', 'Port numbers sit in the TCP or UDP header. They pick the right program.'],
          ['DNS, turning names into addresses', 'a', 'DNS is an application that other apps use.'],
          ['A MAC address', 'l', 'MAC addresses name devices on the same local network.'],
          ['UDP', 't', 'UDP is the other common transport, quicker and with fewer promises.'],
        ],
      }),
    },
    {
      tag: 'Careful',
      title: '“Layer 7” means OSI numbers',
      body: `<p>Engineers mostly use <b>TCP/IP</b>, but they still say <b>OSI numbers</b>. “Layer 7” means the application layer. “Layer 4” means transport. “Layer 3” means IP.</p>
             <p>For example, AWS says its Application Load Balancer works at layer 7: it reads web requests. Real protocols don’t always fit one layer neatly. The models are maps, not laws.</p>`,
      key: 'Layer numbers you hear are OSI numbers.',
      scene: () => svg(`${ground(236)}
        ${OSI.map(([n, , c], i) => at(156, 24 + i * 26, `<rect width="48" height="21" rx="6" fill="${['7', '4', '3'].includes(n) ? c : '#E2E6F6'}"/>${tx(24, 15, `L${n}`, { size: 11, color: ['7', '4', '3'].includes(n) ? '#fff' : C.muted, weight: 800 })}`, { d: .1 + i * .07, anim: 'rise' })).join('')}
        ${at(40, 176, person({ color: C.sky }), { s: 1.05, d: .5 })}${at(296, 168, person({ color: C.coral, hair: '#6B3B1F' }), { s: 1.1, d: .6 })}
        ${card(14, 10, 132, 50, { title: '“layer 7”', lines: ['reads web requests'], d: .8, size: 12.5 })}
        ${card(214, 88, 132, 50, { title: '“layer 4”', lines: ['passes connections'], d: 1, size: 12.5 })}
        ${card(14, 114, 132, 50, { title: '“layer 3”', lines: ['IP and routing'], d: 1.2, size: 12.5 })}
        <path d="M146 35 H156" stroke="${C.lilac}" stroke-width="2.4" stroke-linecap="round" class="fadein" style="--d:.9s"/>
        <path d="M204 113 H214" stroke="${C.coral}" stroke-width="2.4" stroke-linecap="round" class="fadein" style="--d:1.1s"/>
        <path d="M146 139 H156" stroke="#E9A400" stroke-width="2.4" stroke-linecap="round" class="fadein" style="--d:1.3s"/>
      `, { label: 'Two engineers talk about layer 7 and layer 4, pointing at a small OSI stack' }),
    },
    {
      tag: 'Recap',
      title: 'The layer cake',
      body: `<ul><li>Networking is split into <b>layers</b>, each with one job.</li><li><b>OSI</b> has 7 layers and gives us the numbers people say.</li><li><b>TCP/IP</b> has 4 and is what the internet runs on.</li><li>Going down, each layer adds a <b>header</b>. Going up, each removes it.</li></ul>`,
      scene: () => svg(`${ground(236)}
        <ellipse cx="160" cy="220" rx="118" ry="12" fill="#C9D4F5" data-flat=""/>
        ${at(56, 176, slab(196, 36, C.mint, 'Link', { dy: 10, dx: 14 }), { d: .1, anim: 'rise' })}
        ${at(76, 134, slab(156, 34, '#E9A400', 'Internet', { dy: 10, dx: 14 }), { d: .3, anim: 'rise' })}
        ${at(94, 94, slab(120, 32, C.coral, 'Transport', { dy: 10, dx: 14 }), { d: .5, anim: 'rise' })}
        ${at(110, 56, slab(88, 30, C.lilac, 'App', { dy: 10, dx: 14 }), { d: .7, anim: 'rise' })}
        <rect x="158" y="30" width="4" height="28" rx="2" fill="${C.ink2}" class="rise" style="--d:.9s"/><path d="M160 22 c-5 6 -4 10 0 10 c4 0 5 -4 0 -10z" fill="${C.sun}" class="flame" style="--d:1s"/>
        ${at(270, 60, nimbus({ mood: 'wow' }), { s: .95, anim: 'float', d: 1.1 })}
      `, { label: 'Recap: a four-tier cake of link, internet, transport and application layers' }),
    },
  ],
  quiz: [
    { q: 'You unplug the cable and switch to Wi-Fi. Which layer changed?', options: ['Application', 'Transport', 'Link', 'All of them'], answer: 2, why: 'Only the bottom [[layer|tcp-ip-model]] changed. Your browser and TCP carry on as before. That’s the point of layers.' },
    { q: 'Which layer’s header carries the port numbers?', options: ['Transport', 'Internet', 'Link', 'Physical'], answer: 0, why: 'TCP and UDP headers hold the ports, so the data reaches the right program.' },
    { q: 'What happens as data goes down the layers on the sender?', options: ['Each layer deletes the one above', 'Nothing until the cable', 'The data gets shorter', 'Each layer adds its own header'], answer: 3, why: 'That wrapping is [[encapsulation]]. The receiver peels the headers off in reverse.' },
    { q: 'An engineer says “that’s a layer 3 problem”. Where should you look?', options: ['The app’s code', 'IP addresses and routing', 'Port numbers', 'The cable'], answer: 1, why: 'People use [[OSI|osi-model]] numbers. Layer 3 is the network layer, where IP lives.' },
  ],
  recap: 'Networking is built in <b>layers</b>. <b>OSI</b> names 7 and gives us the numbers; <b>TCP/IP</b> uses 4. Each layer adds a <b>header</b> on the way down and removes it on the way up.',
  sources: [
    { label: 'IETF RFC 1122: Requirements for Internet Hosts (section 1.1.3, the four layers)', url: 'https://www.rfc-editor.org/rfc/rfc1122.html' },
    { label: 'AWS: What is the OSI model?', url: 'https://aws.amazon.com/what-is/osi-model/' },
    { label: 'AWS Docs: What is an Application Load Balancer? (layer 7)', url: 'https://docs.aws.amazon.com/elasticloadbalancing/latest/application/introduction.html' },
  ],
};
