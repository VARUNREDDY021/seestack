import { svg, at, C, server, laptop, person, check, cross, flow, pill, txt, nimbus, ground, lock } from '../art.js';
import { envelope, packet, firewall, shield, terminal } from '../art2.js';
import { tx, widget, good, bad, note } from '../kit.js';

// ---- local pieces (flat fills; light.js shades them) ----
/** A door with a number plate above it, ~30 x 46. state: 'shut' | 'open' | 'dark'. */
const door = (n, { c = C.sky, state = 'shut', w = 30, h = 46 } = {}) => {
  const plate = `<rect x="${w / 2 - 15}" y="-17" width="30" height="13" rx="4.5" fill="#fff" stroke="#CBD3F1" stroke-width="1"/><text x="${w / 2}" y="-7.3" text-anchor="middle" font-size="9.5" font-weight="800" fill="${C.ink}" font-family="DM Sans, sans-serif">${n}</text>`;
  if (state === 'open') return `${plate}<rect width="${w}" height="${h}" rx="4" fill="${C.ink2}"/><rect x="3" y="3" width="${w - 6}" height="${h - 3}" rx="2.5" fill="${C.sun}"/><rect x="3" y="3" width="${w - 6}" height="${h - 3}" rx="2.5" fill="#FFF3C4" class="throb"/><path d="M3 3 L12 7 V${h - 1} L3 ${h}z" fill="${c}"/>`;
  return `${plate}<rect width="${w}" height="${h}" rx="4" fill="${C.ink2}"/><rect x="3" y="3" width="${w - 6}" height="${h - 3}" rx="2.5" fill="${state === 'dark' ? '#9AA1C8' : c}"/><rect x="7" y="9" width="${w - 14}" height="12" rx="2" fill="#fff" opacity=".22"/><circle cx="${w - 9}" cy="${h / 2 + 3}" r="2" fill="${C.sun}"/>`;
};

/** Apartment block front, w x h, with lit windows. Doors are placed by the caller. */
const block = (w = 200, h = 160, { color = '#DDE3FA', roof = C.lilac, floors = 2 } = {}) => {
  let win = '';
  for (let r = 0; r < floors; r++) for (let c = 0; c < 5; c++) {
    const x = 16 + c * ((w - 32) / 5) + 4, y = 22 + r * 34, on = (r + c) % 3 === 0;
    win += `<rect x="${x}" y="${y}" width="${(w - 32) / 5 - 8}" height="22" rx="4" fill="${on ? '#FFE7A3' : '#C9D7FF'}"/>`;
  }
  return `<ellipse cx="${w / 2}" cy="${h + 2}" rx="${w * 0.56}" ry="7" fill="#1B1F5B" opacity=".1"/><rect width="${w}" height="${h}" rx="8" fill="${color}"/><rect x="-5" y="-4" width="${w + 10}" height="12" rx="6" fill="${roof}"/>${win}`;
};

const DOORS = [[22, C.lilac], [25, C.coral], [80, C.sky], [443, C.mint]];

