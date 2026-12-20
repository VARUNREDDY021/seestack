import { svg, at, C, person, phone, laptop, db, bucket, crowd, check, clock, bolt, flow, pill, txt, nimbus, ground } from '../art.js';
import { card, list, area, tx, widget, good, bad, note, code, sortGame, F } from '../kit.js';
import { fn, desk, shield, doc, eye, key } from '../icons.js';

export default {
  id: 'api-gateway',
  title: 'API Gateway: the front desk',
  steps: [
    {
      tag: 'Story',
      title: 'Guests don’t walk into the kitchen',
      body: `<p>At a hotel you don’t wander into the kitchen or the laundry. You ask at the <b>front desk</b>, and the desk passes your request to the right team.</p>
             <p><b>Amazon [[API Gateway|api-gateway]]</b> is the front desk for your app. Phones and websites talk to the desk. The desk talks to your code.</p>`,
      key: 'One front desk between the world and your code.',
      scene: () => svg(`${ground()}
        ${at(26, 128, person({ color: C.coral }), { s: 1.5 })}
        ${at(118, 118, `<rect width="110" height="82" rx="12" fill="${C.lilac}"/><rect x="-8" y="-10" width="126" height="16" rx="8" fill="#6E50E6"/><g transform="translate(36 24) scale(1.5)">${desk('#6E50E6')}</g>`, { d: .2 })}${at(158, 58, person({ color: C.ink2 }), { s: .95, d: .3 })}
        ${flow('M76 156 L 110 156', { color: C.coral, dur: .9, dots: 1, delay: .4 })}
        ${['orders', 'photos', 'login'].map((t, i) => `${at(272, 34 + i * 66, fn([C.sun, C.mint, C.sky][i]), { s: 1.5, d: .7 + i * .15 })}${txt(292, 34 + i * 66 + 52, t, { size: 10.5, d: .8 + i * .15 })}${flow(`M234 156 C 254 156, 250 ${54 + i * 66}, 268 ${54 + i * 66}`, { color: [C.sun, C.mint, C.sky][i], dur: 1.2, dots: 1, delay: 1 + i * .3 })}`).join('')}
      `, { label: 'A guest asks at a front desk, which sends the request to the right team' }),
    },
    {
      tag: 'Big idea',
      title: 'An API is a menu',
      body: `<p>An <b>[[API|api]]</b> is a list of things an app may ask for, like a menu. Each item has a <b>verb</b> and a <b>path</b>:</p>
             <ul><li><code>GET /orders</code>: show my orders</li><li><code>POST /orders</code>: place a new order</li></ul>
             <p>In API Gateway each line is a <b>route</b>, and each route points to something that does the work, often a [[Lambda|lambda]] function.</p>`,
      key: 'Verb + path = route. Each route has a worker.',
      scene: () => svg(`
        ${[['GET', '/orders', 'list orders', C.mint], ['POST', '/orders', 'save order', C.sky], ['GET', '/menu', 'show menu', C.mint], ['DELETE', '/orders/7', 'cancel', C.coral]].map(([v, p, f, c], i) => `<g transform="translate(16 ${22 + i * 50})"><g class="rise" style="--d:${i * .2}s"><rect width="196" height="42" rx="13" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><rect x="8" y="9" width="58" height="24" rx="8" fill="${c}"/>${tx(37, 25, v, { size: 10.5, color: '#fff', weight: 800 })}<text x="76" y="26" font-size="12.5" font-weight="700" fill="${C.ink}" font-family="ui-monospace, Menlo, monospace">${p}</text></g></g>${flow(`M214 ${43 + i * 50} L 238 ${43 + i * 50}`, { color: c, dur: .9, dots: 1, delay: .6 + i * .2 })}${at(242, 27 + i * 50, fn(), { s: 1.2, d: .5 + i * .2 })}${txt(280, 47 + i * 50, f, { size: 10.5, anchor: 'start', color: C.muted, d: .6 + i * .2 })}`).join('')}
      `, { label: 'Four routes, each with a verb and a path, pointing to its own function' }),
    },
    {
      tag: 'Big idea',
      title: 'What the desk does for you',
      body: `<p>Every request passes the desk, so it’s the right place for the rules:</p>
             <ul><li><b>Who are you?</b> Check a login or a permission.</li><li><b>Not so fast.</b> Slow down anyone sending too much.</li><li><b>This way.</b> Pass it to the right code.</li><li><b>Write it down.</b> Keep [[logs|log]] and counts.</li></ul>
             <p>Your own code stays small, because it doesn’t repeat these checks.</p>`,
      key: 'Checks happen at the door, not in every function.',
      scene: () => svg(`
        ${list([{ title: 'Who are you?', lines: ['check the login'], icon: key(C.lilac), color: C.lilac }, { title: 'Not so fast', lines: ['limit requests'], icon: clock(C.coral), color: C.coral }, { title: 'This way', lines: ['send to the right code'], icon: fn(), color: C.sun }, { title: 'Write it down', lines: ['logs and counts'], icon: doc(), color: C.sky }], { x: 24, y: 18, h: 48, gap: 8, w: 280, step: .25 })}
      `, { label: 'The front desk checks login, limits speed, routes and records each request' }),
    },
    {
      tag: 'Try it',
      title: 'The token bucket',
      body: `<p>How does the desk slow people down? It keeps a <b>bucket of tokens</b>. Each request costs one. The bucket refills at a steady speed.</p>
             <p>Here it holds <b>10</b> and gains <b>2 a second</b>. Send a burst and see what happens when it’s empty.</p>`,
      key: 'Small bursts pass. Long floods get “429 Too Many Requests”.',
      mount(el) {
        let tok = 10, ok = 0, no = 0, last = '';
        const paint = widget(el, {
          view: '0 0 360 190', label: 'A bucket of ten tokens that refills at two a second',
          controls: `<div class="w-row"><button class="w-pill" data-n="1">Send 1</button><button class="w-pill" data-n="5">Send 5</button><button class="w-pill" data-n="12">Send 12 at once</button></div>`,
        }, (sv, ro) => {
          const full = Math.floor(tok);
          sv.innerHTML = `<path d="M98 34 l14 126 a68 12 0 0 0 136 0 l14 -126z" fill="${C.sky2}" stroke="${C.sky}" stroke-width="2.4"/>${Array.from({ length: full }, (_, i) => `<g transform="translate(${126 + (i % 4) * 28} ${130 - Math.floor(i / 4) * 30})"><circle cx="12" cy="12" r="12" fill="${C.sun}"/><circle cx="12" cy="12" r="8.5" fill="none" stroke="#E0A21B" stroke-width="1.5"/></g>`).join('')}${tx(180, 22, `${full} token${full === 1 ? '' : 's'} left`, { size: 13.5, weight: 800 })}
            ${tx(44, 92, `${ok}`, { size: 24, color: '#0B7A60', weight: 800 })}${tx(44, 110, 'let in', { size: 11, color: C.muted })}${tx(316, 92, `${no}`, { size: 24, color: '#B5321E', weight: 800 })}${tx(316, 110, 'told 429', { size: 11, color: C.muted })}`;
          ro.innerHTML = last || note('The bucket is full. Send some requests.');
        });
        el.onclick = (e) => {
          const b = e.target.closest('[data-n]'); if (!b) return;
          const n = +b.dataset.n, pass = Math.min(n, Math.floor(tok));
          tok -= pass; ok += pass; no += n - pass;
          last = pass === n ? good(`All ${n} let in`) : pass ? bad(`${pass} let in, ${n - pass} told to slow down`) : bad('Empty! Told to slow down');
          paint();
        };
        const timer = setInterval(() => { if (tok < 10) { tok = Math.min(10, tok + 1); paint(); } }, 500);
        return () => { clearInterval(timer); el.onclick = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'Three kinds of desk',
      body: `<ul><li><b>HTTP API</b>: simple and cheaper. Good for most new apps.</li>
             <li><b>REST API</b>: more features, such as keys and limits for each customer, checking requests, and [[WAF|waf]] protection.</li>
             <li><b>WebSocket API</b>: the line stays open so both sides can talk at any time. For chat and live scores.</li></ul>
             <p><small>Mumbai, December 2026: about $1.05 per million calls for HTTP APIs and $3.50 for REST APIs, at the first price level.</small></p>`,
      key: 'Start with HTTP API. Choose REST when you need its extras.',
      scene: () => svg(`
        ${[['HTTP API', ['simple', 'lower price'], C.mint, '$1.05'], ['REST API', ['more control', 'more features'], C.sky, '$3.50'], ['WebSocket', ['stays open', 'two-way'], C.coral, 'live']].map(([t, l, c, p], i) => `<g transform="translate(${12 + i * 114} 34)"><g class="rise" style="--d:${.1 + i * .25}s"><rect width="108" height="178" rx="18" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><rect x="25" y="16" width="58" height="58" rx="18" fill="${c}" fill-opacity=".18"/><g transform="translate(34.5 25.5) scale(1.5)">${i === 2 ? bolt() : desk(c)}</g>${tx(54, 98, t, { size: 13, weight: 800 })}${l.map((x, k) => tx(54, 116 + k * 15, x, { size: 10.5, color: C.muted })).join('')}${tx(54, 160, p, { size: i === 2 ? 13 : 15, color: C.ink, weight: 800 })}</g></g>`).join('')}${txt(130, 236, 'per million calls', { size: 10.5, color: C.muted, d: .9 })}
      `, { label: 'HTTP API is simple and cheaper, REST API has more features, WebSocket stays open' }),
    },
    {
      tag: 'Try it',
      title: 'Pick the right desk',
      body: `<p>Match each app with the kind of API that suits it best.</p>`,
      mount: (el) => sortGame(el, {
        prompt: 'Which API?',
        bins: [{ id: 'http', name: 'HTTP API', sub: 'simple, cheaper' }, { id: 'rest', name: 'REST API', sub: 'extra controls' }, { id: 'ws', name: 'WebSocket', sub: 'always open' }],
        items: [
          ['A small shop app that calls a few Lambda functions', 'http', 'Nothing special needed, so take the simpler, cheaper one.'],
          ['A live chat between customers and support', 'ws', 'The server must be able to speak first, at any moment.'],
          ['You sell access to your data and give each customer a key and a limit', 'rest', 'API keys and per-customer limits are REST API features.'],
          ['A cricket app that pushes every ball as it happens', 'ws', 'The line stays open, so scores arrive without asking.'],
          ['You must connect AWS WAF directly to the API', 'rest', 'REST APIs can be joined to AWS WAF. HTTP APIs can’t.'],
        ],
      }),
    },
    {
      tag: 'Careful',
      title: 'The desk won’t wait forever',
      body: `<p>An HTTP API waits at most <b>30 seconds</b> for an answer. For a REST API the normal limit is <b>29 seconds</b>.</p>
             <p>So don’t keep people waiting while you make a long video. Reply <b>“Got it, we’re working on it”</b> right away, do the job behind the scenes, and tell them when it’s ready.</p>`,
      key: 'Long job? Answer now, work later.',
      scene: () => svg(`
        ${at(22, 78, phone(), { s: 1.35 })}${at(150, 92, desk(), { s: 1.9, d: .2 })}
        ${flow('M70 100 L 146 100', { color: C.sky, dur: 1.1, dots: 1, delay: .3 })}${flow('M146 130 L 70 130', { color: C.mint, dur: 1.1, dots: 1, delay: .9 })}
        ${pill(112, 70, 'make my video', { bg: C.sky, size: 10, d: .5 })}${pill(112, 158, 'got it! job #42', { bg: C.mint, size: 10, d: 1 })}
        ${flow('M204 116 L 248 116', { color: C.sun, dur: 1, dots: 1, delay: 1.3 })}${at(252, 78, fn(), { s: 2.8, d: 1.2 })}${txt(288, 172, 'works for 10 min', { size: 11, d: 1.4 })}${txt(176, 218, 'nobody is stuck waiting', { size: 11.5, color: C.muted, d: 1.6 })}
      `, { label: 'A phone asks for a video, gets an instant reply with a job number, and the work continues behind the desk' }),
    },
    {
      tag: 'Recap',
      title: 'A whole app with no servers',
      body: `<ul><li><b>API Gateway</b> is the front desk: it checks, limits, routes and records.</li><li><b>Routes</b> join a verb and a path to your code.</li><li>With Lambda and DynamoDB behind it, you have a full app and no servers to look after.</li></ul>`,
      scene: () => svg(`${ground()}${at(16, 96, phone(), { s: 1.25 })}${at(96, 108, desk(), { s: 1.8, d: .2 })}${at(186, 108, fn(), { s: 1.8, d: .4 })}${at(276, 100, db(C.sky), { s: 1.3, d: .6 })}${at(290, 120, bolt(), { s: .8, d: .8 })}
        ${[[60, 92], [146, 182], [236, 270]].map(([a, b], i) => flow(`M${a} 131 L ${b} 131`, { color: [C.lilac, C.sun, C.sky][i], dur: .8, dots: 1, delay: .5 + i * .2 })).join('')}
        ${['app', 'API Gateway', 'Lambda', 'DynamoDB'].map((t, i) => txt([36, 120, 210, 300][i], 188, t, { size: 10.5, d: .6 + i * .15 })).join('')}${at(142, 20, nimbus({ mood: 'wink' }), { s: 1, anim: 'float', d: 1 })}`, { label: 'Recap: phone to API Gateway to Lambda to DynamoDB' }),
    },
  ],
  quiz: [
    { q: 'What is API Gateway’s main job?', options: ['Store files', 'Receive requests and pass them to the right code', 'Run a database', 'Send bills'], answer: 1, why: 'It’s the front desk between callers and your code.' },
    { q: 'Your API answers “429 Too Many Requests”. What happened?', options: ['The code has a bug', 'The caller is sending faster than allowed', 'The server burned down', 'Wrong password'], answer: 1, why: 'The [[token bucket|throttling]] ran out, so the caller must slow down.' },
    { q: 'A simple new app needs a few routes to Lambda, at a low price. Which one?', options: ['HTTP API', 'REST API', 'WebSocket API', 'A NAT gateway'], answer: 0, why: 'HTTP APIs have fewer features and cost less.' },
    { q: 'A report takes 5 minutes to make. What should the API do?', options: ['Keep the user waiting', 'Reply at once with a job number and work in the background', 'Refuse', 'Ask again every second forever'], answer: 1, why: 'The desk gives up after about 30 seconds, so answer first and work later.' },
  ],
  recap: '<b>API Gateway</b> is your app’s front desk. It checks who’s calling, limits floods and sends each route to the right code.',
  sources: [
    { label: 'AWS Docs: What is Amazon API Gateway?', url: 'https://docs.aws.amazon.com/apigateway/latest/developerguide/welcome.html' },
    { label: 'AWS Docs: Choose between REST APIs and HTTP APIs', url: 'https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-vs-rest.html' },
    { label: 'AWS Docs: Throttling (token bucket, 429)', url: 'https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-request-throttling.html' },
    { label: 'AWS Docs: HTTP API quotas (30 seconds)', url: 'https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-quotas.html' },
    { label: 'AWS Docs: REST API quotas (29 seconds)', url: 'https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html' },
    { label: 'AWS: API Gateway pricing', url: 'https://aws.amazon.com/api-gateway/pricing/' },
  ],
};
