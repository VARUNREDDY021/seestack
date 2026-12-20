import { liveSvg } from './light.js';
import { TOPICS, findTopic, lessonsOf } from './courses.js';
import { GLOSSARY, BASE, PARTS, PART_TOPIC } from './glossary.js';
import { logo, svg, at, nimbus, server, laptop, phone, flow, bigCloud, C, cloud } from './art.js';
import { router, terminal, robot } from './art2.js';
import { cover } from './covers.js';

const app = document.getElementById('app');
const KEY = 'seestack:v1';

// ---------------- progress store ----------------
const store = {
  load() {
    try { return { done: {}, streak: { count: 0, last: null }, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; }
    catch { return { done: {}, streak: { count: 0, last: null } }; }
  },
  save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* private mode */ } },
};
let S = store.load();
const today = () => new Date().toLocaleDateString('en-CA');
function completeLesson(id, correct, total) {
  const prev = S.done[id]?.best ?? 0;
  S.done[id] = { best: Math.max(prev, correct), total, at: Date.now() };
  const t = today();
  if (S.streak.last !== t) {
    const y = new Date(Date.now() - 864e5).toLocaleDateString('en-CA');
    S.streak.count = S.streak.last === y ? S.streak.count + 1 : 1;
    S.streak.last = t;
  }
  delete S.xp;
  store.save(S);
}
const streakNow = () => {
  const y = new Date(Date.now() - 864e5).toLocaleDateString('en-CA');
  return S.streak.last === today() || S.streak.last === y ? S.streak.count : 0;
};

// ---------------- helpers ----------------
const h = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
/** [[term]] or [[shown text|term]] → tappable glossary word. */
export function rich(html) {
  return html.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, a, b) => {
    const key = (b || a).trim().toLowerCase().replace(/\s+/g, '-');
    if (!GLOSSARY[key]) { console.warn('glossary missing:', key); return a; }
    return `<button class="gl" data-gl="${key}">${a}</button>`;
  });
}
const ICON = {
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" width="20" height="20"><path d="M9 5l7 7-7 7"/></svg>',
  replay: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 3-6.2M4 4v4h4"/></svg>',
  learn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 8l9-4 9 4-9 4z"/><path d="M7 10v5c0 1.5 2.2 3 5 3s5-1.5 5-3v-5"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/></svg>',
  me: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
};

function tabbar(active) {
  const a = (href, k, label, icon) => `<a href="${href}" ${active === k ? 'aria-current="page"' : ''}>${icon}${label}</a>`;
  return `<div class="tabbar"><nav aria-label="Main">${a('#/', 'learn', 'Learn', ICON.learn)}${a('#/glossary', 'glossary', 'Glossary', ICON.book)}${a('#/me', 'me', 'Progress', ICON.me)}</nav></div>`;
}
function topbar() {
  return `<div class="topbar"><a class="brand" href="#/">${logo()}SeeStack</a><span class="spacer"></span>
    <span class="chip" title="Day streak"><span class="ic">🔥</span>${streakNow()}</span></div>`;
}

// ---------------- screens ----------------
/** Where every lesson lives, so "continue" can jump straight to it. */
const WHERE = {};
for (const t of TOPICS) for (const lv of t.levels || []) for (const l of lessonsOf(lv)) WHERE[l.id] = { t, lv, l };
const readyIn = (t) => (t.levels || []).flatMap((l) => lessonsOf(l)).filter((l) => l.ready);

/** The next lesson to open: carry on in the course the learner last studied. */
function nextUp() {
  const last = Object.entries(S.done).filter(([id]) => WHERE[id]?.t.live).sort((a, b) => b[1].at - a[1].at)[0];
  const order = last ? [WHERE[last[0]].t, ...TOPICS.filter((t) => t !== WHERE[last[0]].t)] : TOPICS;
  for (const t of order) {
    if (!t.live) continue;
    for (const lv of t.levels) { const l = lessonsOf(lv).find((x) => x.ready && !S.done[x.id]); if (l) return { t, lv, l, started: !!last }; }
  }
  return null;
}

