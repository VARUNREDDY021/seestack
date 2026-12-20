import { svg, at, C, person, laptop, phone, db, lock, crowd, nimbus, check, cross, flow, pill, txt, bubble, ground, globe } from '../art.js';
import { container, port, folder, doc } from '../art2.js';
import { tone } from '../light.js';
import { tx, area, widget, good, bad, note, pills, press } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const mono = (x, y, s, { size = 10, color = C.ink, anchor = 'start', weight = 700 } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${color}" ${MONO} xml:space="preserve">${esc(s)}</text>`;

/** A command line in a dark pill, with coloured parts: [[text, colour], ...]. */
const cmd = (parts, { size = 12 } = {}) => {
  const cw = size * 0.6;
  const w = parts.reduce((n, [s]) => n + s.length, 0) * cw + 28;
  let x = 14, o = '';
  for (const [s, c] of parts) { o += mono(x, 23, s, { size, color: c || '#DCE2FF' }); x += s.length * cw; }
  return { w, svg: `<rect width="${w}" height="36" rx="12" fill="${C.ink}"/>${o}` };
};

/** Hotel for the story, ~150 x 150. */
const hotel = () => {
  let win = '';
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
    const hi = r === 1 && c === 2;
    win += `<rect x="${16 + c * 30}" y="${34 + r * 30}" width="20" height="20" rx="4" fill="${hi ? C.sun : '#CFDBFF'}"/>`;
  }
  return `<rect x="0" y="16" width="150" height="134" rx="10" fill="${C.lilac}"/><rect x="-6" y="8" width="162" height="16" rx="6" fill="${tone(C.lilac, -16)}"/>
    ${win}<rect x="55" y="118" width="40" height="32" rx="6" fill="${C.steel}"/><rect x="60" y="123" width="30" height="27" rx="4" fill="#FFE3A3"/>`;
};

/** Locker with a small door, ~50 x 70. */
const locker = (color = C.mint) => `<rect width="50" height="70" rx="7" fill="${color}"/><rect x="6" y="6" width="38" height="58" rx="5" fill="${tone(color, 10)}"/>
  ${[0, 1, 2].map((i) => `<path d="M14 ${16 + i * 5} h22" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/>`).join('')}<circle cx="38" cy="38" r="3.5" fill="#fff"/>`;

// Try it: port publishing choices.
const PORTS = {
  none: { label: 'none', host: null, to: null },
  ok: { label: '8080:80', host: '8080', to: '80', ip: 'all' },
  flip: { label: '80:8080', host: '80', to: '8080', ip: 'all' },
  local: { label: '127.0.0.1:8080:80', host: '8080', to: '80', ip: 'local' },
};

