import { svg, at, C, server, db, globe, lock, coin, phone, check, cross, warn, flow, pill, txt, nimbus, ground, crowd } from '../art.js';
import { card, list, area, tx, widget, pills, press, good, bad, note } from '../kit.js';

const gate = (c = C.sky) => `<rect width="34" height="34" rx="10" fill="${c}"/><path d="M9 26 v-12 a8 8 0 0 1 16 0 v12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`;
/** VPC map shared by several steps. */
const map = ({ d = 0, anim = true } = {}) => `${area(76, 18, 270, 224, 'VPC 10.0.0.0/16', { color: C.lilac, d })}
  ${area(92, 46, 240, 84, 'PUBLIC SUBNET', { color: C.mint, fill: C.mint2, d: d + .1 })}
  ${area(92, 146, 240, 84, 'PRIVATE SUBNET', { color: C.coral, fill: C.coral2, d: d + .2 })}`;

export default {
  id: 'vpc-basics',
  title: 'VPC: your own piece of cloud',
  steps: [
    {
      tag: 'Story',
      title: 'A gated community',
      body: `<p>Picture a gated community. It has a wall around it, a main gate, houses facing the street, and quiet houses at the back that visitors can’t reach directly.</p>
             <p>A <b>[[VPC|vpc]]</b> (Virtual Private Cloud) is that community for your servers: a <b>private network</b> inside AWS that only you control. A VPC belongs to one [[Region]].</p>`,
      key: 'VPC = your own walled network inside AWS.',
      scene: () => svg(`${ground(226)}
        <g class="fadein"><rect x="60" y="54" width="276" height="162" rx="22" fill="#fff" fill-opacity=".7" stroke="${C.lilac}" stroke-width="5"/></g>
        ${at(43, 118, gate(C.lilac), { d: .3 })}
        ${[110, 186, 262].map((x, i) => at(x, 70, server({ led: C.coral }), { s: .9, d: .5 + i * .1 })).join('')}
        ${[110, 186, 262].map((x, i) => at(x, 148, server(), { s: .9, d: .3 + i * .1 })).join('')}
        ${pill(196, 34, 'your VPC', { bg: C.lilac, d: .6 })}
        ${at(4, 120, `<g transform="scale(.8)">${crowd(2)}</g>`, { d: .7 })}
      `, { label: 'A walled area with a gate on the left and six servers inside, visitors outside' }),
    },
    {
      tag: 'Try it',
      title: 'How big is your network?',
      body: `<p>Every VPC gets a range of private [[IP addresses|ip-address]], written as a <b>[[CIDR block|cidr]]</b> like <code>10.0.0.0/16</code>.</p>
             <p>Slide the number after the slash. <b>Smaller number, bigger network.</b> Each step up halves the addresses. In every [[subnet]], AWS keeps 5 for itself.</p>`,
      key: '/16 is huge, /28 is tiny. AWS allows nothing outside that range.',
      mount(el) {
        let n = 24;
        const paint = widget(el, {
          view: '0 0 360 190', label: 'Number of addresses for a chosen CIDR size',
          controls: '<div class="w-ctrl"><label for="cd">Size</label><input id="cd" type="range" min="16" max="28" value="24"/><b id="cv">/24</b></div>',
        }, (sv, ro) => {
          const total = 2 ** (32 - n), fixed = n;
          const cells = Array.from({ length: 32 }, (_, i) => `<rect x="${20 + i * 10}" y="66" width="8" height="22" rx="2.5" fill="${i < fixed ? C.ink2 : C.mint}"/>`).join('');
          const r = 8 + (16 - (n - 16)) * 1.9;
          sv.innerHTML = `${tx(180, 34, `10.0.0.0/${n}`, { size: 24, weight: 800 })}${cells}
            ${tx(20 + fixed * 5, 106, `${fixed} bits fixed`, { size: 10.5, color: C.ink2 })}${tx(20 + fixed * 10 + (32 - fixed) * 5, 58, `${32 - fixed} bits free`, { size: 10.5, color: '#0B7A60' })}
            <circle cx="64" cy="148" r="${r}" fill="${C.mint}" fill-opacity=".3" stroke="${C.mint}" stroke-width="2"/>
            ${tx(120, 146, `${total.toLocaleString('en-US')} addresses`, { size: 15, anchor: 'start', weight: 800 })}
            ${tx(120, 164, `${(total - 5).toLocaleString('en-US')} usable if this is one subnet`, { size: 11, anchor: 'start', color: C.muted })}`;
          ro.innerHTML = note(n <= 18 ? 'Common size for a whole VPC' : n <= 24 ? 'Common size for a subnet' : 'Tiny: easy to run out');
        });
        const r = el.querySelector('#cd');
        r.oninput = () => { n = +r.value; el.querySelector('#cv').textContent = `/${n}`; paint(); };
      },
    },
    {
      tag: 'Big idea',
      title: 'Subnets: streets inside your VPC',
      body: `<p>You split a VPC into <b>[[subnets|subnet]]</b>. Each one lives in <b>exactly one [[AZ|az]]</b>. So to survive a zone failure, you make the same subnets in two or more AZs.</p>
             <ul><li><b>Public subnet</b>: has a direct route to the internet. Good for things visitors must reach.</li>
             <li><b>Private subnet</b>: has no direct route. Good for databases and app servers.</li></ul>`,
      key: 'One subnet = one AZ. Make pairs across AZs.',
      scene: () => svg(`
        ${area(10, 14, 340, 232, 'VPC', { color: C.lilac })}
        ${[0, 1].map((i) => `${area(22 + i * 162, 40, 152, 196, `AZ ${'ab'[i]}`, { color: C.sky, d: .15 + i * .15 })}
          ${area(32 + i * 162, 64, 132, 76, 'PUBLIC', { color: C.mint, fill: C.mint2, dash: false, d: .4 + i * .2 })}${at(96 + i * 162, 72, server(), { s: .85, d: .6 + i * .2 })}
          ${area(32 + i * 162, 150, 132, 76, 'PRIVATE', { color: C.coral, fill: C.coral2, dash: false, d: .7 + i * .2 })}${at(96 + i * 162, 164, db(), { s: .95, d: .9 + i * .2 })}`).join('')}
      `, { label: 'A VPC across two zones, each with a public subnet holding a server and a private subnet holding a database' }),
    },
    {
      tag: 'Big idea',
      title: 'What makes a subnet “public”?',
      body: `<p>There’s no “public” switch. It depends on two things:</p>
             <ul><li>An <b>[[internet gateway|internet-gateway]]</b>: the VPC’s main gate.</li>
             <li>A <b>[[route table|route-table]]</b>: signposts that say where traffic goes.</li></ul>
             <p>If a subnet’s signpost says “everything else → internet gateway”, it’s public. The server also needs a <b>public IP address</b> to be reached.</p>`,
      key: 'A route to the internet gateway makes a subnet public.',
      scene: () => svg(`
        <g class="rise"><rect x="24" y="28" width="312" height="110" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><path d="M24 44 a16 16 0 0 1 16 -16 h280 a16 16 0 0 1 16 16 v12 h-312z" fill="${C.ink2}"/>${tx(40, 47, 'Going to…', { color: '#fff', anchor: 'start' })}${tx(190, 47, 'Send it to…', { color: '#fff', anchor: 'start' })}
        ${tx(40, 80, '10.0.0.0/16', { anchor: 'start', size: 12.5 })}${tx(190, 80, 'local (inside VPC)', { anchor: 'start', size: 12.5, color: C.ink2 })}<path d="M40 94 H320" stroke="#E2E5F6" stroke-width="1.5"/>${tx(40, 118, '0.0.0.0/0', { anchor: 'start', size: 12.5 })}${tx(190, 118, 'internet gateway', { anchor: 'start', size: 12.5, color: '#0B7A60' })}</g>
        ${txt(40, 158, '0.0.0.0/0 means “anywhere else”', { size: 11, anchor: 'start', color: C.muted, d: .6 })}
        ${at(50, 174, server(), { s: .85, d: .7 })}${flow('M92 200 L 166 200', { color: C.mint, dur: 1, dots: 2, delay: .9 })}${at(168, 183, gate(C.mint), { d: .8 })}${flow('M204 200 L 260 200', { color: C.mint, dur: 1, dots: 2, delay: 1.1 })}${at(288, 198, globe(22), { d: 1, anim: 'fadein' })}
      `, { label: 'A route table sends local traffic inside the VPC and everything else to the internet gateway' }),
    },
    {
      tag: 'Big idea',
      title: 'NAT gateway: a one-way door',
      body: `<p>Servers in a private subnet still need updates from the internet. But nobody outside should be able to start a conversation with them.</p>
             <p>A <b>[[NAT gateway|nat-gateway]]</b> solves this. Private servers can go <b>out</b> through it and get replies. Strangers can’t come <b>in</b>.</p>`,
      key: 'Out: yes. Uninvited visitors in: no.',
      scene: () => svg(`
        ${area(104, 22, 244, 210, 'VPC', { color: C.lilac })}
        ${at(286, 138, server({ led: C.coral }), { s: 1, d: .2 })}${pill(290, 218, 'private server', { bg: C.coral, size: 10, d: .3 })}
        ${at(158, 92, `<rect width="58" height="58" rx="16" fill="${C.sun}"/><path d="M42 29 H16 M26 19 l-11 10 l11 10" stroke="${C.ink}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, { d: .5 })}${pill(187, 76, 'NAT gateway', { bg: C.ink, size: 10, d: .6 })}
        ${at(42, 96, globe(28), { anim: 'fadein', d: .2 })}
        ${flow('M284 158 C 250 150, 240 126, 218 122', { color: C.mint, dur: 1.2, dots: 2, delay: .8 })}${flow('M156 116 L 74 100', { color: C.mint, dur: 1.2, dots: 2, delay: 1 })}
        ${flow('M48 132 C 54 180, 90 190, 120 190', { color: C.coral, dur: 1.4, dots: 1, delay: 1.4 })}${at(120, 178, cross(), { d: 1.5 })}
        ${txt(202, 196, 'strangers blocked', { size: 10.5, color: '#B5321E', d: 1.6 })}
      `, { label: 'A private server goes out to the internet through a NAT gateway while uninvited traffic is blocked' }),
    },
    {
      tag: 'Try it',
      title: 'Send some traffic',
      body: `<p>Pick a trip and see whether it works, and which door it uses.</p>`,
      key: 'Public: two-way. Private: out only, through NAT.',
      mount(el) {
        let sel = 'web';
        const T = {
          web: { ok: true, p: 'M28 70 L 72 88 L 200 92', c: C.mint, m: 'Visitor → internet gateway → web server' },
          hack: { ok: false, p: 'M28 70 C 40 150, 56 180, 84 188', c: C.coral, m: 'No route in: the database can’t be reached from outside' },
          app: { ok: true, p: 'M222 128 L 222 166', c: C.mint, m: 'Inside the VPC, the local route connects them' },
          upd: { ok: true, p: 'M244 186 C 290 176, 302 140, 302 108 C 270 48, 130 60, 72 88 L 28 70', c: C.sun, m: 'Out through NAT, then the internet gateway' },
        };
        const paint = widget(el, {
          view: '0 12 360 236', label: 'VPC map with a chosen traffic path',
          controls: pills([['web', 'Visitor → website'], ['hack', 'Stranger → database'], ['app', 'Website → database'], ['upd', 'Database → updates']], sel),
        }, (sv, ro) => {
          const t = T[sel];
          sv.innerHTML = `${map()}<g transform="translate(26 66)">${globe(20)}</g>${tx(28, 106, 'internet', { size: 10 })}
            <g transform="translate(59 72)">${gate(C.lilac)}</g>
            <g transform="translate(202 52) scale(.95)">${server()}</g>${tx(222, 125, 'website', { size: 10 })}
            <g transform="translate(280 64)"><rect width="44" height="44" rx="12" fill="${C.sun}"/>${tx(22, 27, 'NAT', { size: 12, weight: 800 })}</g>
            <g transform="translate(204 162)">${db()}</g>${tx(222, 224, 'database', { size: 10 })}
            ${flow(t.p, { color: t.c, dur: sel === 'upd' ? 2.4 : 1.3, dots: 2 })}${t.ok ? '' : `<g transform="translate(76 178)">${cross()}</g>`}`;
          ro.innerHTML = t.ok ? good(`✅ ${t.m}`) : bad(`⛔ ${t.m}`);
          press(el, sel);
        });
        el.onclick = (e) => { const b = e.target.closest('[data-v]'); if (b) { sel = b.dataset.v; paint(); } };
      },
    },
    {
      tag: 'Careful',
      title: 'The NAT gateway surprise',
      body: `<p>A VPC, its subnets, route tables and internet gateway are <b>free</b>. A NAT gateway is not.</p>
             <p>In Mumbai it costs <b>$0.056 an hour</b>, about <b>$41 a month</b>, plus $0.056 for each GB passing through (December 2026). Many learners leave one running and get a surprise. Delete it when you finish practising.</p>
             <p>Public IPv4 addresses also cost $0.005 an hour each.</p>`,
      key: 'NAT gateways bill every hour, even when idle.',
      scene: () => svg(`
        ${card(18, 26, 154, 190, { title: '', d: .1 })}${pill(95, 46, 'Free', { bg: C.mint, size: 13, d: .2 })}
        ${['VPC', 'Subnets', 'Route tables', 'Internet gateway'].map((t, i) => `${at(34, 70 + i * 34, check(), { s: .85, d: .3 + i * .12 })}${txt(62, 84 + i * 34, t, { size: 12, anchor: 'start', d: .35 + i * .12 })}`).join('')}
        ${card(188, 26, 154, 190, { title: '', d: .6, fill: C.sun2 })}${pill(265, 46, 'NAT gateway', { bg: C.coral, size: 13, d: .7 })}
        ${txt(265, 106, '~$41', { size: 34, head: true, d: .9 })}${txt(265, 126, 'a month, if left on', { size: 11, color: C.ink2, d: 1 })}${txt(265, 152, '+ $0.056 per GB', { size: 12, d: 1.2 })}${at(253, 172, coin('$'), { s: 1.1, d: 1.3 })}
      `, { label: 'VPC, subnets, route tables and internet gateway are free; a NAT gateway costs about 41 dollars a month in Mumbai' }),
    },
    {
      tag: 'Recap',
      title: 'Your network map',
      body: `<ul><li><b>VPC</b>: your private network in one Region.</li><li><b>Subnet</b>: a slice of it in one AZ.</li><li><b>Public</b>: has a route to the internet gateway.</li><li><b>Private</b>: goes out through a NAT gateway, can’t be called from outside.</li></ul>
             <p>New AWS accounts come with a <b>default VPC</b> in each Region, so you can launch a server before building your own.</p>`,
      scene: () => svg(`${map()}${at(24, 70, globe(18), { anim: 'fadein' })}${at(59, 72, gate(C.lilac), { d: .3 })}${at(204, 58, server(), { s: .95, d: .4 })}${at(206, 168, db(), { d: .6 })}${at(266, 152, nimbus({ mood: 'wink' }), { s: .9, anim: 'float', d: .9 })}`, { label: 'Recap map: internet gateway, public subnet with a server, private subnet with a database' }),
    },
  ],
  quiz: [
    { q: 'What makes a subnet public?', options: ['Its name', 'A route to an internet gateway', 'Having many servers', 'Being in India'], answer: 1, why: 'Its [[route table|route-table]] sends outside traffic to an [[internet gateway|internet-gateway]].' },
    { q: 'Where should a customer database normally live?', options: ['In a public subnet', 'In a private subnet', 'On an edge location', 'Outside the VPC'], answer: 1, why: 'A private subnet has no direct route from the internet, so strangers can’t reach it.' },
    { q: 'A private server needs software updates. What lets it reach out safely?', options: ['A NAT gateway', 'A bigger subnet', 'A public database', 'A snapshot'], answer: 0, why: 'A [[NAT gateway|nat-gateway]] lets it start connections out, and blocks uninvited ones coming in.' },
    { q: 'Which network is bigger?', options: ['10.0.0.0/28', '10.0.0.0/24', '10.0.0.0/16', 'They’re equal'], answer: 2, why: 'A smaller number after the slash means more addresses. /16 has 65,536.' },
    { q: 'How many Availability Zones does one subnet cover?', options: ['Exactly one', 'Two', 'All of them', 'It changes daily'], answer: 0, why: 'One [[subnet]], one [[AZ|az]]. For high availability, use subnets in several AZs.' },
  ],
  recap: 'A <b>VPC</b> is your private network. <b>Public subnets</b> have a route to the internet gateway. <b>Private</b> ones go out through NAT.',
  sources: [
    { label: 'AWS Docs: What is Amazon VPC?', url: 'https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html' },
    { label: 'AWS Docs: Subnets (public and private)', url: 'https://docs.aws.amazon.com/vpc/latest/userguide/configure-subnets.html' },
    { label: 'AWS Docs: Subnet CIDR blocks and the five reserved addresses', url: 'https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html' },
    { label: 'AWS Docs: NAT gateways', url: 'https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html' },
    { label: 'AWS: VPC pricing (NAT and public IPv4)', url: 'https://aws.amazon.com/vpc/pricing/' },
  ],
};
