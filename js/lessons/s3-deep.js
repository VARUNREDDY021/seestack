import { svg, at, C, bucket, boxPkg, snow, clock, lock, coin, check, warn, datacenter, laptop, flow, pill, txt, nimbus, ground, globe } from '../art.js';
import { card, list, grid, area, tx, code, widget, bar, pills, press, good, note } from '../kit.js';

// Storage prices per GB-month, Mumbai Region, Dec 2026
const CLASSES = [
  { id: 'std', name: 'Standard', p: 0.025, open: 'instantly' },
  { id: 'ia', name: 'Standard-IA', p: 0.0138, open: 'instantly, small fee per GB read' },
  { id: 'gir', name: 'Glacier Instant', p: 0.005, open: 'instantly, higher fee per GB read' },
  { id: 'gda', name: 'Deep Archive', p: 0.002, open: 'after hours of waiting' },
];
const PICK = { daily: 'std', month: 'ia', quarter: 'gir', year: 'gda' };
const photo = (c) => `<rect width="40" height="32" rx="6" fill="#fff" stroke="#D5DCF7" stroke-width="1.6"/><path d="M4 27 l10 -12 l8 8 l6 -6 l8 10z" fill="${c}"/><circle cx="29" cy="10" r="3.4" fill="${C.sun}"/>`;