function home() {
  const live = TOPICS.filter((t) => t.live);
  const allReady = live.flatMap(readyIn);
  const doneN = allReady.filter((l) => S.done[l.id]).length;
  const nx = nextUp();
  const heroArt = svg(`
    ${flow('M180 150 C 150 120, 110 96, 74 78', { color: '#fff', dur: 2 })}${flow('M180 150 C 210 120, 250 96, 288 80', { color: C.sun, dur: 2.2, delay: .3 })}
    ${flow('M180 160 C 140 170, 100 190, 64 200', { color: '#9FF0D8', dur: 2.4, delay: .6 })}${flow('M180 160 C 220 172, 262 190, 296 200', { color: '#FFB4CF', dur: 2.1, delay: .9 })}
    ${at(136, 120, laptop(), { s: 1.15, d: .1 })}
    ${at(20, 30, bigCloud(), { s: .55, anim: 'float', d: .2 })}
    ${at(262, 44, router({ color: C.coral }), { s: .9, anim: 'float', d: .35 })}
    ${at(24, 182, terminal(['$ ls', 'hello'], { w: 84, h: 52, title: '', size: 8.5 }), { s: 1, anim: 'float', d: .5 })}
    ${at(268, 180, robot({ color: C.pink }), { s: .9, anim: 'float', d: .65 })}
    ${at(156, 18, nimbus({ mood: 'wink' }), { s: .7, anim: 'float', d: .8 })}
  `, { bg: false, label: 'A laptop at the centre of the cloud, networks, the terminal and AI' });
  const card = (t) => {
    const ls = readyIn(t), n = ls.filter((l) => S.done[l.id]).length, pct = ls.length ? Math.round((n / ls.length) * 100) : 0;
    const mins = ls.reduce((a, l) => a + l.mins, 0);
    const inner = `<div class="cv" style="--tint:${t.tint};--c:${t.color}">${cover(t.id, { label: t.title })}</div>
      <div class="cb"><h3>${h(t.title)}</h3><p>${h(t.blurb)}</p>
      <div class="meta">${t.live ? `<span>${ls.length} lessons</span><span>${Math.round(mins / 60)} h</span>` : '<span>Coming soon</span>'}</div>
      ${t.live ? `<div class="bar"><i style="width:${pct}%;background:${t.color === '#1B1F3B' ? 'var(--sky)' : t.color}"></i></div>` : ''}</div>`;
    return t.live ? `<a class="course" href="#/t/${t.id}">${inner}</a>` : `<div class="course soon">${inner}</div>`;
  };
  return `<main class="screen">${topbar()}
    <section class="hero">
      <div class="eyebrow-l">Free · open source · no sign-up</div>
      <h1>Learn tech by <em>seeing</em> it.</h1>
      <p>Picture-by-picture lessons, from zero to pro. Cloud, networks, Linux, containers, system design, DevOps and AI.</p>
      <a class="btn" href="${nx ? `#/learn/${nx.t.id}/${nx.lv.id}/${nx.l.id}` : '#/t/cloud'}">${doneN ? 'Continue' : 'Start learning'} ${ICON.next}</a>
      <div class="hero-art">${heroArt}</div>
    </section>
    ${nx && nx.started ? `<a class="resume" href="#/learn/${nx.t.id}/${nx.lv.id}/${nx.l.id}"><span class="ri" style="background:${nx.t.tint}">${nx.l.icon}</span><span><small>Up next · ${h(nx.t.title)} · ${h(nx.lv.title)}</small><b>${h(nx.l.title)}</b></span>${ICON.next}</a>` : ''}
    <div class="stats"><div><b>${live.length}</b>courses</div><div><b>${allReady.length}</b>lessons</div><div><b>4</b>levels each</div><div><b>₹0</b>forever</div></div>
    <div class="section-title"><h2>Courses</h2><span class="muted" style="font-size:13px">${doneN}/${allReady.length} done</span></div>
    <div class="courses">${TOPICS.map(card).join('')}</div>

    <div class="section-title"><h2>How it works</h2></div>
    <div class="promise">
      <div>👀<b>See it</b>Every idea is a picture that moves.</div>
      <div>👆<b>Touch it</b>Play with sliders and mini-games.</div>
      <div>🧠<b>Keep it</b>Quick quizzes lock it in.</div>
      <div>✅<b>Trust it</b>Every lesson lists its sources.</div>
    </div>
    <p class="foot">SeeStack is free and open source. No sign-up: your progress stays on this device.<br/>Not affiliated with Amazon Web Services or any other company named in the lessons.</p>
  </main>${tabbar('learn')}`;
}

function topicPage(tid, lid) {
  const t = findTopic(tid);
  if (!t || !t.live) return notFound();
  // No level in the link: open the level this learner is working on.
  const current = t.levels.find((l) => lessonsOf(l).some((x) => x.ready && !S.done[x.id]));
  const level = t.levels.find((l) => l.id === lid) || current || t.levels[0];
  const tabs = t.levels.map((l, i) => { const x = lessonsOf(l).filter((y) => y.ready), k = x.filter((y) => S.done[y.id]).length; return `<a class="lvl" role="tab" aria-selected="${l.id === level.id}" href="#/t/${t.id}/${l.id}"><span class="lv-n">${k && k === x.length ? '✓' : i + 1}</span>${h(l.title)}</a>`; }).join('');
  let body = '';
  if (level.soon) {
    body = `<div class="soon-list"><b>${h(level.subtitle)}: coming next</b><p class="muted" style="margin:4px 0 0">${h(level.intro)}</p><ul>${level.roadmap.map((r) => `<li>${h(r)}</li>`).join('')}</ul></div>`;
  } else {
    const flat = lessonsOf(level);
    const nextId = flat.find((l) => l.ready && !S.done[l.id])?.id;
    body = level.chapters.map((ch, ci) => `
      <section class="chapter">
        <div class="chapter-h"><span class="num" style="background:${ch.color}">${ci + 1}</span><div><h3>${h(ch.title)}</h3><p>${h(ch.sub)}</p></div></div>
        <div class="path">${ch.lessons.map((l) => {
          const done = S.done[l.id];
          const cls = done ? 'done' : l.id === nextId ? 'next' : '';
          const right = done ? `<span class="tick">✓ ${done.best}/${done.total}</span>` : l.id === nextId ? '<span class="go">Start</span>' : '';
          return `<a class="node ${cls}" href="#/learn/${t.id}/${level.id}/${l.id}"><span class="dot" style="background:${ch.color}22">${l.icon}</span><div><h4>${h(l.title)}</h4><p>${l.mins} min</p></div>${right}</a>`;
        }).join('')}</div>
      </section>`).join('');
  }
  return `<main class="screen">${topbar()}
    <div class="topic-head" style="--tint:${t.tint};--c:${t.color}"><div class="th-art">${cover(t.id, { label: t.title })}</div><div class="th-text"><div class="eyebrow">Course · ${t.levels.length} levels</div><h1>${h(t.title)}</h1><p>${h(t.blurb)}</p>
      <div class="meta"><span>${readyIn(t).length} lessons</span><span>${readyIn(t).filter((l) => S.done[l.id]).length} done</span></div></div></div>
    <div class="levels" role="tablist">${tabs}</div>
    <p class="level-intro"><b>${h(level.title)} · ${h(level.subtitle)}.</b> ${h(level.intro)}</p>
    ${body}
  </main>${tabbar('learn')}`;
}

function glossaryPage() {
  // Terms from courses that aren't live yet stay out of the list (lesson links still work).
  const shown = { ...BASE };
  PARTS.forEach((g, i) => { if (findTopic(PART_TOPIC[i])?.live) Object.assign(shown, g); });
  const items = Object.entries(shown).sort((a, b) => a[1].term.localeCompare(b[1].term));
  setTimeout(() => {
    const q = document.getElementById('gq');
    q?.addEventListener('input', () => {
      const v = q.value.toLowerCase();
      document.querySelectorAll('.g-item').forEach((el) => { el.hidden = !el.textContent.toLowerCase().includes(v); });
    });
  });
  return `<main class="screen">${topbar()}
    <h1 style="font-size:30px;margin:6px 2px 12px">Glossary</h1>
    <input id="gq" class="search" type="search" placeholder="Search ${items.length} terms…" aria-label="Search glossary" />
    <div class="glossary-list">${items.map(([, g]) => `<div class="g-item"><h4>${h(g.term)}</h4><p>${h(g.def)}</p>${g.eg ? `<p class="muted">e.g. ${h(g.eg)}</p>` : ''}</div>`).join('')}</div>
  </main>${tabbar('glossary')}`;
}

function mePage() {
  const live = TOPICS.filter((t) => t.live);
  const flat = live.flatMap(readyIn);
  const done = flat.filter((l) => S.done[l.id]);
  const correct = done.reduce((a, l) => a + S.done[l.id].best, 0);
  const total = done.reduce((a, l) => a + S.done[l.id].total, 0);
  const ring = (f, c) => `<svg viewBox="0 0 44 44" class="ring" aria-hidden="true"><circle cx="22" cy="22" r="18" fill="none" stroke="#EFE3D1" stroke-width="5"/><circle cx="22" cy="22" r="18" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${(f * 113.1).toFixed(1)} 200" opacity="${f ? 1 : 0}" transform="rotate(-90 22 22)"/><text x="22" y="26" text-anchor="middle" font-size="11" font-weight="800" fill="#1B1F3B" font-family="DM Sans, sans-serif">${Math.round(f * 100)}%</text></svg>`;
  return `<main class="screen">${topbar()}
    <h1 style="font-size:30px;margin:6px 2px 14px">Your progress</h1>
    <div class="promise three">
      <div>🔥<b>${streakNow()} day${streakNow() === 1 ? '' : 's'}</b>Streak</div>
      <div>📚<b>${done.length}</b>Lessons done</div>
      <div>🎯<b>${total ? Math.round((correct / total) * 100) : 0}%</b>Quiz score</div>
    </div>
    ${live.map((t) => {
      const ls = readyIn(t), n = ls.filter((l) => S.done[l.id]).length, c = t.color === '#1B1F3B' ? '#4D7CFE' : t.color;
      return `<a class="prog" href="#/t/${t.id}"><div class="pr-art" style="background:${t.tint}">${cover(t.id)}</div><div class="pr-b"><b>${h(t.title)}</b>
        <div class="pr-lv">${t.levels.map((lv) => { const x = lessonsOf(lv).filter((l) => l.ready), k = x.filter((l) => S.done[l.id]).length; return `<span title="${h(lv.title)}"><i style="width:${x.length ? (k / x.length) * 100 : 0}%;background:${c}"></i></span>`; }).join('')}</div>
        <small>${n} of ${ls.length} lessons${n && n === ls.length ? ' · course complete 🏅' : ''}</small></div>${ring(ls.length ? n / ls.length : 0, c)}</a>`;
    }).join('')}
    <button class="btn btn-ghost" style="width:100%;margin-top:14px" id="reset">Reset my progress</button>
  </main>${tabbar('me')}`;
}

