import { svg, at, C, server, laptop, flow, bubble, pill, txt, nimbus, person, datacenter, bucket, rack, panel, ground, bolt, cloud, esc } from '../art.js';

// ---- timeline track (top of every scene) ----
const ERAS = ['1960s', '1980s', '1990s', '1999', '2006', '2010', '2014+'];
function track(active) {
  const x = (i) => 30 + i * 50;
  let s = `<path d="M30 30 H330" stroke="#C9D3F5" stroke-width="3" stroke-linecap="round"/>`;
  if (active > 0) s += `<path d="M30 30 H${x(Math.min(active, ERAS.length - 1))}" stroke="${C.lilac}" stroke-width="3" stroke-linecap="round" class="grow-x"/>`;
  ERAS.forEach((e, i) => {
    const on = i === active, past = i < active;
    s += `<circle cx="${x(i)}" cy="30" r="${on ? 7 : 4.5}" fill="${on ? C.lilac : past ? C.lilac : '#fff'}" stroke="${on || past ? C.lilac : '#C9D3F5'}" stroke-width="2" ${on ? 'class="pop" style="--d:.2s"' : ''}/>`;
    s += `<text x="${x(i)}" y="${on ? 54 : 50}" text-anchor="middle" font-size="${on ? 11 : 9}" font-weight="${on ? 800 : 700}" fill="${on ? C.ink : C.muted}" font-family="DM Sans, sans-serif">${e}</text>`;
  });
  return s;
}

