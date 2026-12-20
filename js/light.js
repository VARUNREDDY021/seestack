// Lighting engine. Lessons draw with flat colours; this file turns them into lit,
// shaded shapes: each colour gets a shared gradient, and cards get a soft shadow.
// Gradients live once in a hidden <svg>, so every scene and game can use them.

const made = new Set();
const canDraw = typeof document !== 'undefined' && !!document.createElementNS;

function reg(id, markup) {
  if (!made.has(id)) {
    made.add(id);
    if (canDraw) {
      let defs = document.getElementById('ss-defs');
      if (!defs) {
        const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        s.setAttribute('aria-hidden', 'true');
        s.setAttribute('style', 'position:absolute;width:0;height:0;overflow:hidden');
        defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
        defs.id = 'ss-defs';
        s.appendChild(defs);
        document.body.appendChild(s);
      }
      defs.insertAdjacentHTML('beforeend', markup);
    }
  }
  return `url(#${id})`;
}

// ---------- colour maths ----------
const norm = (h) => (h.length === 4 ? '#' + [...h.slice(1)].map((c) => c + c).join('') : h).toLowerCase();
const isHex = (h) => /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(h);
function hsl(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(norm(hex).slice(i, i + 2), 16) / 255);
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  if (!d) return [0, 0, l * 100];
  const s = d / (1 - Math.abs(2 * l - 1));
  const h = mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, s * 100, l * 100];
}
const css = ([h, s, l]) => `hsl(${h.toFixed(1)} ${Math.max(0, Math.min(100, s)).toFixed(1)}% ${Math.max(0, Math.min(100, l)).toFixed(1)}%)`;
/** Shift lightness (and a little hue, the way real light does). */
export const tone = (hex, dl, dh = 0, ds = 0) => { if (!isHex(hex)) return hex; const [h, s, l] = hsl(hex); return css([(h + dh + 360) % 360, s + ds, l + dl]); };

// Shadows lean cool on most colours, but warm on reds, oranges and yellows (or they turn olive).
const lean = (hex, dl, dh = 0, ds = 0) => { if (!isHex(hex)) return hex; const [h, , l] = hsl(hex); return tone(hex, dl, h < 75 || h > 345 ? (l > 86 ? 0 : -dh * 0.9) : h > 215 && h < 300 ? dh * 0.4 : dh, ds); };

const stops = (arr) => arr.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}"${a < 1 ? ` stop-opacity="${a}"` : ''}/>`).join('');

/** Lit surface: light from the top left, richer colour below. */
export function lit(hex) {
  if (!isHex(hex)) return hex;
  const c = norm(hex), l = hsl(c)[2];
  const g = c === '#ffffff' ? [[0, '#fff'], [0.55, '#fff'], [1, '#EDF2FF']]
    : l > 86 ? [[0, lean(c, 3.5)], [0.5, c], [1, lean(c, -4.5, 6)]]
      : l < 30 ? [[0, lean(c, 11, 4)], [0.45, c], [1, lean(c, -5, 4)]]
        : [[0, lean(c, 9, -5)], [0.5, c], [1, lean(c, l < 45 ? -5 : -8, 7)]];
  return reg(`l${c.slice(1)}`, `<linearGradient id="l${c.slice(1)}" x1=".1" y1="0" x2=".4" y2="1">${stops(g)}</linearGradient>`);
}
/** Round body: dark edges, a bright band left of centre. */
export function round(hex) {
  if (!isHex(hex)) return hex;
  const c = norm(hex);
  return reg(`r${c.slice(1)}`, `<linearGradient id="r${c.slice(1)}" x1="0" x2="1" y1="0" y2="0">${stops([[0, lean(c, -7, 6)], [0.26, lean(c, 11, -5)], [0.5, c], [1, lean(c, -15, 10)]])}</linearGradient>`);
}
/** Ball: highlight at the top left. */
export function ball(hex) {
  if (!isHex(hex)) return hex;
  const c = norm(hex);
  return reg(`b${c.slice(1)}`, `<radialGradient id="b${c.slice(1)}" cx=".34" cy=".28" r=".85">${stops([[0, lean(c, 17, -6)], [0.45, c], [1, lean(c, -13, 8)]])}</radialGradient>`);
}
/** Glow: the colour fading out to nothing. */
export function glow(hex, a = 0.6) {
  if (!isHex(hex)) return 'none';
  const c = norm(hex), id = `g${c.slice(1)}${Math.round(a * 100)}`;
  return reg(id, `<radialGradient id="${id}">${stops([[0, c, a], [0.45, c, a * 0.4], [1, c, 0.001]])}</radialGradient>`);
}
/** Any other shared gradient, by name. */
export const named = (id, markup) => reg(id, markup);
export const contact = () => reg('contact', `<radialGradient id="contact">${stops([[0, '#1B1F5B', 0.3], [0.55, '#1B1F5B', 0.13], [1, '#1B1F5B', 0.001]])}</radialGradient>`);