function notFound() {
  return `<main class="screen">${topbar()}<h1>Page not found</h1><p><a href="#/">Go home</a></p></main>`;
}

// ---------------- lesson player ----------------
let cleanup = null;
/** Load a lesson. If the network stalls, ask again instead of waiting forever. */
let tries = 0;
const loaded = {};
function loadLesson(id) {
  if (loaded[id]) return loaded[id];
  const get = (q) => import(`./lessons/${id}.js${q}`);
  const later = (ms, f) => new Promise((ok, no) => setTimeout(() => f().then(ok, no), ms));
  const p = Promise.race([
    Promise.any([get(''), later(4000, () => get(`?r=${++tries}`)), later(10000, () => get(`?r=${++tries}`))]),
    new Promise((_, no) => setTimeout(() => no(new Error('Lesson took too long')), 20000)),
  ]);
  loaded[id] = p;
  p.catch(() => { delete loaded[id]; });
  return p;
}

async function player(tid, lid, lessonId) {
  const t = findTopic(tid);
  const level = t?.levels.find((l) => l.id === lid);
  const flat = level ? lessonsOf(level) : [];
  const meta = flat.find((l) => l.id === lessonId);
  if (!meta) { app.innerHTML = notFound(); return; }
  const here = location.hash;
  const wait = (msg) => `<main class="player"><div class="loading"><svg viewBox="-4 -8 82 66" width="120" aria-hidden="true"><g class="float">${nimbus()}</g></svg>${msg}</div></main>`;
  app.innerHTML = wait('<p class="muted">Loading lesson…</p>');
  let L;
  try { L = (await loadLesson(lessonId)).default; }
  catch (e) {
    console.error(e);
    if (location.hash !== here) return;
    app.innerHTML = wait('<h2>The internet is slow right now</h2><p class="muted">Your progress is safe.</p><button class="btn btn-primary" id="again">Try again</button>');
    document.getElementById('again').onclick = () => player(tid, lid, lessonId);
    return;
  }
  if (location.hash !== here) return; // they moved on while it was loading

  const idx = flat.indexOf(meta);
  const nextMeta = flat[idx + 1];
  // After the last lesson of a level, offer the first lesson of the next one.
  const nextLv = t?.levels[t.levels.indexOf(level) + 1];
  const levelUp = !nextMeta && nextLv && !nextLv.soon ? lessonsOf(nextLv)[0] : null;
  let i = 0;
  const total = L.steps.length;
  // Fetch the next lesson quietly, so it opens at once.
  const soon = nextMeta || levelUp;
  if (soon) setTimeout(() => loadLesson(soon.id).catch(() => {}), 2500);

  let dirClass = '';
  function renderStep(dir = 0) {
    dirClass = dir > 0 ? 'from-r' : dir < 0 ? 'from-l' : 'from-c';
    if (cleanup) { try { cleanup(); } catch { /* ignore */ } cleanup = null; }
    const st = L.steps[i];
    const segs = L.steps.map((_, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('');
    const tagCls = { Story: 'story', 'Big idea': 'idea', 'Try it': 'play', Fact: 'fact', Recap: 'recap', Careful: 'warn' }[st.tag] || 'idea';
    app.innerHTML = `<main class="player">
      <div class="p-top"><a class="icon-btn" href="#/t/${tid}/${lid}" aria-label="Close lesson">${ICON.close}</a><div class="segs" aria-label="Step ${i + 1} of ${total}">${segs}</div><span class="chip">${i + 1}/${total}</span></div>
      <div class="stage" id="stage"></div>
      <article class="card fade-in">
        <span class="tag tag-${tagCls}">${h(st.tag || 'Big idea')}</span>
        <h2>${rich(h(st.title))}</h2>
        <div class="body">${rich(st.body)}</div>
        ${st.key ? `<div class="key"><span class="k-ic">💡</span><div><b>Remember</b><span>${rich(st.key)}</span></div></div>` : ''}
        ${i === 0 ? '<p class="swipe-hint">Tip: swipe or tap Next. Tap <span style="color:var(--sky);font-weight:700;border-bottom:2px dotted">blue words</span> for meanings.</p>' : ''}
      </article>
      <div class="p-bottom"><div class="in">
        <button class="btn btn-ghost back" id="prev" aria-label="Previous step" ${i === 0 ? 'disabled' : ''}>${ICON.back}</button>
        <button class="btn btn-go" id="next">${i === total - 1 ? 'Quiz time ✨' : 'Next'} ${ICON.next}</button>
      </div></div>
    </main>`;
    drawStage(st);
    document.getElementById('next').onclick = () => go(1);
    document.getElementById('prev').onclick = () => go(-1);
    window.scrollTo({ top: 0 });
  }
  function drawStage(st) {
    const stage = document.getElementById('stage');
    stage.className = `stage${st.mount ? ' tall' : ''} m-${{ Story: 'story', 'Try it': 'play', Careful: 'warn', Recap: 'recap' }[st.tag] || 'idea'} ${dirClass}`;
    if (st.mount) {
      stage.innerHTML = '<div class="stage-html"></div>';
      cleanup = st.mount(stage.firstChild) || null;
      stage.querySelectorAll('svg').forEach(liveSvg);
    } else {
      stage.innerHTML = st.scene() + `<div class="stage-tools"><button aria-label="Replay animation" id="replay">${ICON.replay}</button></div>`;
      document.getElementById('replay').onclick = () => drawStage(st);
    }
    // People who ask their device for less motion get a still picture.
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) stage.querySelectorAll('svg').forEach((s) => { s.setCurrentTime?.(1.3); s.pauseAnimations?.(); });
  }
  function go(d) {
    if (d > 0 && i === total - 1) { quiz(); return; }
    const n = i + d;
    if (n < 0 || n >= total) return;
    i = n; renderStep(d);
  }

  // swipe + keys
  let sx = 0, sy = 0;
  const onTs = (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; };
  const onTe = (e) => {
    if (!document.querySelector('.player #next')) return;
    if (e.target.closest('input,.w,.sort')) return;
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 60 && Math.abs(dy) < 50) go(dx < 0 ? 1 : -1);
  };
  const onKey = (e) => {
    if (!document.querySelector('.player #next') || document.getElementById('sheet').hidden === false) return;
    if (e.key === 'ArrowRight') go(1);
    if (e.key === 'ArrowLeft') go(-1);
  };
  app.addEventListener('touchstart', onTs, { passive: true });
  app.addEventListener('touchend', onTe, { passive: true });
  window.addEventListener('keydown', onKey);
  routeCleanup = () => {
    app.removeEventListener('touchstart', onTs); app.removeEventListener('touchend', onTe); window.removeEventListener('keydown', onKey);
    if (cleanup) { try { cleanup(); } catch { /* ignore */ } cleanup = null; }
  };

  // ----- quiz -----
  function quiz() {
    if (cleanup) { try { cleanup(); } catch { /* ignore */ } cleanup = null; }
    let q = 0, correct = 0;
    const Q = L.quiz;
    const show = () => {
      const item = Q[q];
      const order = item.options.map((o, k) => ({ o, k })).sort(() => Math.random() - 0.5);
      app.innerHTML = `<main class="player quiz">
        <div class="p-top"><a class="icon-btn" href="#/t/${tid}/${lid}" aria-label="Close lesson">${ICON.close}</a><div class="segs">${Q.map((_, k) => `<i class="${k < q ? 'on' : ''}"></i>`).join('')}</div><span class="chip">Quiz ${q + 1}/${Q.length}</span></div>
        <div class="fade-in" style="padding:6px 4px 140px">
          <span class="tag tag-play">Check yourself</span>
          <h2>${h(item.q)}</h2>
          <div id="opts">${order.map(({ o, k }) => `<button class="opt" data-k="${k}">${h(o)}</button>`).join('')}</div>
          <div id="why"></div>
        </div>
        <div class="p-bottom"><div class="in"><button class="btn btn-go" id="qnext" disabled>Continue ${ICON.next}</button></div></div>
      </main>`;
      let answered = false;
      document.querySelectorAll('.opt').forEach((b) => b.onclick = () => {
        if (answered) return; answered = true;
        const k = +b.dataset.k, ok = k === item.answer;
        if (ok) correct++;
        b.classList.add(ok ? 'right' : 'wrong');
        if (!ok) document.querySelector(`.opt[data-k="${item.answer}"]`).classList.add('right');
        if (navigator.vibrate) navigator.vibrate(ok ? 15 : [30, 40, 30]);
        document.getElementById('why').innerHTML = `<div class="why"><b>${ok ? '✅ Correct!' : '💡 Not quite.'}</b>${rich(item.why)}</div>`;
        const nb = document.getElementById('qnext'); nb.disabled = false; nb.focus();
      });
      document.getElementById('qnext').onclick = () => { q++; q < Q.length ? show() : result(correct, Q.length); };
    };
    show();
  }

  function result(correct, n) {
    completeLesson(L.id, correct, n);
    const perfect = correct === n;
    app.innerHTML = `<main class="screen result">
      <div style="max-width:200px;margin:0 auto">${svg(at(143, 70, nimbus({ mood: perfect ? 'wow' : 'happy' }), { s: 1.4, anim: 'float' }) + at(60, 150, server(), { d: .2 }) + at(256, 150, server({ led: C.sun }), { d: .3 }), { bg: false, label: 'Nimbus celebrating' })}</div>
      <div class="eyebrow">Lesson complete</div>
      <h1>${perfect ? 'Perfect score!' : correct >= n / 2 ? 'Nicely done!' : 'Good start!'}</h1>
      <div class="rewards"><div><b>${correct}/${n}</b>Quiz</div><div><b>🔥 ${streakNow()}</b>Streak</div></div>
      ${L.recap ? `<div class="sources"><h3>In one line</h3>${rich(L.recap)}</div>` : ''}
      ${nextMeta && nextMeta.ready ? `<a class="btn btn-go" style="width:100%" href="#/learn/${tid}/${lid}/${nextMeta.id}">Next: ${h(nextMeta.title)} ${ICON.next}</a>` : levelUp ? `<a class="btn btn-go" style="width:100%" href="#/learn/${tid}/${nextLv.id}/${levelUp.id}">Start ${h(nextLv.title)} level ${ICON.next}</a>` : `<a class="btn btn-go" style="width:100%" href="#/t/${tid}/${lid}">Back to course ${ICON.next}</a>`}
      <button class="btn btn-ghost" style="width:100%;margin-top:10px" id="replay-lesson">Replay lesson</button>
      <div class="sources"><h3>📚 Sources we checked</h3><ul>${L.sources.map((s) => `<li><a href="${h(s.url)}" target="_blank" rel="noopener">${h(s.label)}</a></li>`).join('')}</ul></div>
    </main>`;
    document.getElementById('replay-lesson').onclick = () => { i = 0; renderStep(); };
    confetti(perfect ? 160 : 90);
    window.scrollTo({ top: 0 });
  }

  renderStep();
}

