// Higher-level scene and mini-game helpers, built on art.js.
import { C, esc } from './art.js';
import { liveSvg } from './light.js';

export const F = 'font-family="DM Sans, sans-serif"';
const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';

/** Plain text without animation, for use inside grouped pieces and widgets. */
export const tx = (x, y, s, { size = 11, color = C.ink, anchor = 'middle', weight = 700 } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${color}" ${F}>${esc(s)}</text>`;

/** Info card: optional icon on the left, bold title and muted lines. */
export function card(x, y, w, h, { title = '', lines = [], icon = '', color = C.sky, d = 0, fill = '#fff', is = 0.9, size = 12.5, anim = 'rise' } = {}) {
  const left = icon ? 50 : 14;
  // check() and cross() are drawn 22 wide, other icons 26: nudge them to the tile's centre.
  const nud = icon.startsWith('<circle cx="11"') ? 2 * is : 0;
  const total = 14 + lines.length * 14;
  const y0 = h / 2 - total / 2 + 11;
  return `<g transform="translate(${x} ${y})"><g class="${anim}" style="--d:${d}s">
    <rect width="${w}" height="${h}" rx="14" fill="${fill}" stroke="#D5DCF7" stroke-width="1.8"/>
    ${icon ? `<rect x="9" y="${h / 2 - 16}" width="32" height="32" rx="10" fill="${color}" fill-opacity=".18"/><g transform="translate(${25 - 13 * is + nud} ${h / 2 - 13 * is + nud}) scale(${is})">${icon}</g>` : ''}
    ${tx(left, y0, title, { size, anchor: 'start', weight: 800 })}
    ${lines.map((l, i) => tx(left, y0 + 15 + i * 14, l, { size: 10.5, anchor: 'start', color: C.muted, weight: 600 })).join('')}
  </g></g>`;
}

/** Vertical list of cards. items: [{title, lines, icon, color}] */
export function list(items, { x = 24, y = 20, w = 312, h = 46, gap = 8, step = 0.2, d = 0.1 } = {}) {
  return items.map((it, i) => card(x, y + i * (h + gap), w, h, { ...it, d: d + i * step })).join('');
}

/** Grid of cards, two per row. */
export function grid(items, { x = 16, y = 24, w = 160, h = 92, gap = 8, step = 0.15, d = 0.1 } = {}) {
  return items.map((it, i) => card(x + (i % 2) * (w + gap), y + Math.floor(i / 2) * (h + gap), w, h, { ...it, d: d + i * step })).join('');
}

/** Dark code panel. lines: string | [text, colour]; leading spaces are kept as indent. */
export function code(x, y, w, lines, { size = 10.5, d = 0 } = {}) {
  const lh = size + 6.5, h = lines.length * lh + 18;
  return `<g transform="translate(${x} ${y})"><g class="rise" style="--d:${d}s"><rect width="${w}" height="${h}" rx="14" fill="${C.ink}"/>
    ${lines.map((l, i) => {
      const [s, c] = Array.isArray(l) ? l : [l, '#DCE2FF'];
      const ind = s.length - s.trimStart().length;
      return `<text x="${14 + ind * size * 0.6}" y="${20 + i * lh}" font-size="${size}" font-weight="600" fill="${c}" ${MONO}>${esc(s.trim())}</text>`;
    }).join('')}</g></g>`;
}

/** Labelled dashed area (VPC, subnet, zone…). */
export function area(x, y, w, h, label, { color = C.sky, fill = '#fff', fo = 0.6, d = 0, dash = true, size = 10 } = {}) {
  return `<g class="fadein" style="--d:${d}s"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${fill}" fill-opacity="${fo}" stroke="${color}" stroke-width="1.8" ${dash ? 'stroke-dasharray="6 5"' : ''}/>
    ${tx(x + 12, y + size + 6, label, { size, color, anchor: 'start', weight: 800 })}</g>`;
}

/** Two-column comparison. col: {title, color, lines[], icon} */
export function versus(a, b, { y = 24, h = 200 } = {}) {
  return [a, b].map((c, i) => `<g transform="translate(${14 + i * 170} ${y})"><g class="rise" style="--d:${0.1 + i * 0.3}s">
    <rect width="162" height="${h}" rx="18" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/>
    <path d="M0 18 a18 18 0 0 1 18 -18 h126 a18 18 0 0 1 18 18 v20 h-162z" fill="${c.color}"/>
    ${tx(81, 25, c.title, { size: 13, color: '#fff', weight: 800 })}
    ${c.icon ? `<g transform="translate(${81 - 20} 50)">${c.icon}</g>` : ''}
    ${c.lines.map((l, k) => tx(81, (c.icon ? 122 : 62) + k * 20, l, { size: 11, color: C.ink2 })).join('')}
  </g></g>`).join('');
}

/** Monthly/hourly bar with label and value, for widgets. */
export function bar(y, label, value, frac, color, { x = 96, w = 190, hi = false } = {}) {
  const bw = Math.max(4, Math.min(1, frac) * w);
  return `${tx(x - 8, y + 15, label, { size: 11, anchor: 'end', color: C.ink2 })}
    <rect x="${x}" y="${y}" width="${w}" height="22" rx="8" fill="#fff" stroke="#DCE2F5"/>
    <rect x="${x}" y="${y}" width="${bw}" height="22" rx="8" fill="${color}"/>
    ${tx(x + w + 6, y + 15, value, { size: 11.5, anchor: 'start', weight: 800, color: hi ? '#0B7A60' : C.ink })}`;
}

/**
 * Mini-game frame: an SVG picture, a readout line and controls.
 * draw(sv, ro, el) is called by the returned function.
 */
export function widget(el, { view = '0 0 360 210', label = 'Interactive picture', controls = '' }, draw) {
  el.innerHTML = `<div class="w"><svg viewBox="${view}" role="img" aria-label="${esc(label)}"></svg><div class="w-readout" aria-live="polite"></div>${controls}</div>`;
  const sv = liveSvg(el.querySelector('svg')), ro = el.querySelector('.w-readout');
  const paint = () => draw(sv, ro, el);
  paint();
  return paint;
}

export const good = (s) => `<span class="good">${s}</span>`;
export const bad = (s) => `<span class="bad">${s}</span>`;
export const note = (s) => `<span>${s}</span>`;
export const pills = (arr, sel, attr = 'data-v') => `<div class="w-row">${arr.map(([v, l]) => `<button class="w-pill" ${attr}="${v}" aria-pressed="${v === sel}">${l}</button>`).join('')}</div>`;
export const press = (el, sel, attr = 'data-v') => el.querySelectorAll(`[${attr}]`).forEach((b) => b.setAttribute('aria-pressed', String(b.getAttribute(attr) === String(sel))));

const TONES = [[C.sky, C.sky2, '#2448B8'], [C.coral, C.coral2, '#B5321E'], [C.mint, C.mint2, '#0B6B54'], [C.lilac, C.lilac2, '#5638C9']];

/** Sorting game. bins: [{id, name, sub}], items: [[label, binId, why]] */
export function sortGame(el, { prompt, bins, items }) {
  let i = 0, score = 0, locked = false;
  el.innerHTML = `<div class="sort"><div class="sort-msg" aria-live="polite"></div><div class="sort-item"></div>
    <div class="sort-bins">${bins.map((b, k) => `<button class="sort-bin" data-b="${b.id}" style="border-color:${TONES[k][0]};background:${TONES[k][1]};color:${TONES[k][2]}${bins.length === 3 && k === 2 ? ';grid-column:1/3' : ''}">${b.name}<small>${b.sub || ''}</small><span class="got" hidden></span></button>`).join('')}</div></div>`;
  const si = el.querySelector('.sort-item'), sm = el.querySelector('.sort-msg');
  const tally = {};
  const show = () => {
    if (i >= items.length) {
      si.innerHTML = `${score}/${items.length} ${score === items.length ? '🎉 Perfect!' : score >= items.length / 2 ? '👍 Nice!' : '💪 Have another go'}`;
      sm.innerHTML = '<button class="w-pill" data-again>↺ Play again</button>';
      return;
    }
    sm.textContent = `${prompt} (${i + 1}/${items.length})`;
    si.textContent = items[i][0];
    si.classList.remove('pop'); void si.offsetWidth; si.classList.add('pop');
    locked = false;
  };
  el.onclick = (e) => {
    if (e.target.closest('[data-again]')) {
      i = 0; score = 0; for (const k in tally) delete tally[k];
      el.querySelectorAll('.got').forEach((g) => (g.hidden = true));
      show(); return;
    }
    if (e.target.closest('[data-go]')) { i++; show(); return; }
    const b = e.target.closest('.sort-bin');
    if (!b || locked || i >= items.length) return;
    locked = true;
    const [, ans, why] = items[i];
    const ok = b.dataset.b === ans;
    if (ok) score++;
    tally[ans] = (tally[ans] || 0) + 1;
    const g = el.querySelector(`[data-b="${ans}"] .got`);
    g.hidden = false; g.textContent = `✓ ${tally[ans]}`;
    sm.textContent = ok ? '✅ Correct!' : `❌ It’s ${bins.find((x) => x.id === ans).name}.`;
    si.innerHTML = `<div class="sort-why">${why}<button class="w-pill" data-go>${i === items.length - 1 ? 'See score' : 'Next one'} →</button></div>`;
  };
  show();
  return () => { el.onclick = null; };
}
