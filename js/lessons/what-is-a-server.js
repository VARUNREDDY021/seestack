import { svg, at, C, server, laptop, phone, flow, bubble, pill, txt, nimbus, rack, datacenter, tile, chip, db, bucket, person, ground, panel } from '../art.js';

const feed = `<rect x="6" y="10" width="20" height="12" rx="2" fill="${C.coral}"/><rect x="6" y="25" width="20" height="12" rx="2" fill="${C.sun}"/><rect x="6" y="40" width="14" height="3" rx="1.5" fill="${C.sky}"/>`;

export default {
  id: 'what-is-a-server',
  title: 'What is a server?',
  steps: [
    {
      tag: 'Story',
      title: 'Where do your videos come from?',
      body: `<p>You open a video app and new videos appear instantly. But they were never stored on your phone.</p>
             <p>They travel to you from another computer, often hundreds of kilometres away. That computer is called a <b>[[server]]</b>.</p>`,
      key: 'The things you see in apps mostly live on other computers.',
      scene: () => svg(`${ground()}
        ${at(40, 150, phone({ content: feed }), { s: 1.3 })}
        ${flow('M95 170 C 150 170, 200 120, 255 120', { color: C.coral, dur: 1.6, delay: .3 })}
        ${at(262, 82, server(), { d: .2 })}
        ${pill(284, 64, '? far away', { bg: C.ink, d: .5 })}
        ${bubble(28, 98, ['Where is this', 'coming from?'], { w: 96, d: .7 })}
      `, { label: 'A phone receiving videos from a far-away server' }),
    },
    {
      tag: 'Big idea',
      title: 'A server is just a computer',
      body: `<p>Inside, a server has the same parts as your laptop: a <b>[[cpu]]</b> to think, <b>[[ram]]</b> to work, <b>[[storage]]</b> to remember, and an <b>[[os|os]]</b> to run it all.</p>
             <p>The difference is its <b>job</b>. A server is built to run all day and night, with no screen or keyboard, just to answer other computers.</p>`,
      key: 'Same parts as your laptop, different job.',
      scene: () => svg(`${ground()}
        ${at(30, 120, laptop(), { s: 1.25 })}
        ${txt(78, 212, 'Your laptop', { size: 12, d: .3 })}
        ${at(232, 96, server(), { s: 1.45, d: .2 })}
        ${txt(264, 212, 'A server', { size: 12, d: .4 })}
        ${pill(180, 40, 'CPU', { bg: C.sky, d: .6 })}
        ${pill(180, 66, 'RAM', { bg: C.lilac, d: .75 })}
        ${pill(180, 92, 'Storage', { bg: C.mint, d: .9 })}
        ${pill(180, 118, 'Operating system', { bg: C.ink2, d: 1.05 })}
        ${txt(180, 146, 'both have these', { size: 10, color: C.muted, d: 1.2 })}
      `, { label: 'A laptop and a server with the same parts: CPU, RAM, storage, operating system' }),
    },
    {
      tag: 'Big idea',
      title: 'Ask and answer',
      body: `<p>Every time you tap something, your device (the <b>[[client]]</b>) sends a <b>[[request]]</b>: “please send my feed”.</p>
             <p>The server does the work and sends back a <b>[[response]]</b>: the posts, pictures and videos.</p>
             <p>This ask-and-answer pattern is called <b>client–server</b>. It runs almost everything online.</p>`,
      key: 'Client asks → server answers.',
      scene: () => svg(`${ground()}
        ${at(36, 120, phone({ content: feed }), { s: 1.2 })}
        ${txt(55, 210, 'Client', { size: 12 })}
        ${at(270, 112, server(), { s: 1.1 })}
        ${txt(294, 210, 'Server', { size: 12 })}
        ${flow('M85 140 L 262 140', { color: C.sky, dur: 1.5, dots: 1 })}
        ${flow('M262 172 L 85 172', { color: C.mint, dur: 1.5, dots: 1, delay: .75 })}
        ${bubble(110, 74, ['Request:', '“Send my feed”'], { w: 110, d: .3, bg: C.sky2 })}
        ${bubble(116, 186, ['Response: 20 posts'], { w: 124, d: 1, tail: 'none', bg: C.mint2 })}
      `, { label: 'A phone sends a request to a server and gets a response' }),
    },
    {
      tag: 'Big idea',
      title: 'One server, many clients',
      body: `<p>A single server can answer many clients at once: phones, laptops, smart TVs. How many depends on how powerful it is and how hard each request is.</p>
             <p>Big apps use <b>thousands</b> of servers working together so millions of people can use them at the same time.</p>`,
      key: 'Popular apps need many servers, not one giant one.',
      scene: () => {
        const devs = [[28, 40, 'p'], [28, 170, 'l'], [292, 40, 'p'], [292, 176, 'p'], [150, 196, 'l']];
        return svg(`
        ${devs.map(([x, y, k], n) => (k === 'p' ? at(x, y, phone(), { s: .7, d: n * .12 }) : at(x - 10, y, laptop(), { s: .7, d: n * .12 }))).join('')}
        ${flow('M50 70 Q 120 90 158 112', { color: C.sky, dur: 1.4 })}
        ${flow('M50 180 Q 110 170 158 140', { color: C.coral, dur: 1.7 })}
        ${flow('M310 70 Q 250 90 205 112', { color: C.mint, dur: 1.5 })}
        ${flow('M310 186 Q 250 170 205 140', { color: C.lilac, dur: 1.8 })}
        ${flow('M178 196 L 180 160', { color: C.sun, dur: 1.2 })}
        ${at(158, 92, server(), { s: 1.05, d: .3 })}
        `, { label: 'One server answering five devices at once' });
      },
    },
    {
      tag: 'Fact',
      title: 'Servers have specialties',
      body: `<p>Servers are usually named after the job they do:</p>
        <ul><li><b>Web server</b>: sends web pages and app screens.</li>
        <li><b>Database server</b>: stores and finds data, like your profile and messages.</li>
        <li><b>File / storage server</b>: keeps photos, videos and documents.</li>
        <li><b>Game server</b>: keeps every player in an online match in sync.</li></ul>`,
      key: 'A “server” is defined by what it serves.',
      scene: () => svg(`
        ${tile(40, 40, `<rect x="0" y="2" width="26" height="20" rx="3" fill="${C.sky}"/><rect x="3" y="6" width="20" height="3" rx="1.5" fill="#fff"/><rect x="3" y="12" width="12" height="3" rx="1.5" fill="#fff" opacity=".7"/>`, { bg: C.sky2, size: 64, d: .05 })}
        ${txt(72, 124, 'Web', { size: 12, d: .2 })}
        ${tile(118, 40, `<g transform="translate(-4 -6) scale(.85)">${db()}</g>`, { bg: C.lilac2, size: 64, d: .15 })}
        ${txt(150, 124, 'Database', { size: 12, d: .3 })}
        ${tile(196, 40, `<g transform="translate(-4 -4) scale(.8)">${bucket()}</g>`, { bg: C.mint2, size: 64, d: .25 })}
        ${txt(228, 124, 'Files', { size: 12, d: .4 })}
        ${tile(274, 40, `<path d="M4 8 h18 a6 6 0 0 1 6 6 v4 a6 6 0 0 1 -10 4 h-10 a6 6 0 0 1 -10 -4 v-4 a6 6 0 0 1 6 -6z" fill="${C.coral}" transform="translate(-1 0)"/><circle cx="7" cy="15" r="2" fill="#fff"/><circle cx="19" cy="13" r="1.6" fill="#fff"/><circle cx="22" cy="17" r="1.6" fill="#fff"/>`, { bg: C.coral2, size: 64, d: .35 })}
        ${txt(306, 124, 'Game', { size: 12, d: .5 })}
        ${at(144, 150, nimbus({ mood: 'happy' }), { s: 1, anim: 'float', d: .6 })}
        ${bubble(214, 156, ['Same machines,', 'different jobs!'], { w: 110, d: .9, tail: 'l' })}
      `, { label: 'Four kinds of servers: web, database, files, game' }),
    },
    {
      tag: 'Fact',
      title: 'Where servers live',
      body: `<p>Companies keep servers stacked in metal shelves called <b>racks</b>, inside special buildings called <b>[[data centers|data-center]]</b>.</p>
        <p>A data center provides what servers need to run non-stop: steady <b>power</b> with backups, strong <b>cooling</b> (servers get hot), fast <b>network</b> links and tight <b>security</b>.</p>`,
      key: 'Data center = a home built for servers.',
      scene: () => svg(`${ground(236)}
        ${at(112, 140, datacenter(), { s: 1.05 })}
        ${at(24, 112, rack({ units: 5 }), { s: 1, d: .3 })}
        ${pill(56, 92, 'Rack', { bg: C.ink, d: .5 })}
        ${pill(150, 120, '⚡ Power', { bg: C.sun, fg: C.ink, d: .7 })}
        ${pill(222, 104, '❄ Cooling', { bg: C.sky, d: .85 })}
        ${pill(298, 128, '🔒 Security', { bg: C.ink2, d: 1 })}
        ${pill(190, 224, '🌐 Fast network', { bg: C.mint, d: 1.15 })}
      `, { label: 'A data center building with racks, power, cooling, security and network' }),
    },
    {
      tag: 'Big idea',
      title: '“Server” is a role, not a box',
      body: `<p>Here’s a secret: <b>any</b> computer can act as a server. Developers run websites on their own laptops all the time while building them.</p>
        <p>Real servers are simply computers <b>designed</b> for that role: tougher parts, spare power supplies, and room for lots of memory and disks.</p>`,
      key: 'If it answers requests, it is acting as a server.',
      scene: () => svg(`${ground()}
        ${at(60, 110, laptop({ content: `<text x="38" y="24" text-anchor="middle" font-size="7" font-weight="700" fill="${C.ink}" font-family="monospace">localhost</text>` }), { s: 1.5 })}
        ${at(230, 120, phone(), { s: 1.1 })}
        ${flow('M240 140 Q 200 110 175 130', { color: C.sky, dur: 1.4, dots: 1 })}
        ${pill(117, 90, 'Laptop acting as a server', { bg: C.ink, d: .5 })}
      `, { label: 'A laptop serving a website to a phone' }),
    },
    {
      tag: 'Recap',
      title: 'You now know what a server is',
      body: `<ul><li>A <b>server</b> is a computer that answers other computers.</li>
        <li><b>Clients</b> send <b>requests</b>; servers send <b>responses</b>.</li>
        <li>Big apps use thousands of servers, living in <b>data centers</b>.</li></ul>
        <p>Next question: how do the client and server actually reach each other? That’s the next lesson.</p>`,
      scene: () => svg(`${ground()}
        ${at(36, 140, phone({ content: feed }), { s: 1 })}
        ${flow('M76 160 C 120 120, 160 120, 200 140', { color: C.sky, dur: 1.6 })}
        ${at(206, 110, rack({ units: 4 }), { s: .95, d: .2 })}
        ${at(282, 120, server(), { d: .3 })}
        ${at(120, 30, nimbus({ mood: 'wink' }), { s: 1.1, anim: 'float', d: .4 })}
      `, { label: 'Recap: a phone talking to servers' }),
    },
  ],
  quiz: [
    { q: 'What makes a computer a “server”?', options: ['It has no screen', 'It answers requests from other computers', 'It is made by a special company', 'It is always very big'], answer: 1, why: 'Being a server is about the <b>job</b>: answering requests. Many servers have no screen, but that’s not what defines them.' },
    { q: 'When you open an app, your phone is acting as the…', options: ['Server', 'Data center', 'Client', 'Router'], answer: 2, why: 'Your phone <b>asks</b> for things, so it’s the [[client]]. The server answers.' },
    { q: 'Why do data centers need strong cooling?', options: ['Servers produce a lot of heat', 'To keep staff comfortable', 'Cold makes the internet faster', 'It’s required for Wi-Fi'], answer: 0, why: 'Servers run hard all day and get hot. Too much heat makes them slow down or fail.' },
  ],
  recap: 'A <b>server</b> is a computer whose job is answering requests from <b>clients</b>, and big apps run on thousands of them in <b>data centers</b>.',
  sources: [
    { label: 'MDN Web Docs: What is a web server?', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_web_server' },
    { label: 'MDN Web Docs: Client-server overview', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview' },
    { label: 'AWS: What is a data center?', url: 'https://aws.amazon.com/what-is/data-center/' },
  ],
};