// ---------- automatic lighting ----------
const num = (a, k) => { const m = new RegExp(`\\s${k}="(-?[\\d.]+)"`).exec(a); return m ? +m[1] : 0; };
const r1 = (n) => Math.round(n * 10) / 10;

/** Takes flat SVG markup and returns the lit version. Small details stay flat, so they stay crisp. */
export function enhance(html) {
  return html.replace(/<(rect|circle|ellipse|path)\b([^>]*)>/g, (m, tag, a) => {
    const f = /\sfill="(#[0-9a-fA-F]{6}|#[0-9a-fA-F]{3})"/.exec(a);
    if (!f || a.includes('data-flat')) return m;
    const hex = norm(f[1]), white = hex === '#ffffff';
    if (tag === 'circle') return num(a, 'r') < 7 ? m : m.replace(f[0], ` fill="${white ? lit(hex) : ball(hex)}"`);
    if (tag === 'ellipse') return num(a, 'rx') < 8 ? m : m.replace(f[0], ` fill="${lit(hex)}"`);
    if (tag === 'path') return white ? m : m.replace(f[0], ` fill="${lit(hex)}"`);
    const w = num(a, 'width'), h = num(a, 'height'), rx = num(a, 'rx');
    if (w < 12 || h < 10) return m;
    const out = m.replace(f[0], ` fill="${lit(hex)}"`);
    const solid = !/opacity|dasharray|grow-/.test(a);
    if (!solid || rx < 6 || w < 40 || !(h >= 30 || (h >= 18 && rx * 2 >= h - 2))) return out;
    // Three stacked copies read as one soft shadow, without a slow blur filter.
    const keep = a.replace(/\/\s*$/, '').replace(/\s(x|y|width|height|rx|fill|stroke|stroke-width|id)="[^"]*"/g, '');
    const x = num(a, 'x'), y = num(a, 'y'), c = white || hsl(hex)[2] > 80 ? '#33408F' : tone(hex, -24), o = white || hsl(hex)[2] > 80 ? 0.085 : 0.14;
    const sh = (i, dy, k) => `<rect${keep} x="${r1(x + i)}" y="${r1(y + dy)}" width="${r1(w - 2 * i)}" height="${r1(h)}" rx="${rx}" fill="${c}" fill-opacity="${k}"/>`;
    return sh(5, 6.5, o * 0.55) + sh(2.6, 3.8, o * 0.7) + sh(0.6, 1.6, o * 0.8) + out;
  });
}

/** Light everything that is drawn into this <svg> from now on (used by the games). */
export function liveSvg(sv) {
  if (!sv || sv.dataset.lit || typeof Element === 'undefined') return sv;
  sv.dataset.lit = '1';
  const p = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');
  Object.defineProperty(sv, 'innerHTML', { configurable: true, get() { return p.get.call(this); }, set(v) { p.set.call(this, enhance(String(v))); } });
  if (sv.firstElementChild) sv.innerHTML = p.get.call(sv);
  return sv;
}
