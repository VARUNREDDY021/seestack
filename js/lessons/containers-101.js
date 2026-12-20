import { svg, at, C, server, laptop, person, check, cross, warn, flow, pill, txt, nimbus, ground, bubble, truck, lock } from '../art.js';
import { card, list, area, tx, widget, good, bad, note, code, pills, press } from '../kit.js';
import { crate, shield, doc } from '../icons.js';

export default {
  id: 'containers-101',
  title: 'Containers: runs the same anywhere',
  steps: [
    {
      tag: 'Story',
      title: '“But it works on my laptop!”',
      body: `<p>Meera’s app runs perfectly on her laptop. On the company [[server]] it crashes. The server has an older version of one tiny tool the app needs.</p>
             <p>This happens everywhere software is made. The fix: don’t send only the app. Send the app <b>with everything it needs</b>, in one sealed box. That box is a <b>[[container]]</b>.</p>`,
      key: 'Pack the app together with everything it needs.',
      scene: () => svg(`${ground()}
        ${at(24, 128, person({ color: C.lilac }), { s: 1.4 })}${at(72, 150, laptop(), { s: 1 })}${at(96, 130, check(), { s: .95, d: .4 })}
        ${bubble(26, 64, ['Works on', 'my laptop!'], { w: 96, d: .3 })}
        ${flow('M158 170 L 232 170', { color: C.coral, dur: 1, dots: 2, delay: .6 })}
        ${at(246, 112, server({ led: C.coral }), { s: 1.5, d: .5 })}${at(298, 98, cross(), { s: 1.2, d: 1.1 })}${pill(280, 78, 'crashes here', { bg: C.coral, size: 10.5, d: 1.2 })}
      `, { label: 'An app works on a laptop but crashes on the server' }),
    },
    {
      tag: 'Big idea',
      title: 'The shipping box idea',
      body: `<p>A shipping container can hold shoes or bananas. Ships, trains and trucks don’t care, because every box has the <b>same shape</b>.</p>
             <p>Software containers do the same. Inside are your code, the right tools and the right versions. Outside, every machine runs it in the same way. The best-known tool for making them is <b>Docker</b>.</p>`,
      key: 'Different things inside, same box outside.',
      scene: () => svg(`
        <g transform="translate(60 30)"><g class="rise"><rect width="240" height="104" rx="16" fill="${C.sky}"/><path d="M14 14 v76 M226 14 v76" stroke="#fff" stroke-opacity=".5" stroke-width="5" stroke-linecap="round"/>${['your code', 'its tools', 'right versions'].map((t, i) => `<rect x="${28 + i * 63}" y="26" width="58" height="52" rx="12" fill="#fff"/>${t.split(' ').map((w, k) => tx(57 + i * 63, 49 + k * 14, w, { size: 11 })).join('')}`).join('')}</g></g>
        ${[[34, `<g transform="scale(.8)">${laptop()}</g>`, 'laptop'], [156, `<g transform="scale(.72)">${server()}</g>`, 'your server'], [264, `<g transform="scale(.9)"><path d="M12 38 a11 11 0 0 1 -1 -22 a15 15 0 0 1 27 -8 a12 12 0 0 1 19 9 a10.5 10.5 0 0 1 -2 21 z" fill="#fff" stroke="${C.sky}" stroke-width="2"/></g>`, 'the cloud']].map(([x, ic, t], i) => `${flow(`M180 138 C 180 152, ${x + 26} 146, ${x + 26} 162`, { color: C.sky, dur: 1.1, dots: 1, delay: .5 + i * .25 })}${at(x, 168, ic, { d: .5 + i * .2 })}${txt(x + 27, 230, t, { size: 11, d: .6 + i * .2 })}`).join('')}
      `, { label: 'One box with code, tools and versions goes to a laptop, a server or the cloud unchanged' }),
    },
    {
      tag: 'Big idea',
      title: 'Image and container',
      body: `<p>An <b>[[image|container-image]]</b> is the sealed package: it doesn’t change. A <b>container</b> is that package <b>running</b>.</p>
             <p>Think of a cake mould and cakes. From one mould you can bake one cake or a hundred, all the same. Need something different? Make a new image.</p>`,
      key: 'One image, as many containers as you like.',
      scene: () => svg(`
        ${at(34, 86, `<rect width="86" height="86" rx="20" fill="${C.ink}"/><g transform="translate(17 18) scale(2)">${crate(C.sun)}</g>`)}${txt(77, 192, 'image', { size: 14, d: .2 })}${txt(77, 208, 'never changes', { size: 11, color: C.muted, d: .3 })}
        ${[0, 1, 2].map((i) => `${flow(`M124 129 C 160 129, 170 ${52 + i * 74}, 206 ${52 + i * 74}`, { color: [C.sky, C.mint, C.coral][i], dur: 1.2, dots: 1, delay: .4 + i * .2 })}${at(212, 24 + i * 74, crate([C.sky, C.mint, C.coral][i]), { s: 2.2, d: .6 + i * .2 })}${txt(278, 56 + i * 74, 'running', { size: 11, anchor: 'start', color: C.muted, d: .7 + i * .2 })}`).join('')}
      `, { label: 'One image is used to start three running containers' }),
    },
    {
      tag: 'Try it',
      title: 'Virtual machines or containers?',
      body: `<p>A [[virtual machine|vm]] carries a whole operating system. Containers <b>share</b> the one on the machine, so each is much smaller and starts quickly.</p>
             <p>Fill this 16 GB server. In our example each app needs 1 GB, and each operating system needs another 1 GB.</p>`,
      key: 'No extra operating system in each box.',
      mount(el) {
        let k = 'vm', n = 4;
        const paint = widget(el, {
          view: '0 0 360 200', label: 'Apps packed into one 16 GB server',
          controls: `${pills([['vm', 'Virtual machines'], ['ct', 'Containers']], k)}<label class="w-ctrl">Apps <input type="range" data-n min="1" max="16" value="${n}"></label>`,
        }, (sv, ro) => {
          const vm = k === 'vm', cap = vm ? 8 : 15, fit = Math.min(n, cap), used = vm ? fit * 2 : fit + 1;
          let cells = '';
          if (vm) for (let i = 0; i < fit; i++) { const x = 36 + (i % 4) * 73, y = 36 + Math.floor(i / 4) * 72; cells += `<rect x="${x}" y="${y}" width="68" height="66" rx="10" fill="#fff" stroke="${C.lilac}" stroke-width="2"/><rect x="${x + 6}" y="${y + 6}" width="56" height="24" rx="6" fill="${C.sun}"/>${tx(x + 34, y + 22, 'app', { size: 10 })}<rect x="${x + 6}" y="${y + 35}" width="56" height="24" rx="6" fill="${C.lilac}"/>${tx(x + 34, y + 51, 'own OS', { size: 10, color: '#fff' })}`; }
          else { for (let i = 0; i < fit; i++) { const x = 36 + (i % 5) * 58.4, y = 36 + Math.floor(i / 5) * 36; cells += `<rect x="${x}" y="${y}" width="54" height="32" rx="8" fill="${C.sun}"/>${tx(x + 27, y + 20, 'app', { size: 10 })}`; } cells += `<rect x="36" y="148" width="288" height="26" rx="8" fill="${C.mint}"/>${tx(180, 165, 'one shared operating system', { size: 10.5, color: '#fff' })}`; }
          sv.innerHTML = `<rect x="24" y="26" width="312" height="158" rx="18" fill="${C.sky2}" stroke="${C.sky}" stroke-width="2.4"/>${cells}${tx(180, 17, `${used} of 16 GB used`, { size: 12.5, weight: 800 })}`;
          ro.innerHTML = n > cap ? bad(`Full! Only ${cap} apps fit this way`) : good(`${n} app${n > 1 ? 's' : ''} running`) + note(vm ? `${n} GB spent on operating systems` : '1 GB spent on the operating system');
          press(el, k);
        });
        el.onclick = (e) => { const b = e.target.closest('[data-v]'); if (b) { k = b.dataset.v; paint(); } };
        el.oninput = (e) => { n = +e.target.value; paint(); };
        return () => { el.onclick = null; el.oninput = null; };
      },
    },
    {
      tag: 'Careful',
      title: 'Boxes with thinner walls',
      body: `<p>Virtual machines don’t share an operating system, so the wall between them is thicker. Containers on one machine share the operating system’s core, the <b>kernel</b>.</p>
             <p>That’s fine for your own apps. For strangers’ code, people want stronger walls. In practice the two are often combined: <b>containers running inside virtual machines</b>. That’s how it works on [[EC2|ec2]].</p>`,
      key: 'VM: stronger wall. Container: lighter box. Often both.',
      scene: () => svg(`
        ${area(20, 24, 320, 196, 'the physical machine', { color: C.muted, dash: false, d: 0 })}
        ${[0, 1].map((i) => `${area(36 + i * 148, 56, 140, 148, `VM ${i + 1}`, { color: C.lilac, fill: C.lilac2, fo: .7, dash: false, d: .3 + i * .2 })}${[0, 1, 2, 3].map((k) => at(54 + i * 148 + (k % 2) * 54, 88 + Math.floor(k / 2) * 42, crate([C.sky, C.mint, C.coral, C.sun][(k + i) % 4]), { s: 1.55, d: .6 + i * .2 + k * .08 })).join('')}${txt(106 + i * 148, 192, 'one kernel', { size: 10, color: C.muted, d: 1 })}`).join('')}
      `, { label: 'One physical machine holds two virtual machines, each running four containers' }),
    },
    {
      tag: 'Try it',
      title: 'Layers: don’t rebuild everything',
      body: `<p>You describe an image in a small file called a <b>[[Dockerfile|dockerfile]]</b>. Each line makes a <b>layer</b>. If a line hasn’t changed, its saved layer is used again. But every layer <b>below</b> a change must be rebuilt.</p>
             <p>You fix one typo in your code. Which order is faster? <small>(Example times.)</small></p>`,
      key: 'Things that change often go last.',
      mount(el) {
        const ORD = { bad: [['FROM node', 'base system', 20], ['COPY my code', 'your code', 2], ['RUN install tools', 'tools', 60]], good: [['FROM node', 'base system', 20], ['RUN install tools', 'tools', 60], ['COPY my code', 'your code', 2]] };
        let k = 'bad', n = -1, timer = null;
        const paint = widget(el, {
          view: '0 0 360 190', label: 'Image layers being rebuilt after a code change',
          controls: `${pills([['bad', 'Code first'], ['good', 'Tools first']], k)}<div class="w-row"><button class="w-pill" data-go>✏️ Fix a typo and rebuild</button></div>`,
        }, (sv, ro) => {
          const L = ORD[k], ch = L.findIndex((x) => x[1] === 'your code'); let t = 0;
          sv.innerHTML = L.map(([c, s, sec], i) => {
            const seen = n >= i, re = i >= ch; if (seen && re) t += sec;
            return `<rect x="24" y="${20 + i * 54}" width="222" height="46" rx="13" fill="${C.ink}"/><text x="38" y="${48 + i * 54}" font-size="12.5" font-weight="600" fill="#DCE2FF" font-family="ui-monospace, Menlo, monospace">${c}</text>
              ${seen ? `<rect x="254" y="${26 + i * 54}" width="90" height="34" rx="11" fill="${re ? C.coral2 : C.mint2}"/>${tx(299, 47 + i * 54, re ? `redo ${sec} s` : 'reused ✓', { size: 11.5, color: re ? '#B5321E' : '#0B6B54' })}` : ''}`;
          }).join('');
          ro.innerHTML = n < 0 ? note('Pick an order, then rebuild') : n < 2 ? note('Building…') : k === 'good' ? good(`Done in ${t} seconds`) : bad(`${t} seconds, for one typo`);
          press(el, k);
        });
        el.onclick = (e) => {
          const b = e.target.closest('[data-v]'); if (b) { clearInterval(timer); k = b.dataset.v; n = -1; paint(); return; }
          if (e.target.closest('[data-go]')) { clearInterval(timer); n = -1; paint(); timer = setInterval(() => { n++; paint(); if (n >= 2) clearInterval(timer); }, 450); }
        };
        return () => { clearInterval(timer); el.onclick = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'Where images live: ECR',
      body: `<p>Images are kept in a <b>[[registry]]</b>, a library for boxes. Docker Hub is the well-known public one. AWS’s own is <b>Amazon ECR</b>.</p>
             <p>You <b>push</b> an image up, and your servers <b>pull</b> it down. ECR can also <b>scan</b> images for known security problems.</p>
             <p>Give every image a clear <b>tag</b> such as <code>shop:1.4</code>, so you always know what’s running.</p>`,
      key: 'Build → push → pull → run.',
      scene: () => svg(`
        ${at(14, 96, laptop(), { s: 1.05 })}${txt(54, 172, 'build', { size: 12, d: .1 })}
        ${area(132, 40, 98, 160, 'ECR', { color: '#C98A00', fill: C.sun2, dash: false, d: .2 })}${['shop:1.2', 'shop:1.3', 'shop:1.4'].map((t, i) => `${at(146, 66 + i * 42, crate(i === 2 ? C.mint : '#C3CBEA'), { s: .95, d: .4 + i * .15 })}${txt(176, 82 + i * 42, t, { size: 10, anchor: 'start', d: .5 + i * .15 })}`).join('')}${at(212, 28, shield(), { s: 1.15, d: 1 })}
        ${flow('M98 122 L 130 122', { color: C.sky, dur: .9, dots: 1, delay: .4 })}${txt(114, 112, 'push', { size: 11, color: C.sky, d: .5 })}
        ${[0, 1].map((i) => `${at(284, 50 + i * 84, server(), { s: 1, d: .9 + i * .2 })}${flow(`M232 ${110 + i * 20} L 280 ${82 + i * 80}`, { color: C.mint, dur: 1, dots: 1, delay: 1 + i * .2 })}`).join('')}${txt(256, 74, 'pull', { size: 11, color: '#0B7A60', d: 1.1 })}
      `, { label: 'A laptop pushes images to ECR, and servers pull them' }),
    },
    {
      tag: 'Recap',
      title: 'Containers in short',
      body: `<ul><li>A <b>container</b> holds an app and everything it needs.</li><li>An <b>image</b> is the sealed package it starts from.</li><li>Lighter than a virtual machine, because the operating system is shared.</li><li>Keep images in a <b>registry</b> such as ECR.</li></ul>`,
      scene: () => svg(`${ground()}${[[54, 146, C.sky], [132, 146, C.mint], [210, 146, C.coral], [93, 88, C.sun], [171, 88, C.lilac]].map(([x, y, c], i) => at(x, y, crate(c), { s: 2.8, d: i * .15 })).join('')}${at(138, 24, nimbus({ mood: 'wow' }), { s: 1.05, anim: 'float', d: .8 })}`, { label: 'Recap: a stack of colourful containers' }),
    },
  ],
  quiz: [
    { q: 'What’s inside a container?', options: ['Only your code', 'Your app and everything it needs to run', 'A whole physical server', 'Only passwords'], answer: 1, why: 'That’s why a [[container]] runs the same way everywhere.' },
    { q: 'Why are containers smaller than virtual machines?', options: ['They use worse code', 'They share the machine’s operating system', 'They have no files', 'They only run at night'], answer: 1, why: 'A [[VM|vm]] carries its own operating system. Containers share one kernel.' },
    { q: 'You started 10 containers from one image. How many images do you have?', options: ['10', '11', '1', '0'], answer: 2, why: 'One [[image|container-image]], ten running copies.' },
    { q: 'In a Dockerfile, where should your often-changing code go?', options: ['First', 'Near the end', 'It doesn’t matter', 'In a separate computer'], answer: 1, why: 'Then the slow layers above it are reused.' },
  ],
  recap: 'A <b>container</b> packs an app with everything it needs, so it runs the same anywhere. It starts from an <b>image</b>, kept in a <b>registry</b>.',
  sources: [
    { label: 'Docker: What is a container?', url: 'https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/' },
    { label: 'Docker: Containers and virtual machines', url: 'https://www.docker.com/resources/what-container/' },
    { label: 'Docker: Understanding image layers', url: 'https://docs.docker.com/get-started/docker-concepts/building-images/understanding-image-layers/' },
    { label: 'AWS Docs: What is Amazon ECR?', url: 'https://docs.aws.amazon.com/AmazonECR/latest/userguide/what-is-ecr.html' },
    { label: 'AWS Docs: Scan images for vulnerabilities', url: 'https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-scanning.html' },
  ],
};
