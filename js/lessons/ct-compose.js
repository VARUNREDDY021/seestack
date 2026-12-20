import { svg, at, C, person, laptop, db, nimbus, check, cross, flow, pill, txt, bubble, ground } from '../art.js';
import { container, doc, terminal, stopwatch } from '../art2.js';
import { tx, code, area, widget, good, bad, note } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const mono = (x, y, s, { size = 10, color = C.ink, anchor = 'start', weight = 700 } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${color}" ${MONO} xml:space="preserve">${esc(s)}</text>`;

/** Music stand with a container "musician" on it, ~70 x 80. */
const stand = (color, label) => `<path d="M35 46 V 80 M22 80 H48" stroke="${C.ink2}" stroke-width="3" stroke-linecap="round"/>
  <g transform="translate(0 12)">${container({ color, w: 70, label })}</g>`;

const YAML = [
  ['services:', '#FFC23D'],
  ['  web:', '#8FB0FF'],
  ['    build: .', '#DCE2FF'],
  ['    ports:', '#DCE2FF'],
  ['      - "8080:3000"', '#DCE2FF'],
  ['  db:', '#5BE3B5'],
  ['    image: postgres:18', '#DCE2FF'],
  ['    environment:', '#DCE2FF'],
  ['      POSTGRES_PASSWORD: example', '#DCE2FF'],
  ['    volumes:', '#DCE2FF'],
  ['      - db-data:/var/lib/postgresql', '#DCE2FF'],
  ['volumes:', '#C7B6FF'],
  ['  db-data:', '#C7B6FF'],
];

export default {
  id: 'ct-compose',
  title: 'Docker Compose: many containers',
  steps: [
    {
      tag: 'Story',
      title: 'One score for the whole band',
      body: `<p>An orchestra doesn’t get its instructions shouted one by one. Everyone reads from <b>one written score</b>, and the conductor starts them all together.</p>
             <p>Real apps are like that too: a website, a database, maybe more. <b>[[Docker Compose|docker-compose]]</b> is the score: one file describes every container, and one command starts them all.</p>`,
      key: 'One file describes the app; one command starts it.',
      scene: () => svg(`${ground(230)}
        ${at(26, 150, person({ color: C.ink2, hair: '#2C2440' }), { s: 1.35, d: .1 })}
        <path d="M62 168 L84 140" stroke="${C.ink}" stroke-width="2.4" stroke-linecap="round" class="fadein" style="--d:.3s"/>
        ${at(70, 64, doc({ accent: C.sun, lines: 5, label: 'compose.yaml' }), { s: 1.25, d: .2 })}
        ${at(170, 124, stand(C.sky, 'web'), { d: .5 })}${at(266, 124, stand(C.mint, 'db'), { d: .7 })}
        ${flow('M126 92 C 160 92, 190 110, 204 132', { color: C.sun, dur: 1.3, dots: 2, delay: .9 })}
        ${flow('M126 86 C 200 70, 280 90, 300 132', { color: C.sun, dur: 1.6, dots: 2, delay: 1.1 })}
        ${pill(250, 40, 'docker compose up', { bg: C.ink, size: 11, d: 1.3 })}
        ${at(330, 30, check(), { s: .9, d: 1.5 })}
      `, { label: 'A conductor holds a compose.yaml score; a web container and a db container start together from it' }),
    },
    {
      tag: 'Big idea',
      title: 'Many commands, or one file',
      body: `<p>Without Compose you type a command for each piece: a network, a volume, the database, the web app, each with its own options. Easy to get one wrong.</p>
             <p>With Compose all of that lives in a <b>[[YAML|yaml]]</b> file called <code>compose.yaml</code>, and <code>docker compose up</code> builds what’s needed, creates and starts everything.</p>`,
      key: 'Write the setup down once; start it with one command.',
      scene: () => svg(`
        ${pill(104, 23, 'by hand', { bg: C.coral, size: 11, d: 0 })}${pill(282, 23, 'with Compose', { bg: C.mint, size: 11, d: .5 })}
        ${[0, 1, 2, 3].map((i) => at(10 + i * 2, 44 + i * 50, terminal([['$ ' + ['docker network create shop', 'docker volume create db-data', 'docker run --network shop …', 'docker run -p 8080:3000 …'][i]]], { w: 198, h: 44, size: 9.5, typing: false, cursor: false }), { d: .1 + i * .18, anim: 'rise' })).join('')}
        ${at(248, 42, doc({ accent: C.sun, lines: 6 }), { s: 1.8, d: .6 })}${txt(284, 150, 'compose.yaml', { size: 11, d: .7 })}
        ${at(216, 170, `<rect width="136" height="36" rx="12" fill="${C.ink}"/>${mono(12, 22, '$ docker compose up', { size: 10, color: '#DCE2FF' })}`, { d: .9, anim: 'rise' })}
        ${at(272, 216, check(), { s: .85, d: 1.2 })}
      `, { label: 'Left: four separate docker commands typed by hand. Right: one compose.yaml file and one docker compose up command' }),
    },
    {
      tag: 'Big idea',
      title: 'Inside compose.yaml',
      body: `<p>Each part of the app is a <b>[[service|compose-service]]</b>. Here <code>web</code> is built from the Dockerfile in this folder and publishes port 8080. <code>db</code> uses the official <code>postgres:18</code> image and keeps its data in a named volume, <code>db-data</code>.</p>
             <p>From <code>postgres:18</code> on, the image’s page says to mount the volume at <code>/var/lib/postgresql</code> (version 17 and older used <code>/var/lib/postgresql/data</code>). A password typed into the file like this is only for practising on your own computer.</p>`,
      key: 'services: the containers; volumes: the storage they keep.',
      scene: () => svg(`
        ${code(10, 10, 226, YAML.map(([l, c]) => [l, c]), { size: 9.5, d: 0 })}
        ${pill(298, 46, 'service “web”', { bg: C.sky, size: 10.5, d: .5 })}
        ${txt(298, 70, 'built from your code', { size: 10, color: C.muted, d: .6 })}
        ${pill(298, 117, 'service “db”', { bg: C.mint, size: 10.5, d: .8 })}
        ${txt(298, 141, 'an official image', { size: 10, color: C.muted, d: .9 })}
        ${pill(298, 214, 'named volume', { bg: C.lilac, size: 10.5, d: 1.1 })}
        ${txt(298, 238, 'data kept here', { size: 10, color: C.muted, d: 1.2 })}
        ${at(254, 152, db(C.lilac), { s: 1.1, d: 1.1 })}
      `, { label: 'A compose.yaml with two services, web built from the current folder on port 8080:3000 and db from postgres:18, plus a named volume db-data' }),
    },
    {
      tag: 'Big idea',
      title: 'Services find each other by name',
      body: `<p>Compose puts all the services on one <b>network</b>, named after the project, such as <code>shop_default</code>. On it, each service’s <b>name works as its address</b>. The web app reaches the database at <code>db:5432</code>.</p>
             <p>Inside the network, services use the <b>container port</b> (5432). The host port, like 8080, is only for reaching in from outside.</p>`,
      key: 'Inside Compose, the service name is the address.',
      scene: () => svg(`
        ${area(108, 30, 242, 178, 'network: shop_default', { color: C.lilac, fill: C.lilac2, fo: .55, d: 0 })}
        ${at(14, 100, laptop(), { s: .8, d: .2 })}${txt(44, 156, 'you', { size: 10.5, color: C.muted, d: .3 })}
        ${at(18, 70, `<rect width="94" height="22" rx="11" fill="#fff" stroke="#D5DCF7"/>${mono(47, 15, 'localhost:8080', { size: 9.5, anchor: 'middle' })}`, { d: .4 })}
        ${at(128, 104, container({ color: C.sky, w: 80, label: 'web' }), { d: .4 })}${txt(168, 156, 'listens on 3000', { size: 10, color: C.muted, d: .5 })}
        ${at(254, 104, container({ color: C.mint, w: 80, label: 'db' }), { d: .6 })}${txt(294, 156, 'listens on 5432', { size: 10, color: C.muted, d: .7 })}
        ${flow('M80 122 C 100 122, 108 120, 126 120', { color: C.sky, dur: 1, dots: 1, delay: .8 })}
        ${flow('M210 121 H 252', { color: C.mint, dur: 1, dots: 2, delay: 1 })}
        ${pill(231, 92, 'db:5432', { bg: C.ink, size: 10.5, d: 1.1 })}
        ${bubble(206, 172, ['“db” is the', 'address'], { w: 96, d: 1.3, tail: 'l' })}
      `, { label: 'On the shop_default network, the web container reaches the db container at db:5432, while you reach web from outside at localhost:8080' }),
    },
    {
      tag: 'Try it',
      title: 'Up, down and the volume',
      body: `<p>Start the app, save some orders, then take it down. Watch what <code>docker compose down</code> removes, and what <code>down -v</code> removes too.</p>`,
      key: 'down removes containers and networks; named volumes stay unless you add -v.',
      mount(el) {
        const S = { up: false, net: false, vol: false, orders: 0, last: '' };
        const btn = (v, l) => `<button class="w-pill" data-a="${v}">${l}</button>`;
        const paint = widget(el, {
          view: '0 0 360 200', label: 'The shop project: a network, web and db containers and the db-data volume, appearing and disappearing as you run Compose commands',
          controls: `<div class="w-row">${btn('up', 'compose up')}${btn('order', 'Save an order')}</div><div class="w-row">${btn('down', 'compose down')}${btn('downv', 'compose down -v')}</div>`,
        }, (sv, ro) => {
          let o = S.net
            ? `<rect x="10" y="8" width="210" height="150" rx="16" fill="${C.lilac2}" fill-opacity=".7" stroke="${C.lilac}" stroke-width="2" stroke-dasharray="6 5"/>${tx(22, 26, 'network shop_default', { size: 10.5, anchor: 'start', color: '#5638C9', weight: 800 })}`
            : `<rect x="10" y="8" width="210" height="150" rx="16" fill="none" stroke="#C9D0EE" stroke-width="1.6" stroke-dasharray="3 6"/>${tx(22, 26, 'no network', { size: 10.5, anchor: 'start', color: C.muted })}`;
          [['web', C.sky, 24], ['db', C.mint, 122]].forEach(([n, c, x]) => {
            o += S.up ? `<g transform="translate(${x} 62) scale(1.2)">${container({ color: c, w: 70, label: n })}</g>`
              : `<rect x="${x}" y="62" width="84" height="41" rx="6" fill="none" stroke="#C9D0EE" stroke-width="1.8" stroke-dasharray="5 4"/>${tx(x + 42, 87, n, { size: 10.5, color: C.muted })}`;
          });
          if (S.up) o += `<path d="M110 82 H 120" stroke="${C.mint}" stroke-width="3" stroke-linecap="round"/>${tx(115, 132, 'web reaches db:5432', { size: 10, color: C.ink2 })}`;
          if (S.vol) {
            o += `<g transform="translate(256 30) scale(1.7)">${db(C.lilac)}</g>${tx(287, 124, 'volume db-data', { size: 10.5, color: '#5638C9', weight: 800 })}`;
            o += `<rect x="248" y="132" width="78" height="22" rx="11" fill="${C.ink}"/>${tx(287, 147, `${S.orders} order${S.orders === 1 ? '' : 's'}`, { size: 10.5, color: '#fff' })}`;
            if (S.up) o += `<path d="M206 84 C 226 84, 236 76, 250 72" stroke="${C.lilac}" stroke-width="2.4" stroke-dasharray="5 4" fill="none"/>`;
          } else o += `<rect x="250" y="40" width="72" height="80" rx="12" fill="none" stroke="#C9D0EE" stroke-width="1.6" stroke-dasharray="5 4"/>${tx(286, 84, 'no volume', { size: 10.5, color: C.muted })}`;
          o += `<rect x="10" y="166" width="340" height="28" rx="12" fill="${C.ink}"/>${mono(22, 184, S.last || '$ (nothing run yet)', { size: 10.5, color: '#DCE2FF' })}`;
          sv.innerHTML = o;
        });
        const say = (html) => { el.querySelector('.w-readout').innerHTML = html; };
        say(note('Press compose up to start the app'));
        el.onclick = (e) => {
          const b = e.target.closest('[data-a]'); if (!b) return;
          const a = b.dataset.a;
          let msg;
          if (a === 'up') {
            if (S.up) msg = note('Already running: nothing to change');
            else {
              const newVol = !S.vol;
              Object.assign(S, { up: true, net: true, vol: true });
              msg = good(`Created the network${newVol ? ' and the volume' : ''} and started db and web`) + (newVol ? '' : note(`The volume was still there: ${S.orders} order${S.orders === 1 ? '' : 's'} back`));
            }
            S.last = '$ docker compose up -d';
          } else if (a === 'order') {
            if (!S.up) msg = bad('The app isn’t running. Press compose up first');
            else { S.orders++; msg = good(`Order saved in the db-data volume (${S.orders} so far)`); }
          } else if (a === 'down') {
            msg = S.up ? good('Containers and the network removed') + (S.vol ? note('The named volume is kept, with its data') : '') : note('Nothing running to remove');
            Object.assign(S, { up: false, net: false }); S.last = '$ docker compose down';
          } else {
            const had = S.vol && S.orders;
            msg = S.vol ? bad(`Containers, network and the volume removed${had ? `: ${S.orders} order${S.orders === 1 ? '' : 's'} deleted` : ''}`) : note('Nothing to remove');
            Object.assign(S, { up: false, net: false, vol: false, orders: 0 }); S.last = '$ docker compose down -v';
          }
          paint(); say(msg);
        };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Careful',
      title: 'Started is not the same as ready',
      body: `<p><code>depends_on: [db]</code> makes Compose start <code>db</code> before <code>web</code>. But it only waits until the db container is <b>running</b>, not until the database is <b>ready</b> for connections.</p>
             <p>To wait properly, give <code>db</code> a <b>healthcheck</b> and write <code>condition: service_healthy</code> under <code>depends_on</code>.</p>`,
      key: 'Running isn’t ready; wait for a healthy service.',
      scene: () => svg(`${ground(230)}
        ${at(36, 128, container({ color: C.sky, w: 88, label: 'web' }), { d: .1 })}
        ${at(232, 128, container({ color: C.mint, w: 88, label: 'db' }), { d: .3 })}
        ${at(258, 70, stopwatch(C.sun), { s: 1.2, d: .5 })}${pill(262, 182, 'running, still starting up', { bg: C.sun, fg: C.ink, size: 10, d: .7 })}
        ${flow('M128 146 H 226', { color: C.coral, dur: 1, dots: 2, delay: .6 })}${at(166, 134, cross(), { d: 1 })}
        ${bubble(20, 56, ['db, are you', 'ready yet?'], { w: 100, d: .9 })}
        ${at(26, 196, `<rect width="200" height="28" rx="10" fill="${C.ink}"/>${mono(12, 19, 'condition: service_healthy', { size: 10.5, color: '#5BE3B5' })}`, { d: 1.3, anim: 'rise' })}
        ${at(232, 200, check(), { s: .9, d: 1.5 })}
      `, { label: 'The web container tries to talk to the db container while it is still starting up; condition: service_healthy makes web wait' }),
    },
    {
      tag: 'Fact',
      title: 'The everyday commands',
      body: `<ul><li><code>docker compose up</code>: build, create and start everything, showing every service’s output. <b>Ctrl+C</b> stops them.</li><li><code>up -d</code>: the same, but in the background.</li><li><code>docker compose logs -f</code>: follow the output.</li><li><code>docker compose down</code>: stop and remove the containers and networks.</li></ul>`,
      key: 'up to start, logs to watch, down to clean up.',
      scene: () => svg(`
        ${at(12, 20, terminal([
          ['# start everything in the background', '#9AA3D6'], '$ docker compose up -d',
          ['# follow what every service prints', '#9AA3D6'], '$ docker compose logs -f',
          ['# stop and remove containers + network', '#9AA3D6'], '$ docker compose down',
          ['# also delete named volumes (data!)', '#FF9C8A'], '$ docker compose down -v',
        ], { w: 336, h: 172, size: 10.5 }), { d: 0, anim: 'rise' })}
        ${pill(70, 222, 'up', { bg: C.mint, size: 11, d: 1.4 })}${pill(150, 222, 'logs', { bg: C.sky, size: 11, d: 1.6 })}${pill(232, 222, 'down', { bg: C.lilac, size: 11, d: 1.8 })}${pill(306, 222, 'down -v', { bg: C.coral, size: 11, d: 2 })}
      `, { label: 'A terminal with docker compose up -d, docker compose logs -f, docker compose down and docker compose down -v, each with a comment' }),
    },
    {
      tag: 'Recap',
      title: 'The whole band, one command',
      body: `<ul><li><code>compose.yaml</code> lists the app’s <b>services</b>, ports and volumes.</li><li><code>docker compose up</code> creates and starts them all.</li><li>Services reach each other <b>by name</b>, like <code>db:5432</code>.</li><li><code>depends_on</code> sets start order; use a <b>healthcheck</b> to wait until ready.</li><li><code>down</code> keeps named volumes; <code>down -v</code> deletes them.</li></ul>`,
      scene: () => svg(`${ground(230)}
        ${at(40, 70, doc({ accent: C.sun, lines: 5, label: 'compose.yaml' }), { s: 1.4, d: .1 })}
        ${at(150, 124, stand(C.sky, 'web'), { d: .3 })}${at(250, 124, stand(C.mint, 'db'), { d: .5 })}
        ${flow('M104 108 C 140 108, 170 116, 184 134', { color: C.sun, dur: 1.3, dots: 2, delay: .7 })}
        ${flow('M104 100 C 180 84, 260 100, 284 134', { color: C.sun, dur: 1.6, dots: 2, delay: .9 })}
        ${at(246, 22, nimbus({ mood: 'happy' }), { s: .8, anim: 'float', d: 1.1 })}
      `, { label: 'Recap: one compose.yaml starts the web and db containers together' }),
    },
  ],
  quiz: [
    { q: 'In a Compose app, how should the web service connect to a service named db listening on port 5432?', options: ['localhost:5432', 'db:5432', 'The db container’s IP address, typed in by hand', 'docker.io:5432'], answer: 1, why: 'Compose puts services on one network where each [[service|compose-service]] name works as an address. IP addresses can change when containers are recreated.' },
    { q: 'You run docker compose down. What happens to the named volume holding your database?', options: ['It is kept, with its data', 'It is deleted', 'It is pushed to Docker Hub', 'It is copied into the image'], answer: 0, why: '<code>down</code> removes containers and networks. Named [[volumes|volume]] are removed only with <code>down -v</code>.' },
    { q: 'web has depends_on: [db] and nothing else. When does Compose start web?', options: ['After the database accepts connections', 'Only after a healthcheck passes', 'Before db, to save time', 'Once db is running, ready or not'], answer: 3, why: 'Without a condition, Compose waits only for the container to be running. Use a healthcheck with <code>condition: service_healthy</code> to wait for ready.' },
    { q: 'compose.yaml maps web with "8080:3000". Which port does another service on the same network use to reach web?', options: ['8080', '80', '3000', 'Any port'], answer: 2, why: 'Service-to-service traffic uses the container port (3000). The host port 8080 is for reaching in from outside.' },
  ],
  recap: '<b>Docker Compose</b> runs a multi-container app from one <code>compose.yaml</code>: <b>services</b> reach each other <b>by name</b>, <code>docker compose up</code> starts everything, and <code>down</code> cleans up while keeping named <b>volumes</b> unless you add <code>-v</code>.',
  sources: [
    { label: 'Docker Docs: How Compose works (the application model)', url: 'https://docs.docker.com/compose/intro/compose-application-model/' },
    { label: 'Docker Docs: Networking in Compose', url: 'https://docs.docker.com/compose/how-tos/networking/' },
    { label: 'Docker Docs: Control startup order in Compose', url: 'https://docs.docker.com/compose/how-tos/startup-order/' },
    { label: 'Docker Docs: docker compose up', url: 'https://docs.docker.com/reference/cli/docker/compose/up/' },
    { label: 'Docker Docs: docker compose down', url: 'https://docs.docker.com/reference/cli/docker/compose/down/' },
    { label: 'Docker Docs: Compose quickstart', url: 'https://docs.docker.com/compose/gettingstarted/' },
    { label: 'Docker Hub: postgres Docker Official Image', url: 'https://hub.docker.com/_/postgres' },
  ],
};
