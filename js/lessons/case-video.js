import { svg, at, C, server, db, bucket, person, phone, laptop, coin, globe, lock, check, cross, warn, flow, pill, txt, nimbus, ground, gear } from '../art.js';
import { card, list, area, tx, widget, good, bad, note, pills, press } from '../kit.js';
import { photo, key } from '../icons.js';

const film = (c = C.lilac, w = 40) => `<rect width="${w}" height="30" rx="7" fill="${c}"/><path d="M${w / 2 - 5} 8 l12 7 l-12 7z" fill="#fff"/>`;

export default {
  id: 'case-video',
  title: 'Real design: a video app',
  steps: [
    {
      tag: 'Story',
      title: 'Meera’s dance school goes online',
      body: `<p>Meera’s dance school wants an app. Teachers upload lessons. Students anywhere watch them, on a fast TV or on a bus with a weak signal. Only paying students may watch.</p>
             <p>A video is <b>huge</b>: a short lesson can be 1 GB. If all that passes through your servers, they melt. Let’s design it better.</p>`,
      key: 'Big files should travel around your servers, not through them.',
      scene: () => svg(`${ground()}
        ${at(26, 92, person({ color: C.coral }), { s: 1.75 })}${at(116, 106, `<rect x="0" y="12" width="66" height="44" rx="10" fill="${C.ink}"/><circle cx="24" cy="34" r="13" fill="${C.sky2}"/><circle cx="24" cy="34" r="6" fill="${C.sky}"/><path d="M66 26 l20 -10 v36 l-20 -10z" fill="${C.ink2}"/><circle cx="54" cy="22" r="4" fill="${C.coral}" class="blink"/>`, { d: .2 })}${flow('M206 138 H 250', { color: C.lilac, dur: .9, dots: 2, delay: .6 })}
        ${at(258, 52, `<rect width="88" height="56" rx="10" fill="${C.ink}"/><g transform="translate(24 13)">${film()}</g>`, { d: .4 })}${at(278, 126, phone(), { s: .95, d: .6 })}
      `, { label: 'A teacher films a lesson, and students watch it on a TV and a phone' }),
    },
    {
      tag: 'Big idea',
      title: 'Step 1: upload straight to S3',
      body: `<p>The teacher’s app asks your server: “May I upload?” The server checks the login and returns a <b>[[presigned URL|presigned-url]]</b>: a special link that lets someone put <b>one file</b> in your bucket, for a <b>short time</b>.</p>
             <p>Then the app sends the video <b>directly to [[S3|s3]]</b>. Your server only handled one tiny question.</p>`,
      key: 'The server gives permission. S3 does the heavy lifting.',
      scene: () => svg(`
        ${at(22, 96, phone(), { s: 1.35 })}${txt(48, 200, 'teacher', { size: 12 })}${at(158, 24, server(), { s: 1.05, d: .2 })}${txt(230, 54, 'your server', { size: 11.5, anchor: 'start', d: .2 })}${at(280, 112, bucket(), { s: 1.3, d: .3 })}${txt(308, 200, 'S3', { size: 13, d: .3 })}
        ${flow('M78 100 C 94 64, 120 56, 152 54', { color: C.sky, dur: 1.2, dots: 1, delay: .4 })}${pill(84, 46, '1. may I?', { bg: C.sky, size: 10.5, d: .5 })}${flow('M156 72 C 130 80, 108 90, 88 112', { color: C.mint, dur: 1.2, dots: 1, delay: .9 })}${pill(176, 113, '2. link, 10 min', { bg: C.mint, size: 10.5, d: 1 })}
        <path d="M92 152 H274" stroke="${C.lilac2}" stroke-width="22" stroke-linecap="round"/>${flow('M92 152 H 272', { color: C.lilac, dur: 1.5, dots: 5, r: 8, delay: 1.3 })}${pill(182, 186, '3. the whole video', { bg: C.lilac, d: 1.4 })}
      `, { label: 'The app gets a short-lived link from the server and uploads the video straight to S3' }),
    },
    {
      tag: 'Big idea',
      title: 'Step 2: one video, many sizes',
      body: `<p>A phone on a bus can’t use a 4K file. So the new upload starts a job in <b>AWS Elemental [[MediaConvert|mediaconvert]]</b>, which makes <b>several versions</b>: small, medium, large.</p>
             <p>Each version is cut into <b>short pieces</b> of a few seconds. A small text file, the <b>manifest</b>, lists all the pieces, like a table of contents. Common formats are <b>HLS</b> and <b>DASH</b>.</p>`,
      key: 'Many sizes, cut into small pieces, with one list.',
      scene: () => svg(`
        ${at(14, 98, film(C.lilac, 62), { s: 1.2 })}${txt(51, 156, 'original', { size: 11.5 })}${flow('M92 116 H 116', { color: C.lilac, dur: .7, dots: 1, delay: .3 })}${at(118, 92, `<rect width="50" height="50" rx="15" fill="${C.ink}"/><g transform="translate(10 10)">${gear('#fff')}</g>`, { d: .3 })}${txt(140, 157, 'MediaConvert', { size: 10.5, d: .4 })}
        ${[['1080p', C.coral, 24], ['720p', C.sky, 20], ['360p', C.mint, 16]].map(([t, c, h], i) => `${txt(202, 60 + i * 56, t, { size: 12, d: .6 + i * .2 })}${Array.from({ length: 5 }, (_, k) => at(226 + k * 24, 56 + i * 56 - h / 2, `<rect width="20" height="${h}" rx="5" fill="${c}"/>`, { d: .7 + i * .2 + k * .07 })).join('')}`).join('')}${txt(284, 206, 'pieces of a few seconds', { size: 11, color: C.muted, d: 1.5 })}
      `, { label: 'One original becomes 1080p, 720p and 360p versions cut into pieces' }),
    },
    {
      tag: 'Try it',
      title: 'Ride the bus',
      body: `<p>The player picks the size of <b>each next piece</b> by looking at the connection. This is called <b>[[adaptive streaming|adaptive-streaming]]</b>. Change the signal and watch the quality follow.</p>
             <p><small>(Example sizes: 1080p needs 5 Mbps, 720p 3, 360p 1.)</small></p>`,
      key: 'A little less sharp is better than a spinning wheel.',
      mount(el) {
        let k = 'abr', v = 6, hist = [6, 6, 4, 2, 1.5, 3, 6];
        const Q = [[5, '1080p', C.coral, 44], [3, '720p', C.sky, 33], [1, '360p', C.mint, 22]];
        const paint = widget(el, {
          view: '0 0 360 178', label: 'Video pieces and their quality as the connection changes',
          controls: `${pills([['one', 'Only 1080p'], ['abr', 'Adaptive']], k)}<label class="w-ctrl">Signal <input type="range" data-s min="1" max="8" step="0.5" value="${v}"></label>`,
        }, (sv, ro) => {
          const pick = (m) => k === 'one' ? (m >= 5 ? Q[0] : null) : Q.find((q) => m >= q[0]);
          const now = pick(v), all = [...hist.slice(-6), v];
          sv.innerHTML = `<rect x="126" y="6" width="108" height="66" rx="11" fill="${C.ink}"/>${now ? `<g transform="translate(160 18)">${film(now[2])}</g>${tx(180, 65, now[1], { size: 12, color: '#fff' })}` : `<circle cx="180" cy="32" r="12" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="45 30" class="spin"/>${tx(180, 62, 'loading…', { size: 11, color: '#fff' })}`}${tx(20, 34, `${v} Mbps`, { size: 18, anchor: 'start', weight: 800 })}${tx(20, 51, 'right now', { size: 11, anchor: 'start', color: C.muted })}${all.map((m, i) => { const q = pick(m), x = 24 + i * 46; return q ? `<rect x="${x}" y="${150 - q[3]}" width="40" height="${q[3]}" rx="8" fill="${q[2]}" ${i === 6 ? `stroke="${C.ink}" stroke-width="2.5"` : ''}/>` : `<rect x="${x}" y="106" width="40" height="44" rx="8" fill="#fff" stroke="${C.coral}" stroke-width="2" stroke-dasharray="5 4"/>${tx(x + 20, 133, 'wait', { size: 10.5, color: '#B5321E' })}`; }).join('')}${tx(180, 170, 'the last pieces → now', { size: 11, color: C.muted })}`;
          ro.innerHTML = now ? (now[1] === '1080p' ? good('Sharp and smooth') : note(`${now[1]}: less sharp, but no waiting`)) : bad('The video stops. The student leaves'); press(el, k);
        });
        el.onclick = (e) => { const b = e.target.closest('[data-v]'); if (b) { k = b.dataset.v; paint(); } };
        el.oninput = (e) => { v = +e.target.value; paint(); };
        el.onchange = () => { hist.push(v); paint(); };
        return () => { el.onclick = el.oninput = el.onchange = null; };
      },
    },
    {
      tag: 'Big idea',
      title: 'Step 3: near everyone, but private',
      body: `<p>The pieces are ordinary files, so [[CloudFront|cloudfront]] can keep copies close to the students.</p>
             <p>And only for paying ones:</p>
             <ul><li>The bucket stays <b>private</b>. Only CloudFront may read it (<b>origin access control</b>).</li>
             <li>Students get a <b>signed cookie</b> or <b>signed URL</b> after logging in. Without it, CloudFront says no.</li></ul>`,
      key: 'A private bucket, a public edge, and a ticket at the door.',
      scene: () => svg(`
        ${at(16, 92, bucket(), { s: 1.25 })}${at(46, 70, lock(), { s: 1, d: .4 })}${txt(43, 176, 'private', { size: 12 })}${flow('M82 122 H 136', { color: C.lilac, dur: .9, dots: 2, delay: .4 })}${at(172, 122, globe(34), { d: .3 })}${txt(172, 180, 'CloudFront', { size: 12.5, d: .4 })}
        ${flow('M212 108 C 236 96, 244 78, 268 74', { color: C.mint, dur: .7, dots: 3, delay: .8 })}${at(276, 42, phone(), { s: .88, d: .6 })}${at(314, 40, key(), { s: 1, d: .9 })}${txt(298, 124, 'has a ticket', { size: 11.5, color: '#0B7A60', d: 1 })}
        ${flow('M268 178 C 248 172, 236 156, 214 142', { color: C.coral, dur: 1.1, dots: 1, delay: 1.2 })}${at(276, 140, phone(), { s: .88, d: 1.1 })}${at(230, 152, cross(), { s: .9, d: 1.5 })}${txt(298, 222, 'no ticket', { size: 11.5, color: '#B5321E', d: 1.4 })}
      `, { label: 'CloudFront reads a private bucket and serves only phones that have a signed ticket' }),
    },
    {
      tag: 'Try it',
      title: 'Build the whole path',
      body: `<p>Put the parts in order, from the teacher’s phone to the student’s phone. Tap what comes next.</p>`,
      key: 'Upload → store → convert → store → deliver.',
      mount(el) {
        const S = ['Get an upload link', 'Video goes to S3', 'MediaConvert', 'Save the pieces', 'CloudFront'], SH = [2, 4, 0, 3, 1], col = [C.sky, C.mint, C.ink2, '#0E9C7B', C.lilac], sh = ['link', 'S3', 'convert', 'pieces', 'edge'];
        let n = 0, msg = '';
        const paint = widget(el, {
          view: '0 0 360 104', label: 'The path of a video through the app', controls: `<div class="w-row">${SH.map((i) => `<button class="w-pill" data-s="${i}">${S[i]}</button>`).join('')}</div><div class="w-row"><button class="w-pill" data-r>↺ Start again</button></div>`,
        }, (sv, ro) => {
          sv.innerHTML = `<g transform="translate(2 24) scale(.72)">${phone()}</g><g transform="translate(322 24) scale(.72)">${phone()}</g>${S.map((_, i) => `<rect x="${44 + i * 55}" y="28" width="50" height="42" rx="12" fill="${i < n ? col[i] : '#F4F6FF'}" stroke="${i < n ? col[i] : '#CBD3F0'}" stroke-width="2" ${i < n ? '' : 'stroke-dasharray="5 4"'}/>${tx(69 + i * 55, 53, i < n ? sh[i] : '?', { size: 11.5, color: i < n ? '#fff' : C.muted })}`).join('')}${n === 5 ? flow('M38 84 H 322', { color: C.coral, dur: 2, dots: 6 }) : ''}`;
          ro.innerHTML = n === 5 ? good('The lesson is live!') : msg ? bad(msg) : n ? good('Yes! And then?') : note('What happens first?');
          el.querySelectorAll('[data-s]').forEach((b) => { const ok = +b.dataset.s < n; b.disabled = ok; b.setAttribute('aria-pressed', String(ok)); b.textContent = (ok ? '✓ ' : '') + S[+b.dataset.s]; });
        });
        paint();
        el.onclick = (e) => { const b = e.target.closest('[data-s]'); if (e.target.closest('[data-r]')) { n = 0; msg = ''; } else if (b && !b.disabled && n < 5) { if (+b.dataset.s === n) { n++; msg = ''; } else msg = ['The app needs permission first', 'The video must be stored first', 'One size doesn’t fit all phones yet', 'Where do the new pieces go?', 'Now bring it close to the students'][n]; } else return; paint(); };
        return () => { el.onclick = null; };
      },
    },
    {
      tag: 'Careful',
      title: 'Where the money goes',
      body: `<p>In a video app, the biggest cost is usually <b>delivery</b>: every GB watched leaves the cloud. So:</p>
             <ul><li>Don’t send 4K to a small phone.</li><li>Don’t make ten sizes if three are enough. Converting and storing cost money too.</li><li>Move old originals to a cheaper [[storage class|storage-class]].</li></ul>
             <p>And make a budget alarm <b>before</b> a lesson goes viral.</p>`,
      key: 'Popular is good news, unless nobody did the sums.',
      scene: () => svg(`${txt(180, 32, 'one hour of video, per viewer', { size: 13, weight: 800 })}
        ${[['1080p', 5, C.coral], ['720p', 3, C.sky], ['360p', 1, C.mint]].map(([t, m, c], i) => { const gb = m * 3600 / 8 / 1000; return `${txt(70, 82 + i * 54, t, { size: 13, anchor: 'end', d: .1 + i * .25 })}<g class="rise" style="--d:${.1 + i * .25}s"><rect x="82" y="${62 + i * 54}" width="${gb * 80}" height="32" rx="10" fill="${c}"/></g>${txt(92 + gb * 80, 83 + i * 54, `${gb.toFixed(2)} GB`, { size: 13, anchor: 'start', weight: 800, d: .3 + i * .25 })}`; }).join('')}${txt(166, 232, 'at 5, 3 and 1 Mbps', { size: 11, color: C.muted, d: 1 })}
      `, { label: 'One hour is 2.25 GB at 1080p, 1.35 GB at 720p and 0.45 GB at 360p' }),
    },
    {
      tag: 'Recap',
      title: 'Your video design',
      body: `<ul><li><b>Presigned URL</b>: upload straight to S3.</li><li><b>MediaConvert</b>: many sizes, short pieces, a manifest.</li><li><b>CloudFront</b> close to viewers, with <b>signed</b> access.</li><li>The player <b>adapts</b> to the signal.</li></ul>
             <p>Your own server hardly touches a single video. That’s the beauty of it.</p>`,
      scene: () => svg(`${ground()}${at(24, 104, phone(), { s: 1.35 })}${at(112, 116, bucket(), { s: 1.15, d: .2 })}${at(216, 142, globe(30), { d: .4 })}${at(282, 104, phone(), { s: 1.35, d: .6 })}${flow('M76 144 H 108', { color: C.lilac, dur: .6, dots: 1, delay: .5 })}${flow('M164 144 H 184', { color: C.lilac, dur: .5, dots: 1, delay: .7 })}${flow('M248 144 H 278', { color: C.lilac, dur: .6, dots: 1, delay: .9 })}${at(148, 22, nimbus({ mood: 'wow' }), { s: 1.05, anim: 'float', d: .9 })}`, { label: 'Recap: phone, bucket, globe, phone' }),
    },
  ],
  quiz: [
    { q: 'Why use a presigned URL for uploads?', options: ['It makes videos prettier', 'The big file goes straight to S3, not through your server', 'It’s a shorter link', 'S3 only accepts links'], answer: 1, why: 'The server only gives permission for one file and a short time.' },
    { q: 'Why is each video cut into short pieces?', options: ['So the player can change quality between pieces', 'To confuse thieves', 'To use more storage', 'Because S3 can’t hold big files'], answer: 0, why: 'That’s [[adaptive streaming|adaptive-streaming]].' },
    { q: 'How do you make sure only paying students watch?', options: ['Keep the link secret', 'Signed URLs or cookies, with a private bucket', 'Make the bucket public', 'Ask nicely'], answer: 1, why: 'Secret links get shared. Signed access can expire.' },
    { q: 'What’s usually the biggest cost in a popular video app?', options: ['The login page', 'Delivering the video to viewers', 'The logo', 'The text files'], answer: 1, why: 'Every viewed GB leaves the cloud.' },
  ],
  recap: 'Upload <b>straight to S3</b>, convert to <b>many sizes</b>, deliver from the <b>edge</b> with signed access. Your servers stay small.',
  sources: [
    { label: 'AWS Docs: Uploading with presigned URLs', url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/PresignedUrlUploadObject.html' },
    { label: 'AWS Docs: What is AWS Elemental MediaConvert?', url: 'https://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html' },
    { label: 'AWS Docs: On-demand video with CloudFront', url: 'https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/on-demand-streaming-video.html' },
    { label: 'AWS Docs: Signed URLs and signed cookies', url: 'https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html' },
    { label: 'AWS Docs: Restricting access to an S3 origin', url: 'https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html' },
    { label: 'MDN: Adaptive streaming media sources', url: 'https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Audio_and_video_delivery/Setting_up_adaptive_streaming_media_sources' },
  ],
};
