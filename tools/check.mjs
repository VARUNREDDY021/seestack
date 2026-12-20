// Content checker: node tools/check.mjs
// Imports every ready lesson, renders every scene, and checks structure,
// glossary links, quiz answers and sources. Exit code 1 on any problem.
import { TOPICS, lessonsOf } from '../js/courses.js';
import { GLOSSARY, BASE, PARTS } from '../js/glossary.js';

const problems = [];
const bad = (id, msg) => problems.push(`${id}: ${msg}`);
let count = 0;
// Optional: node tools/check.mjs id1,id2  checks those lessons even before they are marked ready.
const only = process.argv[2]?.split(',');

for (const t of TOPICS) for (const lv of t.levels || []) for (const meta of lessonsOf(lv)) {
  if (only ? !only.includes(meta.id) : !meta.ready) continue;
  let L;
  try { L = (await import(`../js/lessons/${meta.id}.js`)).default; }
  catch (e) { bad(meta.id, `cannot import: ${e.message}`); continue; }
  count++;
  if (L.id !== meta.id) bad(meta.id, `id mismatch (${L.id})`);
  if (!Array.isArray(L.steps) || L.steps.length < 5) bad(meta.id, 'needs at least 5 steps');
  const texts = [];
  (L.steps || []).forEach((s, i) => {
    if (!s.title || !s.body) bad(meta.id, `step ${i + 1} missing title/body`);
    if (!s.scene && !s.mount) bad(meta.id, `step ${i + 1} has no scene or mount`);
    if (s.scene) {
      try {
        const out = s.scene();
        if (!out.startsWith('<svg')) bad(meta.id, `step ${i + 1} scene is not svg`);
        if (/undefined|NaN/.test(out)) bad(meta.id, `step ${i + 1} scene contains undefined/NaN`);
      } catch (e) { bad(meta.id, `step ${i + 1} scene throws: ${e.message}`); }
    }
    texts.push(s.title, s.body, s.key || '');
  });
  (L.quiz || []).forEach((q, i) => {
    if (!(q.answer >= 0 && q.answer < q.options.length)) bad(meta.id, `quiz ${i + 1} answer index out of range`);
    if (!q.why) bad(meta.id, `quiz ${i + 1} missing why`);
    texts.push(q.why);
  });
  if (!L.quiz || L.quiz.length < 3) bad(meta.id, 'needs at least 3 quiz questions');
  if (!L.sources || L.sources.length < 1) bad(meta.id, 'needs sources');
  texts.push(L.recap || '');
  for (const txt of texts) for (const m of txt.matchAll(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g)) {
    const key = (m[2] || m[1]).trim().toLowerCase().replace(/\s+/g, '-');
    if (!GLOSSARY[key]) bad(meta.id, `glossary term missing: "${key}"`);
    const shown = m[1].trim();
    if (m[2] && shown !== m[2].trim() && /^[a-z0-9]+(-[a-z0-9]+)+$/.test(shown) && GLOSSARY[shown])
      bad(meta.id, `link looks reversed: [[${shown}|${m[2]}]] (format is [[shown text|key]])`);
  }
}

// Each glossary key must be defined once across js/glossary.js and js/gloss/*.js.
{ const seen = new Set(Object.keys(BASE));
  for (const g of PARTS) for (const [k, v] of Object.entries(g)) {
    if (seen.has(k)) bad('glossary', `key "${k}" is defined twice`); seen.add(k);
    if (!v.term || !v.def) bad('glossary', `key "${k}" needs term and def`);
  } }

console.log(`checked ${count} lessons`);
if (problems.length) { console.log(problems.join('\n')); process.exit(1); }
console.log('all good ✓');
