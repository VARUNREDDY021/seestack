import { svg, at, C, server, person, phone, crowd, globe, db, check, cross, warn, clock, coin, flow, pill, txt, nimbus, ground, datacenter } from '../art.js';
import { card, list, area, tx, widget, good, bad, note, code, versus, sortGame } from '../kit.js';
import { bot, shield, eye, doc } from '../icons.js';

const lb = (c = C.lilac) => `<rect width="56" height="56" rx="18" fill="${c}"/><path d="M12 28 H24 M24 28 L40 14 M24 28 H42 M24 28 L40 42" stroke="#fff" stroke-width="3.6" fill="none" stroke-linecap="round"/>`;

export default {
  id: 'waf-shield',
  title: 'WAF and Shield: stopping bad traffic',
  steps: [
    {
      tag: 'Story',
      title: 'A crowd that isn’t shopping',
      body: `<p>A rival pays a thousand people to stand in your shop doorway. They buy nothing. They only block the door, and your real customers give up.</p>
             <p>Online this is a <b>[[DDoS attack|ddos]]</b>: many hijacked computers flood a website with traffic until real visitors can’t get in.</p>`,
      key: 'DDoS: so much fake traffic that real people can’t enter.',
      scene: () => svg(`${ground()}
        ${at(236, 74, `<rect width="100" height="122" rx="12" fill="${C.sky2}"/><rect x="-6" y="-10" width="112" height="20" rx="8" fill="${C.sky}"/><rect x="30" y="54" width="40" height="68" rx="5" fill="${C.ink2}"/>${tx(50, 34, 'your shop', { size: 12 })}`)}
        ${Array.from({ length: 13 }, (_, i) => at(94 + (i % 5) * 29 + (Math.floor(i / 5) % 2) * 11, 100 + Math.floor(i / 5) * 33, bot(), { s: 1, d: .2 + i * .05 })).join('')}
        ${at(22, 136, person({ color: C.mint }), { s: 1.2, d: .9 })}${pill(48, 120, 'can’t get in', { bg: C.coral, size: 10, d: 1.2 })}
      `, { label: 'A crowd of robots blocks a shop door while a real customer waits outside' }),
    },
    {
      tag: 'Big idea',
      title: 'Shield: already switched on',
      body: `<p><b>AWS [[Shield|shield]] Standard</b> protects every AWS customer against the most common network floods. It’s automatic, with <b>no extra charge</b>.</p>
             <p><b>Shield Advanced</b> is for big targets. It adds stronger protection and expert help, for <b>$3,000 a month</b> with a one-year commitment, plus data fees. Most small sites never need it.</p>`,
      key: 'Standard: free and automatic. Advanced: for big targets.',
      scene: () => svg(versus({ title: 'Standard', color: C.mint, icon: `<g transform="translate(-2 2) scale(1.7)">${shield()}</g>`, lines: ['for everyone', 'always on', 'common floods', 'no extra charge'] }, { title: 'Advanced', color: C.lilac, icon: `<g transform="translate(-2 2) scale(1.7)">${shield(C.lilac)}</g>`, lines: ['for big targets', 'expert help', 'larger attacks', '$3,000 a month'] }, { y: 18, h: 204 }), { label: 'Shield Standard is free for all; Shield Advanced costs $3,000 a month' }),
    },
    {
      tag: 'Big idea',
      title: 'WAF: the guard who reads',
      body: `<p>A [[security group|security-group]] only looks at the <b>door number</b>. Port 443 is open for customers, so a trick hidden inside a normal web request walks straight in.</p>
             <p><b>AWS [[WAF|waf]]</b> (web application firewall) <b>opens each request and reads it</b>. Something nasty? Blocked. You place it in front of [[CloudFront|cloudfront]], an Application [[Load Balancer|load-balancer]] or a REST API.</p>`,
      key: 'Security group checks the door. WAF reads the letter.',
      scene: () => svg(`
        ${at(12, 44, phone(), { s: 1 })}${at(14, 148, bot(), { s: 1.4, d: .2 })}
        ${flow('M50 78 L 136 106', { color: C.mint, dur: 1.2, dots: 1, delay: .3 })}${flow('M56 166 L 136 136', { color: C.coral, dur: 1.2, dots: 1, delay: .5 })}${pill(104, 66, 'buy shoes', { bg: C.mint, size: 10, d: .4 })}${pill(106, 182, 'nasty trick', { bg: C.coral, size: 10, d: .6 })}
        ${at(142, 88, `<rect width="70" height="70" rx="20" fill="${C.ink}"/><g transform="translate(13 13) scale(1.7)">${eye()}</g>`, { d: .4 })}${txt(177, 178, 'WAF', { size: 14, d: .5 })}
        ${flow('M216 122 L 282 122', { color: C.mint, dur: 1, dots: 1, delay: 1 })}${at(288, 88, server(), { s: 1.1, d: .8 })}${at(166, 66, cross(), { d: 1.2 })}
      `, { label: 'WAF reads two requests, lets the shopping one through and blocks the nasty one' }),
    },
    {
      tag: 'Big idea',
      title: 'Two classic tricks',
      body: `<ul><li><b>[[SQL injection|sql-injection]]:</b> someone types a piece of database language into a form, hoping your database will obey it.</li>
             <li><b>[[Cross-site scripting|xss]]:</b> someone posts a comment that hides a small program, hoping it runs on other visitors’ screens.</li></ul>
             <p>AWS offers <b>ready-made rule groups</b> that catch many common tricks like these, so you needn’t write every rule yourself.</p>
             <p>WAF is a helper. Your own code must still check what people type.</p>`,
      key: 'Never trust what’s typed into a form.',
      scene: () => svg(`
        ${[['Your name:', 'Asha', C.mint, '#0B6B54', 'a real name'], ['Your name:', '’ OR 1=1 --', C.coral, '#B5321E', 'a database command'], ['Comment:', '<script>…', C.coral, '#B5321E', 'a hidden program']].map(([l, v, c, fg, s], i) => `<g transform="translate(22 ${22 + i * 66})"><g class="rise" style="--d:${i * .3}s"><rect width="300" height="56" rx="16" fill="#fff" stroke="${c}" stroke-width="2.2"/>${tx(16, 22, l, { size: 10.5, anchor: 'start', color: C.muted })}<text x="16" y="42" font-size="14" font-weight="700" fill="${fg}" font-family="ui-monospace, Menlo, monospace">${v.replace('<', '&lt;')}</text>${tx(252, 34, s, { size: 10.5, anchor: 'end', color: fg })}<g transform="translate(264 17)">${i ? cross() : check()}</g></g></g>`).join('')}
      `, { label: 'Three form entries: a real name is fine, a database command and a hidden program are not' }),
    },
    {
      tag: 'Try it',
      title: 'You are the WAF',
      body: `<p>Read each request and decide. Careful: blocking a real customer is a mistake too.</p>`,
      mount: (el) => sortGame(el, {
        prompt: 'Let it in?',
        bins: [{ id: 'ok', name: 'Allow', sub: 'looks normal' }, { id: 'no', name: 'Block', sub: 'looks nasty' }],
        items: [
          ['Search for: “red shoes size 7”', 'ok', 'Just somebody shopping.'],
          ['Login name: “admin’ OR 1=1 --”', 'no', 'That’s database language in a name field: SQL injection.'],
          ['The same address asks for the login page 4,000 times in 5 minutes', 'no', 'No person does that. It’s probably guessing passwords.'],
          ['Comment: “Great shop, thank you! 👍”', 'ok', 'A happy customer.'],
          ['Comment: “<script>steal()</script>”', 'no', 'A hidden program: cross-site scripting.'],
        ],
      }),
    },
    {
      tag: 'Try it',
      title: 'Set the speed limit',
      body: `<p>A <b>rate-based rule</b> blocks an address that sends too many requests. WAF counts over the last 5 minutes unless you change it.</p>
             <p>Here are five callers. Find a limit that stops the robots and leaves people alone.</p>`,
      key: 'Too low blocks customers. Too high lets robots in.',
      mount(el) {
        const W = [['Asha', 40, 0], ['Ravi', 90, 0], ['Office, 30 people', 620, 0], ['Robot A', 1500, 1], ['Robot B', 2900, 1]];
        let lim = 100;
        const paint = widget(el, {
          view: '0 0 360 190', label: 'Requests from five callers compared with the limit',
          controls: `<label class="w-ctrl">Limit <input type="range" data-l min="50" max="3000" step="50" value="${lim}"></label>`,
        }, (sv, ro) => {
          const X = (n) => 104 + n / 3000 * 196; let hurt = 0, inn = 0;
          sv.innerHTML = W.map(([n, r, b], i) => { const out = r > lim, p0 = Math.min(306, X(r) + 6), lx = p0 < X(lim) + 5 && p0 + 24 > X(lim) ? X(lim) + 7 : p0; if (out && !b) hurt++; if (!out && b) inn++; return `${tx(98, 37 + i * 32, n.split(',')[0], { size: 11, anchor: 'end' })}<rect x="104" y="${23 + i * 32}" width="${Math.max(5, X(r) - 104)}" height="21" rx="7" fill="${b ? C.coral : C.sky}" opacity="${out ? .35 : 1}"/>${tx(lx, 38 + i * 32, out ? '🚫' : r.toLocaleString('en-IN'), { size: 11, anchor: 'start' })}`; }).join('') + `<path d="M${X(lim)} 12 V182" stroke="${C.ink}" stroke-width="2.6" stroke-dasharray="6 5"/>`;
          ro.innerHTML = `${note(`Limit: ${lim.toLocaleString('en-IN')}`)}${hurt ? bad(`${hurt} real customer${hurt > 1 ? 's' : ''} blocked`) : ''}${inn ? bad(`${inn} robot${inn > 1 ? 's' : ''} still in`) : ''}${!hurt && !inn ? good('Robots out, people in!') : ''}`;
        });
        el.oninput = (e) => { lim = +e.target.value; paint(); };
        return () => { el.oninput = null; };
      },
    },
    {
      tag: 'Careful',
      title: 'Count first, block later',
      body: `<p>A new rule may block real customers by accident. So start it in <b>Count</b> mode: it only notes what it <b>would</b> have blocked. Check the notes, then switch to <b>Block</b>.</p>
             <p><small>Price: AWS WAF pricing changes on <b>1 February 2027</b>. From then it’s $0.01 an hour for each protected resource (about $7.30 a month) plus $0.60 per million requests. Until then, it’s $5 a month per web ACL, $1 per rule and $0.60 per million requests.</small></p>`,
      key: 'Test every new rule in Count mode.',
      scene: () => svg(`
        ${[['1', 'Count', 'only writes it down', C.sun, C.ink], ['2', 'Check', 'any real customers in there?', C.sky, '#fff'], ['3', 'Block', 'now switch it on', C.mint, '#fff']].map(([n, t, s, c, fg], i) => `<g transform="translate(34 ${20 + i * 68})"><g class="rise" style="--d:${.1 + i * .35}s"><rect width="262" height="58" rx="17" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><circle cx="33" cy="29" r="18" fill="${c}"/>${tx(33, 34, n, { size: 15, color: fg, weight: 800 })}${tx(64, 26, t, { size: 14, anchor: 'start', weight: 800 })}${tx(64, 43, s, { size: 11, anchor: 'start', color: C.muted })}</g></g>`).join('')}
      `, { label: 'Three steps: count, check, block' }),
    },
    {
      tag: 'Recap',
      title: 'Layers of guards',
      body: `<p>Good security has several layers, so one mistake isn’t the end:</p>
             <ul><li><b>Shield</b> absorbs floods.</li><li><b>WAF</b> reads web requests.</li><li>The <b>load balancer</b> is the only public door.</li><li><b>Security groups</b> guard the private servers.</li></ul>`,
      scene: () => svg(`
        ${[[170, C.lilac2, C.lilac, 'Shield'], [130, C.sky2, C.sky, 'WAF'], [90, C.mint2, C.mint, 'security group']].map(([r, f, c], i) => `<g class="pop" style="--d:${i * .3}s"><ellipse cx="180" cy="142" rx="${r}" ry="${r * .66}" fill="${f}" stroke="${c}" stroke-width="2.4"/></g>`).join('')}
        ${txt(180, 46, 'Shield', { size: 12.5, color: '#5638C9', d: .2 })}${txt(180, 74, 'WAF', { size: 12.5, color: '#2448B8', d: .5 })}${txt(180, 101, 'security group', { size: 11.5, color: '#0B6B54', d: .8 })}${at(138, 116, server(), { s: .95, d: 1 })}${at(192, 124, db(), { s: 1, d: 1.1 })}
      `, { label: 'Recap: Shield, WAF and security groups as rings around the servers' }),
    },
  ],
  quiz: [
    { q: 'What is a DDoS attack?', options: ['Stealing one password', 'Flooding a site with traffic from many computers', 'Deleting a database', 'A slow internet line'], answer: 1, why: 'Real visitors can’t get through the fake crowd. See [[DDoS|ddos]].' },
    { q: 'What do you pay for Shield Standard?', options: ['$3,000 a month', '$5 a month', 'Nothing extra', 'Per attack'], answer: 2, why: 'Every AWS customer has it automatically.' },
    { q: 'Port 443 is open and a nasty trick arrives inside a web request. Which guard can spot it?', options: ['Security group', 'AWS WAF', 'Route table', 'EBS'], answer: 1, why: '[[WAF|waf]] reads the content of web requests. A security group only checks ports and addresses.' },
    { q: 'You wrote a new WAF rule. What do you do first?', options: ['Block at once', 'Run it in Count mode and look at the results', 'Turn off logging', 'Delete the old rules'], answer: 1, why: 'Then you won’t block real customers by accident.' },
  ],
  recap: '<b>Shield</b> absorbs floods, and Standard is free for everyone. <b>WAF</b> reads web requests and blocks the nasty ones.',
  sources: [
    { label: 'AWS Docs: What is AWS WAF?', url: 'https://docs.aws.amazon.com/waf/latest/developerguide/what-is-aws-waf.html' },
    { label: 'AWS Docs: Rate-based rules', url: 'https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-rate-based.html' },
    { label: 'AWS Docs: Testing your protections (Count mode)', url: 'https://docs.aws.amazon.com/waf/latest/developerguide/web-acl-testing.html' },
    { label: 'AWS Docs: Shield Standard', url: 'https://docs.aws.amazon.com/waf/latest/developerguide/ddos-standard-summary.html' },
    { label: 'AWS: WAF pricing (including February 2027 change)', url: 'https://aws.amazon.com/waf/pricing/' },
    { label: 'AWS: Shield FAQs (Advanced price)', url: 'https://aws.amazon.com/shield/faqs/' },
  ],
};