// ---------------- glossary sheet ----------------
const sheet = document.getElementById('sheet');
function openGloss(key) {
  const g = GLOSSARY[key]; if (!g) return;
  document.getElementById('sheet-body').innerHTML = `<div class="eyebrow">Glossary</div><h3 id="sheet-title">${h(g.term)}</h3><p>${h(g.def)}</p>${g.eg ? `<div class="eg"><b>Example:</b> ${h(g.eg)}</div>` : ''}`;
  sheet.hidden = false;
  sheet.querySelector('.sheet-close').focus();
}
sheet.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) sheet.hidden = true; });
window.addEventListener('keydown', (e) => { if (e.key === 'Escape') sheet.hidden = true; });
document.addEventListener('click', (e) => {
  const g = e.target.closest('[data-gl]');
  if (g) { e.preventDefault(); openGloss(g.dataset.gl); }
  if (e.target.id === 'reset' && confirm('Reset all progress on this device?')) { localStorage.removeItem(KEY); S = store.load(); route(); }
});

// ---------------- confetti ----------------
function confetti(n = 100) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cv = document.getElementById('confetti'), ctx = cv.getContext('2d');
  const W = cv.width = innerWidth * devicePixelRatio, H = cv.height = innerHeight * devicePixelRatio;
  const cols = ['#4D7CFE', '#FFC23D', '#FF6F59', '#1FBF9A', '#8B6CFF', '#FF7BAC'];
  const ps = Array.from({ length: n }, () => ({ x: W / 2 + (Math.random() - .5) * W * .3, y: H * .35, vx: (Math.random() - .5) * 18 * devicePixelRatio, vy: (-Math.random() * 16 - 6) * devicePixelRatio, r: (4 + Math.random() * 5) * devicePixelRatio, c: cols[(Math.random() * cols.length) | 0], a: Math.random() * 6, va: (Math.random() - .5) * .3 }));
  let f = 0;
  (function tick() {
    ctx.clearRect(0, 0, W, H);
    ps.forEach((p) => { p.vy += .5 * devicePixelRatio; p.x += p.vx; p.y += p.vy; p.vx *= .99; p.a += p.va; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c; ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); ctx.restore(); });
    if (++f < 150) requestAnimationFrame(tick); else ctx.clearRect(0, 0, W, H);
  })();
}

// ---------------- router ----------------
let routeCleanup = null;
function route() {
  if (routeCleanup) { routeCleanup(); routeCleanup = null; }
  sheet.hidden = true;
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  window.scrollTo({ top: 0 });
  if (!parts.length) app.innerHTML = home();
  else if (parts[0] === 't') {
    app.innerHTML = topicPage(parts[1], parts[2]);
    // Keep the chosen level fully visible in the tab row on small screens.
    const row = app.querySelector('.levels'), on = row?.querySelector('[aria-selected="true"]');
    if (on) row.scrollLeft = on.offsetLeft - row.offsetLeft - (row.clientWidth - on.offsetWidth) / 2;
  }
  else if (parts[0] === 'learn') player(parts[1], parts[2], parts[3]);
  else if (parts[0] === 'glossary') app.innerHTML = glossaryPage();
  else if (parts[0] === 'me') app.innerHTML = mePage();
  else app.innerHTML = notFound();
  const titles = { t: 'Course', learn: 'Lesson', glossary: 'Glossary', me: 'Progress' };
  document.title = parts[0] ? `${titles[parts[0]] || 'SeeStack'} · SeeStack` : 'SeeStack · Learn tech by seeing it';
}
window.addEventListener('hashchange', route);
route();
