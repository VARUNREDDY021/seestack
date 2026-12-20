import { svg, at, C, server, rack, flow, bubble, pill, txt, nimbus, bigCloud, cloud, office, crowd, lock, tile, ground, panel, person, check } from '../art.js';

/** Hotel/apartment block (many residents), ~70 x 90 */
const hotel = (color = C.sky) => {
  let w = '';
  for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) w += `<rect x="${8 + c * 14}" y="${12 + r * 14}" width="9" height="8" rx="1.5" fill="${['#fff', C.sun2, C.coral2, C.mint2][(r * 3 + c) % 4]}"/>`;
  return `<ellipse cx="35" cy="90" rx="38" ry="4" fill="#1B1F3B" opacity=".08"/><rect x="0" y="4" width="70" height="86" rx="6" fill="${color}"/>${w}<rect x="27" y="80" width="16" height="10" rx="2" fill="${C.ink2}"/>`;
};
/** Single house, ~64 x 60 */
const home = (color = C.coral) => `<ellipse cx="32" cy="60" rx="34" ry="4" fill="#1B1F3B" opacity=".08"/><path d="M2 26 L32 2 L62 26Z" fill="${color}"/><rect x="8" y="24" width="48" height="36" rx="3" fill="#FFF3E2"/><rect x="16" y="32" width="12" height="10" rx="2" fill="${C.sky2}"/><rect x="36" y="38" width="12" height="22" rx="2" fill="${C.ink2}"/>`;
/** Gate, ~110 x 40 */
const gate = () => `<rect x="0" y="0" width="8" height="40" rx="3" fill="${C.ink2}"/><rect x="102" y="0" width="8" height="40" rx="3" fill="${C.ink2}"/>${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<rect x="${14 + i * 11}" y="8" width="4" height="32" rx="2" fill="${C.muted}"/>`).join('')}<rect x="8" y="12" width="94" height="4" rx="2" fill="${C.muted}"/>`;

export default {
  id: 'deployment-models',
  title: 'Public, private and hybrid',
  steps: [
    {
      tag: 'Story',
      title: 'Where would you stay?',
      body: `<p>Think about places to stay. A <b>hotel</b> is open to anyone. Your <b>own house</b> is just for your family. A <b>gated colony</b> is shared by families with the same needs. And some people own a house but book a hotel when lots of guests visit.</p>
             <p>Clouds come in the same flavours. They’re called <b>deployment models</b>: <i>who</i> the cloud is for.</p>`,
      key: 'Deployment model = who gets to use the cloud.',
      scene: () => svg(`${ground()}
        ${at(22, 120, hotel(), { s: .85, d: .05 })}${txt(52, 218, 'Hotel', { size: 11, d: .2 })}
        ${at(104, 150, home(), { s: .9, d: .2 })}${txt(133, 218, 'Own house', { size: 11, d: .35 })}
        ${at(186, 158, home(C.mint), { s: .55, d: .35 })}${at(222, 158, home(C.lilac), { s: .55, d: .4 })}${at(190, 172, gate(), { s: .6, d: .45 })}${txt(222, 218, 'Gated colony', { size: 11, d: .5 })}
        ${at(272, 160, home(C.sun), { s: .6, d: .5 })}${at(300, 140, hotel(C.sky), { s: .45, d: .55 })}${txt(296, 210, 'House + hotel', { size: 11, d: .65 })}
        ${bubble(110, 30, ['Who is it for?'], { w: 120, d: .9, tail: 'none' })}
      `, { label: 'A hotel, a house, a gated colony, and a house plus a hotel' }),
    },
    {
      tag: 'Big idea',
      title: 'Public cloud: open to everyone',
      body: `<p>A <b>[[public cloud|public-cloud]]</b> is run by a provider and anyone can sign up: a student, a startup, a giant bank.</p>
             <p>Customers share the provider’s huge pool of hardware but are kept separate from each other, like guests in different hotel rooms.</p>
             <p>Examples: <b>AWS</b>, <b>Microsoft Azure</b>, <b>Google Cloud</b>.</p>`,
      key: 'Public cloud = the hotel. Anyone can book a room.',
      scene: () => svg(`
        ${at(105, 30, bigCloud(), { s: 1, anim: 'float' })}
        ${at(64, 176, crowd(6), { anim: 'rise', d: .6 })}
        ${at(200, 176, crowd(6, [C.sun, C.lilac, C.coral, C.mint, C.pink, C.sky]), { anim: 'rise', d: .75 })}
        ${flow('M110 176 Q 130 150 150 128', { color: C.coral, dur: 1.5, delay: .9 })}
        ${flow('M250 176 Q 230 150 210 128', { color: C.mint, dur: 1.7, delay: 1 })}
        ${pill(180, 140, 'Public cloud', { bg: C.sky, size: 13, d: .4 })}
        ${txt(180, 232, 'students · startups · banks · shops', { size: 10, color: C.muted, d: 1.2 })}
      `, { label: 'Many different customers using one public cloud' }),
    },
    {
      tag: 'Big idea',
      title: 'Private cloud: just for one',
      body: `<p>A <b>[[private cloud|private-cloud]]</b> is used by <b>only one organisation</b>. It still works like a cloud (self-service, elastic), but nobody else shares it.</p>
             <p>It can sit in the company’s own building or be run for them by another company elsewhere. Organisations with very strict rules, like some banks or government departments, often choose this.</p>`,
      key: 'Private cloud = your own house. More control, more cost.',
      scene: () => svg(`${ground()}
        ${at(60, 120, office({ accent: C.coral }), { s: 1.2, d: .1 })}
        ${at(170, 70, cloud(), { s: 1.5, anim: 'float', d: .3 })}
        ${at(196, 84, lock(), { s: 1.1, d: .7 })}
        ${flow('M150 150 Q 170 130 190 120', { color: C.coral, dur: 1.4, delay: .6 })}
        ${pill(240, 160, 'Only one organisation', { bg: C.coral, d: .9 })}
        ${pill(108, 238, 'On-site or hosted', { bg: C.ink2, d: 1.1 })}
      `, { label: 'One company with its own locked private cloud' }),
    },
    {
      tag: 'Big idea',
      title: 'Community cloud: shared by a group',
      body: `<p>A <b>[[community cloud|community-cloud]]</b> is shared by <b>several organisations with the same needs</b>, like government agencies or hospitals that must follow the same security and privacy rules.</p>
             <p>It’s less common than the others, but it’s one of the four official models in the NIST definition.</p>`,
      key: 'Community cloud = the gated colony. Shared, but only by members.',
      scene: () => svg(`${ground()}
        ${at(130, 26, cloud({ color: '#fff' }), { s: 1.5, anim: 'float' })}
        ${[0, 1, 2].map((i) => `${at(24 + i * 104, 146, office({ accent: [C.mint, C.lilac, C.sky][i] }), { s: .8, d: .2 + i * .15 })}${flow(`M${53 + i * 104} 146 Q ${110 + i * 36} 118 ${166 + (i - 1) * 20} 88`, { color: [C.mint, C.lilac, C.sky][i], dur: 1.6, delay: .7 + i * .2 })}`).join('')}
        ${pill(182, 104, 'Shared rules', { bg: C.lilac, d: .5 })}
        ${txt(53, 234, 'Hospital A', { size: 10, d: .9 })}${txt(157, 234, 'Hospital B', { size: 10, d: 1 })}${txt(261, 234, 'Hospital C', { size: 10, d: 1.1 })}
      `, { label: 'Three hospitals sharing one community cloud' }),
    },
    {
      tag: 'Big idea',
      title: 'Hybrid cloud: the best of both',
      body: `<p>A <b>[[hybrid cloud|hybrid-cloud]]</b> joins two or more of these together, most often a private cloud (or on-premises servers) <b>plus</b> a public cloud, connected so data and apps can move between them.</p>
             <p>Example: a bank keeps sensitive customer records on its own systems, but runs its website and festive-season offers on a public cloud that can grow on demand.</p>`,
      key: 'Hybrid = own house + book a hotel for extra guests.',
      scene: () => svg(`${ground()}
        ${at(30, 120, office({ accent: C.coral }), { s: 1.1, d: .1 })}
        ${at(56, 92, lock(), { d: .4 })}
        ${pill(100, 232, 'Private: customer records', { bg: C.coral, d: .5 })}
        ${at(190, 40, bigCloud(), { s: .85, anim: 'float', d: .2 })}
        ${pill(258, 150, 'Public: website', { bg: C.sky, d: .6 })}
        ${flow('M116 150 C 160 150, 170 110, 200 100', { color: C.coral, dur: 1.6, delay: .8 })}
        ${flow('M206 116 C 180 130, 160 170, 116 172', { color: C.sky, dur: 1.6, delay: 1.2 })}
        ${pill(220, 196, 'Connected', { bg: C.ink, d: 1.4 })}
      `, { label: 'A private data center connected to a public cloud' }),
    },
    {
      tag: 'Fact',
      title: 'What about “multi-cloud”?',
      body: `<p>You’ll often hear <b>[[multi-cloud]]</b>. It means using <b>more than one public cloud provider</b>, for example AWS for one part of a system and Google Cloud for another.</p>
             <p>It’s a common industry term, but it is <b>not</b> one of NIST’s four official deployment models. Companies do it to use each provider’s strengths or to avoid depending on just one.</p>`,
      key: 'Multi-cloud = several public providers at once.',
      scene: () => svg(`
        ${[['AWS', C.sun], ['Azure', C.sky], ['Google Cloud', C.mint]].map(([n, c], i) => `${at(18 + i * 112, 50, cloud({ stroke: c }), { s: 1.3, anim: 'float', d: i * .3 })}${pill(64 + i * 112, 124, n, { bg: c, fg: i === 0 ? C.ink : '#fff', d: .3 + i * .15 })}`).join('')}
        ${at(162, 176, person({ color: C.lilac }), { d: .8 })}
        ${flow('M170 186 Q 110 170 70 136', { color: C.sun, dur: 1.4, delay: 1 })}
        ${flow('M178 176 L 178 136', { color: C.sky, dur: 1.2, delay: 1.1 })}
        ${flow('M188 186 Q 250 170 290 136', { color: C.mint, dur: 1.4, delay: 1.2 })}
        ${pill(80, 236, 'one company', { bg: C.lilac, d: 1.3 })}
      `, { label: 'One company using three different public cloud providers' }),
    },
    {
      tag: 'Big idea',
      title: 'Which one fits?',
      body: `<ul><li><b>Starting out, want speed and low upfront cost?</b> Public cloud.</li>
        <li><b>Very strict rules and need full control?</b> Private cloud.</li>
        <li><b>A group of organisations with the same rules?</b> Community cloud.</li>
        <li><b>Some things must stay in-house, others need to scale?</b> Hybrid.</li></ul>
        <p>There’s no single winner. Many large companies end up with a mix.</p>`,
      key: 'Pick by needs: cost, control, rules, flexibility.',
      scene: () => svg(`
        ${[['Startup app', 'Public', C.sky], ['Strict bank system', 'Private', C.coral], ['Hospitals group', 'Community', C.lilac], ['Bank + big sale', 'Hybrid', C.mint]].map(([need, m, c], i) => `
          ${panel(22, 22 + i * 52, 316, 42, { fill: '#fff', stroke: '#D5DCF7', r: 12, anim: 'rise', d: i * .15 })}
          ${txt(40, 48 + i * 52, need, { size: 12, anchor: 'start', d: .1 + i * .15 })}
          ${`<path d="M186 ${43 + i * 52} h28" stroke="${C.muted}" stroke-width="2" stroke-linecap="round" class="fadein" style="--d:${.25 + i * .15}s"/><path d="M210 ${38 + i * 52} l6 5 l-6 5" stroke="${C.muted}" stroke-width="2" fill="none" class="fadein" style="--d:${.25 + i * .15}s"/>`}
          ${pill(268, 43 + i * 52, m, { bg: c, d: .35 + i * .15 })}`).join('')}
      `, { label: 'Four needs matched to public, private, community and hybrid clouds' }),
    },
    {
      tag: 'Recap',
      title: 'Four models (+ one buzzword)',
      body: `<ul><li><b>Public</b>: open to anyone, run by a provider.</li>
        <li><b>Private</b>: for one organisation only.</li>
        <li><b>Community</b>: shared by a group with the same needs.</li>
        <li><b>Hybrid</b>: two or more joined together.</li>
        <li><b>Multi-cloud</b>: several public providers (common term, not a NIST model).</li></ul>`,
      scene: () => svg(`${ground()}
        ${at(22, 120, hotel(), { s: .8, d: .05 })}${pill(50, 106, 'Public', { bg: C.sky, d: .2 })}
        ${at(104, 150, home(), { s: .9, d: .15 })}${pill(133, 136, 'Private', { bg: C.coral, d: .3 })}
        ${at(190, 160, home(C.mint), { s: .55, d: .25 })}${at(222, 160, home(C.lilac), { s: .55, d: .3 })}${pill(222, 144, 'Community', { bg: C.lilac, d: .4 })}
        ${at(268, 160, home(C.sun), { s: .55, d: .35 })}${at(296, 134, hotel(), { s: .45, d: .4 })}${pill(284, 112, 'Hybrid', { bg: C.mint, d: .5 })}
        ${at(140, 20, nimbus({ mood: 'happy' }), { s: 1, anim: 'float', d: .7 })}
      `, { label: 'Recap: the four deployment models as buildings' }),
    },
  ],
  quiz: [
    { q: 'Which deployment model can anyone sign up for?', options: ['Private cloud', 'Public cloud', 'Community cloud', 'On-premises'], answer: 1, why: 'A [[public cloud|public-cloud]] like AWS, Azure or Google Cloud is open to any customer.' },
    { q: 'A company keeps patient records on its own servers but runs its booking website on AWS, connected together. That is…', options: ['Hybrid cloud', 'Community cloud', 'Multi-cloud', 'Private cloud'], answer: 0, why: 'Combining private/on-premises systems with a public cloud, connected, is a [[hybrid cloud|hybrid-cloud]].' },
    { q: 'Which of these is NOT one of NIST’s four official deployment models?', options: ['Public', 'Community', 'Multi-cloud', 'Hybrid'], answer: 2, why: 'NIST lists public, private, community and hybrid. [[Multi-cloud|multi-cloud]] is a common term, but not one of the four.' },
    { q: 'Several hospitals that must follow the same privacy rules share one cloud. Which model?', options: ['Community cloud', 'Public cloud', 'Hybrid cloud', 'SaaS'], answer: 0, why: 'A [[community cloud|community-cloud]] is shared by organisations with common needs and rules.' },
  ],
  recap: 'Deployment models answer <b>who the cloud is for</b>: everyone (public), one organisation (private), a group (community), or a connected mix (hybrid).',
  sources: [
    { label: 'NIST SP 800-145: deployment models (2011)', url: 'https://csrc.nist.gov/pubs/sp/800/145/final' },
    { label: 'AWS: What is a private cloud?', url: 'https://aws.amazon.com/what-is/private-cloud/' },
    { label: 'AWS: What is hybrid cloud?', url: 'https://aws.amazon.com/what-is/hybrid-cloud/' },
    { label: 'AWS: What is multicloud?', url: 'https://aws.amazon.com/what-is/multicloud/' },
  ],
};