export default {
  id: 'ct-ports-volumes',
  title: 'Ports and volumes',
  steps: [
    {
      tag: 'Story',
      title: 'A hotel with a front desk and lockers',
      body: `<p>Guests at a hotel don’t walk straight into a room. They come in through a numbered front door, and the desk sends them to the right room.</p>
             <p>And when a guest checks out, the room is cleaned and emptied. Anything worth keeping goes in a <b>locker</b> that stays. Containers work the same way: <b>ports</b> let visitors in, and <b>volumes</b> keep data safe.</p>`,
      key: 'Ports are the front door; volumes are the lockers.',
      scene: () => svg(`${ground(228)}
        ${at(104, 60, hotel(), { d: .1, anim: 'rise' })}
        ${pill(179, 52, 'container hotel', { bg: C.ink, size: 10.5, d: .3 })}
        ${at(22, 160, person({ color: C.coral, hair: '#3B2A1E' }), { s: 1.3, d: .4 })}
        ${bubble(14, 90, ['door 8080,', 'please'], { w: 90, d: .7 })}
        ${flow('M66 196 C 110 200, 140 196, 168 192', { color: C.sky, dur: 1.2, dots: 2, delay: .9 })}
        ${pill(179, 228 - 8, 'desk: 8080 → room 80', { bg: C.sky, size: 10, d: 1 })}
        ${at(198, 126, `<rect width="46" height="18" rx="9" fill="${C.ink}"/>${tx(23, 13, 'room 80', { size: 9.5, color: '#fff' })}`, { d: 1.1 })}
        ${at(290, 132, locker(), { d: .6, anim: 'rise' })}${pill(315, 118, 'locker', { bg: C.mint, size: 10, d: .8 })}
        ${at(300, 150, doc({ accent: C.mint, lines: 3 }), { s: .6, d: 1.2 })}
      `, { label: 'A guest asks for door 8080 at a hotel; the desk sends them to room 80; a locker beside the hotel keeps belongings safe' }),
    },
    {
      tag: 'Big idea',
      title: 'Publishing a port: -p host:container',
      body: `<p>A container has its own little network. From outside your computer, it can’t be reached until you <b>publish</b> a <b>[[port]]</b>.</p>
             <p><code>docker run -p 8080:80 nginx</code> connects port <b>8080 on your computer</b> (the <b>[[host|docker-host]]</b>) to port <b>80 inside the container</b>. Host first, container second.</p>`,
      key: '-p HOST:CONTAINER, so -p 8080:80 sends 8080 to 80.',
      scene: () => {
        const c = cmd([['docker run -p ', null], ['8080', '#8FB0FF'], [':', '#fff'], ['80', '#5BE3B5'], [' nginx', null]]);
        return svg(`
          ${area(116, 22, 232, 166, 'your computer (the host)', { color: C.sky, fill: C.sky2, fo: .6, d: 0 })}
          ${at(14, 96, laptop(), { s: .8, d: .2 })}${txt(44, 152, 'browser', { size: 10.5, color: C.muted, d: .3 })}
          ${at(18, 62, `<rect width="96" height="22" rx="11" fill="#fff" stroke="#D5DCF7"/>${mono(48, 15, 'localhost:8080', { size: 9.5, anchor: 'middle' })}`, { d: .4 })}
          ${at(102, 94, port('8080', { color: C.sky }), { s: 1.3, d: .5 })}
          ${area(184, 64, 150, 108, 'container', { color: C.mint, fill: '#fff', fo: .85, dash: false, d: .6, size: 10 })}
          ${at(194, 102, port('80', { color: C.mint }), { s: 1.3, d: .8 })}
          ${at(246, 100, container({ color: C.mint, w: 76, label: 'nginx' }), { d: .9 })}
          ${flow('M76 118 H 102', { color: C.sky, dur: .9, dots: 1, delay: 1 })}
          ${flow('M138 114 C 160 114, 170 122, 194 122', { color: C.mint, dur: 1.1, dots: 2, delay: 1.1 })}
          ${at(180 - c.w / 2, 206, c.svg, { d: 1.3, anim: 'rise' })}
        `, { label: 'A browser opens localhost:8080; port 8080 on the host forwards to port 80 inside an nginx container; the command is docker run -p 8080:80 nginx' });
      },
    },
    {
      tag: 'Try it',
      title: 'Open the door',
      body: `<p>An app in a container listens on port <b>80</b>. A visitor types <code>localhost:8080</code> (or this computer’s address, from another computer). Pick what comes after <code>-p</code>, and a visitor. Does the page load?</p>`,
      key: 'Host port first, container port second, and 127.0.0.1 keeps it on this computer.',
      mount(el) {
        let p = 'none', who = 'me';
        const paint = widget(el, {
          view: '0 0 360 200', label: 'A visitor tries to reach an app on port 80 inside a container, through the port you publish',
          controls: `${pills(Object.entries(PORTS).map(([k, v]) => [k, v.label]), p, 'data-p')}${pills([['me', 'This computer'], ['other', 'Another computer']], who, 'data-w')}`,
        }, (sv, ro) => {
          const P = PORTS[p], other = who === 'other';
          const reachHost = P.host === '8080' && !(other && P.ip === 'local');
          const reachApp = reachHost && P.to === '80';
          let o = `<rect x="${other ? 104 : 10}" y="10" width="${other ? 246 : 340}" height="180" rx="16" fill="${C.sky2}" stroke="${C.sky}" stroke-width="2" stroke-dasharray="6 5"/>
            ${tx(other ? 116 : 22, 28, 'this computer (host)', { size: 10.5, anchor: 'start', color: C.sky, weight: 800 })}
            <rect x="206" y="44" width="132" height="132" rx="14" fill="#fff" stroke="${C.mint}" stroke-width="2"/>${tx(218, 62, 'container', { size: 10.5, anchor: 'start', color: '#0B7A60', weight: 800 })}
            <g transform="translate(250 88) scale(1.12)">${container({ color: C.mint, w: 76, label: 'app' })}</g>${tx(290, 140, 'listens on 80', { size: 10.5, color: C.ink2 })}`;
          o += other ? `<g transform="translate(26 84)">${phone()}</g>${tx(42, 160, 'another', { size: 10.5, color: C.muted })}${tx(42, 174, 'computer', { size: 10.5, color: C.muted })}`
            : `<g transform="translate(24 96) scale(.7)">${laptop()}</g>${tx(50, 150, 'browser', { size: 10.5, color: C.muted })}`;
          // host port
          const hx = 150, hy = 100;
          if (P.host) o += `<g transform="translate(${hx - 2} ${hy - 4}) scale(1.4)">${port(P.host, { color: P.host === '8080' ? C.sky : C.coral })}</g>${P.ip === 'local' ? `<g transform="translate(${hx + 4} ${hy - 30})">${lock(C.ink)}</g>${tx(hx + 16, hy + 56, '127.0.0.1 only', { size: 10.5, color: C.ink2 })}` : ''}`;
          else o += `<rect x="${hx}" y="${hy}" width="31" height="36" rx="7" fill="none" stroke="#9AA3D6" stroke-width="2" stroke-dasharray="4 4"/>${tx(hx + 16, hy + 56, 'no port open', { size: 10.5, color: C.muted })}`;
          if (P.to) o += `<rect x="214" y="${hy + 6}" width="36" height="22" rx="7" fill="${P.to === '80' ? C.mint : C.coral}"/>${tx(232, hy + 21, P.to, { size: 10.5, color: '#fff', weight: 800 })}`;
          // path from visitor
          const sx = other ? 62 : 84;
          const okC = C.mint, noC = C.coral;
          o += `<path d="M${sx} 118 H ${hx - 4}" stroke="${reachHost ? okC : noC}" stroke-width="3" stroke-linecap="round" ${reachHost ? '' : 'stroke-dasharray="5 5"'}/>`;
          if (!reachHost) o += `<g transform="translate(${hx - 30} 107)">${cross()}</g>`;
          else {
            o += `<path d="M${hx + 38} 118 H 212" stroke="${reachApp ? okC : noC}" stroke-width="3" stroke-linecap="round"/>`;
            o += reachApp ? `<g transform="translate(318 150)">${check()}</g>` : `<g transform="translate(252 106)">${cross()}</g>`;
          }
          sv.innerHTML = o;
          if (p === 'none') ro.innerHTML = bad('No port published: port 8080 on this computer leads nowhere');
          else if (p === 'flip') ro.innerHTML = bad('Reversed! Host port 80 goes to container port 8080, where nothing listens') + note('and localhost:8080 has no door');
          else if (p === 'local' && other) ro.innerHTML = bad('Bound to 127.0.0.1: only this computer can use it');
          else ro.innerHTML = good('The page loads: 8080 on the host goes to 80 in the container') + (p === 'ok' && !other ? note('Other computers can reach it too') : '');
          press(el, p, 'data-p'); press(el, who, 'data-w');
        });
        el.onclick = (e) => {
          const a = e.target.closest('[data-p]'), b = e.target.closest('[data-w]');
          if (a) { p = a.dataset.p; paint(); }
          if (b) { who = b.dataset.w; paint(); }
        };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Careful',
      title: 'A published port is open to everyone',
      body: `<p>By default, <code>-p 8080:80</code> opens the port on <b>every network address</b> of your computer. Other computers that can reach yours can reach the container too. Docker’s docs call this “insecure by default”.</p>
             <p>To keep it to your own computer, add the local address: <code>-p 127.0.0.1:8080:80</code>.</p>`,
      key: 'Add 127.0.0.1 when only you should reach it.',
      scene: () => svg(`
        ${[0, 1].map((i) => `<g class="rise" style="--d:${.1 + i * .3}s"><rect x="${12 + i * 172}" y="16" width="164" height="228" rx="18" fill="#fff" fill-opacity=".78" stroke="${i ? C.mint : C.coral}" stroke-width="2"/></g>`).join('')}
        ${pill(94, 38, '-p 8080:80', { bg: C.coral, size: 11, d: .3 })}${pill(266, 38, '-p 127.0.0.1:8080:80', { bg: C.mint, size: 10.5, d: .6 })}
        ${at(56, 100, container({ color: C.sky, w: 76, label: 'app' }), { d: .4 })}${at(77, 136, port('8080', { color: C.coral }), { s: 1.3, d: .5 })}
        ${at(26, 196, crowd(5), { s: .9, d: .7 })}${at(120, 190, globe(16), { d: .8 })}
        ${flow('M60 194 C 70 180, 80 176, 92 172', { color: C.coral, dur: 1.1, dots: 1, delay: .9 })}
        ${flow('M128 190 C 118 182, 110 176, 100 172', { color: C.coral, dur: 1.1, dots: 1, delay: 1.1 })}
        ${txt(94, 76, 'anyone who can reach you', { size: 10, color: '#B5321E', d: 1 })}
        ${at(228, 100, container({ color: C.sky, w: 76, label: 'app' }), { d: .7 })}${at(249, 136, port('8080', { color: C.mint }), { s: 1.3, d: .8 })}
        ${at(254, 64, lock(C.ink), { d: 1.1 })}
        ${at(206, 192, laptop(), { s: .5, d: .9 })}${txt(226, 236, 'you', { size: 10, color: C.muted, d: 1 })}
        ${flow('M246 196 C 252 184, 258 178, 262 172', { color: C.mint, dur: 1.1, dots: 1, delay: 1.2 })}
        ${at(296, 190, globe(14), { d: 1 })}${at(318, 198, cross(), { s: .8, d: 1.3 })}
      `, { label: 'Left: a port published on all addresses is reached by a crowd and the internet. Right: a port bound to 127.0.0.1 is reached only by your own laptop' }),
    },
    {
      tag: 'Big idea',
      title: 'Why a database needs a locker',
      body: `<p>You saw this in the images lesson: what a container writes lives in its own writable layer, and <code>docker rm</code> throws it away, like a hotel room cleaned at checkout.</p>
             <p>For a web server that’s fine. For a shop’s orders it isn’t: the data must outlive any one container. That’s what volumes are for.</p>`,
      key: 'Remove the container, lose what it wrote inside.',
      scene: () => {
        const frame = (x, d, body, title) => `<g class="rise" style="--d:${d}s"><rect x="${x}" y="40" width="104" height="146" rx="16" fill="#fff" fill-opacity=".78" stroke="#D5DCF7" stroke-width="1.8"/></g>${pill(x + 52, 40, title, { bg: C.ink, size: 10, d: d + .1 })}${body}`;
        return svg(`
          ${txt(180, 19, 'one container’s life', { size: 12, head: true })}
          ${frame(10, .1, `${at(24, 110, container({ color: C.sky, w: 76 }), { d: .3 })}${at(46, 70, doc({ accent: C.coral, lines: 3 }), { s: .75, d: .5 })}${txt(62, 166, 'writes orders', { size: 10.5, color: C.ink2, d: .5 })}`, 'running')}
          ${frame(128, .5, `<rect x="142" y="110" width="76" height="34" rx="4" fill="none" stroke="#B8C2EA" stroke-width="2" stroke-dasharray="5 4" class="fadein" style="--d:.7s"/>${at(166, 70, doc({ accent: '#C6CDEA', lines: 3, color: '#F1F3FB' }), { s: .75, d: .7 })}${at(170, 86, cross(), { s: .9, d: 1 })}${txt(180, 166, 'data gone', { size: 10.5, color: '#B5321E', d: 1 })}`, 'docker rm')}
          ${frame(246, .9, `${at(260, 110, container({ color: C.sky, w: 76 }), { d: 1.1 })}${txt(298, 166, 'starts empty', { size: 10.5, color: C.ink2, d: 1.2 })}`, 'new one')}
          ${flow('M116 126 H 136', { color: C.coral, dur: .9, dots: 1, delay: .8 })}${flow('M234 126 H 254', { color: C.sky, dur: .9, dots: 1, delay: 1.1 })}
          ${at(146, 198, nimbus({ mood: 'worried' }), { s: .75, d: 1.3 })}
        `, { label: 'A running container writes an orders file; after docker rm the container and its file are gone; a new container starts empty' });
      },
    },
    {
      tag: 'Big idea',
      title: 'Volumes keep data safe',
      body: `<p>A <b>[[volume]]</b> is storage that Docker creates and manages <b>outside</b> any container. Its data stays when the container is removed.</p>
             <p><code>docker run -v shop-data:/data shop</code> puts the volume <code>shop-data</code> at the folder <code>/data</code> inside. If the volume doesn’t exist yet, Docker creates it. A new container can use the same volume and find everything still there.</p>`,
      key: 'Write important data to a volume, not inside the container.',
      scene: () => {
        const c = cmd([['docker run -v ', null], ['shop-data', '#C7B6FF'], [':', '#fff'], ['/data', '#5BE3B5'], [' shop', null]], { size: 11.5 });
        return svg(`
          ${at(24, 54, `<rect width="88" height="40" rx="4" fill="none" stroke="#B8C2EA" stroke-width="2" stroke-dasharray="5 4"/>${tx(44, 25, 'old, removed', { size: 9.5, color: C.muted })}`, { d: .1 })}
          ${at(248, 54, container({ color: C.sky, w: 88, label: 'new' }), { d: .5 })}
          ${at(150, 120, db(C.lilac), { s: 2, d: .3 })}${pill(180, 200, 'volume: shop-data', { bg: C.lilac, size: 11, d: .4 })}
          ${flow('M68 100 C 80 140, 120 150, 146 150', { color: C.lilac, dur: 1.4, dots: 1, delay: .6 })}
          ${flow('M292 94 C 280 140, 240 150, 214 150', { color: C.mint, dur: 1.4, dots: 2, delay: .9 })}
          ${at(220, 104, check(), { d: 1.2 })}${txt(292, 122, 'data still there', { size: 10.5, color: '#0B7A60', d: 1.2 })}
          ${at(180 - c.w / 2, 216, c.svg, { d: 1.3, anim: 'rise' })}
        `, { label: 'A removed container and a new container both connect to the shop-data volume, which keeps the data; command docker run -v shop-data:/data shop' });
      },
    },
    {
      tag: 'Fact',
      title: 'Bind mounts: share a folder you choose',
      body: `<p>A <b>[[bind mount|bind-mount]]</b> puts a folder from your own computer inside the container: <code>docker run -v "$(pwd)":/app …</code> shows the current folder at <code>/app</code>.</p>
             <p>Both sides can change the same files, which is handy for editing code while you develop. Volumes are managed by Docker and are usually easier to back up and share between containers.</p>`,
      key: 'Volume: Docker manages it. Bind mount: a folder you pick.',
      scene: () => svg(`
        ${[0, 1].map((i) => `<g class="rise" style="--d:${.1 + i * .3}s"><rect x="${12 + i * 172}" y="16" width="164" height="228" rx="18" fill="#fff" fill-opacity=".8" stroke="#D5DCF7" stroke-width="1.8"/>
          <path d="M${12 + i * 172} 34 a18 18 0 0 1 18 -18 h128 a18 18 0 0 1 18 18 v14 h-164z" fill="${i ? C.sun : C.lilac}"/></g>`).join('')}
        ${txt(94, 41, 'volume', { size: 13, color: '#fff', d: .2 })}${txt(266, 41, 'bind mount', { size: 13, color: C.ink, d: .5 })}
        ${at(76, 66, db(C.lilac), { s: 1.4, d: .3 })}${at(52, 126, container({ color: C.sky, w: 84 }), { d: .4 })}
        ${flow('M94 112 V 124', { color: C.lilac, dur: .8, dots: 1, delay: .6 })}
        ${['Docker manages it', 'kept when removed', 'good for app data'].map((l, k) => txt(94, 186 + k * 18, l, { size: 10.5, color: C.ink2, d: .6 + k * .1 })).join('')}
        ${at(198, 72, laptop(), { s: .62, d: .6 })}${at(252, 70, folder({ color: C.sun, label: 'src' }), { s: 1.1, d: .7 })}
        ${at(224, 126, container({ color: C.sky, w: 84 }), { d: .8 })}
        ${flow('M278 112 V 124', { color: C.sun, dur: .8, dots: 1, delay: 1 })}
        ${['a folder you choose', 'both sides edit it', 'handy while coding'].map((l, k) => txt(266, 186 + k * 18, l, { size: 10.5, color: C.ink2, d: 1 + k * .1 })).join('')}
      `, { label: 'Comparison: a volume managed by Docker for app data, and a bind mount sharing a folder from your laptop for code' }),
    },
    {
      tag: 'Try it',
      title: 'Will the data survive?',
      body: `<p>Pick where the app saves its orders: inside the container, in a volume or in a bind mount. Then step through: save an order, remove the container, start a new one. Is the order still there?</p>`,
      key: 'Only data outside the container survives docker rm.',
      mount(el) {
        let store = 'none', step = 0;
        const paint = widget(el, {
          view: '0 0 360 196', label: 'A container saves an order, is removed, and a new container starts; the order survives only in a volume or bind mount',
          controls: `${pills([['none', 'Inside'], ['vol', 'Volume'], ['bind', 'Bind mount']], store, 'data-s')}${pills([['0', '1 Save'], ['1', '2 Remove'], ['2', '3 New one']], '0', 'data-t')}`,
        }, (sv, ro) => {
          const outside = store !== 'none';
          const alive = step !== 1;
          const fileIn = store === 'none' ? step === 0 : step !== 1;
          const kept = outside;
          let o = `<rect x="10" y="10" width="340" height="176" rx="16" fill="#fff" fill-opacity=".6" stroke="#D5DCF7" stroke-width="1.6"/>`;
          // container
          if (alive) o += `<g transform="translate(34 64) scale(1.5)">${container({ color: step === 2 ? C.mint : C.sky, w: 76 })}</g>${tx(91, 132, step === 2 ? 'new container' : 'container', { size: 11, color: C.ink2 })}`;
          else o += `<rect x="34" y="64" width="114" height="51" rx="6" fill="none" stroke="#B8C2EA" stroke-width="2" stroke-dasharray="6 5"/>${tx(91, 132, 'removed', { size: 11, color: C.muted })}`;
          if (fileIn) o += `<g transform="translate(76 22) scale(.75)">${doc({ accent: C.coral, lines: 3 })}</g>${tx(126, 44, 'order #1', { size: 10.5, anchor: 'start', color: C.ink })}`;
          else if (store === 'none' && step === 2) o += `${tx(91, 40, 'no orders', { size: 11, color: '#B5321E' })}`;
          // storage
          if (store === 'vol') o += `<g transform="translate(232 56) scale(1.9)">${db(C.lilac)}</g>${tx(260, 150, 'volume', { size: 11, color: '#5638C9' })}`;
          if (store === 'bind') o += `<g transform="translate(224 64) scale(1.4)">${folder({ color: C.sun, label: 'orders' })}</g>${tx(258, 150, 'folder on your computer', { size: 10.5, color: '#7A5600' })}`;
          if (store === 'none') o += `${tx(270, 96, 'nothing kept', { size: 11, color: C.muted })}${tx(270, 112, 'outside', { size: 11, color: C.muted })}`;
          if (outside) {
            o += `<g transform="translate(300 52) scale(.6)">${doc({ accent: C.coral, lines: 3 })}</g>`;
            if (alive) o += `<path d="M152 90 H 222" stroke="${store === 'vol' ? C.lilac : C.sun}" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 5"/>`;
          }
          o += `<rect x="24" y="158" width="312" height="20" rx="10" fill="${C.ink}"/>${tx(180, 172, ['the app saves order #1', 'docker rm removes the container', 'docker run starts a new container'][step], { size: 10.5, color: '#fff' })}`;
          sv.innerHTML = o;
          if (step === 0) ro.innerHTML = note(outside ? `Saved into the ${store === 'vol' ? 'volume' : 'folder'}` : 'Saved inside the container');
          else if (step === 1) ro.innerHTML = kept ? good(`Container gone, the order is safe in the ${store === 'vol' ? 'volume' : 'folder'}`) : bad('Container gone, and the order went with it');
          else ro.innerHTML = kept ? good('The new container sees order #1') : bad('The new container starts empty: order #1 is lost');
          press(el, store, 'data-s'); press(el, String(step), 'data-t');
        });
        el.onclick = (e) => {
          const s = e.target.closest('[data-s]'), t = e.target.closest('[data-t]');
          if (s) { store = s.dataset.s; step = 0; paint(); }
          if (t) { step = +t.dataset.t; paint(); }
        };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Recap',
      title: 'Doors and lockers',
      body: `<ul><li><code>-p 8080:80</code> sends <b>host port</b> 8080 to <b>container port</b> 80.</li><li>Published ports are open to other computers; use <code>127.0.0.1:</code> to keep them local.</li><li>Files written inside a container <b>vanish</b> when it is removed.</li><li><b>Volumes</b> (managed by Docker) and <b>bind mounts</b> (your folder) keep data.</li></ul>`,
      scene: () => svg(`${ground(228)}
        ${at(110, 70, hotel(), { s: .95, d: .1, anim: 'rise' })}
        ${at(40, 150, port('8080', { color: C.sky }), { s: 1.4, d: .4 })}${pill(58, 132, 'ports', { bg: C.sky, size: 10.5, d: .5 })}
        ${flow('M82 176 C 100 180, 140 186, 160 192', { color: C.sky, dur: 1.2, dots: 2, delay: .7 })}
        ${at(284, 142, locker(), { d: .6, anim: 'rise' })}${pill(309, 128, 'volumes', { bg: C.mint, size: 10.5, d: .8 })}
        ${at(150, 14, nimbus({ mood: 'happy' }), { s: .7, anim: 'float', d: 1 })}
      `, { label: 'Recap: the container hotel with a port 8080 front door and a volume locker' }),
    },
  ],
  quiz: [
    { q: 'You run docker run -p 3000:80 web. What do you type in your browser on the same computer?', options: ['localhost:80', 'localhost:3000', 'localhost:3080', 'The container’s name'], answer: 1, why: 'With <code>-p HOST:CONTAINER</code>, the first number is the [[port]] on your computer. 3000 forwards to 80 inside.' },
    { q: 'You start a container without any -p. Can a friend on another computer reach the app inside?', options: ['Yes, on the same port', 'Yes, on port 80', 'Yes, Docker opens every port', 'No, no port was published'], answer: 3, why: 'Without publishing, the container’s ports are not reachable from outside your computer.' },
    { q: 'A database container saves data inside itself. You remove it and start a new one. What happens to the data?', options: ['It is gone', 'It moves to the new container', 'It is saved in the image', 'It goes to Docker Hub'], answer: 0, why: 'Files written inside a container are removed with it. Use a [[volume]] to keep them.' },
    { q: 'You want to edit code on your laptop and have the container see each change right away. Which fits best?', options: ['A port published to 127.0.0.1', 'A new image built for each edit', 'A bind mount of the folder', 'A named volume Docker manages'], answer: 2, why: 'A [[bind mount|bind-mount]] shows your own folder inside the container, so both sides see the same files.' },
  ],
  recap: '<code>-p HOST:CONTAINER</code> <b>publishes a port</b> so visitors can reach a container. Containers are <b>temporary</b>: keep data in a <b>volume</b> (managed by Docker) or a <b>bind mount</b> (a folder you choose).',
  sources: [
    { label: 'Docker Docs: Port publishing and mapping', url: 'https://docs.docker.com/engine/network/port-publishing/' },
    { label: 'Docker Docs: Storage', url: 'https://docs.docker.com/engine/storage/' },
    { label: 'Docker Docs: Volumes', url: 'https://docs.docker.com/engine/storage/volumes/' },
    { label: 'Docker Docs: Bind mounts', url: 'https://docs.docker.com/engine/storage/bind-mounts/' },
  ],
};
