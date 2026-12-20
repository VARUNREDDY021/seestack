import { svg, at, C, person, laptop, check, nimbus, flow, pill, txt, bubble, ground, truck } from '../art.js';
import { terminal, stopwatch, stat, shield, doc, helm } from '../art2.js';
import { tx, bar, sortGame } from '../kit.js';

/** A plain medallion with letters (no real logo), ~64 x 84. */
const medal = (letters, c = C.sky) => `<path d="M18 48 L10 84 L24 76 L32 88 L36 52z M46 48 L54 84 L40 76 L32 88 L28 52z" fill="${c}" opacity=".85"/>
  <circle cx="32" cy="32" r="31" fill="${C.sun}"/><circle cx="32" cy="32" r="25" fill="${c}"/><circle cx="32" cy="32" r="21" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.4" stroke-dasharray="3 2.5"/>
  <text x="32" y="${letters.length > 3 ? 37 : 38}" text-anchor="middle" font-size="${letters.length > 3 ? 13 : 16}" font-weight="800" fill="#fff" font-family="Bricolage Grotesque, sans-serif">${letters}</text>`;

/** Five-point star, ~24 x 24. */
const star = (c = C.sun) => `<path d="M12 0 L15 8.2 L24 8.6 L17 14.2 L19.4 23 L12 18 L4.6 23 L7 14.2 L0 8.6 L9 8.2z" fill="${c}"/>`;

