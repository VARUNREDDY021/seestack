import { svg, at, C, server, person, crowd, clock, check, cross, warn, coin, db, boxPkg, flow, pill, txt, bubble, nimbus, ground } from '../art.js';
import { card, list, grid, area, tx, widget, good, bad, note, code } from '../kit.js';

const thermo = `<rect x="14" y="0" width="18" height="62" rx="9" fill="#fff" stroke="${C.ink2}" stroke-width="3"/><circle cx="23" cy="68" r="15" fill="${C.coral}" stroke="${C.ink2}" stroke-width="3"/><rect x="19" y="26" width="8" height="40" rx="4" fill="${C.coral}"/>`;

export default {
  id: 'auto-scaling',
  title: 'Auto Scaling',
  steps: [
    {
      tag: 'Story',
      title: 'The lunchtime canteen',
      body: `<p>At 11 am a canteen needs two cooks. At 1 pm it needs eight. At 4 pm, two again. A smart manager calls in extra cooks for lunch and sends them home after.</p>
             <p><b>[[Auto Scaling|auto-scaling]]</b> does this with servers: it adds them when it’s busy and removes them when it’s quiet. You pay for the extra ones only while they run.</p>`,
      key: 'Busy? Add servers. Quiet? Remove them.',
      scene: () => svg(`
        <path d="M20 214 H340" stroke="#C9D3F5" stroke-width="4" stroke-linecap="round"/>
        ${[['11 am', 1], ['1 pm', 4], ['4 pm', 1]].map(([t, n], i) => `${Array.from({ length: n }, (_, k) => at([38, 126, 290][i] + (k % 2) * 48, (n > 1 ? 70 : 138) + Math.floor(k / 2) * 70, server({ led: [C.mint, C.coral, C.mint][i] }), { s: .95, d: .2 + i * .4 + k * .12 })).join('')}${txt([59, 172, 311][i], 234, t, { size: 12, d: .3 + i * .4 })}`).join('')}
        ${pill(172, 46, 'lunch rush', { bg: C.coral, d: 1 })}
      `, { label: 'One server at 11 am, four at 1 pm, one again at 4 pm' }),
    },
    {
      tag: 'Big idea',
      title: 'Three numbers run the show',
      body: `<p>You make an <b>Auto Scaling group</b> and give it three numbers:</p>
             <ul><li><b>Minimum</b>: never fewer than this, even at 3 am.</li><li><b>Desired</b>: how many should be running right now.</li><li><b>Maximum</b>: never more than this, so costs can’t run away.</li></ul>
             <p>The group moves the desired number up and down between the other two.</p>`,
      key: 'Minimum protects your users. Maximum protects your wallet.',
      scene: () => svg(`
        ${[0, 1, 2, 3, 4, 5].map((i) => `<g transform="translate(${28 + i * 52} 92)"><g class="pop" style="--d:${.1 + i * .12}s">${i < 4 ? server({ led: i < 2 ? C.mint : C.sun }) : `<rect width="44" height="62" rx="8" fill="none" stroke="#A9B4DE" stroke-width="2" stroke-dasharray="5 4"/>`}</g></g>`).join('')}
        ${[[2, 'minimum 2', C.mint, 190], [4, 'desired 4', C.sun, 60], [6, 'maximum 6', C.coral, 230]].map(([n, t, c, y], i) => `<g class="fadein" style="--d:${.9 + i * .3}s"><path d="M24 ${y > 100 ? y - 14 : y + 14} H${24 + n * 52}" stroke="${c}" stroke-width="4" stroke-linecap="round"/></g>${pill(24 + n * 26, y, t, { bg: c, fg: i === 1 ? C.ink : '#fff', size: 10, d: 1 + i * .3 })}`).join('')}
      `, { label: 'Six slots: minimum two servers, desired four running, maximum six' }),
    },
    {
      tag: 'Big idea',
      title: 'The recipe and the repair',
      body: `<p>New servers need no hands. A <b>[[launch template|launch-template]]</b> holds the recipe: which [[AMI]], which size, which [[security group|security-group]].</p>
             <p>The group also <b>heals itself</b>. If a server dies, it starts a replacement to get back to the desired number. And it spreads servers over your chosen [[AZs|az]].</p>
             <p>Auto Scaling has no fee of its own. You pay for the servers it runs.</p>`,
      key: 'It scales, and it also replaces broken servers.',
      scene: () => svg(`
        ${code(14, 30, 138, [['Launch template', '#FFD97A'], 'image: shop-v12', 'size: t3.micro', 'firewall: web'], { size: 10.4 })}
        ${flow('M154 74 C 200 74, 260 80, 288 108', { color: C.sun, dur: 1.3, dots: 1, delay: .9 })}
        ${at(40, 148, server(), { s: 1.1, d: .2 })}${at(120, 148, server(), { s: 1.1, d: .3 })}${at(200, 148, server({ off: true }), { s: 1.1, d: .4 })}${at(228, 136, cross(), { d: .7 })}${at(278, 114, server({ led: C.sun }), { s: 1.1, d: 1.3 })}
        ${txt(224, 234, 'failed', { size: 11, color: '#B5321E', d: .8 })}${pill(300, 198, 'new one', { bg: C.mint, size: 10, d: 1.5 })}
      `, { label: 'A launch template creates a new server to replace one that failed' }),
    },
    {
      tag: 'Big idea',
      title: 'Set it like a thermostat',
      body: `<p>Set an air conditioner to 24° and it works out when to run. <b>Target tracking</b> is the same idea: “keep average CPU near <b>50%</b>”.</p>
             <p>CPU goes above? Add servers. Well below? Remove some, carefully. You choose the target and AWS does the sums.</p>
             <p>If you know the busy time, you can also <b>schedule</b> it: “10 servers at 8:45 every weekday”.</p>`,
      key: 'Pick a target. Auto Scaling steers towards it.',
      scene: () => svg(`
        ${at(36, 66, thermo, { s: 1.5 })}${pill(70, 46, 'target 50%', { bg: C.coral, d: .2 })}
        ${card(142, 42, 200, 50, { title: 'CPU 80%: too hot', lines: ['add servers'], icon: `<text x="13" y="21" text-anchor="middle" font-size="24" font-weight="800" fill="${C.coral}">+</text>`, color: C.coral, d: .5 })}
        ${card(142, 104, 200, 50, { title: 'CPU 50%: just right', lines: ['do nothing'], icon: check(), color: C.mint, d: .8 })}
        ${card(142, 166, 200, 50, { title: 'CPU 15%: too cold', lines: ['remove some'], icon: `<text x="13" y="20" text-anchor="middle" font-size="24" font-weight="800" fill="${C.sky}">–</text>`, color: C.sky, d: 1.1 })}
      `, { label: 'A thermostat set to 50 percent CPU: add servers when hot, remove when cold' }),
    },
    {
      tag: 'Try it',
      title: 'Run the group yourself',
      body: `<p>Change the number of visitors. The group keeps CPU near <b>50%</b>. Then lower the <b>maximum</b> and see what happens in a rush.</p>
             <p>In this example one server is at 100% CPU with 200 visitors. In real life new servers also take a few minutes to get ready.</p>`,
      key: 'A maximum set too low means a slow site on your best day.',
      mount(el) {
        let v = 300, max = 8; const min = 2;
        const paint = widget(el, {
          view: '0 0 360 190', label: 'Servers added or removed to keep CPU near fifty percent',
          controls: '<div class="w-ctrl"><label for="vs">Visitors</label><input id="vs" type="range" min="0" max="1400" step="50" value="300"/><b id="vv">300</b></div><div class="w-ctrl"><label for="mx">Maximum</label><input id="mx" type="range" min="2" max="14" value="8"/><b id="mv">8</b></div>',
        }, (sv, ro) => {
          const want = Math.ceil(v / 100), n = Math.max(min, Math.min(max, want)), cpu = Math.round(v / (n * 200) * 100);
          const hot = cpu > 80, shown = Math.min(cpu, 100);
          sv.innerHTML = `${Array.from({ length: 14 }, (_, i) => { const x = 14 + (i % 7) * 37, y = 14 + Math.floor(i / 7) * 78; return i < n ? `<g transform="translate(${x} ${y}) scale(.72)">${server({ led: hot ? C.coral : C.mint })}</g>` : i < max ? `<rect x="${x}" y="${y}" width="32" height="45" rx="6" fill="none" stroke="#B4BFE6" stroke-width="1.6" stroke-dasharray="4 3"/>` : ''; }).join('')}
            <rect x="296" y="14" width="30" height="138" rx="10" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><rect x="296" y="${152 - shown * 1.38}" width="30" height="${shown * 1.38}" rx="10" fill="${hot ? C.coral : C.mint}"/><path d="M288 83 H334" stroke="${C.ink}" stroke-width="2" stroke-dasharray="4 3"/>${tx(340, 87, '50', { size: 10 })}
            ${tx(311, 172, `CPU ${shown}%`, { size: 12 })}${tx(140, 178, `${n} server${n > 1 ? 's' : ''} running (min ${min}, max ${max})`, { size: 12 })}`;
          ro.innerHTML = cpu > 100 ? bad('Overloaded: stuck at the maximum') : hot ? bad('Very hot: raise the maximum') : want < min ? good('Quiet: the minimum stays on') : want > max ? note('At the maximum, running warm') : good('Comfortable: near the 50% target');
        });
        el.querySelector('#vs').oninput = (e) => { v = +e.target.value; el.querySelector('#vv').textContent = v; paint(); };
        el.querySelector('#mx').oninput = (e) => { max = +e.target.value; el.querySelector('#mv').textContent = max; paint(); };
      },
    },
    {
      tag: 'Careful',
      title: 'Servers must be replaceable',
      body: `<p>Auto Scaling can remove <b>any</b> server. If a customer’s cart is stored only on that server, the cart goes with it.</p>
             <p>So keep nothing precious on the server. Put carts in [[DynamoDB|dynamodb]], files in [[S3|s3]] and data in [[RDS|rds]]. We call such servers <b>[[stateless]]</b>: any one can serve anyone.</p>`,
      key: 'Keep data outside the server, so servers can come and go.',
      scene: () => svg(`
        ${area(12, 24, 160, 198, 'CART ON THE SERVER', { color: C.coral })}${at(62, 66, server({ off: true }), { s: 1.3 })}${at(102, 56, cross(), { d: .4 })}${txt(92, 176, 'server removed', { size: 11, d: .5 })}${txt(92, 194, 'cart lost', { size: 12, color: '#B5321E', d: .6 })}
        ${area(188, 24, 160, 198, 'CART IN A DATABASE', { color: C.mint, d: .6 })}${at(204, 66, server(), { s: 1, d: .8 })}${at(286, 66, server(), { s: 1, d: .9 })}${at(246, 146, db(C.sky), { s: 1.05, d: 1 })}${flow('M226 132 L 252 150', { color: C.mint, dur: .7, dots: 1, delay: 1.2 })}${flow('M308 132 L 278 150', { color: C.mint, dur: .7, dots: 1, delay: 1.3 })}${txt(268, 212, 'cart is safe', { size: 12, color: '#0B6B54', d: 1.4 })}
      `, { label: 'A cart stored on a server is lost with it; a cart in a database is safe' }),
    },
    {
      tag: 'Recap',
      title: 'Scaling on autopilot',
      body: `<ul><li><b>Min, desired, max</b> set the limits.</li><li><b>Target tracking</b> works like a thermostat.</li><li>Broken servers are <b>replaced</b>.</li><li>Keep servers <b>stateless</b>.</li></ul>
             <p>With a [[load balancer|load-balancer]] in front, new servers join in automatically.</p>`,
      scene: () => svg(`${ground()}${[0, 1, 2, 3].map((i) => at(24 + i * 54, 150 - i * 22, server({ led: i > 1 ? C.sun : C.mint }), { s: 1, d: i * .25 })).join('')}${at(246, 120, nimbus({ mood: 'wow' }), { s: 1.2, anim: 'float', d: 1 })}`, { label: 'Recap: servers added step by step' }),
    },
  ],
  quiz: [
    { q: 'A group has minimum 2, desired 4, maximum 6. One server crashes. What happens?', options: ['It stays at 3', 'A replacement starts, back to 4', 'All servers stop', 'It jumps to 6'], answer: 1, why: 'The group always works to match the desired number.' },
    { q: 'What does a target of “50% CPU” do?', options: ['Cuts your bill in half', 'Adds or removes servers to keep CPU near 50%', 'Stops servers at 50%', 'Uses half of each server’s disk'], answer: 1, why: 'Target tracking works like a thermostat.' },
    { q: 'Why set a maximum?', options: ['To limit costs if traffic goes wild', 'Because AWS charges for it', 'To make servers faster', 'To turn off health checks'], answer: 0, why: 'It caps how many servers can run. Set it high enough for your real busy days, though.' },
    { q: 'Where should shopping carts be kept when servers come and go?', options: ['On one server’s disk', 'In a shared database', 'In the server’s memory', 'Nowhere'], answer: 1, why: 'Then the servers are [[stateless]] and any of them can be removed safely.' },
  ],
  recap: '<b>Auto Scaling</b> keeps the right number of servers running between your minimum and maximum, and replaces broken ones.',
  sources: [
    { label: 'AWS Docs: What is Amazon EC2 Auto Scaling?', url: 'https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html' },
    { label: 'AWS Docs: Target tracking scaling policies', url: 'https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html' },
    { label: 'AWS: EC2 Auto Scaling FAQs (no additional fees)', url: 'https://aws.amazon.com/ec2/autoscaling/faqs/' },
  ],
};