// ---- era pieces ----
const reel = (cx, cy) => `<g transform="translate(${cx} ${cy})"><circle r="11" fill="${C.steel2}"/><g class="spin"><circle r="9" fill="none" stroke="#B9C0EA" stroke-width="2" stroke-dasharray="4 3"/><circle r="3" fill="#B9C0EA"/></g></g>`;
const mainframe = () => `<ellipse cx="45" cy="92" rx="52" ry="6" fill="#1B1F3B" opacity=".08"/>
  <rect x="0" y="0" width="90" height="90" rx="8" fill="${C.steel}"/>
  ${reel(24, 24)}${reel(66, 24)}
  <rect x="10" y="46" width="70" height="8" rx="3" fill="${C.steel2}"/>
  ${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${16 + i * 12}" cy="66" r="3" fill="${[C.coral, C.sun, C.mint][i % 3]}" class="blink" style="--d:${i * .15}s"/>`).join('')}
  <rect x="10" y="76" width="70" height="6" rx="3" fill="${C.steel2}"/>`;
const terminal = () => `<ellipse cx="16" cy="34" rx="18" ry="3" fill="#1B1F3B" opacity=".08"/><rect x="0" y="0" width="32" height="26" rx="4" fill="#E7E3D4"/><rect x="4" y="4" width="24" height="16" rx="2" fill="#203027"/>
  <rect x="7" y="8" width="12" height="2" fill="#5BE38B"/><rect x="7" y="13" width="8" height="2" fill="#5BE38B" class="blink"/><rect x="6" y="27" width="20" height="5" rx="1.5" fill="#D5D0BC"/>`;
const pc = () => `<ellipse cx="22" cy="50" rx="26" ry="4" fill="#1B1F3B" opacity=".08"/><rect x="0" y="0" width="44" height="34" rx="4" fill="#E9E4D3"/><rect x="5" y="5" width="34" height="22" rx="2" fill="${C.sky}"/>
  <rect x="9" y="9" width="12" height="9" rx="1" fill="#fff" opacity=".85"/><rect x="18" y="34" width="8" height="6" fill="#D5D0BC"/><rect x="6" y="40" width="32" height="7" rx="2" fill="#D5D0BC"/>`;
const browser = (title, w = 120, h = 80) => `<rect width="${w}" height="${h}" rx="8" fill="#fff" stroke="#D5DCF7" stroke-width="2"/>
  <rect width="${w}" height="16" rx="8" fill="${C.sky2}"/><rect y="9" width="${w}" height="7" fill="${C.sky2}"/>
  ${[0, 1, 2].map((i) => `<circle cx="${9 + i * 8}" cy="8" r="2.5" fill="${[C.coral, C.sun, C.mint][i]}"/>`).join('')}
  <text x="${w / 2}" y="34" text-anchor="middle" font-size="10" font-weight="800" fill="${C.ink}" font-family="Bricolage Grotesque, sans-serif">${esc(title)}</text>
  <rect x="12" y="44" width="${w - 24}" height="6" rx="3" fill="${C.line}"/><rect x="12" y="56" width="${w - 50}" height="6" rx="3" fill="${C.line}"/>`;
const doc = (lines) => `<path d="M0 0 H58 L74 16 V92 H0z" fill="#fff" stroke="#D5DCF7" stroke-width="2"/><path d="M58 0 V16 H74" fill="${C.sky2}" stroke="#D5DCF7" stroke-width="2"/>
  ${lines.map((l, i) => `<text x="8" y="${30 + i * 14}" font-size="8.5" font-weight="700" fill="${i === 0 ? C.sky : C.ink2}" font-family="DM Sans, sans-serif">${esc(l)}</text>`).join('')}`;
const vmBox = (color, label) => `<rect width="26" height="22" rx="5" fill="${color}"/><text x="13" y="15" text-anchor="middle" font-size="8" font-weight="800" fill="#fff" font-family="DM Sans, sans-serif">${label}</text>`;
const pin = (color) => `<path d="M10 28 C10 28 0 16 0 10 a10 10 0 0 1 20 0 c0 6 -10 18 -10 18z" fill="${color}"/><circle cx="10" cy="10" r="4" fill="#fff"/>`;

export default {
  id: 'cloud-timeline',
  title: 'From mainframes to the cloud',
  steps: [
    {
      tag: 'Story',
      title: '1960s: one giant computer, shared',
      body: `<p>Early computers were huge, rare and very expensive <b>[[mainframes|mainframe]]</b>. One machine served a whole university or company.</p>
             <p>In <b>1961</b>, MIT demonstrated <b>[[time-sharing]]</b> (a system called CTSS): many people typing at terminals, sharing one computer at the same time.</p>
             <p>That same year, MIT computer scientist <b>John McCarthy</b> suggested that computing might one day be sold like a <b>public utility</b>, like electricity. Sound familiar?</p>`,
      key: 'Sharing one big computer is an old idea.',
      scene: () => svg(`${track(0)}${ground()}
        ${at(36, 108, mainframe(), { s: 1.05 })}
        ${flow('M134 150 L 196 110', { color: C.mint, dur: 1.4 })}
        ${flow('M134 160 L 196 160', { color: C.mint, dur: 1.6 })}
        ${flow('M134 170 L 196 210', { color: C.mint, dur: 1.5 })}
        ${at(200, 92, terminal(), { d: .3 })}${at(200, 144, terminal(), { d: .45 })}${at(200, 192, terminal(), { d: .6 })}
        ${at(244, 84, person({ color: C.coral }), { s: .7, d: .4 })}${at(244, 136, person({ color: C.sky }), { s: .7, d: .55 })}${at(244, 184, person({ color: C.lilac }), { s: .7, d: .7 })}
        ${pill(84, 92, '1961 · Time-sharing', { bg: C.lilac, d: .8 })}
        ${at(290, 120, `<g transform="scale(1.3)">${bolt()}</g>`, { d: 1, anim: 'float' })}
        ${txt(304, 176, 'a utility?', { size: 10, color: C.muted, d: 1.1 })}
      `, { label: 'A 1960s mainframe shared by three people at terminals' }),
    },
    {
      tag: 'Fact',
      title: '1964–1969: virtual machines and ARPANET',
      body: `<p>In <b>1964</b>, IBM started <b>CP-40</b>, a research system that let one mainframe act like several separate computers: early <b>[[virtual machines|vm]]</b>.</p>
             <p>In <b>1969</b>, <b>[[arpanet]]</b> linked its first computers. That network grew into the ideas behind today’s internet.</p>
             <p>Two key ingredients of the cloud (sharing machines and networking them) were already born.</p>`,
      key: 'Virtual machines and networks started in the 1960s.',
      scene: () => svg(`${track(0)}${ground()}
        ${panel(22, 76, 140, 130, { fill: C.steel, stroke: C.steel, r: 14, anim: 'pop' })}
        ${txt(92, 98, 'One mainframe', { size: 11, color: '#fff', d: .2 })}
        ${at(36, 112, vmBox(C.coral, 'VM 1'), { d: .4 })}${at(68, 112, vmBox(C.sun, 'VM 2'), { d: .5 })}${at(100, 112, vmBox(C.mint, 'VM 3'), { d: .6 })}
        ${at(52, 144, vmBox(C.sky, 'VM 4'), { d: .7 })}${at(84, 144, vmBox(C.lilac, 'VM 5'), { d: .8 })}
        ${pill(92, 186, '1964 · IBM CP-40', { bg: C.lilac, size: 10, d: .9 })}
        ${flow('M210 110 L 300 100', { color: C.sky, dur: 1.4 })}${flow('M210 110 L 236 180', { color: C.sky, dur: 1.6 })}
        ${flow('M300 100 L 300 176', { color: C.sky, dur: 1.5 })}${flow('M236 180 L 300 176', { color: C.sky, dur: 1.7 })}
        ${[[210, 110], [300, 100], [236, 180], [300, 176]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="9" fill="${C.ink2}" class="pop" style="--d:${.6 + i * .15}s"/><circle cx="${x}" cy="${y}" r="3.5" fill="${C.mint}"/>`).join('')}
        ${pill(258, 76, '1969 · ARPANET', { bg: C.sky, size: 10, d: 1.2 })}
      `, { label: 'One mainframe split into five virtual machines, and four ARPANET nodes linked' }),
    },
    {
      tag: 'Story',
      title: '1980s: a computer on every desk',
      body: `<p>Personal computers (PCs) became affordable. Instead of one shared giant, offices filled with desktop machines.</p>
             <p>Companies connected them to shared machines in a back room: the <b>[[client]]–[[server]]</b> model you learned in lesson one.</p>`,
      key: 'PCs + back-room servers = client–server.',
      scene: () => svg(`${track(1)}${ground()}
        ${at(26, 128, pc(), { d: .1 })}${at(86, 150, pc(), { d: .25 })}${at(26, 180, pc(), { s: .8, d: .4 })}
        ${flow('M76 146 L 220 140', { color: C.coral, dur: 1.6 })}
        ${flow('M136 168 L 220 158', { color: C.sky, dur: 1.4 })}
        ${flow('M66 196 L 220 176', { color: C.mint, dur: 1.8 })}
        ${at(226, 112, server(), { s: 1.1, d: .5 })}
        ${pill(250, 96, 'Back-room server', { bg: C.ink, size: 10, d: .7 })}
        ${pill(90, 92, 'Personal computers', { bg: C.lilac, size: 10, d: .6 })}
      `, { label: 'Several 1980s desktop PCs connected to one server' }),
    },
    {
      tag: 'Story',
      title: '1990s: the web and the data center boom',
      body: `<p>The World Wide Web took off. Every business wanted a website, so <b>[[data centers|data-center]]</b> and <b>hosting companies</b> grew fast, renting rack space or whole servers to others.</p>
             <p>The phrase <b>“cloud computing”</b> appears in a <b>1996 Compaq business plan</b>, the earliest documented use found so far. Who coined it is still <b>disputed</b>.</p>`,
      key: 'Renting server space began in the 1990s.',
      scene: () => svg(`${track(2)}${ground()}
        ${at(20, 84, browser('www.my-shop.example', 132, 80), { d: .1 })}
        ${at(26, 168, datacenter(), { s: .82, d: .3 })}
        ${pill(84, 160, 'Hosting company', { bg: C.ink, size: 10, d: .6 })}
        ${at(214, 82, doc(['1996', 'Compaq plan:', '“cloud', 'computing”']), { s: 1.05, d: .6 })}
        ${pill(254, 196, 'earliest documented', { bg: C.lilac, size: 10, d: 1 })}
      `, { label: 'A 1990s website, a hosting data center and a 1996 document mentioning cloud computing' }),
    },
    {
      tag: 'Fact',
      title: '1999: software in the browser, many machines in one',
      body: `<p><b>Salesforce</b> was founded in 1999 and became a famous early example of <b>[[saas]]</b>: business software you use in a web browser, with nothing to install.</p>
             <p>The same year, <b>VMware</b> released VMware Workstation, which brought <b>[[virtualization]]</b> to ordinary x86 PCs. Virtualization later became a foundation of cloud servers.</p>`,
      key: 'SaaS and x86 virtualization: two big 1999 steps.',
      scene: () => svg(`${track(3)}${ground()}
        ${at(22, 80, browser('Sales app', 140, 96), { d: .1 })}
        ${pill(92, 192, 'Software as a Service', { bg: C.coral, size: 10, d: .5 })}
        ${panel(196, 80, 142, 100, { fill: C.steel, stroke: C.steel, r: 14, anim: 'pop', d: .3 })}
        ${txt(267, 100, 'One PC / server', { size: 10, color: '#fff', d: .4 })}
        ${at(208, 114, vmBox(C.sun, 'Win'), { s: 1.2, d: .6 })}${at(246, 114, vmBox(C.mint, 'Linux'), { s: 1.2, d: .7 })}${at(284, 114, vmBox(C.sky, 'Other'), { s: 1.2, d: .8 })}
        ${pill(267, 192, 'x86 virtualization', { bg: C.lilac, size: 10, d: 1 })}
      `, { label: 'A business app in a browser, and one computer running three virtual machines' }),
    },
    {
      tag: 'Big idea',
      title: '2006: Amazon rents out computing',
      body: `<p>Amazon had learned to run huge infrastructure for its own shop. It began offering pieces of it to anyone:</p>
        <ul><li><b>2004</b>: SQS (a message queue) in beta.</li>
        <li><b>March 2006</b>: <b>[[Amazon S3|s3]]</b> for storing files.</li>
        <li><b>August 2006</b>: <b>[[Amazon EC2|ec2]]</b> virtual servers in beta (fully launched in 2008).</li></ul>
        <p>Now anyone with a credit card could rent servers by the hour. Modern cloud computing had arrived. Google followed with <b>App Engine</b> in 2008.</p>`,
      key: '2006: renting servers over the internet goes mainstream.',
      scene: () => svg(`${track(4)}
        ${panel(30, 72, 300, 150, { fill: '#fff', stroke: '#CBD5FA', r: 70, anim: 'fadein' })}
        ${at(96, 112, bucket(), { s: 1.1, d: .4 })}
        ${pill(118, 182, 'S3 · Mar 2006', { bg: C.mint, size: 10, d: .7 })}
        ${at(178, 100, server(), { s: 1.05, d: .6 })}
        ${pill(202, 196, 'EC2 · Aug 2006', { bg: C.sky, size: 10, d: .9 })}
        ${at(240, 112, rack({ units: 3 }), { s: .8, d: .8 })}
        ${pill(268, 182, 'SQS · 2004', { bg: C.ink2, size: 10, d: 1.1 })}
        ${at(286, 52, nimbus({ mood: 'wow' }), { s: .62, anim: 'float', d: 1.2 })}
      `, { label: 'Amazon S3 storage and EC2 servers inside a cloud' }),
    },
    {
      tag: 'Fact',
      title: '2010–2011: more clouds, and an official definition',
      body: `<p>Microsoft’s cloud, then called <b>Windows Azure</b>, became generally available in <b>2010</b>. Today it’s <b>Microsoft Azure</b>.</p>
             <p>In <b>2011</b>, the U.S. standards body <b>[[nist]]</b> published a short official definition of cloud computing (SP 800-145). It’s still the definition most courses use, and it’s exactly what our next chapter explains.</p>`,
      key: 'Several big clouds, one shared definition.',
      scene: () => svg(`${track(5)}${ground()}
        ${at(20, 92, cloud(), { s: 1.15, d: .1 })}${txt(60, 152, 'Amazon (2006)', { size: 10, d: .2 })}
        ${at(110, 76, cloud(), { s: 1.15, d: .25 })}${txt(150, 136, 'Google (2008)', { size: 10, d: .35 })}
        ${at(20, 168, cloud(), { s: 1.15, d: .4 })}${txt(60, 228, 'Microsoft (2010)', { size: 10, d: .5 })}
        ${at(238, 80, doc(['NIST', 'SP 800-145', 'Sept 2011', '“cloud', 'computing”']), { s: 1.15, d: .6 })}
        ${pill(170, 190, 'official definition →', { bg: C.lilac, size: 10, d: .9 })}
      `, { label: 'Three cloud providers and the 2011 NIST definition document' }),
    },
    {
      tag: 'Fact',
      title: '2014 → today: serverless, and clouds in India',
      body: `<p>In <b>2014</b>, AWS previewed <b>[[aws lambda|lambda]]</b> (fully launched in 2015): you upload just your code and it runs when needed, with no servers for you to manage. This style is called <b>[[serverless]]</b>.</p>
             <p>Cloud data centers also came closer to users. AWS opened its <b>Mumbai</b> Region in <b>2016</b> and its <b>Hyderabad</b> Region in <b>2022</b>.</p>`,
      key: 'Less to manage, and clouds closer to you.',
      scene: () => svg(`${track(6)}${ground()}
        ${panel(22, 78, 136, 120, { fill: '#fff', stroke: C.sun, r: 16, anim: 'pop' })}
        ${txt(90, 102, 'Your code only', { size: 11, d: .2, head: true })}
        <text x="44" y="140" font-size="34" font-weight="800" fill="${C.sun}" font-family="Bricolage Grotesque, sans-serif" class="pop" style="--d:.4s">λ</text>
        ${[0, 1, 2].map((i) => `<rect x="84" y="${120 + i * 12}" width="${54 - i * 12}" height="6" rx="3" fill="${C.line}" class="grow-x" style="--d:${.5 + i * .1}s"/>`).join('')}
        ${pill(90, 182, 'Lambda · 2014', { bg: C.sun, fg: C.ink, size: 10, d: .7 })}
        ${panel(180, 78, 158, 120, { fill: C.sun2, stroke: '#F3D98A', r: 16, anim: 'pop', d: .3 })}
        ${txt(259, 98, 'AWS in India', { size: 11, d: .4, head: true })}
        ${at(204, 112, pin(C.coral), { d: .6 })}${txt(214, 156, 'Mumbai', { size: 10, d: .7 })}${txt(214, 170, '2016', { size: 10, color: C.muted, d: .7 })}
        ${at(276, 118, pin(C.sky), { d: .8 })}${txt(286, 162, 'Hyderabad', { size: 10, d: .9 })}${txt(286, 176, '2022', { size: 10, color: C.muted, d: .9 })}
      `, { label: 'AWS Lambda running only code, and AWS Regions in Mumbai and Hyderabad' }),
    },
    {
      tag: 'Recap',
      title: '60 years in one line',
      body: `<ul><li><b>1960s</b>: shared mainframes, time-sharing, early virtual machines, ARPANET.</li>
        <li><b>1980s–90s</b>: PCs, client–server, the web, data centers and hosting.</li>
        <li><b>1999</b>: SaaS and x86 virtualization.</li>
        <li><b>2006</b>: AWS makes renting servers easy; Google and Microsoft follow.</li>
        <li><b>2011 →</b>: an official definition, serverless, and Regions near you.</li></ul>
        <p>The cloud wasn’t invented in one day. It’s 60 years of <b>sharing</b> and <b>connecting</b> computers.</p>`,
      scene: () => svg(`${track(6)}
        ${at(132, 80, nimbus({ mood: 'wink' }), { s: 1.3, anim: 'float', d: .3 })}
        ${bubble(96, 160, ['Sharing + connecting', 'computers = cloud'], { w: 168, d: .7, tail: 'none' })}
      `, { label: 'The full timeline from the 1960s to today' }),
    },
  ],
  quiz: [
    { q: 'In the 1960s, how did many people use one mainframe at the same time?', options: ['Time-sharing', 'Cloud storage', 'Wi-Fi', 'SaaS'], answer: 0, why: '[[time-sharing]] gave each user a tiny slice of the computer’s attention in turn, so it felt like their own.' },
    { q: 'Which AWS service launched in March 2006 for storing files?', options: ['Amazon EC2', 'Amazon S3', 'AWS Lambda', 'Amazon SQS'], answer: 1, why: '[[Amazon S3|s3]] (Simple Storage Service) launched in March 2006. EC2 followed in beta that August.' },
    { q: 'What is true about who coined “cloud computing”?', options: ['Amazon invented it in 2006', 'It was first used in 2011 by NIST', 'The earliest documented use is a 1996 Compaq plan, but the origin is disputed', 'Nobody uses the term'], answer: 2, why: 'A 1996 Compaq business plan is the earliest documented use found, but who exactly came up with it is still debated.' },
    { q: 'What does “serverless” (like AWS Lambda) mean?', options: ['There are no computers involved', 'You run code without managing any servers yourself', 'Your code runs only on your phone', 'Servers are free'], answer: 1, why: 'Servers still exist, but the provider handles them completely. You just bring code. That’s [[serverless]].' },
  ],
  recap: 'The cloud grew from 60 years of ideas: shared mainframes, virtual machines, networks, the web, SaaS, and finally AWS in 2006 making computing rentable on demand.',
  sources: [
    { label: 'IEEE Computer Society: Compatible Time-Sharing System (1961–1973)', url: 'https://history.computer.org/pubs/2011-06-ctss.pdf' },
    { label: 'IBM: What is VMware? (CP-40 in 1964, VMware Workstation 1999)', url: 'https://www.ibm.com/think/topics/vmware' },
    { label: 'MIT Technology Review: Who coined “cloud computing”?', url: 'https://www.technologyreview.com/2011/10/31/257406/who-coined-cloud-computing/' },
    { label: 'AWS News Blog: Ten years in the AWS Cloud', url: 'https://aws.amazon.com/blogs/aws/ten-years-in-the-aws-cloud-how-time-flies/' },
    { label: 'Salesforce: Our story (founded 1999)', url: 'https://www.salesforce.com/company/our-story/' },
    { label: 'Google App Engine blog: Introducing App Engine (April 2008)', url: 'https://googleappengine.blogspot.com/2008/04/introducing-google-app-engine-our-new.html' },
    { label: 'Microsoft: Windows Azure general availability (Feb 2010)', url: 'https://blogs.microsoft.com/blog/2010/02/01/windows-azure-general-availability/' },
    { label: 'NIST SP 800-145: The NIST Definition of Cloud Computing', url: 'https://csrc.nist.gov/pubs/sp/800/145/final' },
    { label: 'Amazon: AWS launches second infrastructure region in India (Hyderabad)', url: 'https://press.aboutamazon.com/2022/11/aws-launches-second-infrastructure-region-in-india' },
  ],
};
