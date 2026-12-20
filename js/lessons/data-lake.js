import { svg, at, C, server, db, bucket, person, coin, lock, check, cross, warn, flow, pill, txt, nimbus, ground, gear, laptop } from '../art.js';
import { card, list, area, tx, widget, good, bad, note, pills, press, versus, code } from '../kit.js';
import { doc, photo, eye } from '../icons.js';

const bars = `<rect width="44" height="38" rx="9" fill="#fff" stroke="${C.sky}" stroke-width="2"/><rect x="9" y="19" width="6" height="11" fill="${C.mint}"/><rect x="19" y="12" width="6" height="18" fill="${C.sky}"/><rect x="29" y="7" width="6" height="23" fill="${C.coral}"/>`;

export default {
  id: 'data-lake',
  title: 'Data lakes: ask big questions',
  steps: [
    {
      tag: 'Story',
      title: 'The question nobody could answer',
      body: `<p>Asha runs a chain of shops. “Do rainy days sell more soup?” The sales are in one system, the weather in a file, the website clicks in a third place. Nobody can answer.</p>
             <p>A <b>[[data lake|data-lake]]</b> brings it all into <b>one big, cheap place</b>, in whatever shape it comes. Then you can ask questions across everything.</p>`,
      key: 'All your data in one place, ready for questions.',
      scene: () => svg(`<path d="M18 178 Q180 138 342 178 V236 Q180 252 18 236z" fill="${C.sky}" opacity=".85"/><path d="M60 192 q16 -8 32 0 M150 184 q16 -8 32 0 M236 196 q16 -8 32 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
        ${[['sales', db(), 30, .95], ['weather', doc(), 152, 1.5], ['clicks', laptop(), 254, .78]].map(([t, ic, x, s], i) => `${at(x, 34, ic, { s, d: i * .2 })}${txt([52, 172, 290][i], 102, t, { size: 12.5, d: .1 + i * .2 })}${flow(`M${[52, 172, 290][i]} 110 L ${[100, 176, 258][i]} 168`, { color: [C.coral, C.sun, C.lilac][i], dur: 1.1, dots: 2, delay: .5 + i * .2 })}`).join('')}${txt(180, 222, 'data lake', { size: 17, color: '#fff', weight: 800, d: .9 })}
      `, { label: 'Sales, weather and clicks flow into one data lake' }),
    },
    {
      tag: 'Big idea',
      title: 'Lake or warehouse?',
      body: `<ul><li>A <b>data lake</b> takes anything, raw: tables, logs, photos. You decide how to read it <b>later</b>. On AWS it’s usually built on <b>[[S3|s3]]</b>.</li>
             <li>A <b>[[data warehouse|data-warehouse]]</b> holds cleaned, organised tables for fast, repeated reports. On AWS: <b>Amazon [[Redshift|redshift]]</b>.</li></ul>
             <p>Many companies use both: everything lands in the lake, and the best parts go to the warehouse.</p>`,
      key: 'Lake: store first, organise later. Warehouse: organise first.',
      scene: () => svg(versus(
        { title: 'Data lake', color: C.sky, icon: `<g transform="translate(-4 2)">${bucket()}</g>`, lines: ['anything, raw', 'cheap storage', 'new questions'] },
        { title: 'Data warehouse', color: C.lilac, icon: `<g transform="translate(-3 0)">${db(C.lilac)}</g>`, lines: ['clean tables', 'fast reports', 'known questions'] }
      ), { label: 'A data lake compared with a data warehouse' }),
    },
    {
      tag: 'Big idea',
      title: 'Glue knows, Athena asks',
      body: `<ul><li><b>AWS [[Glue|glue]]</b> keeps a <b>catalog</b>: a list of what’s in the lake and where, like a library’s index. It also cleans and reshapes data, a job called <b>[[ETL|etl]]</b> (extract, transform, load).</li>
             <li><b>Amazon [[Athena|athena]]</b> lets you ask questions in <b>[[SQL|sql]]</b> directly on files in S3. There are no servers to run. You pay for the data each question reads.</li></ul>`,
      key: 'S3 stores, Glue lists, Athena answers.',
      scene: () => svg(`
        ${at(14, 110, person({ color: C.coral }), { s: 1.25 })}${code(62, 18, 236, [['SELECT weather, SUM(soup)', '#FFD97A'], 'FROM sales', 'GROUP BY weather;'], { size: 12, d: .2 })}
        ${flow('M172 92 V 118', { color: C.sky, dur: .7, dots: 1, delay: .6 })}${at(136, 122, `<rect width="74" height="46" rx="14" fill="${C.lilac}"/>${tx(37, 28, 'Athena', { size: 13, color: '#fff', weight: 800 })}`, { d: .5 })}
        ${flow('M136 156 L 106 184', { color: C.sun, dur: .9, dots: 1, delay: 1 })}${at(66, 186, `<rect width="82" height="44" rx="14" fill="${C.sun2}" stroke="${C.sun}" stroke-width="2"/>${tx(41, 19, 'Glue', { size: 12.5, weight: 800 })}${tx(41, 34, 'where is it?', { size: 10.5 })}`, { d: .8 })}${flow('M196 170 L 216 188', { color: C.sky, dur: .9, dots: 2, delay: 1.3 })}${at(212, 178, bucket(), { s: .95, d: 1 })}${txt(276, 208, 'S3', { size: 13, d: 1 })}
        ${at(282, 106, bars, { s: 1.15, d: 1.6 })}${flow('M214 142 H 276', { color: C.mint, dur: .8, dots: 1, delay: 1.5 })}
      `, { label: 'A question goes to Athena, which uses the Glue catalog and S3 files and returns a chart' }),
    },
    {
      tag: 'Try it',
      title: 'Make the question cheap',
      body: `<p>You have <b>1 TB</b> of sales for ten years, and ask about <b>one year</b>. Athena charges <b>$5 per TB read</b> (Mumbai, December 2026). Switch on each trick.</p>
             <p><small>(Example sizes: compressed files are a quarter as big, and the question needs 2 of 10 columns.)</small></p>`,
      key: 'Read less, pay less, wait less.',
      mount(el) {
        const s = { p: false, z: false, c: false };
        const paint = widget(el, {
          view: '0 0 360 188', label: 'Data read by one Athena question',
          controls: `<div class="w-row"><button class="w-pill" data-a="p">Folders by year</button><button class="w-pill" data-a="z">Compress</button><button class="w-pill" data-a="c">Columns (Parquet)</button></div>`,
        }, (sv, ro) => {
          const gb = 1000 * (s.p ? .1 : 1) * (s.z ? .25 : 1) * (s.c ? .2 : 1), usd = gb / 1000 * 5;
          let g = ''; for (let r = 0; r < 10; r++) for (let c = 0; c < 10; c++) { const rd = (!s.p || r === 9) && (!s.c || c === 2 || c === 7); const w = s.z ? 9 : 16; g += `<rect x="${44 + c * 18 + (16 - w) / 2}" y="${22 + r * 15.5}" width="${w}" height="13" rx="3" fill="${rd ? C.coral : '#DDE3F7'}"/>`; }
          sv.innerHTML = `${tx(133, 14, '10 columns', { size: 10.5, color: C.muted })}${tx(38, 33, '2017', { size: 10, anchor: 'end', color: C.muted })}${tx(38, 172, '2026', { size: 10, anchor: 'end', color: C.muted })}${g}${tx(292, 58, 'data read', { size: 11.5, color: C.muted })}${tx(292, 82, gb >= 1 ? `${Math.round(gb).toLocaleString('en-IN')} GB` : `${gb} GB`, { size: 20, weight: 800 })}${tx(292, 118, 'this question', { size: 11.5, color: C.muted })}${tx(292, 142, `$${usd < .1 ? usd.toFixed(3) : usd.toFixed(2)}`, { size: 20, weight: 800, color: usd < .2 ? '#0B7A60' : '#B5321E' })}`;
          ro.innerHTML = gb <= 5 ? good('200 times less data, same answer!') : gb < 1000 ? note(`${Math.round(1000 / gb)} times less than before`) : bad('It reads everything, red cells and all');
          for (const a of ['p', 'z', 'c']) el.querySelector(`[data-a=${a}]`)?.setAttribute('aria-pressed', String(s[a]));
        });
        paint();
        el.onclick = (e) => { const a = e.target.closest('[data-a]')?.dataset.a; if (a) { s[a] = !s[a]; paint(); } };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'Why columns win',
      body: `<p>A normal file stores data <b>row by row</b>: all of order 1, then all of order 2. To add up the prices, you must read every word.</p>
             <p>A <b>columnar</b> file, such as <b>[[Parquet|parquet]]</b>, stores all prices <b>together</b>. You read that one column and skip the rest. Similar values side by side also squeeze smaller.</p>
             <p>And splitting data into folders, such as one per year, is called <b>[[partitioning|partitioning]]</b>.</p>`,
      key: 'Big questions need few columns, so store by column.',
      scene: () => {
        const R = [['soup', 'Pune', '₹90'], ['tea', 'Delhi', '₹20'], ['cake', 'Goa', '₹70']], cs = [C.sky2, C.lilac2, C.sun2];
        const cell = (x, y, t, f, hot) => `<rect x="${x}" y="${y}" width="44" height="24" rx="6" fill="${f}" ${hot ? `stroke="${C.coral}" stroke-width="2.4"` : ''}/>${tx(x + 22, y + 16, t, { size: 11 })}`;
        return svg(`${txt(92, 34, 'row by row', { size: 13.5, weight: 800 })}${R.map((r, i) => `<g class="rise" style="--d:${.1 + i * .15}s">${r.map((t, k) => cell(20 + k * 48, 46 + i * 30, t, cs[k], true)).join('')}</g>`).join('')}${txt(92, 160, 'reads 9 cells', { size: 12, color: '#B5321E', d: .7 })}
          ${txt(268, 34, 'column by column', { size: 13.5, weight: 800, d: .5 })}${[0, 1, 2].map((k) => `<g class="rise" style="--d:${.6 + k * .15}s">${R.map((r, i) => cell(196 + i * 48, 46 + k * 30, r[k], cs[k], k === 2)).join('')}</g>`).join('')}${txt(268, 160, 'reads 3 cells', { size: 12, color: '#0B7A60', d: 1.2 })}${pill(180, 200, '“What’s the total price?”', { bg: C.ink, size: 12, d: 1.4 })}`, { label: 'To add prices, row storage reads nine cells and column storage only three' });
      },
    },
    {
      tag: 'Try it',
      title: 'Which tool answers?',
      body: `<p>Tap a job to see which service fits and why.</p>`,
      key: 'The question decides the tool.',
      mount(el) {
        const J = [['A rare question on old logs', 'Athena', 'No setup. Pay only for the data this question reads.', C.lilac], ['Report, opened 500× a day', 'Redshift', 'A warehouse is built for fast, repeated reports.', C.sky], ['Clean files every night', 'Glue', 'It’s made for ETL jobs: read, fix, save.', '#C98A00'], ['Charts for managers', 'Quick Sight', 'It draws dashboards. Its old name is Amazon QuickSight.', C.coral], ['Show sales, hide names', 'Lake Formation', 'It sets rules down to single columns and rows.', '#0E9C7B']]; let i = 0;
        const paint = widget(el, {
          view: '0 0 360 106', label: 'The service that fits the chosen job',
          controls: `<div class="w-row">${J.map((j, k) => `<button class="w-pill" data-v="${k}">${j[0]}</button>`).join('')}</div>`,
        }, (sv, ro) => {
          const [, n, w, c] = J[i];
          sv.innerHTML = `<rect x="70" y="10" width="220" height="86" rx="24" fill="${c}"/>${tx(180, 48, n, { size: 23, color: '#fff', weight: 800 })}${tx(180, 74, 'fits this job', { size: 12, color: '#fff' })}`;
          ro.innerHTML = note(w); press(el, i);
        });
        paint();
        el.onclick = (e) => { const b = e.target.closest('[data-v]'); if (b) { i = +b.dataset.v; paint(); } };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Careful',
      title: 'Don’t build a data swamp',
      body: `<p>Throw everything in with no labels, and the lake turns into a <b>swamp</b>: nobody knows what’s there, or whether it’s true.</p>
             <ul><li>Put every dataset in the <b>catalog</b>, with an <b>owner</b>.</li><li>Keep the <b>raw</b> copy separate from the <b>clean</b> one.</li><li>Don’t collect personal data you don’t need, and limit who can see the rest.</li></ul>`,
      key: 'No label, no owner, no trust.',
      scene: () => svg(`
        ${at(14, 46, `<rect width="158" height="160" rx="20" fill="#7B8B52"/>${[[20, 30, '???'], [86, 22, 'copy2'], [30, 82, 'final_v7'], [92, 104, 'tmp'], [18, 124, 'old?']].map(([x, y, t], i) => `<g transform="rotate(${[-9, 7, -5, 10, 6][i]} ${x} ${y})"><rect x="${x - 6}" y="${y - 14}" width="62" height="22" rx="6" fill="#E9E5C9"/>${tx(x + 25, y + 1, t, { size: 11 })}</g>`).join('')}`)}${txt(93, 34, 'swamp', { size: 14 })}
        ${at(188, 46, `<rect width="158" height="160" rx="20" fill="${C.sky2}" stroke="${C.sky}" stroke-width="2"/>${[['raw sales', 'owner: Ravi'], ['clean sales', 'owner: Asha'], ['weather', 'owner: Meera']].map(([a, b], i) => `<rect x="12" y="${13 + i * 46}" width="134" height="39" rx="11" fill="#fff"/>${tx(24, 29 + i * 46, a, { size: 12, anchor: 'start', weight: 800 })}${tx(24, 44 + i * 46, b, { size: 10.5, anchor: 'start', color: C.muted })}`).join('')}`, { d: .4 })}${txt(267, 34, 'lake', { size: 14, d: .4 })}
      `, { label: 'A messy swamp of unnamed files next to a tidy lake with named datasets and owners' }),
    },
    {
      tag: 'Recap',
      title: 'From files to answers',
      body: `<ul><li><b>Data lake</b>: all data, raw, on S3.</li><li><b>Warehouse</b> (Redshift): clean tables for fast reports.</li><li><b>Glue</b> lists and cleans, <b>Athena</b> answers in SQL.</li><li>Partition, compress, use columns: read less, pay less.</li></ul>`,
      scene: () => svg(`${ground()}${at(34, 106, bucket(), { s: 1.6 })}${at(146, 112, `<rect width="70" height="66" rx="18" fill="${C.lilac}"/>${tx(35, 41, 'SQL', { size: 21, color: '#fff', weight: 800 })}`, { d: .3 })}${at(262, 112, bars, { s: 1.65, d: .6 })}${flow('M112 146 H 142', { color: C.sky, dur: .6, dots: 1, delay: .5 })}${flow('M220 146 H 258', { color: C.mint, dur: .6, dots: 1, delay: .8 })}${at(144, 24, nimbus({ mood: 'wow' }), { s: 1.05, anim: 'float', d: .9 })}`, { label: 'Recap: from a bucket through SQL to a chart' }),
    },
  ],
  quiz: [
    { q: 'What’s the main idea of a data lake?', options: ['Only clean tables may enter', 'Keep all kinds of data in one place and organise it when needed', 'Store data under water', 'Delete data after a day'], answer: 1, why: 'A [[data warehouse|data-warehouse]] is the one that wants clean tables first.' },
    { q: 'How does Athena charge for a normal question?', options: ['Per question, always the same', 'By how much data it reads', 'By the number of people', 'Per letter of SQL'], answer: 1, why: 'That’s why reading less data makes it cheaper.' },
    { q: 'You only need the “price” column. Which file type helps most?', options: ['A columnar one, such as Parquet', 'A photo', 'A row-by-row text file', 'A video'], answer: 0, why: 'Athena can read just that column and skip the rest.' },
    { q: 'What does the Glue Data Catalog hold?', options: ['The actual photos', 'Information about what data exists, its shape and where it is', 'Your bills', 'Passwords'], answer: 1, why: 'Like the index of a library.' },
  ],
  recap: 'A <b>data lake</b> keeps everything on S3. <b>Glue</b> knows what’s there, <b>Athena</b> answers questions. The less you read, the less you pay.',
  sources: [
    { label: 'AWS: What is a data lake?', url: 'https://aws.amazon.com/what-is/data-lake/' },
    { label: 'AWS Docs: What is Amazon Athena?', url: 'https://docs.aws.amazon.com/athena/latest/ug/what-is.html' },
    { label: 'AWS: Athena pricing', url: 'https://aws.amazon.com/athena/pricing/' },
    { label: 'AWS Docs: Columnar storage formats', url: 'https://docs.aws.amazon.com/athena/latest/ug/columnar-storage.html' },
    { label: 'AWS Docs: What is AWS Glue?', url: 'https://docs.aws.amazon.com/glue/latest/dg/what-is-glue.html' },
    { label: 'AWS Docs: What is Amazon Redshift?', url: 'https://docs.aws.amazon.com/redshift/latest/mgmt/welcome.html' },
    { label: 'AWS Docs: What is AWS Lake Formation?', url: 'https://docs.aws.amazon.com/lake-formation/latest/dg/what-is-lake-formation.html' },
  ],
};
