import { svg, at, C, person, nimbus, check, flow, pill, txt, bubble, ground, db, warn, panel, clock } from '../art.js';
import { gauge, bell, doc, terminal, stat, pod } from '../art2.js';
import { tone } from '../light.js';
import { tx, widget, good, bad, note, pills, press } from '../kit.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
const mono = (x, y, s, { size = 10, color = C.ink2, weight = 700, anchor = 'start' } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${color}" ${MONO}>${s}</text>`;

/** A small line chart inside a w x h box. pts: values 0..1. */
const spark = (pts, w, h, c = C.sky, fill = true) => {
  const xy = pts.map((v, i) => [(i / (pts.length - 1)) * w, h - v * h]);
  const d = xy.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  return `${fill ? `<path d="${d} L${w} ${h} L0 ${h}z" fill="${c}" opacity=".14"/>` : ''}<path d="${d}" fill="none" stroke="${c}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>`;
};
const HEART = [.4, .42, .4, .9, .1, .5, .4, .42, .4, .4, .95, .05, .5, .4, .42, .4];
/** Log lines: coloured level tag + grey line. */
const logLines = (n, w) => [...Array(n)].map((_, i) => `<rect y="${i * 14}" width="22" height="8" rx="4" fill="${i === 2 ? C.coral : C.mint}"/><rect x="28" y="${i * 14}" width="${w - 28 - (i * 13) % 30}" height="8" rx="4" fill="#D5DCF7"/>`).join('');
/** Trace bars (a mini waterfall). */
const traceBars = (rows, w) => rows.map(([s, e, c], i) => `<rect x="${s * w}" y="${i * 13}" width="${(e - s) * w}" height="9" rx="4.5" fill="${c}"/>`).join('');

/** Synthetic traffic for the Try it chart (requests a second, per minute). */
const RPS = [...Array(30)].map((_, i) => 20 + 4 * Math.sin(i / 3) + (i >= 18 && i <= 22 ? 34 : 0));
const ERR = [...Array(30)].map((_, i) => (i >= 18 && i <= 22 ? 11 : 0.6 + 0.4 * Math.sin(i)));
const cum = (a) => { let t = 0; return a.map((v) => (t += v * 60)); };

export default {
  id: 'ct-observability',
  title: 'Observability: Prometheus and friends',
  steps: [
    {
      tag: 'Story',
      title: 'A hospital bedside',
      body: `<p>In hospital, a patient is watched three ways. A <b>monitor</b> shows numbers like heart rate, every second. Nurses write <b>notes</b> about what happened. A <b>chart</b> records the patient’s path: emergency, then X-ray, then ward.</p>
             <p>Software has the same three views: <b>[[metrics|metric]]</b>, <b>[[logs|log]]</b> and <b>[[traces|trace]]</b>. Being able to answer new questions from them is <b>[[observability|observability]]</b>.</p>`,
      key: 'Numbers, notes and the path: metrics, logs, traces.',
      scene: () => svg(`${ground(230)}
        ${at(16, 24, `<rect width="150" height="104" rx="16" fill="${C.ink}"/><rect x="8" y="8" width="134" height="88" rx="10" fill="#10142C"/>`, { d: 0, anim: 'rise' })}
        ${at(26, 44, spark(HEART, 114, 46, '#5BE3B5', false), { d: .3, anim: 'fadein' })}
        ${txt(36, 112, '72 bpm', { size: 11, color: '#5BE3B5', anchor: 'start', d: .5 })}
        ${pill(91, 144, 'metrics', { bg: C.mint, size: 10.5, d: .6 })}
        ${at(196, 20, `<rect width="80" height="100" rx="10" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/><rect x="26" y="-6" width="28" height="12" rx="4" fill="${C.ink2}"/>`, { d: .2, anim: 'rise' })}
        ${at(206, 36, logLines(5, 60), { d: .4, anim: 'fadein' })}
        ${pill(236, 144, 'logs', { bg: C.sky, size: 10.5, d: .7 })}
        ${at(298, 30, `<circle cx="14" cy="10" r="9" fill="${C.coral}"/><circle cx="34" cy="50" r="9" fill="${C.sun}"/><circle cx="14" cy="88" r="9" fill="${C.lilac}"/><path d="M14 19 L32 41 M32 59 L16 79" stroke="${C.ink2}" stroke-width="2" stroke-dasharray="3 3"/>`, { d: .3 })}
        ${pill(318, 144, 'traces', { bg: C.lilac, size: 10.5, d: .8 })}
        ${at(54, 170, person({ color: C.sky2, hair: '#4A2E22' }), { s: 1, d: .5 })}
        ${at(150, 164, person({ color: C.mint }), { s: 1.1, d: .6 })}
        ${bubble(186, 168, ['how is the patient?'], { w: 130, tail: 'l', d: 1 })}
      `, { label: 'A heart monitor showing metrics, a clipboard of notes as logs, and a path through departments as a trace' }),
    },
    {
      tag: 'Big idea',
      title: 'Three kinds of signal',
      body: `<ul><li><b>Metrics</b>: numbers measured over time, like requests a second or memory used. Cheap to keep, great for graphs and alerts.</li><li><b>Logs</b>: lines of text about single events, like “payment failed for order 42”.</li><li><b>Traces</b>: the path of one request through many services, with timings.</li></ul>`,
      key: 'Metrics say something is wrong; logs and traces help say why.',
      scene: () => svg(`
        ${[['metrics', C.mint, 'how much, how fast'], ['logs', C.sky, 'what happened'], ['traces', C.lilac, 'where the time went']].map(([t, c, sub], i) => {
          const y = 14 + i * 80;
          return `${at(14, y, `<rect width="332" height="70" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/><rect width="10" height="70" rx="5" fill="${c}"/>${tx(24, 30, t, { size: 13, anchor: 'start', weight: 800 })}${tx(24, 48, sub, { size: 10.5, anchor: 'start', color: C.muted })}`, { d: .1 + i * .2, anim: 'rise' })}
            ${at(170, y + 12, i === 0 ? spark([.2, .3, .25, .4, .35, .5, .45, .7, .6, .8], 160, 46, C.mint) : i === 1 ? logLines(3, 160) : traceBars([[0, 1, C.lilac], [.1, .7, C.sky], [.25, .6, C.sun], [.75, .95, C.coral]], 160), { d: .3 + i * .2, anim: 'fadein' })}`;
        }).join('')}
      `, { label: 'Three rows: metrics as a rising line, logs as text lines, traces as a waterfall of bars' }),
    },
    {
      tag: 'Big idea',
      title: 'Prometheus scrapes',
      body: `<p><b>[[Prometheus|prometheus]]</b> stores metrics as <b>[[time series|time-series]]</b>: a name, some <b>labels</b> and a value over time. It <b>pulls</b> them: every so often (the default is once a minute) it <b>scrapes</b> each target’s <code>/metrics</code> page over HTTP.</p>
             <p>It can find targets in Kubernetes by itself, through service discovery.</p>`,
      key: 'Apps show numbers on /metrics; Prometheus comes and collects them.',
      scene: () => svg(`
        ${[0, 1, 2].map((i) => `${at(16, 18 + i * 76, pod({ n: 1, colors: [[C.sky, C.mint, C.coral][i]], label: '' }), { d: i * .12 })}
          ${at(90, 30 + i * 76, `<rect width="72" height="22" rx="11" fill="${C.ink}"/>${mono(36, 15, '/metrics', { size: 10, color: '#F4F6FF', anchor: 'middle' })}`, { d: .2 + i * .12 })}
          ${flow(`M164 ${41 + i * 76} C 196 ${41 + i * 76}, 206 120, 230 120`, { color: [C.sky, C.mint, C.coral][i], dur: 1.4, dots: 1, delay: .5 + i * .25 })}`).join('')}
        ${at(232, 74, db(C.sun), { s: 1.9, d: .3 })}
        ${txt(266, 182, 'Prometheus', { size: 11.5, color: C.ink, d: .5 })}
        ${pill(266, 206, 'pulls over HTTP', { bg: C.sun, fg: C.ink, size: 10, d: .7 })}
        ${at(258, 18, clock(C.ink), { s: 1, d: .8 })}${txt(300, 36, 'every 1m', { size: 10, color: C.muted, anchor: 'start', d: .9 })}
        ${mono(180, 248, 'http_requests_total{code="200"}', { size: 10.5, color: '#5638C9', anchor: 'middle' })}
      `, { label: 'Three pods each serve a /metrics page; Prometheus pulls from all of them every minute and stores time series with labels' }),
    },
    {
      tag: 'Try it',
      title: 'Ask with PromQL',
      body: `<p><b>[[PromQL|promql]]</b> is Prometheus’s query language. <code>http_requests_total</code> is a <b>counter</b>: it only goes up (or resets to zero on restart). <code>rate(...[5m])</code> turns it into “per second, averaged over 5 minutes”. Switch between them and filter for errors.</p>`,
      key: 'Counters only climb; rate() shows how fast.',
      mount(el) {
        let fn = 'raw', code = 'all';
        const paint = widget(el, {
          view: '0 0 360 200', label: 'A chart of a request counter, raw or as a rate, for all requests or only errors',
          controls: `${pills([['raw', 'raw counter'], ['rate', 'rate over 5m']], 'raw', 'data-f')}${pills([['all', 'all requests'], ['500', 'only code=500']], 'all', 'data-c')}`,
        }, (sv, ro) => {
          const base = code === 'all' ? RPS : ERR;
          const vals = fn === 'raw' ? cum(base) : base;
          const max = Math.max(...vals) * 1.1, w = 300, h = 120;
          const col = code === 'all' ? C.sky : C.coral;
          let o = `<rect x="6" y="6" width="348" height="34" rx="12" fill="${C.ink}"/>`;
          const q = `${fn === 'rate' ? 'rate(' : ''}http_requests_total${code === '500' ? '{code="500"}' : ''}${fn === 'rate' ? '[5m])' : ''}`;
          o += mono(18, 28, q, { size: 10.5, color: '#FFD36B' });
          o += `<g transform="translate(46 54)"><path d="M0 0 V${h} H${w}" stroke="#C9D1F0" stroke-width="1.6" fill="none"/>${[1, 2, 3].map((k) => `<path d="M0 ${h - (k * h) / 4} H${w}" stroke="#E6EAF7"/>`).join('')}${spark(vals.map((v) => v / max), w, h, col)}
            <rect x="${(18 / 29) * w - 4}" y="0" width="${(4 / 29) * w + 8}" height="${h}" fill="${C.sun}" opacity=".12"/></g>`;
          o += tx(40, 60, fn === 'raw' ? (max > 9999 ? `${Math.round(max / 1000)}k` : `${Math.round(max)}`) : `${Math.round(max)}/s`, { size: 10.5, anchor: 'end', color: C.muted });
          o += tx(40, 178, '0', { size: 10.5, anchor: 'end', color: C.muted });
          o += tx(46, 190, '30 min ago', { size: 10.5, anchor: 'start', color: C.muted }) + tx(346, 190, 'now', { size: 10.5, anchor: 'end', color: C.muted });
          o += tx(196, 190, 'busy spell', { size: 10.5, color: '#8A5A00' });
          sv.innerHTML = o;
          ro.innerHTML = fn === 'raw' ? note(code === 'all' ? 'A counter only climbs. The busy spell is a slight bend' : 'Error total climbs faster during the busy spell') : code === 'all' ? good('rate() shows requests a second: the spike stands out') : bad('Errors a second jump during the busy spell: alert-worthy');
          press(el, fn, 'data-f'); press(el, code, 'data-c');
        });
        el.onclick = (e) => {
          const f = e.target.closest('[data-f]'), c = e.target.closest('[data-c]');
          if (f) fn = f.dataset.f;
          if (c) code = c.dataset.c;
          paint();
        };
      },
    },
    {
      tag: 'Fact',
      title: 'Dashboards and alerts',
      body: `<p><b>[[Grafana|grafana]]</b> draws dashboards: panels of graphs and numbers, each filled by a query to a data source such as Prometheus.</p>
             <p>Prometheus checks alert rules, and the <b>[[Alertmanager|alertmanager]]</b> handles the alerts and sends them on, for example to the person on call.</p>`,
      key: 'Graphs for people to look at; alerts for when nobody is looking.',
      scene: () => svg(`
        ${at(12, 16, `<rect width="236" height="190" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/><rect width="236" height="24" rx="12" fill="${C.ink}"/><circle cx="14" cy="12" r="3.5" fill="${C.coral}"/><circle cx="26" cy="12" r="3.5" fill="${C.sun}"/><circle cx="38" cy="12" r="3.5" fill="${C.mint}"/>`, { d: 0, anim: 'rise' })}
        ${txt(130, 32, 'dashboard', { size: 10, color: '#A9B2E6', d: .1 })}
        ${at(24, 50, `<rect width="212" height="76" rx="10" fill="#F4F6FF"/>`, { d: .2 })}
        ${at(34, 60, spark([.3, .35, .32, .4, .38, .45, .42, .9, .85, .5, .45], 192, 56, C.sky), { d: .4, anim: 'fadein' })}
        ${at(24, 136, `<rect width="100" height="60" rx="10" fill="#F4F6FF"/>`, { d: .3 })}${at(38, 138, gauge(.82, { label: 'CPU' }), { s: 1, d: .5 })}
        ${at(134, 136, `<rect width="102" height="60" rx="10" fill="#F4F6FF"/>`, { d: .35 })}
        ${txt(185, 166, '99.2%', { size: 16, color: '#0B7A60', d: .6 })}${txt(185, 184, 'success', { size: 10, color: C.muted, d: .6 })}
        ${flow('M250 100 C 270 100, 276 90, 290 84', { color: C.coral, dur: 1, dots: 1, delay: .9 })}
        ${at(292, 50, bell({ color: C.sun }), { s: 1.3, d: .8 })}
        ${pill(310, 112, 'alert', { bg: C.coral, size: 10.5, d: 1 })}
        ${at(290, 150, person({ color: C.lilac }), { s: 1.05, d: 1.1 })}
        ${txt(306, 228, 'on call', { size: 10.5, color: C.ink2, d: 1.2 })}
        ${pill(130, 234, 'Grafana shows, Alertmanager sends', { bg: C.ink, size: 10.5, d: 1.3 })}
      `, { label: 'A Grafana-style dashboard with a graph, a CPU gauge and a success rate; an alert bell notifies the person on call' }),
    },
    {
      tag: 'Big idea',
      title: 'Traces: follow one request',
      body: `<p>A <b>trace</b> follows one request through every service it touches. Each step is a <b>[[span|span]]</b>, with a start and an end. Spans share a <b>trace ID</b> and point to their parent span.</p>
             <p>To link them, each service passes the trace context on with the request. This is <b>context propagation</b>. The waterfall shows where the time went.</p>`,
      key: 'One trace, many spans: see which hop was slow.',
      scene: () => svg(`
        ${at(12, 14, `<rect width="336" height="30" rx="12" fill="${C.ink}"/>${mono(14, 20, 'trace id 4bf92f…', { size: 10.5, color: '#FFD36B' })}${mono(322, 20, '240 ms', { size: 10.5, color: '#A9B2E6', anchor: 'end' })}`, { d: 0, anim: 'rise' })}
        ${[['frontend', 0, 240, C.sky], ['cart', 20, 200, C.mint], ['database', 60, 180, C.lilac], ['payment', 205, 235, C.coral]].map(([n, s, e, c], i) => {
          const y = 62 + i * 40, x0 = 100, k = 240 / 236;
          return `${txt(16 + (i ? 10 * Math.min(i, 2) : 0), y + 15, n, { size: 10.5, color: C.ink2, anchor: 'start', d: .2 + i * .15 })}
            ${at(x0 + s / k, y, `<rect width="${(e - s) / k}" height="22" rx="8" fill="${c}"/>`, { d: .3 + i * .15, anim: 'rise' })}
`;
        }).join('')}
        ${at(154, 137, `<rect width="128" height="32" rx="8" fill="none" stroke="${C.sun}" stroke-width="2.4" stroke-dasharray="5 4"/>`, { d: 1, anim: 'fadein' })}
        ${pill(218, 222, 'database: 120 ms', { bg: C.sun, fg: C.ink, size: 10.5, d: 1.1 })}
        <path d="M100 236 H 336" stroke="#C9D1F0" stroke-width="1.6" class="fadein"/>
        ${txt(100, 252, '0', { size: 10, color: C.muted, d: .2 })}${txt(336, 252, '240 ms', { size: 10, color: C.muted, anchor: 'end', d: .2 })}
      `, { label: 'A trace waterfall: frontend spans 240 milliseconds, cart and database inside it, then payment; the database span is the slow part' }),
    },
    {
      tag: 'Fact',
      title: 'OpenTelemetry: one standard',
      body: `<p><b>[[OpenTelemetry|opentelemetry]]</b> (OTel) is a vendor-neutral set of APIs, SDKs and tools to create and send traces, metrics and logs. Its <b>Collector</b> receives, processes and exports them, and OTLP is its standard protocol.</p>
             <p>OTel is not a storage or dashboard tool. You send its data to back ends you choose, such as Prometheus or Jaeger.</p>`,
      key: 'Instrument once, send anywhere.',
      scene: () => svg(`
        ${[0, 1, 2].map((i) => `${at(14, 26 + i * 70, `<rect width="80" height="50" rx="14" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/><rect x="10" y="12" width="26" height="26" rx="7" fill="${[C.sky, C.mint, C.coral][i]}"/><rect x="42" y="16" width="28" height="6" rx="3" fill="#D5DCF7"/><rect x="42" y="28" width="20" height="6" rx="3" fill="#D5DCF7"/>`, { d: i * .1, anim: 'rise' })}
          ${flow(`M96 ${51 + i * 70} C 120 ${51 + i * 70}, 124 121, 146 121`, { color: [C.sky, C.mint, C.coral][i], dur: 1.3, dots: 1, delay: .4 + i * .2 })}`).join('')}
        ${txt(54, 240, 'your apps', { size: 10.5, color: C.ink2, d: .3 })}
        ${at(146, 86, `<rect width="80" height="70" rx="18" fill="${C.lilac}"/><circle cx="40" cy="28" r="14" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="7 5"/><circle cx="40" cy="28" r="5" fill="#fff"/>`, { d: .4, anim: 'rise' })}
        ${txt(186, 144, 'Collector', { size: 10.5, color: '#fff', d: .5 })}
        ${pill(186, 176, 'OTLP', { bg: C.ink, size: 10.5, d: .6 })}
        ${[['metrics store', C.sun], ['trace store', C.sky], ['log store', C.mint]].map(([l, c], i) => `${flow(`M228 121 C 250 121, 252 ${51 + i * 70}, 270 ${51 + i * 70}`, { color: c, dur: 1.3, dots: 1, delay: 1 + i * .2 })}
          ${at(272, 30 + i * 70, db(c), { s: .9, d: .8 + i * .12 })}${txt(312, 60 + i * 70, ['metrics', 'traces', 'logs'][i], { size: 10, color: C.ink2, anchor: 'start', d: .9 + i * .12 })}`).join('')}
      `, { label: 'Three apps send telemetry to an OpenTelemetry Collector, which exports metrics, traces and logs to separate stores' }),
    },
    {
      tag: 'Careful',
      title: 'Too many labels, too many series',
      body: `<p>Every unique combination of label values is a <b>new time series</b>. A label holding user IDs or email addresses can create millions of them and swamp Prometheus. Prometheus’s own guide says not to do this.</p>
             <p>Also, Prometheus is built for reliability, not perfect counts. For things that must be 100% exact, like per-request billing, use another system.</p>`,
      key: 'Labels for small, fixed sets of values only.',
      scene: () => svg(`
        ${at(14, 18, `<rect width="160" height="70" rx="14" fill="#fff" stroke="#BFE8D9" stroke-width="1.6"/>`, { d: 0, anim: 'rise' })}
        ${mono(24, 42, '{code="200"}', { size: 10.5, color: '#0B6B54' })}${mono(24, 60, '{code="404"}', { size: 10.5, color: '#0B6B54' })}${mono(24, 78, '{code="500"}', { size: 10.5, color: '#0B6B54' })}
        ${at(144, 26, check(), { d: .4 })}${txt(94, 108, 'a few series', { size: 10.5, color: '#0B7A60', d: .5 })}
        ${at(186, 18, `<rect width="160" height="70" rx="14" fill="#fff" stroke="#F3C2B8" stroke-width="1.6"/>`, { d: .2, anim: 'rise' })}
        ${mono(196, 42, '{user="u1"}', { size: 10.5, color: '#B5321E' })}${mono(196, 60, '{user="u2"}', { size: 10.5, color: '#B5321E' })}${mono(196, 78, '{user="u3"} …', { size: 10.5, color: '#B5321E' })}
        ${at(318, 26, warn(), { d: .6 })}${txt(266, 108, 'millions of series', { size: 10.5, color: '#B5321E', d: .7 })}
        ${[...Array(48)].map((_, i) => `<rect x="${196 + (i % 12) * 12.5}" y="${128 + Math.floor(i / 12) * 12}" width="9" height="8" rx="2" fill="${C.coral}" opacity="${.35 + (i % 5) * .12}" class="pop" style="--d:${(.8 + i * .015).toFixed(2)}s"/>`).join('')}
        ${[0, 1, 2].map((i) => `<rect x="${44 + i * 34}" y="140" width="26" height="22" rx="5" fill="${C.mint}" class="pop" style="--d:${.6 + i * .1}s"/>`).join('')}
        ${at(150, 186, db(C.sun), { s: 1, d: 1 })}${at(196, 176, warn(), { s: .8, d: 1.2 })}
        ${txt(168, 248, 'Prometheus memory and disk fill up', { size: 10.5, color: C.ink2, d: 1.3 })}
      `, { label: 'A code label makes three series; a user ID label makes millions, filling up Prometheus' }),
    },
    {
      tag: 'Recap',
      title: 'See inside the cluster',
      body: `<ul><li><b>Metrics</b>, <b>logs</b> and <b>traces</b> are the three main signals.</li><li><b>Prometheus</b> scrapes <code>/metrics</code> and stores time series with labels; <b>PromQL</b> asks questions such as <code>rate()</code>.</li><li><b>Grafana</b> draws dashboards; <b>Alertmanager</b> sends alerts.</li><li><b>OpenTelemetry</b> is the vendor-neutral way to create and ship the data.</li></ul>`,
      scene: () => svg(`${ground(228)}
        ${at(20, 120, pod({ n: 2, colors: [C.sky, C.mint], label: '' }), { s: 1, d: 0 })}
        ${flow('M128 150 C 150 150, 156 120, 172 118', { color: C.sun, dur: 1.2, dots: 2, delay: .4 })}
        ${at(170, 86, db(C.sun), { s: 1.3, d: .3 })}
        ${flow('M222 120 C 240 120, 244 104, 258 100', { color: C.sky, dur: 1.2, dots: 2, delay: .7 })}
        ${at(258, 62, `<rect width="92" height="70" rx="12" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/>`, { d: .5, anim: 'rise' })}
        ${at(266, 74, spark([.3, .5, .4, .7, .55, .8, .65], 76, 46, C.sky), { d: .7, anim: 'fadein' })}
        ${at(290, 150, bell({ color: C.sun, ringing: false }), { s: 1, d: .9 })}
        ${pill(64, 34, 'metrics', { bg: C.mint, size: 10.5, d: 1 })}${pill(152, 34, 'logs', { bg: C.sky, size: 10.5, d: 1.1 })}${pill(236, 34, 'traces', { bg: C.lilac, size: 10.5, d: 1.2 })}
        ${at(8, 180, nimbus({ mood: 'happy' }), { s: .62, anim: 'float', d: 1.3 })}
      `, { label: 'Recap: pods are scraped by Prometheus, which feeds a dashboard and an alert bell' }),
    },
  ],
  quiz: [
    { q: 'How does Prometheus usually get metrics from an app?', options: ['The app emails a report every minute', 'It scrapes the app’s /metrics page', 'Grafana pushes them into Prometheus', 'They are read from a Git repository'], answer: 1, why: '[[Prometheus|prometheus]] scrapes targets on an interval. A push gateway exists only for short-lived jobs.' },
    { q: '<code>http_requests_total</code> is a counter. Which query shows requests per second over the last 5 minutes?', options: ['http_requests_total', 'http_requests_total[5m] * 60', 'rate(http_requests_total[5m])', 'sum(http_requests_total)'], answer: 2, why: 'rate() gives the per-second average rate of increase over the range in [[PromQL|promql]].' },
    { q: 'Checkout is slow, but only sometimes. Which signal shows which service took the time for one request?', options: ['A trace', 'A CPU gauge', 'The pod count', 'A Git log'], answer: 0, why: 'A trace is made of [[spans|span]] with start and end times, so the slow hop stands out.' },
    { q: 'A teammate wants to add a <code>user_id</code> label to a request metric. Why is that a problem?', options: ['Label values must always be numbers', 'Prometheus drops labels it doesn’t know', 'Long labels make queries slow to type', 'Each user adds a new time series'], answer: 3, why: 'Every unique label combination is its own [[time series|time-series]]; unbounded values like user IDs create far too many.' },
  ],
  recap: '<b>Observability</b> uses <b>metrics</b>, <b>logs</b> and <b>traces</b>. <b>Prometheus</b> scrapes metrics into labelled <b>time series</b> you query with <b>PromQL</b>, <b>Grafana</b> shows them, <b>Alertmanager</b> sends alerts, and <b>OpenTelemetry</b> is the open standard for producing the data.',
  sources: [
    { label: 'Prometheus docs: Overview', url: 'https://prometheus.io/docs/introduction/overview/' },
    { label: 'Prometheus docs: Configuration (scrape defaults)', url: 'https://prometheus.io/docs/prometheus/latest/configuration/configuration/' },
    { label: 'Prometheus docs: Metric types', url: 'https://prometheus.io/docs/concepts/metric_types/' },
    { label: 'Prometheus docs: Query functions (rate)', url: 'https://prometheus.io/docs/prometheus/latest/querying/functions/' },
    { label: 'Prometheus docs: Metric and label naming', url: 'https://prometheus.io/docs/practices/naming/' },
    { label: 'OpenTelemetry docs: What is OpenTelemetry?', url: 'https://opentelemetry.io/docs/what-is-opentelemetry/' },
    { label: 'OpenTelemetry docs: Traces', url: 'https://opentelemetry.io/docs/concepts/signals/traces/' },
  ],
};