export default {
  id: 'ct-careers',
  title: 'CKA, CKAD, CKS and next steps',
  steps: [
    {
      tag: 'Story',
      title: 'A driving test where you really drive',
      body: `<p>A written quiz can’t prove you can drive. So a driving test puts you behind the wheel while an examiner watches.</p>
             <p>The main Kubernetes [[certifications|certification]] work the same way. You don’t pick answers: you get a <b>real command line</b> and real clusters, and you fix and build things against the clock.</p>`,
      key: 'These exams test what you can do, not what you can recall.',
      scene: () => svg(`${ground(222)}
        ${at(30, 150, truck(), { s: 1.25, d: 0 })}
        ${flow('M10 214 H 150', { color: C.mint, dur: 1.2, dots: 2, delay: .4 })}
        ${at(174, 66, terminal(['$ kubectl get pods', '$ kubectl logs web', '$ kubectl apply -f fix.yaml'], { w: 176, h: 88, title: 'exam', size: 9.5 }), { d: .4 })}
        ${at(296, 168, person({ color: C.lilac }), { s: 1, d: .7 })}
        ${at(272, 186, doc({ accent: C.lilac, lines: 3 }), { s: .6, d: .9 })}
        ${bubble(40, 30, ['Show me,', 'don’t tell me'], { w: 118, tail: 'bl', d: 1.1 })}
        ${at(136, 96, stopwatch(C.coral), { s: 1.1, d: 1.3 })}
      `, { label: 'A vehicle on a test road next to an exam terminal running kubectl commands, watched by an examiner with a clipboard' }),
    },
    {
      tag: 'Big idea',
      title: 'Three hands-on exams',
      body: `<p>The Linux Foundation and the [[CNCF|cncf]] created three hands-on Kubernetes exams:</p>
             <ul><li><b>CKA</b>, Certified Kubernetes Administrator: run and repair clusters.</li><li><b>CKAD</b>, Application Developer: build and deploy apps on Kubernetes.</li><li><b>CKS</b>, Security Specialist: lock clusters and workloads down.</li></ul>`,
      key: 'CKA runs clusters, CKAD ships apps, CKS secures both.',
      scene: () => svg(`
        ${[['CKA', C.sky, 'run clusters'], ['CKAD', C.lilac, 'ship apps'], ['CKS', C.coral, 'secure them']].map(([l, c, sub], i) => `
          ${at(30 + i * 108, 38, medal(l, c), { s: 1.15, d: .1 + i * .25 })}
          ${txt(67 + i * 108, 158, sub, { size: 11.5, color: C.ink2, d: .4 + i * .25 })}`).join('')}
        ${at(56, 182, helm(C.sky), { s: .6, d: 1 })}${at(164, 182, `<g transform="scale(.9)">${laptop()}</g>`, { s: .6, d: 1.1 })}${at(276, 180, shield(C.coral), { s: .8, d: 1.2 })}
        ${pill(180, 244, 'Linux Foundation + CNCF', { bg: C.ink, size: 10.5, d: 1.4 })}
      `, { label: 'Three medals: CKA for running clusters, CKAD for shipping apps, CKS for securing them' }),
    },
    {
      tag: 'Fact',
      title: 'What the exam looks like',
      body: `<p>As of December 2026, all three are <b>online, proctored</b> (watched remotely) and <b>[[performance-based|performance-based-exam]]</b>: tasks on a command line, <b>2 hours</b>, on Kubernetes <b>v1.37</b>.</p>
             <p>You pass with <b>66%</b> (CKA, CKAD) or <b>67%</b> (CKS). A pass is valid for <b>2 years</b>. Each registration includes <b>one retake</b> and two practice-simulator sessions.</p>`,
      key: 'Two hours, real tasks, about two-thirds to pass.',
      scene: () => svg(`
        ${at(22, 22, stopwatch(C.coral), { s: 2.2, d: 0 })}
        ${txt(58, 128, '2 hours', { size: 14, color: C.ink, d: .2, head: true })}
        ${txt(58, 146, 'per exam', { size: 10.5, color: C.muted, d: .2 })}
        ${stat(120, 20, '66%', 'to pass CKA, CKAD', { color: C.sky, d: .4, w: 110 })}
        ${stat(240, 20, '67%', 'to pass CKS', { color: C.coral, d: .55, w: 108 })}
        ${stat(120, 96, '2 years', 'a pass is valid', { color: C.mint, d: .7, w: 110 })}
        ${stat(240, 96, 'v1.37', 'Kubernetes version', { color: C.lilac, d: .85, w: 108 })}
        ${pill(180, 196, 'online · proctored · hands-on', { bg: C.ink, size: 11, d: 1.1 })}
        ${txt(180, 230, 'as of December 2026', { size: 10.5, color: C.muted, d: 1.2 })}
      `, { label: 'Exam facts: 2 hours, 66% to pass CKA and CKAD, 67% for CKS, valid 2 years, Kubernetes v1.37' }),
    },
    {
      tag: 'Big idea',
      title: 'Where the CKA marks are',
      body: `<p>Each exam publishes its <b>domains</b> and their weights. For the CKA, <b>troubleshooting</b> is the biggest slice, nearly a third of the marks.</p>
             <p>So practise breaking clusters and fixing them, not only building them.</p>`,
      key: 'Troubleshooting is the largest CKA domain.',
      scene: () => svg(`
        ${txt(180, 28, 'CKA domains (Dec 2026)', { size: 12, color: C.ink2, d: 0 })}
        ${[['Troubleshooting', 30, C.coral], ['Architecture & install', 25, C.sky], ['Services & networking', 20, C.lilac], ['Workloads & scheduling', 15, C.mint], ['Storage', 10, C.sun]].map(([l, v, c], i) => `
          <g class="rise" style="--d:${(.2 + i * .18).toFixed(2)}s">${bar(48 + i * 40, l, `${v}%`, v / 30, c, { x: 150, w: 160, hi: i === 0 })}</g>`).join('')}
      `, { label: 'CKA domain weights: troubleshooting 30%, cluster architecture and installation 25%, services and networking 20%, workloads and scheduling 15%, storage 10%' }),
    },
    {
      tag: 'Try it',
      title: 'Which exam tests this?',
      body: `<p>Each task comes from the published domains of one exam. Sort them.</p>`,
      key: 'Admin, developer, security: each exam has its own focus.',
      mount(el) {
        return sortGame(el, {
          prompt: 'Which exam covers this task?',
          bins: [{ id: 'cka', name: 'CKA', sub: 'administrator' }, { id: 'ckad', name: 'CKAD', sub: 'developer' }, { id: 'cks', name: 'CKS', sub: 'security' }],
          items: [
            ['Troubleshoot a broken node', 'cka', 'CKA: troubleshooting clusters and nodes is part of its 30% troubleshooting domain.'],
            ['Design a pod with a sidecar container', 'ckad', 'CKAD: its Application Design and Build domain covers multi-container pod patterns such as sidecar and init containers.'],
            ['Sign and validate artifacts', 'cks', 'CKS: its supply-chain domain covers signing and validating artifacts.'],
            ['Manage persistent volumes and claims', 'cka', 'CKA: the storage domain.'],
            ['Run a blue/green or canary rollout', 'ckad', 'CKAD: its Application Deployment domain covers blue/green and canary strategies.'],
            ['Use audit logs to monitor access', 'cks', 'CKS: monitoring, logging and runtime security.'],
          ],
        });
      },
    },
    {
      tag: 'Careful',
      title: 'CKS needs a CKA first',
      body: `<p>CKA and CKAD have <b>no prerequisites</b>. But you must <b>pass the CKA</b> before you can attempt the CKS.</p>
             <p>A common path: CKA first, then CKS. CKAD fits whenever you build apps. Check the official exam page before you book: rules and versions change.</p>`,
      key: 'CKA unlocks CKS.',
      scene: () => svg(`${ground(232)}
        <path d="M30 196 C 110 196, 120 120, 200 120 S 300 60, 330 60" stroke="#CBD3F0" stroke-width="18" fill="none" stroke-linecap="round"/>
        ${flow('M30 196 C 110 196, 120 120, 200 120 S 300 60, 330 60', { color: C.sky, dur: 2, dots: 2, delay: .6 })}
        ${at(14, 150, medal('CKA', C.sky), { s: .75, d: .1 })}
        ${at(294, 12, medal('CKS', C.coral), { s: .75, d: .9 })}
        ${pill(200, 92, 'pass CKA first', { bg: C.ink, size: 10.5, d: .7 })}
        ${at(200, 150, medal('CKAD', C.lilac), { s: .74, d: .5 })}
        ${txt(226, 236, 'any time', { size: 10.5, color: C.muted, d: .6 })}
        ${at(90, 40, person({ color: C.mint }), { s: 1, d: .3 })}
      `, { label: 'A road from a CKA medal up to a CKS medal, with a CKAD medal beside it that can be taken any time' }),
    },
    {
      tag: 'Fact',
      title: 'Open book: the Kubernetes docs',
      body: `<p>During CKA and CKAD you may use a browser inside the exam machine to read <b>kubernetes.io/docs</b>, the Kubernetes blog and the Helm docs. CKS swaps Helm for security tools’ docs, such as Falco. Other sites are off limits.</p>
             <p>So practise on a small cluster of your own and get fast at <b>finding</b> things in the docs, not memorising them.</p>`,
      key: 'Know your way around kubernetes.io/docs.',
      scene: () => svg(`
        ${at(18, 24, `<rect width="200" height="170" rx="14" fill="#fff" stroke="#CDD5F2" stroke-width="1.6"/><path d="M0 14 a14 14 0 0 1 14 -14 h172 a14 14 0 0 1 14 14 v14 h-200z" fill="${C.steel2}"/>
          <circle cx="14" cy="14" r="3.5" fill="${C.coral}"/><circle cx="25" cy="14" r="3.5" fill="${C.sun}"/><circle cx="36" cy="14" r="3.5" fill="${C.mint}"/>
          <rect x="48" y="7" width="140" height="14" rx="7" fill="#fff" opacity=".92"/>${tx(118, 18, 'kubernetes.io/docs', { size: 9.5, color: C.ink2 })}
          <rect x="14" y="42" width="120" height="8" rx="4" fill="${C.sky}"/>${[0, 1, 2, 3, 4].map((i) => `<rect x="14" y="${62 + i * 16}" width="${[170, 150, 162, 120, 140][i]}" height="5" rx="2.5" fill="#D8DEF3"/>`).join('')}
          <rect x="14" y="142" width="172" height="18" rx="5" fill="${C.ink}"/>${tx(22, 155, 'kubectl rollout undo …', { size: 9.5, anchor: 'start', color: '#7FF0CB', weight: 600 })}`, { d: 0, anim: 'rise' })}
        ${at(238, 40, check(), { s: 1, d: .6 })}${txt(266, 56, 'k8s docs', { size: 10.5, anchor: 'start', color: C.ink2, d: .6 })}
        ${at(238, 74, check(), { s: 1, d: .75 })}${txt(266, 90, 'k8s blog', { size: 10.5, anchor: 'start', color: C.ink2, d: .75 })}
        ${at(238, 108, check(), { s: 1, d: .9 })}${txt(266, 124, 'Helm docs', { size: 10.5, anchor: 'start', color: C.ink2, d: .9 })}
        ${at(236, 154, nimbus({ mood: 'wink' }), { s: .9, anim: 'float', d: 1.2 })}
        ${pill(118, 226, 'search fast, don’t memorise', { bg: C.ink, size: 10.5, d: 1.3 })}
      `, { label: 'A browser on kubernetes.io/docs, with ticks for the Kubernetes docs, blog and Helm docs allowed in the CKA and CKAD' }),
    },
    {
      tag: 'Fact',
      title: 'Gentler starts, and the full set',
      body: `<p>Not ready for a hands-on exam? <b>KCNA</b> (Kubernetes and Cloud Native Associate) is <b>multiple choice</b>, 90 minutes, with no prerequisites. <b>KCSA</b> is its security partner.</p>
             <p>Pass all five (KCNA, KCSA, CKA, CKAD, CKS) and CNCF calls you a <b>Kubestronaut</b>. The Linux Foundation says that from 15 February 2027 the CKNE (Certified Kubernetes Network Engineer) exam will also be needed.</p>`,
      key: 'KCNA and KCSA are friendly first steps.',
      scene: () => svg(`
        ${[['KCNA', C.mint], ['KCSA', C.sun], ['CKA', C.sky], ['CKAD', C.lilac], ['CKS', C.coral]].map(([l, c], i) => {
          const a = Math.PI * (1 - i / 4), x = 180 + Math.cos(a) * 132 - 26, y = 150 - Math.sin(a) * 100 - 26;
          return at(x, y, medal(l, c === C.sun ? '#E0A21E' : c), { s: .82, d: .1 + i * .2 });
        }).join('')}
        ${at(142, 120, nimbus({ mood: 'wow' }), { s: 1, anim: 'float', d: 1.2 })}
        ${[[150, 104], [214, 100], [126, 160]].map(([x, y], i) => at(x, y, star(), { s: .5, d: 1.3 + i * .1 })).join('')}
        ${pill(180, 216, 'all five = Kubestronaut', { bg: C.ink, size: 11, d: 1.4 })}
        ${txt(180, 244, 'as of December 2026', { size: 10, color: C.muted, d: 1.5 })}
      `, { label: 'Five medals, KCNA, KCSA, CKA, CKAD and CKS, in an arc around a delighted Nimbus: all five make a Kubestronaut' }),
    },
    {
      tag: 'Recap',
      title: 'Your next steps',
      body: `<ul><li><b>CKA</b> runs clusters, <b>CKAD</b> ships apps, <b>CKS</b> secures them.</li><li>Hands-on, 2 hours, docs allowed.</li><li><b>CKA</b> before <b>CKS</b>; <b>KCNA</b> is a gentle start.</li><li>Practise troubleshooting on your own cluster.</li></ul>`,
      scene: () => svg(`${ground(230)}
        ${at(18, 140, laptop(), { s: 1, d: 0 })}
        ${flow('M110 170 C 150 170, 160 120, 200 120', { color: C.sky, dur: 1.4, dots: 2, delay: .4 })}
        ${[['CKA', C.sky], ['CKAD', C.lilac], ['CKS', C.coral]].map(([l, c], i) => at(196 + i * 52, 56 + (i % 2) * 22, medal(l, c), { s: .74, d: .6 + i * .2 })).join('')}
        ${at(130, 20, nimbus({ mood: 'happy' }), { s: .8, anim: 'float', d: 1.2 })}
        ${pill(268, 186, 'practise → certify', { bg: C.ink, size: 11, d: 1.3 })}
      `, { label: 'Recap: from a laptop practice cluster to three medals, CKA, CKAD and CKS' }),
    },
  ],
  quiz: [
    { q: 'You want the CKS. What must you do first?', options: ['Pass the CKA', 'Pass the CKAD', 'Pass the KCNA', 'Nothing: anyone can book it'], answer: 0, why: 'The official CKS page says candidates must have passed the <b>CKA</b> before attempting the CKS.' },
    { q: 'What kind of exam is the CKA?', options: ['Multiple choice, 90 minutes', 'An essay marked by a reviewer', 'Hands-on tasks in a terminal', 'A live interview with an examiner'], answer: 2, why: 'The CKA, CKAD and CKS are [[performance-based|performance-based-exam]]: you solve real tasks in a terminal.' },
    { q: 'Which domain carries the most CKA marks?', options: ['Storage', 'Troubleshooting', 'Workloads & scheduling', 'Services & networking'], answer: 1, why: 'As of December 2026, troubleshooting is 30% of the CKA.' },
    { q: 'During the exam, which help may you use?', options: ['Any website, via a search engine', 'A friend on a chat app', 'Your own printed notes', 'kubernetes.io/docs'], answer: 3, why: 'The Linux Foundation allows kubernetes.io/docs and the Kubernetes blog (plus a short list of tool docs) in the exam’s own browser.' },
  ],
  recap: '<b>CKA</b> (admin), <b>CKAD</b> (developer) and <b>CKS</b> (security) are <b>hands-on</b> 2-hour exams with the Kubernetes docs allowed. Pass <b>CKA before CKS</b>, start with <b>KCNA</b> if you like, and practise <b>troubleshooting</b> on your own cluster.',
  sources: [
    { label: 'Linux Foundation Training: Certified Kubernetes Administrator (CKA)', url: 'https://training.linuxfoundation.org/certification/certified-kubernetes-administrator-cka/' },
    { label: 'Linux Foundation Training: Certified Kubernetes Application Developer (CKAD)', url: 'https://training.linuxfoundation.org/certification/certified-kubernetes-application-developer-ckad/' },
    { label: 'Linux Foundation Training: Certified Kubernetes Security Specialist (CKS)', url: 'https://training.linuxfoundation.org/certification/certified-kubernetes-security-specialist/' },
    { label: 'Linux Foundation docs: FAQ for CKA, CKAD and CKS (passing scores)', url: 'https://docs.linuxfoundation.org/tc-docs/certification/faq-cka-ckad-cks' },
    { label: 'Linux Foundation docs: Resources allowed during exams', url: 'https://docs.linuxfoundation.org/tc-docs/certification/certification-resources-allowed' },
    { label: 'Linux Foundation Training: Kubernetes and Cloud Native Associate (KCNA)', url: 'https://training.linuxfoundation.org/certification/kubernetes-cloud-native-associate/' },
    { label: 'Linux Foundation Training: Kubestronaut and Golden Kubestronaut programs', url: 'https://training.linuxfoundation.org/resources/kubestronaut-program/' },
  ],
};