export default {
  id: 's3-deep',
  title: 'S3 in depth',
  steps: [
    {
      tag: 'Story',
      title: 'A coat check for files',
      body: `<p>At a coat check you hand over a coat and get a ticket. You don’t care which hook it hangs on. Show the ticket, get the coat.</p>
             <p><b>[[S3|s3]]</b> works like that. You put a whole file, called an <b>[[object]]</b>, into a <b>bucket</b>, under a name called a <b>key</b>. Give the key and you get the file. One object can be as big as <b>50 TB</b>.</p>`,
      key: 'Bucket = the cloakroom. Key = the ticket. Object = the file.',
      scene: () => svg(`${ground()}
        ${at(26, 60, photo(C.mint), { s: 1.4 })}
        ${pill(56, 126, 'object', { bg: C.ink2, d: .3 })}
        ${flow('M90 84 C 130 60, 160 80, 182 104', { color: C.sky, dur: 1.6, dots: 1, delay: .5 })}
        ${at(170, 108, bucket(), { s: 2 })}${pill(210, 218, 'bucket: shop-photos', { bg: C.mint, d: .4 })}
        ${card(250, 48, 100, 50, { title: 'Key (name)', lines: ['2026/cat.jpg'], d: .9 })}
      `, { label: 'A photo goes into the shop-photos bucket under the key 2026/cat.jpg' }),
    },
    {
      tag: 'Big idea',
      title: 'Folders that aren’t folders',
      body: `<p>A key can look like a path: <code>2026/july/cat.jpg</code>. The console draws folders to help you, but in a normal bucket S3 just stores one long name.</p>
             <p>Bucket names have rules too. A normal bucket’s name must be <b>unique across every AWS account</b>, because it can become part of a web address. So <code>photos</code> is surely taken. Try <code>asha-bakery-photos-2026</code>.</p>`,
      key: 'The “path” is just the file’s full name.',
      scene: () => svg(`
        ${card(20, 26, 320, 48, { title: '2026/july/cat.jpg', lines: ['one long key, not three folders'], icon: `<g transform="translate(-2 2) scale(.72)">${photo(C.mint)}</g>`, color: C.mint, d: .1 })}
        ${code(20, 92, 320, [['https://asha-bakery-photos-2026', '#7FE0C7'], ['   .s3.ap-south-1.amazonaws.com', '#8E97C9'], ['   /2026/july/cat.jpg', '#FFD97A']], { size: 11, d: .5 })}
        ${pill(72, 196, 'bucket', { bg: C.mint, d: .9 })}${pill(168, 196, 'service + Region', { bg: C.ink2, d: 1.1 })}${pill(262, 196, 'key', { bg: C.sun, fg: C.ink, d: 1.3 })}
      `, { label: 'An S3 web address split into bucket name, service and Region, and key' }),
    },
    {
      tag: 'Fact',
      title: 'Eleven nines of safety',
      body: `<p>S3 is designed for <b>99.999999999% [[durability]]</b> a year. People call it “eleven nines”.</p>
             <p>Do the maths: with 10 million files stored, that’s about <b>one file lost every 10,000 years</b> on average. Most storage classes manage this by keeping your data on many devices across <b>at least three [[Availability Zones|az]]</b>.</p>
             <p>It doesn’t protect you from yourself. If <b>you</b> delete a file, it’s deleted.</p>`,
      key: 'Very safe from broken disks. Not safe from your own delete button.',
      scene: () => svg(`
        ${txt(180, 46, '99.999999999%', { size: 28, head: true, color: C.sky })}
        ${[0, 1, 2].map((i) => `${area(14 + i * 113, 78, 104, 128, `AZ ${'abc'[i]}`, { color: C.sky, d: .2 + i * .2 })}${at(24 + i * 113, 104, datacenter(), { s: .64, d: .3 + i * .2 })}${at(46 + i * 113, 162, photo(C.mint), { s: .95, d: .8 + i * .2 })}`).join('')}
        ${txt(160, 230, 'your photo, kept in three zones', { size: 11, color: C.muted, d: 1.5 })}
      `, { label: 'Eleven nines of durability: the same photo stored in three Availability Zones' }),
    },
    {
      tag: 'Big idea',
      title: 'Warm shelf, cold shelf',
      body: `<p>You keep daily clothes in the cupboard and winter clothes in the attic. S3 has shelves too, called <b>[[storage classes|storage-class]]</b>:</p>
             <ul><li><b>Standard</b>: for files used often.</li>
             <li><b>Standard-IA</b> (infrequent access): cheaper to keep, a fee to read.</li>
             <li><b>Glacier</b> classes: for archives. The cheapest, Deep Archive, makes you wait hours.</li></ul>
             <p>Don’t know the pattern? <b>Intelligent-Tiering</b> moves files between shelves for you, for a small monitoring fee.</p>`,
      key: 'Colder = cheaper to store, dearer or slower to open.',
      scene: () => svg(`
        ${CLASSES.map((c, i) => `<g transform="translate(${20 + i * 12} ${18 + i * 54})"><g class="rise" style="--d:${.1 + i * .25}s"><rect width="${252 - i * 12}" height="46" rx="14" fill="${[C.coral2, C.sun2, C.sky2, '#D9E6F7'][i]}"/><g transform="translate(12 11)">${i < 1 ? `<g transform="scale(.9)">${check(C.coral)}</g>` : i < 2 ? `<g transform="scale(.9)">${clock(C.ink2)}</g>` : `<g transform="scale(.95)">${snow(i === 3 ? '#2448B8' : C.sky)}</g>`}</g>${tx(46, 20, c.name, { size: 12.5, anchor: 'start', weight: 800 })}${tx(46, 35, ['open it any time', 'about once a month', 'about once a quarter', 'once a year or less'][i], { size: 10.5, anchor: 'start', color: C.ink2, weight: 600 })}</g></g>`).join('')}
        ${[3, 2, 1].map((n, i) => Array.from({ length: n }, (_, k) => at(290 + k * 20, 28 + i * 54, coin('$'), { s: .85, d: 1 + i * .2 })).join('')).join('')}
        ${txt(304, 206, 'tiny', { size: 11, color: C.muted, d: 1.6 })}
      `, { label: 'Four storage shelves from Standard to Deep Archive, getting colder and cheaper' }),
    },
    {
      tag: 'Try it',
      title: 'Pick the right shelf',
      body: `<p>You have <b>1 TB</b> of files. Choose how often you’ll open them and see what storing them costs a month in Mumbai (December 2026 prices, storage only).</p>
             <p>Reading and requests cost extra, especially from the colder classes. That’s why the cheapest shelf isn’t always the cheapest choice.</p>`,
      key: 'Match the class to how often you open the file.',
      mount(el) {
        let sel = 'daily';
        const paint = widget(el, {
          view: '0 0 360 190', label: 'Monthly storage cost of 1 TB in four storage classes',
          controls: pills([['daily', 'Every day'], ['month', 'Monthly'], ['quarter', 'Quarterly'], ['year', 'Yearly, can wait']], sel),
        }, (sv, ro) => {
          const best = CLASSES.find((c) => c.id === PICK[sel]);
          sv.innerHTML = `${tx(180, 20, 'Storing 1 TB for a month', { size: 12.5 })}${CLASSES.map((c, i) => `${c === best ? `<rect x="4" y="${32 + i * 38}" width="352" height="34" rx="11" fill="${C.mint2}" stroke="${C.mint}" stroke-width="1.6"/>` : ''}${bar(38 + i * 38, c.name, `$${(c.p * 1024).toFixed(2)}`, c.p / 0.025, c === best ? C.mint : '#B9C6F2', { x: 112, w: 176, hi: c === best })}`).join('')}`;
          ro.innerHTML = good(`Good fit: ${best.name}`) + note(`Opens ${best.open}`);
          press(el, sel);
        });
        el.onclick = (e) => { const b = e.target.closest('[data-v]'); if (b) { sel = b.dataset.v; paint(); } };
      },
    },
    {
      tag: 'Big idea',
      title: 'Let files move themselves',
      body: `<p>Nobody wants to move files by hand. A <b>[[lifecycle rule|lifecycle-rule]]</b> does it for you. For example:</p>
             <ul><li>After <b>30 days</b>, move to Standard-IA.</li><li>After <b>a year</b>, move to Deep Archive.</li><li>After <b>7 years</b>, delete.</li></ul>
             <p>The colder classes have a minimum stay: 30 days for Standard-IA, 90 for Glacier Instant, 180 for Deep Archive. Delete sooner and you still pay for that time.</p>`,
      key: 'Set the rule once. Files get cheaper as they age.',
      scene: () => svg(`
        <path d="M40 150 H320" stroke="#C9D3F5" stroke-width="5" stroke-linecap="round"/>
        ${[['Day 0', 'Standard', C.coral2, C.coral], ['30 days', 'Standard-IA', C.sun2, C.sun], ['1 year', 'Deep Archive', C.sky2, C.sky], ['7 years', 'deleted', '#E6E7F0', C.ink2]].map(([a, b, bg, c], i) => `<g class="pop" style="--d:${.2 + i * .35}s"><circle cx="${48 + i * 88}" cy="150" r="9" fill="${c}" stroke="#fff" stroke-width="3"/><rect x="${14 + i * 88}" y="66" width="68" height="62" rx="14" fill="${bg}"/>${i < 3 ? `<g transform="translate(${30 + i * 88} 80)">${photo(c)}</g>` : `<g transform="translate(${37 + i * 88} 86)">${'<path d="M2 4 h18 M7 4 v-3 h8 v3 M4 4 l2 20 h10 l2 -20" stroke="#3A3F63" stroke-width="2.4" fill="none" stroke-linecap="round"/>'}</g>`}</g>${txt(48 + i * 88, 178, a, { size: 12, d: .3 + i * .35 })}${txt(48 + i * 88, 194, b, { size: 10, color: C.muted, d: .3 + i * .35 })}`).join('')}
      `, { label: 'A timeline: Standard at day 0, Standard-IA at 30 days, Deep Archive at one year, deleted at seven years' }),
    },
    {
      tag: 'Careful',
      title: 'Undo buttons and locked doors',
      body: `<ul><li><b>[[Versioning|versioning]]</b> keeps old copies when a file is overwritten or deleted, so you can get them back. You pay to store every version.</li>
             <li><b>Block Public Access</b> is on by default for new buckets. Leave it on unless you’re sure.</li>
             <li>Need to share one private file? Make a <b>presigned URL</b>: a link that works for a limited time.</li></ul>`,
      key: 'Versioning is your undo button. Keep buckets private.',
      scene: () => svg(`
        ${grid([{ title: 'Versioning', lines: ['v1, v2, v3 kept'], icon: `<g transform="translate(-1 3) scale(.66)">${photo(C.mint)}</g>`, color: C.mint }, { title: 'Private', lines: ['by default'], icon: lock(), color: C.sun }], { y: 26, h: 78 })}
        ${card(16, 120, 328, 78, { title: 'Presigned URL', lines: ['one file, one link, stops working', 'after the time you choose'], icon: clock(C.lilac), color: C.lilac, d: .6 })}
      `, { label: 'Versioning keeps old copies, buckets are private by default, presigned URLs share one file for a while' }),
    },
    {
      tag: 'Recap',
      title: 'S3, sorted',
      body: `<ul><li>Files are <b>objects</b>, stored in <b>buckets</b> under <b>keys</b>.</li><li>Designed for <b>eleven nines</b> of durability.</li><li>Pick a <b>storage class</b> by how often you open the file.</li><li><b>Lifecycle rules</b> move files. <b>Versioning</b> saves you from mistakes.</li></ul>`,
      scene: () => svg(`${ground()}
        ${at(50, 92, bucket(C.coral), { s: 1.5 })}${at(146, 92, bucket(C.sun), { s: 1.5, d: .2 })}${at(242, 92, bucket(C.sky), { s: 1.5, d: .4 })}
        ${flow('M112 120 L 144 120', { color: C.ink2, dur: .8, dots: 1, delay: .7 })}${flow('M208 120 L 240 120', { color: C.ink2, dur: .8, dots: 1, delay: .9 })}
        ${txt(80, 188, 'often', { size: 12, d: .5 })}${txt(176, 188, 'sometimes', { size: 12, d: .6 })}${txt(272, 188, 'rarely', { size: 12, d: .7 })}
        ${at(144, 18, nimbus(), { s: .9, anim: 'float', d: .9 })}
      `, { label: 'Recap: files move from often used to rarely used storage' }),
    },
  ],
  quiz: [
    { q: 'In S3, what is a “key”?', options: ['A password', 'The full name of a stored file', 'A metal key to the data center', 'A type of server'], answer: 1, why: 'The key is the [[object’s|object]] name, like <code>2026/july/cat.jpg</code>.' },
    { q: 'You must keep tax records for years and will almost never open them. Which class?', options: ['S3 Standard', 'S3 Glacier Deep Archive', 'Standard-IA', 'None, S3 can’t do this'], answer: 1, why: 'It’s the cheapest place to keep data you can wait hours for.' },
    { q: 'What does “eleven nines” protect you from?', options: ['Deleting the wrong file yourself', 'Data lost to broken hardware', 'High bills', 'Slow internet'], answer: 1, why: '[[Durability|durability]] is about S3 not losing data. For your own mistakes, turn on [[versioning]].' },
    { q: 'Old log files should move to cheaper storage after 30 days. What do you use?', options: ['A lifecycle rule', 'A reminder on your phone', 'A bigger bucket', 'A new AWS account'], answer: 0, why: 'A [[lifecycle rule|lifecycle-rule]] moves or deletes objects automatically by age.' },
  ],
  recap: 'S3 keeps files as <b>objects</b> in <b>buckets</b>. Choose a <b>storage class</b> by how often you open them, and let <b>lifecycle rules</b> do the moving.',
  sources: [
    { label: 'AWS Docs: S3 objects (up to 50 TB)', url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingObjects.html' },
    { label: 'AWS Docs: S3 storage classes', url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html' },
    { label: 'AWS Docs: Data protection and durability in S3', url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/DataDurability.html' },
    { label: 'AWS: S3 FAQs (eleven nines durability)', url: 'https://aws.amazon.com/s3/faqs/' },
    { label: 'AWS Docs: S3 bucket naming rules', url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucketnamingrules.html' },
    { label: 'AWS: S3 pricing (check your Region)', url: 'https://aws.amazon.com/s3/pricing/' },
  ],
};