export default {
  id: 'net-ports',
  title: 'Ports: doors on a computer',
  steps: [
    {
      tag: 'Story',
      title: 'One building, many flats',
      body: `<p>A letter to a block of flats needs two things: the <b>street address</b> to find the building, and the <b>flat number</b> to find the right door.</p>
             <p>Computers are the same. The <b>[[IP address|ip-address]]</b> finds the computer. A <b>[[port]]</b> number finds the right program inside it: the website, the email, the remote login.</p>`,
      key: 'IP address = the building. Port = the door.',
      scene: () => svg(`${ground()}
        ${at(140, 70, block(204, 162), { anim: 'rise' })}
        ${pill(242, 56, 'IP 203.0.113.10', { bg: C.lilac, size: 11, d: .3 })}
        ${DOORS.map(([n, c], i) => at(156 + i * 48, 186, door(n, { c, state: n === 443 ? 'open' : 'shut' }), { d: .4 + i * .12 })).join('')}
        ${at(18, 150, person({ color: C.coral }), { s: 1.4 })}
        ${at(36, 96, envelope(), { s: 1.3, d: .3 })}${txt(60, 142, 'to door 443', { size: 10.5, color: C.ink2, d: .5 })}
        ${flow('M66 210 C 140 214, 230 220, 306 214', { color: C.mint, dur: 1.4, dots: 1, delay: .8 })}
      `, { label: 'A letter for 203.0.113.10 goes to the building, then to door 443 out of the doors 22, 25, 80 and 443' }),
    },
    {
      tag: 'Big idea',
      title: 'Programs wait behind doors',
      body: `<p>A port is a number from <b>0 to 65,535</b>. A program that offers a service <b>[[listens|listen]]</b> on one: it waits there for visitors.</p>
             <p>Every packet carries the port it is for. When it reaches the computer, the computer hands it to whichever program listens on that number.</p>`,
      key: 'The port number in each packet decides which program gets it.',
      scene: () => {
        const R = [[443, C.mint, 'web site', 60], [22, C.lilac, 'remote login', 126], [25, C.coral, 'email', 192]];
        return svg(`
          <g class="rise"><rect x="150" y="12" width="198" height="238" rx="18" fill="#fff" fill-opacity=".75" stroke="#C9D2F3" stroke-width="1.8"/></g>
          ${txt(249, 30, 'one computer', { size: 10.5, color: C.muted, d: .2 })}
          ${R.map(([n, c, name, y], i) => `
            ${at(176, y, door(n, { c, w: 30, h: 44 }), { d: .3 + i * .15 })}
            ${at(226, y + 4, server({ led: c }), { s: .62, d: .4 + i * .15 })}
            ${txt(260, y + 28, name, { size: 11, anchor: 'start', d: .5 + i * .15 })}
            ${at(12, y + 6, packet({ color: c }), { s: 1.1, d: .2 + i * .15 })}${pill(72, y + 6, `to ${n}`, { bg: c, size: 10, d: .3 + i * .15 })}
            ${flow(`M48 ${y + 22} L 170 ${y + 22}`, { color: c, dur: 1, dots: 1, delay: .7 + i * .25 })}`).join('')}
        `, { label: 'Three packets marked 443, 22 and 25 each go through their own door to the program listening there' });
      },
    },
    {
      tag: 'Fact',
      title: 'Doors everyone knows',
      body: `<p>The <b>IANA</b> (Internet Assigned Numbers Authority) keeps the official list of port numbers. A few are so common you will see them everywhere:</p>
             <ul><li><b>22</b>: SSH, safe remote login</li><li><b>25</b>: SMTP, email between mail servers</li><li><b>53</b>: DNS</li><li><b>80</b>: HTTP, web pages</li><li><b>443</b>: HTTPS, encrypted web pages</li></ul>`,
      key: '80 is the web, 443 the encrypted web.',
      scene: () => {
        const T = [[22, 'SSH', 'remote login', C.lilac], [25, 'SMTP', 'email', C.coral], [53, 'DNS', 'names', C.sun], [80, 'HTTP', 'web', C.sky], [443, 'HTTPS', 'secure web', C.mint]];
        return svg(`
          ${pill(180, 30, 'well-known ports', { bg: C.ink, size: 12 })}
          ${T.map(([n, p, w, c], i) => `<g transform="translate(${16 + i * 67} 58)"><g class="rise" style="--d:${(.15 + i * .12).toFixed(2)}s">
            <rect width="60" height="118" rx="14" fill="${c}"/><rect x="5" y="5" width="50" height="78" rx="10" fill="#fff" opacity=".2"/>
            <circle cx="49" cy="58" r="3" fill="#fff"/>
            <text x="30" y="44" text-anchor="middle" font-size="${n > 99 ? 19 : 22}" font-weight="800" fill="#fff" font-family="Bricolage Grotesque, sans-serif">${n}</text>
            <text x="30" y="106" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" font-family="DM Sans, sans-serif">${p}</text></g></g>
            ${txt(46 + i * 67, 198, w, { size: 10.5, color: C.ink2, d: .5 + i * .12 })}`).join('')}
          ${at(160, 214, lock(), { s: .8, d: 1.1 })}${txt(186, 232, 'only 443 is encrypted here', { size: 10, anchor: 'start', color: C.muted, d: 1.2 })}
        `, { label: 'Five well-known ports as doors: 22 SSH, 25 SMTP, 53 DNS, 80 HTTP and 443 HTTPS' });
      },
    },
    {
      tag: 'Big idea',
      title: 'Your end has a door too',
      body: `<p>When your browser connects to a website, the server’s door is <b>443</b>. Your own device picks a free <b>[[temporary port|ephemeral-port]]</b> for its end of the line.</p>
             <p>Two tabs get two different temporary ports. So when the replies come back, each one reaches the right tab and nothing gets mixed up.</p>`,
      key: 'A connection = your address and port + the server’s address and port.',
      scene: () => svg(`
        <g class="rise"><rect x="12" y="36" width="138" height="186" rx="16" fill="#fff" fill-opacity=".8" stroke="#C9D2F3" stroke-width="1.8"/></g>
        ${txt(81, 58, 'your laptop', { size: 10.5, color: C.muted, d: .2 })}
        ${[['tab 1', '50312', C.sky, 84], ['tab 2', '50313', C.coral, 154]].map(([t, n, c, y], i) => `
          <g transform="translate(24 ${y})"><g class="pop" style="--d:${(.3 + i * .2).toFixed(1)}s"><rect width="62" height="44" rx="9" fill="${c}"/><rect x="6" y="7" width="50" height="6" rx="3" fill="#fff" opacity=".55"/><rect x="6" y="18" width="34" height="5" rx="2.5" fill="#fff" opacity=".4"/>${tx(31, 37, t, { size: 10.5, color: '#fff' })}</g></g>
          ${pill(118, y + 22, n, { bg: C.ink, size: 10.5, d: .5 + i * .2 })}
          ${flow(`M146 ${y + 14} C 200 ${y + 14}, 220 ${104 + i * 28}, 270 ${104 + i * 28}`, { color: c, dur: 1.2, dots: 1, delay: .8 + i * .3 })}
          ${flow(`M270 ${116 + i * 28} C 220 ${116 + i * 28}, 200 ${y + 30}, 146 ${y + 30}`, { color: c, dur: 1.2, dots: 1, delay: 1.4 + i * .3 })}`).join('')}
        ${at(276, 96, server({ led: C.mint }), { s: 1.05 })}${pill(298, 82, '443', { bg: C.mint, size: 11, d: .4 })}
        ${txt(81, 244, 'temporary ports', { size: 10.5, color: C.ink2, d: 1 })}${txt(299, 186, 'web server', { size: 10.5, color: C.ink2, d: .6 })}
      `, { label: 'Two browser tabs use temporary ports 50312 and 50313 to talk to the same server port 443, and each reply returns to its own tab' }),
    },
    {
      tag: 'Try it',
      title: 'Knock on a door',
      body: `<p>This server runs a website (ports <b>80</b> and <b>443</b>) and remote login (port <b>22</b>). Nothing else.</p>
             <p>Knock on different doors. Then switch the [[firewall]] on: it only lets web traffic through.</p>`,
      key: 'A door only answers if a program listens there and nothing blocks the way.',
      mount(el) {
        let p = 443, fw = false;
        const LISTEN = { 22: 'remote login (SSH)', 80: 'the website (HTTP)', 443: 'the website (HTTPS)' };
        const ALLOW = [80, 443];
        const P = [22, 25, 80, 443, 3306];
        const paint = widget(el, {
          view: '0 0 360 214', label: 'Choose a port to knock on, with the firewall on or off',
          controls: `<div class="w-row">${P.map((n) => `<button class="w-pill" data-p="${n}">${n}</button>`).join('')}</div><div class="w-row"><button class="w-pill" data-fw>Firewall: off</button></div>`,
        }, (sv, ro) => {
          const blocked = fw && !ALLOW.includes(p), listens = !!LISTEN[p];
          const ok = !blocked && listens;
          const i = P.indexOf(p), dx = 152 + i * 40;
          sv.innerHTML = `
            <g transform="translate(140 22)">${block(210, 170, { floors: 2 })}</g>
            ${P.map((n, k) => `<g transform="translate(${152 + k * 40} 146)">${door(n, { c: [C.lilac, C.coral, C.sky, C.mint, C.sun][k], state: n === p && ok ? 'open' : LISTEN[n] ? 'shut' : 'dark', w: 28, h: 44 })}</g>`).join('')}
            ${fw ? `<g transform="translate(96 132) scale(.62 1.3)">${firewall()}</g>${tx(118, 128, 'firewall', { size: 10.5, color: '#B5321E' })}` : ''}
            <g transform="translate(10 136) scale(.82)">${laptop()}</g>
            ${flow(blocked ? 'M74 168 L 92 168' : `M74 168 C 110 168, ${dx - 20} 200, ${dx + 14} 192`, { color: ok ? C.mint : C.coral, dur: .9, dots: 1 })}
            ${blocked ? `<g transform="translate(84 150)">${cross()}</g>` : ok ? `<g transform="translate(${dx + 3} 98)">${check()}</g>` : `<g transform="translate(${dx + 3} 98)">${cross()}</g>`}
            ${tx(40, 206, 'you', { size: 10.5, color: C.ink2 })}${tx(245, 208, 'grey door = nobody listening', { size: 10.5, color: C.muted })}`;
          ro.innerHTML = blocked ? bad(`Port ${p}: the firewall blocks it before it reaches the door`)
            : listens ? good(`Port ${p}: ${LISTEN[p]} answers`)
            : bad(`Port ${p}: nobody is listening, so the connection is refused`);
          el.querySelectorAll('[data-p]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.p === p)));
          const f = el.querySelector('[data-fw]'); f.setAttribute('aria-pressed', String(fw)); f.textContent = `Firewall: ${fw ? 'on' : 'off'}`;
        });
        el.onclick = (e) => {
          const b = e.target.closest('[data-p]'); if (b) { p = +b.dataset.p; paint(); return; }
          if (e.target.closest('[data-fw]')) { fw = !fw; paint(); }
        };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Fact',
      title: 'Three ranges of numbers',
      body: `<p>Port numbers are 16 bits, so there are <b>65,536</b> of them (0 to 65,535). IANA splits them into three ranges:</p>
             <ul><li><b>0 to 1023</b>: <b>[[well-known|well-known-port]]</b> (system) ports for common services.</li><li><b>1024 to 49151</b>: registered (user) ports for other apps, like 5432 for the PostgreSQL database.</li><li><b>49152 to 65535</b>: dynamic ports. Never assigned to a service; free for temporary use.</li></ul>`,
      key: 'Low numbers are famous services. High numbers are temporary.',
      scene: () => {
        const R = [['0 – 1023', 'well-known', 'e.g. 443', C.coral, 96, 'common services'], ['1024 – 49151', 'registered', 'e.g. 5432', C.sky, 120, 'other apps'], ['49152 – 65535', 'dynamic', 'e.g. 50312', C.mint, 104, 'temporary use']];
        let x = 20;
        const segs = R.map(([r, n, e, c, w, sub], i) => { const s = `<g class="rise" style="--d:${(.2 + i * .2).toFixed(1)}s"><rect x="${x}" y="112" width="${w - 4}" height="44" rx="11" fill="${c}"/>${tx(x + (w - 4) / 2, 139, n, { size: 11.5, color: '#fff', weight: 800 })}
          ${tx(x + (w - 4) / 2, 98, r, { size: 10.5, color: C.ink2 })}${tx(x + (w - 4) / 2, 176, sub, { size: 10.5, color: C.muted })}</g>${pill(x + (w - 4) / 2, 206, e, { bg: c, size: 10.5, d: .7 + i * .2 })}`; x += w; return s; }).join('');
        return svg(`<g transform="translate(0 14)">
          <text x="180" y="52" text-anchor="middle" font-size="30" font-weight="800" fill="${C.ink}" font-family="Bricolage Grotesque, sans-serif" class="pop">65,536</text>
          ${txt(180, 72, 'port numbers on every computer', { size: 11, color: C.muted, d: .1 })}
          ${segs}
          ${txt(180, 236, 'bar not to scale', { size: 9.5, color: C.muted, d: .9 })}</g>
        `, { label: 'The 65,536 port numbers split into well-known 0 to 1023, registered 1024 to 49151 and dynamic 49152 to 65535' });
      },
    },
    {
      tag: 'Careful',
      title: 'Every open door is a way in',
      body: `<p>Any program listening on a port can be reached by strangers, if nothing blocks them. So <b>close doors you don’t use</b> and let a firewall guard the rest.</p>
             <p>A port number is only a habit, not a lock: anyone can run anything on 443. On Linux, <code>ss -tln</code> lists the TCP ports your computer is listening on.</p>`,
      key: 'Fewer open ports, fewer ways in.',
      scene: () => svg(`
        ${at(10, 14, terminal(['$ ss -tln', ['State  Recv-Q Send-Q Local Address:Port Peer Address:Port', '#A9B2E6'], ['LISTEN 0      128          0.0.0.0:22        0.0.0.0:*', '#FFB4A8'], ['LISTEN 0      511          0.0.0.0:443       0.0.0.0:*', '#8CF0CF']].map((l) => (Array.isArray(l) ? [l[0].replace(/ (?= )/g, '\u00a0'), l[1]] : l)), { w: 340, h: 100, size: 9.5, cursor: false }), { anim: 'rise' })}
        ${txt(84, 240, 'firewall on', { size: 10.5, color: '#0B7A60', d: .8 })}
        ${at(24, 168, firewall(), { s: 1.2, d: .4 })}
        ${at(150, 172, door(443, { c: C.mint, state: 'open' }), { d: .7 })}${at(184, 148, check(), { s: .8, d: 1 })}
        ${at(210, 172, door(22, { c: C.lilac }), { d: .8 })}${at(244, 148, cross(), { s: .8, d: 1.1 })}
        ${at(270, 172, door(3306, { c: '#9AA1C8', state: 'dark' }), { d: .9 })}${txt(285, 236, 'closed', { size: 10.5, color: C.muted, d: 1.2 })}
        ${txt(165, 236, 'open', { size: 10.5, color: '#0B7A60', d: 1.1 })}${txt(225, 236, 'blocked', { size: 10.5, color: '#B5321E', d: 1.2 })}
      `, { label: 'ss -tln lists TCP ports 22 and 443 listening; the firewall lets 443 in, blocks 22, and 3306 is closed' }),
    },
    {
      tag: 'Recap',
      title: 'Address, then door',
      body: `<ul><li>The <b>IP address</b> finds the computer. The <b>port</b> finds the program.</li><li>Ports run from 0 to 65,535. <b>80</b> is HTTP, <b>443</b> is HTTPS, <b>22</b> is SSH, <b>53</b> is DNS.</li><li>Your side uses a <b>temporary port</b>.</li><li>Close what you don’t use.</li></ul>`,
      scene: () => svg(`${ground()}
        <g class="pop"><rect x="34" y="40" width="292" height="54" rx="18" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/></g>
        <text x="180" y="76" text-anchor="middle" font-size="21" font-weight="800" font-family="ui-monospace, Menlo, monospace" class="fadein" style="--d:.2s"><tspan fill="${C.lilac}">203.0.113.10</tspan><tspan fill="${C.ink}">:</tspan><tspan fill="${C.mint}">443</tspan></text>
        ${txt(118, 114, 'which computer', { size: 10.5, color: C.lilac, d: .5 })}${txt(296, 114, 'which door', { size: 10.5, color: '#0B7A60', d: .6 })}
        ${at(60, 150, server({ led: C.lilac }), { s: 1.1, d: .5 })}
        ${flow('M116 186 L 220 186', { color: C.mint, dur: 1, dots: 2, delay: .8 })}
        ${at(232, 160, door(443, { c: C.mint, state: 'open' }), { s: 1.05, d: .9 })}
        ${at(290, 130, nimbus({ mood: 'wink' }), { s: .8, anim: 'float', d: 1 })}
      `, { label: 'Recap: 203.0.113.10:443 means the computer at that IP address and the door numbered 443' }),
    },
  ],
  quiz: [
    { q: 'A server runs a website and email at the same IP address. How does a packet reach the website, not the email?', options: ['By its destination port number', 'By its colour', 'By its size', 'It goes to both'], answer: 0, why: 'The IP address finds the computer; the [[port]] number picks the program listening there.' },
    { q: 'You type https://example.com with no port. Which port does the browser use?', options: ['22', '53', '80', '443'], answer: 3, why: 'HTTPS uses port 443 unless the address says otherwise. Plain HTTP uses 80.' },
    { q: 'You knock on port 25 of a server where no program listens on 25. What happens?', options: ['Your packet waits forever in the door', 'The connection is refused', 'The server restarts', 'The website opens'], answer: 1, why: 'No program is [[listening|listen]], so the computer turns the connection away.' },
    { q: 'Why does your laptop use a different temporary port for each browser tab?', options: ['To look busy', 'Ports wear out', 'So each reply returns to the right tab', 'The server asks for odd numbers'], answer: 2, why: 'Each connection is your address and [[temporary port|ephemeral-port]] plus the server’s address and port, so replies can’t get mixed up.' },
  ],
  recap: 'The <b>IP address</b> finds the computer; the <b>port</b> finds the program. Web pages use <b>80</b> and <b>443</b>, your side uses a <b>temporary port</b>, and every open port should be one you need.',
  sources: [
    { label: 'IANA: Service Name and Transport Protocol Port Number Registry', url: 'https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml' },
    { label: 'RFC 6335: IANA procedures for port numbers (the three ranges)', url: 'https://www.rfc-editor.org/rfc/rfc6335.html' },
    { label: 'RFC 9293: TCP (a connection is a pair of sockets)', url: 'https://www.rfc-editor.org/rfc/rfc9293.html' },
    { label: 'RFC 9110: HTTP Semantics (default ports 80 and 443)', url: 'https://www.rfc-editor.org/rfc/rfc9110.html' },
    { label: 'man7.org: ss(8), list sockets on Linux', url: 'https://man7.org/linux/man-pages/man8/ss.8.html' },
  ],
};
