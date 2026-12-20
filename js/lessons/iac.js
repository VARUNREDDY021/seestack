import { svg, at, C, server, db, bucket, person, laptop, check, cross, warn, clock, gear, flow, pill, txt, nimbus, ground, bubble } from '../art.js';
import { card, list, area, tx, widget, good, bad, note, code, versus, pills, press } from '../kit.js';
import { doc, crate } from '../icons.js';

export default {
  id: 'iac',
  title: 'Infrastructure as code',
  steps: [
    {
      tag: 'Story',
      title: '47 clicks, and nobody wrote them down',
      body: `<p>Ravi builds a perfect system by clicking around the AWS [[console]]. Then his boss says: “Great! Make two more, exactly the same.”</p>
             <p>Which options did he choose? In what order? A toy castle with no instructions is hard to build twice.</p>
             <p><b>[[Infrastructure as code|iac]]</b> means writing the instructions down, in a file a computer can follow.</p>`,
      key: 'Don’t click it. Write it down.',
      scene: () => svg(`${ground()}
        ${at(30, 122, person({ color: C.sky }), { s: 1.6 })}${bubble(60, 62, ['Which button', 'was it…?'], { w: 100, d: .4 })}
        <g transform="translate(196 92)"><g class="rise" style="--d:.2s">${[[0, 88, C.coral], [44, 88, C.sun], [88, 88, C.sky], [22, 60, C.mint], [66, 60, C.lilac], [44, 32, C.coral]].map(([x, y, c]) => `<rect x="${x}" y="${y}" width="42" height="26" rx="5" fill="${c}"/><rect x="${x + 7}" y="${y - 5}" width="10" height="6" rx="2" fill="${c}"/><rect x="${x + 25}" y="${y - 5}" width="10" height="6" rx="2" fill="${c}"/>`).join('')}</g></g>
        ${pill(262, 70, 'built once, by hand', { bg: C.ink, size: 10.5, d: .7 })}
      `, { label: 'A person trying to remember how a brick castle was built' }),
    },
    {
      tag: 'Big idea',
      title: 'Template in, system out',
      body: `<p>With <b>AWS [[CloudFormation|cloudformation]]</b> you write a text file called a <b>template</b>: “I want a bucket, a server and a database.”</p>
             <p>AWS reads it and builds everything, in the right order. The finished set is called a <b>[[stack]]</b>. Delete the stack, and the set goes away together.</p>
             <p>CloudFormation has no extra charge for AWS’s own resource types. You pay for what it builds.</p>`,
      key: 'Template = the instructions. Stack = the built thing.',
      scene: () => svg(`
        ${code(12, 48, 148, [['Resources:', '#8FE3CC'], '  Photos:', ['    Type: S3', '#FFD97A'], '  Web:', ['    Type: EC2', '#FFD97A'], '  Orders:', ['    Type: RDS', '#FFD97A']], { size: 10.5 })}
        ${flow('M164 118 L 188 118', { color: C.sky, dur: .8, dots: 1, delay: .4 })}
        ${area(192, 28, 156, 186, 'STACK', { color: C.mint, fill: C.mint2, fo: .6, d: .4 })}${at(212, 62, bucket(), { s: 1.05, d: .7 })}${at(282, 56, server(), { s: .95, d: .9 })}${at(248, 138, db(), { s: 1.15, d: 1.1 })}
        ${txt(86, 206, 'simplified', { size: 10, color: C.muted, d: .3 })}
      `, { label: 'A template listing S3, EC2 and RDS becomes a stack with a bucket, a server and a database' }),
    },
    {
      tag: 'Try it',
      title: 'Build three copies',
      body: `<p>Companies usually keep separate copies of a system: one for <b>testing</b>, one for a <b>final check</b> (often called staging) and the <b>real one</b>.</p>
             <p>Build all three by hand, then from a template. Look closely at the settings.</p>`,
      key: 'The same file gives the same result every time.',
      mount(el) {
        let k = 'hand', n = 0, timer = null, seed = 0;
        const SET = ['firewall on', 'backups on', 'size: small'], WRONG = [['', '', ''], ['', 'backups OFF', ''], ['firewall OFF', '', 'size: large']], WRONG2 = [['', '', 'size: large'], ['', '', ''], ['', 'backups OFF', '']];
        const paint = widget(el, {
          view: '0 0 360 180', label: 'Three environments built by hand or from a template',
          controls: `${pills([['hand', 'By hand'], ['tpl', 'From a template']], k)}<div class="w-row"><button class="w-pill" data-go>🏗️ Build all three</button></div>`,
        }, (sv, ro) => {
          const w = seed % 2 ? WRONG2 : WRONG; let errs = 0;
          sv.innerHTML = ['Test', 'Staging', 'Real one'].map((t, i) => {
            const on = n > i, rows = SET.map((s, r) => { const x = k === 'hand' ? w[i][r] : ''; if (x) errs += on ? 1 : 0; return [x || s, !!x]; });
            return `<rect x="${10 + i * 116}" y="14" width="108" height="154" rx="17" fill="#fff" stroke="${on ? (k === 'hand' && rows.some((r) => r[1]) ? C.coral : C.mint) : '#DCE2F5'}" stroke-width="2.2" ${on ? '' : 'stroke-dasharray="6 5"'}/>${tx(64 + i * 116, 36, t, { size: 13, weight: 800 })}${on ? `<g transform="translate(${48 + i * 116} 44) scale(.72)">${server()}</g>${rows.map(([s, b], r) => `<rect x="${17 + i * 116}" y="${97 + r * 22}" width="94" height="19" rx="7" fill="${b ? C.coral2 : C.mint2}"/>${tx(64 + i * 116, 110 + r * 22, s, { size: 10, color: b ? '#B5321E' : '#0B6B54' })}`).join('')}` : tx(64 + i * 116, 100, 'not built', { size: 11, color: C.muted })}`;
          }).join('');
          ro.innerHTML = n < 3 ? note(n ? 'Building…' : 'Press Build') : errs ? bad(`${errs} settings differ. Did you spot them?`) : good('All three are identical');
          press(el, k);
        });
        el.onclick = (e) => {
          const b = e.target.closest('[data-v]'); if (b) { clearInterval(timer); k = b.dataset.v; n = 0; paint(); return; }
          if (e.target.closest('[data-go]')) { clearInterval(timer); n = 0; seed++; paint(); timer = setInterval(() => { n++; paint(); if (n >= 3) clearInterval(timer); }, k === 'hand' ? 900 : 300); }
        };
        return () => { clearInterval(timer); el.onclick = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'Look before you change',
      body: `<p>Change the file, and CloudFormation can first show you a <b>[[change set|change-set]]</b>: a list of what will happen. Read it carefully. A change can be:</p>
             <ul><li><b>no interruption:</b> nobody notices</li><li><b>some interruption:</b> a short pause</li><li><b>replacement:</b> the old thing is deleted and a <b>new one</b> is made</li></ul>
             <p>Replacing a web server is usually fine. Replacing a database can mean losing data.</p>`,
      key: 'See the word “replacement”? Stop and think.',
      scene: () => svg(`
        <g transform="translate(24 20)"><g class="rise"><rect width="292" height="196" rx="18" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><path d="M0 18 a18 18 0 0 1 18 -18 h256 a18 18 0 0 1 18 18 v18 h-292z" fill="${C.ink2}"/>${tx(146, 24, 'Change set: 3 changes', { size: 13, color: '#fff', weight: 800 })}</g></g>
        ${[['Add a label to a server', 'no interruption', C.mint, '#0B6B54', C.mint2], ['Change a server setting', 'some interruption', C.sun, '#7A5200', C.sun2], ['Move server to another AZ', 'replacement', C.coral, '#B5321E', C.coral2]].map(([a, b, c, fg, f], i) => `<g transform="translate(38 ${66 + i * 48})"><g class="rise" style="--d:${.3 + i * .25}s"><rect width="264" height="42" rx="12" fill="${f}"/><circle cx="18" cy="21" r="6" fill="${c}"/>${tx(34, 18, a, { size: 11.5, anchor: 'start' })}${tx(34, 33, b, { size: 10.5, anchor: 'start', color: fg })}</g></g>`).join('')}
      `, { label: 'A change set lists three changes: no interruption, some interruption and replacement' }),
    },
    {
      tag: 'Careful',
      title: 'Somebody changed it by hand',
      body: `<p>At 2 am someone opens a firewall port by hand to fix a problem, then forgets. Now the real system and the file <b>disagree</b>. This is called <b>[[drift]]</b>.</p>
             <p>CloudFormation can check for drift and show you the differences. Then you either undo the change or add it to the file.</p>`,
      key: 'The file should always tell the truth.',
      scene: () => svg(`
        ${card(16, 36, 148, 96, { title: 'The file says', lines: ['port 443: open', 'port 22: closed'], d: .1 })}${card(196, 36, 148, 96, { title: 'Really', lines: ['port 443: open'], d: .4 })}${txt(210, 111, 'port 22: OPEN', { size: 11, anchor: 'start', color: '#B5321E', weight: 800, d: .8 })}
        ${at(169, 72, warn(), { s: .95, d: 1 })}
        ${pill(180, 158, 'drift found', { bg: C.coral, d: 1.2 })}${at(48, 180, person({ color: C.coral }), { s: .95, d: .6 })}${txt(94, 208, '“I’ll fix it later…”', { size: 11.5, anchor: 'start', color: C.muted, d: .9 })}
      `, { label: 'The file says port 22 is closed but in reality it is open: drift' }),
    },
    {
      tag: 'Try it',
      title: 'Delete the stack. What survives?',
      body: `<p>Deleting a stack normally deletes what’s inside it. A <b>deletion policy</b> in the template changes that for each item.</p>
             <p>Choose a policy for the data disk, then delete the stack.</p>`,
      key: 'Protect data with Retain or Snapshot.',
      mount(el) {
        let p = 'Delete', gone = false;
        const paint = widget(el, {
          view: '0 0 360 170', label: 'A stack with a server and a data disk being deleted',
          controls: `${pills([['Delete', 'Delete'], ['Snapshot', 'Snapshot'], ['Retain', 'Retain']], p)}<div class="w-row"><button class="w-pill" data-go>🗑️ Delete the stack</button></div>`,
        }, (sv, ro) => {
          const disk = `<rect width="74" height="54" rx="12" fill="${C.sky}"/><circle cx="28" cy="28" r="14" fill="#fff" opacity=".45"/><circle cx="28" cy="28" r="5" fill="#fff"/><rect x="52" y="12" width="12" height="6" rx="2" fill="#fff" opacity=".7"/>`;
          sv.innerHTML = `<rect x="20" y="16" width="214" height="142" rx="18" fill="${gone ? '#F1F3FC' : C.mint2}" stroke="${gone ? '#CBD3F0' : C.mint}" stroke-width="2.2" stroke-dasharray="7 5"/>${tx(34, 36, gone ? 'stack deleted' : 'STACK', { size: 11, anchor: 'start', color: gone ? C.muted : '#0B6B54', weight: 800 })}
            ${gone ? '' : `<g transform="translate(46 56) scale(1.15)">${server()}</g>${tx(72, 150, 'server', { size: 11 })}`}${!gone || p === 'Retain' ? `<g transform="translate(130 66)">${disk}</g>${tx(167, 138, 'data disk', { size: 11 })}` : ''}
            ${gone && p === 'Snapshot' ? `<g transform="translate(258 66)"><rect width="76" height="54" rx="12" fill="${C.sun2}" stroke="${C.sun}" stroke-width="2.2"/>${tx(38, 24, 'saved', { size: 11 })}${tx(38, 39, 'copy', { size: 11 })}</g>${tx(296, 138, 'snapshot', { size: 11 })}` : ''}${!gone ? tx(296, 84, 'disk policy:', { size: 11, color: C.muted }) + tx(296, 102, p, { size: 14, weight: 800 }) : ''}`;
          ro.innerHTML = !gone ? note('Pick a policy, then delete') : p === 'Delete' ? bad('The data is gone') : p === 'Snapshot' ? good('Disk deleted, but a copy was saved') : good('The disk is still there, and still billed');
          press(el, p);
        });
        el.onclick = (e) => { const b = e.target.closest('[data-v]'); if (b) { p = b.dataset.v; gone = false; paint(); } else if (e.target.closest('[data-go]')) { gone = true; paint(); } };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'Other ways to write it',
      body: `<ul><li><b>AWS [[CDK|cdk]]</b>: write in a programming language you know, such as Python or TypeScript. CDK turns it into a CloudFormation template.</li>
             <li><b>[[Terraform|terraform]]</b>: a popular tool from HashiCorp. It works with AWS, other clouds and many other services.</li></ul>
             <p>Whichever you choose, keep the files in <b>version control</b> (such as Git). Then you can see who changed what, and go back.</p>`,
      key: 'Different tools, same idea: the system lives in files.',
      scene: () => svg(`
        ${[['CloudFormation', 'YAML or JSON', C.coral], ['CDK', 'Python, TypeScript…', C.sun], ['Terraform', 'many clouds', C.lilac]].map(([t, s, c], i) => `${at(22, 24 + i * 68, `<rect width="186" height="54" rx="16" fill="#fff" stroke="${c}" stroke-width="2.2"/><g transform="translate(13 14)">${doc(c)}</g>${tx(50, 25, t, { size: 13, anchor: 'start', weight: 800 })}${tx(50, 41, s, { size: 10.5, anchor: 'start', color: C.muted })}`, { d: i * .2, anim: 'rise' })}${flow(`M212 ${51 + i * 68} C 234 ${51 + i * 68}, 236 119, 254 119`, { color: c, dur: 1.2, dots: 1, delay: .5 + i * .2 })}`).join('')}
        ${at(256, 78, `<rect width="88" height="82" rx="18" fill="${C.mint2}" stroke="${C.mint}" stroke-width="2.2"/><g transform="translate(10 12) scale(.72)">${server()}</g><g transform="translate(47 16) scale(.82)">${db()}</g>${tx(44, 73, 'your system', { size: 10.5 })}`, { d: .9 })}
      `, { label: 'CloudFormation, CDK and Terraform files all create the same kind of system' }),
    },
    {
      tag: 'Recap',
      title: 'Write it down',
      body: `<ul><li>Describe your system in a <b>file</b>, and build it from there.</li><li>Same file, same result, as many copies as you want.</li><li>Read the <b>change set</b>, and watch for “replacement”.</li><li>Avoid <b>drift</b>: change the file, not the live system.</li></ul>`,
      scene: () => svg(`${ground()}${at(34, 96, doc(), { s: 3.4 })}${[0, 1, 2].map((i) => `${flow(`M122 138 C 146 138, 150 ${88 + i * 50}, 176 ${88 + i * 50}`, { color: C.mint, dur: 1, dots: 1, delay: .3 + i * .2 })}${at(184, 66 + i * 50, server(), { s: .72, d: .4 + i * .2 })}`).join('')}${at(246, 108, nimbus({ mood: 'wink' }), { s: 1.1, anim: 'float', d: .9 })}`, { label: 'Recap: one file builds three identical systems' }),
    },
  ],
  quiz: [
    { q: 'What’s the main benefit of infrastructure as code?', options: ['It looks clever', 'You can build the same system again and again', 'It makes servers free', 'No one needs to log in'], answer: 1, why: 'The file is the exact recipe, so every copy matches.' },
    { q: 'A change set says your database will be “replaced”. What do you do?', options: ['Click yes quickly', 'Stop and check: a new, empty database may be created', 'Delete the account', 'Nothing, it’s only a word'], answer: 1, why: 'Replacement means the old one is deleted and a new one made. Protect the data first.' },
    { q: 'Someone changed a firewall by hand. What is this called?', options: ['Drift', 'A snapshot', 'Scaling', 'A cold start'], answer: 0, why: '[[Drift|drift]]: real life and the file no longer match.' },
    { q: 'You like Python and want AWS CloudFormation underneath. Which tool?', options: ['Amazon S3', 'AWS CDK', 'Route 53', 'A spreadsheet'], answer: 1, why: '[[CDK|cdk]] code is turned into CloudFormation templates.' },
  ],
  recap: '<b>Infrastructure as code</b> keeps your whole system in a file, so you can review it, repeat it and rebuild it.',
  sources: [
    { label: 'AWS Docs: What is CloudFormation?', url: 'https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html' },
    { label: 'AWS Docs: Change sets', url: 'https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html' },
    { label: 'AWS Docs: Update behaviours', url: 'https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-update-behaviors.html' },
    { label: 'AWS Docs: Drift detection', url: 'https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html' },
    { label: 'AWS Docs: DeletionPolicy', url: 'https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-deletionpolicy.html' },
    { label: 'AWS Docs: What is the AWS CDK?', url: 'https://docs.aws.amazon.com/cdk/v2/guide/home.html' },
    { label: 'HashiCorp: What is Terraform?', url: 'https://developer.hashicorp.com/terraform/intro' },
  ],
};
