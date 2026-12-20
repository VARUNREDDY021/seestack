// More illustration pieces for the networking, Linux, containers, system design,
// DevOps and AI courses. Same rules as art.js: origin top-left, flat colours in,
// light.js shades them. Every piece lists its rough size.

import { C, esc, shadow } from './art.js';
import { lit, round, ball, glow, tone } from './light.js';

const MONO = 'font-family="ui-monospace, Menlo, Consolas, monospace"';
const led = (x, y, c, d = 0, r = 2) => `<g class="blink" style="--d:${d}s"><circle cx="${x}" cy="${y}" r="${r * 2.4}" fill="${glow(c, 0.65)}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/></g>`;
const shine = (x1, y, x2) => `<path d="M${x1} ${y} H${x2}" stroke="#fff" stroke-opacity=".4" stroke-width="1.2" stroke-linecap="round"/>`;

// ---------- terminal & code ----------
/**
 * Terminal window, w x h (default 220 x 120). lines: strings or [text, colour].
 * A line starting with "$ " gets a green prompt. typing: lines appear one by one.
 */
export function terminal(lines = [], { w = 220, h = 120, title = 'terminal', size = 10.5, typing = true, cursor = true, d = 0 } = {}) {
  const lh = size + 6;
  const rows = lines.map((l, i) => {
    const [s, c] = Array.isArray(l) ? l : [l, '#DCE2FF'];
    const prompt = s.startsWith('$ ');
    const body = prompt ? s.slice(2) : s;
    const ind = body.length - body.trimStart().length;
    const t = `<text x="${12 + (prompt ? size * 1.25 : 0) + ind * size * 0.6}" y="${34 + i * lh}" font-size="${size}" font-weight="600" fill="${prompt ? '#F4F6FF' : c}" ${MONO}>${esc(body.trimStart())}</text>`;
    const p = prompt ? `<text x="12" y="${34 + i * lh}" font-size="${size}" font-weight="800" fill="#5BE3B5" ${MONO}>$</text>` : '';
    return typing ? `<g class="fadein" style="--d:${(d + 0.25 + i * 0.35).toFixed(2)}s">${p}${t}</g>` : p + t;
  }).join('');
  const cy = 34 + Math.max(0, lines.length) * lh;
  return `${shadow(w * 0.9, w / 2, h + 2)}
  <rect width="${w}" height="${h}" rx="12" fill="${round('#161A36')}"/>
  <path d="M0 12 a12 12 0 0 1 12 -12 h${w - 24} a12 12 0 0 1 12 12 v8 h-${w}z" fill="${lit('#2B3160')}"/>
  ${shine(12, 1.2, w - 12)}
  <circle cx="13" cy="10.5" r="3.6" fill="#FF6F59"/><circle cx="25" cy="10.5" r="3.6" fill="#FFC23D"/><circle cx="37" cy="10.5" r="3.6" fill="#1FBF9A"/>
  <text x="${w / 2}" y="14.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#A9B2E6" ${MONO}>${esc(title)}</text>
  ${rows}
  ${cursor && cy < h - 6 ? `<rect x="12" y="${cy - size + 1}" width="${size * 0.62}" height="${size + 1}" rx="1" fill="#5BE3B5" class="blink" data-flat=""/>` : ''}`;
}

/** Document page with folded corner, ~40 x 50. lines: number of text lines. */
export function doc({ color = '#FFFFFF', lines = 4, accent = C.sky, label = '' } = {}) {
  let l = '';
  for (let i = 0; i < lines; i++) l += `<rect x="8" y="${18 + i * 7}" width="${i === lines - 1 ? 14 : 24}" height="3" rx="1.5" fill="${i === 0 ? accent : '#C6CDEA'}"/>`;
  return `${shadow(44, 20, 51)}<path d="M0 4 a4 4 0 0 1 4 -4 h22 l14 14 v32 a4 4 0 0 1 -4 4 h-32 a4 4 0 0 1 -4 -4z" fill="${lit(color)}" stroke="#CDD5F2" stroke-width="1.2"/>
  <path d="M26 0 v10 a4 4 0 0 0 4 4 h10" fill="${tone(color === '#FFFFFF' ? '#E4E9FB' : color, -6)}" stroke="#CDD5F2" stroke-width="1.2"/>${l}
  ${label ? `<rect x="-4" y="30" width="${label.length * 6 + 10}" height="13" rx="4" fill="${accent}"/><text x="${1 + label.length * 3 + 0}" y="39.5" text-anchor="middle" font-size="8" font-weight="800" fill="#fff" ${MONO} transform="translate(0 0)">${esc(label)}</text>` : ''}`;
}

/** Folder, ~48 x 38. */
export function folder({ color = C.sun, label = '' } = {}) {
  return `${shadow(50, 24, 39)}<path d="M0 6 a4 4 0 0 1 4 -4 h13 l5 5 h22 a4 4 0 0 1 4 4 v4 h-48z" fill="${lit(tone(color, -10))}"/>
  <rect y="11" width="48" height="27" rx="4" fill="${round(color)}"/>${shine(5, 12.4, 43)}
  ${label ? `<text x="24" y="29" text-anchor="middle" font-size="9" font-weight="800" fill="#5A3E00" ${MONO}>${esc(label)}</text>` : ''}`;
}

// ---------- networking ----------
/** Home/office router with antennas, ~64 x 40. */
export function router({ color = C.sky } = {}) {
  return `${shadow(70, 32, 41)}
  <path d="M12 16 L6 0" stroke="${C.ink2}" stroke-width="3" stroke-linecap="round"/><path d="M52 16 L58 0" stroke="${C.ink2}" stroke-width="3" stroke-linecap="round"/>
  <circle cx="6" cy="0" r="2.6" fill="${ball(C.ink2)}"/><circle cx="58" cy="0" r="2.6" fill="${ball(C.ink2)}"/>
  <rect y="14" width="64" height="26" rx="9" fill="${round(color)}"/>${shine(9, 15.4, 55)}
  <rect x="7" y="27" width="50" height="6" rx="3" fill="#0E1640" opacity=".28"/>
  ${[0, 1, 2, 3].map((i) => led(12 + i * 9, 30, [C.mint, C.mint, C.sun, C.mint][i], i * 0.31, 1.6)).join('')}`;
}

/** Network switch (many ports), ~90 x 26. */
export function switchBox({ color = C.steel, ports = 8 } = {}) {
  let p = '';
  for (let i = 0; i < ports; i++) p += `<rect x="${8 + i * 9.6}" y="9" width="7" height="6" rx="1.2" fill="#0C1033"/>${led(11.5 + i * 9.6, 19.5, i % 3 ? C.mint : C.sun, (i * 0.27) % 1, 1.1)}`;
  return `${shadow(94, 45, 27)}<rect width="90" height="26" rx="6" fill="${round(color)}"/>${shine(6, 1.2, 84)}${p}`;
}

/** Data packet: a little parcel with a header strip, ~30 x 22. label shows on the strip. */
export function packet({ color = C.sky, label = '' } = {}) {
  return `${shadow(32, 15, 23)}<rect width="30" height="22" rx="4" fill="${round(color)}"/><rect width="30" height="7" rx="3" fill="${lit(tone(color, -14))}"/>
  <path d="M15 7 V22" stroke="#fff" stroke-opacity=".5" stroke-width="1.6"/>${shine(4, 1.1, 26)}
  ${label ? `<text x="15" y="18" text-anchor="middle" font-size="7.5" font-weight="800" fill="#fff" font-family="DM Sans, sans-serif">${esc(label)}</text>` : ''}`;
}

/** Envelope (a message), ~36 x 24. */
export function envelope({ color = '#FFFFFF', seal = C.coral } = {}) {
  return `${shadow(38, 18, 25)}<rect width="36" height="24" rx="3.5" fill="${lit(color)}" stroke="#CBD3F1" stroke-width="1.2"/>
  <path d="M1.5 2.5 L18 14 L34.5 2.5" fill="none" stroke="#B8C2EA" stroke-width="1.6" stroke-linejoin="round"/><circle cx="18" cy="14" r="3.6" fill="${ball(seal)}"/>`;
}

/** Wi-Fi waves, ~36 x 28. The arcs pulse outward. */
export function wifi(color = C.sky) {
  return [0, 1, 2].map((i) => `<path d="M${18 - 6 - i * 6} ${22 - 4 - i * 4.5} a${6 + i * 6} ${6 + i * 6} 0 0 1 ${12 + i * 12} 0" fill="none" stroke="${color}" stroke-width="3.4" stroke-linecap="round" class="blink" style="--d:${(i * 0.25).toFixed(2)}s"/>`).join('')
    + `<circle cx="18" cy="24" r="3.4" fill="${ball(color)}"/>`;
}

/** Firewall: a brick wall with a flame-free glow, ~70 x 46. */
export function firewall({ color = C.coral } = {}) {
  let b = '';
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
    const off = r % 2 ? -8 : 0, x = c * 17 + off + 1, w = 16;
    if (x + w < 2 || x > 69) continue;
    const x0 = Math.max(1, x), x1 = Math.min(69, x + w);
    b += `<rect x="${x0}" y="${2 + r * 11}" width="${x1 - x0 - 1}" height="10" rx="2" fill="${lit(r % 2 ? tone(color, -6) : color)}"/>`;
  }
  return `${shadow(76, 35, 47)}<rect width="70" height="46" rx="5" fill="${tone(color, -22)}"/>${b}`;
}

/** Cell/radio tower, ~40 x 70. */
export function tower(color = C.ink2) {
  return `${shadow(30, 20, 71)}<path d="M20 12 L6 70 M20 12 L34 70 M10 52 H30 M13 38 H27 M16 24 H24 M10 52 L27 38 M30 52 L13 38" stroke="${color}" stroke-width="2.6" stroke-linecap="round" fill="none"/>
  <circle cx="20" cy="10" r="4.5" fill="${ball(C.coral)}"/>${[1, 2].map((i) => `<path d="M${20 - 8 * i} ${10 - 6 * i} a${10 * i} ${10 * i} 0 0 0 0 ${12 * i} M${20 + 8 * i} ${10 - 6 * i} a${10 * i} ${10 * i} 0 0 1 0 ${12 * i}" fill="none" stroke="${C.coral}" stroke-width="2.2" stroke-linecap="round" class="blink" style="--d:${i * 0.3}s"/>`).join('')}`;
}

/** Plug-in port / socket with a number, ~26 x 30. Used for "ports" lessons. */
export function port(num = 443, { color = C.sky, open = true } = {}) {
  return `${shadow(30, 13, 31)}<rect width="26" height="30" rx="6" fill="${round(open ? color : C.muted)}"/><rect x="5" y="5" width="16" height="12" rx="2.5" fill="#0E1640" opacity=".55"/>
  ${open ? `<rect x="8" y="8" width="10" height="6" rx="1.5" fill="${glow(C.mint, 0.9)}"/>` : ''}<text x="13" y="26" text-anchor="middle" font-size="7.5" font-weight="800" fill="#fff" font-family="DM Sans, sans-serif">${esc(String(num))}</text>`;
}

// ---------- containers ----------
/** Shipping-style container, w x 34 (default 64). */
export function container({ color = C.sky, label = '', w = 64 } = {}) {
  let ribs = '';
  for (let x = 8; x < w - 4; x += 7) ribs += `<path d="M${x} 6 V28" stroke="${tone(color, -18)}" stroke-opacity=".55" stroke-width="2" stroke-linecap="round"/>`;
  return `${shadow(w + 6, w / 2, 35)}<rect width="${w}" height="34" rx="4" fill="${round(color)}"/>
  <rect x="0" y="0" width="${w}" height="4" rx="2" fill="${lit(tone(color, -12))}"/><rect x="0" y="30" width="${w}" height="4" rx="2" fill="${tone(color, -16)}"/>${ribs}
  ${label ? `<rect x="${w / 2 - (label.length * 3.45 + 6)}" y="10.5" width="${label.length * 6.9 + 12}" height="14" rx="4" fill="#fff" opacity=".93"/><text x="${w / 2}" y="21" text-anchor="middle" font-size="9.5" font-weight="800" fill="${tone(color, -30)}" font-family="DM Sans, sans-serif">${esc(label)}</text>` : ''}`;
}

/** Pod: a rounded capsule around 1–3 small containers, ~ (n*44+16) x 58. */
export function pod({ n = 1, colors = [C.sky, C.mint, C.coral], label = 'pod' } = {}) {
  const w = n * 44 + 16;
  return `${shadow(w + 4, w / 2, 59)}<rect width="${w}" height="58" rx="22" fill="${lit('#F2F5FF')}" stroke="${C.lilac}" stroke-width="2" stroke-dasharray="5 4"/>
  ${[...Array(n)].map((_, i) => `<g transform="translate(${10 + i * 44} 16) scale(.62)">${container({ color: colors[i % colors.length], w: 64 })}</g>`).join('')}
  <text x="${w / 2}" y="12.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="${C.lilac}" font-family="DM Sans, sans-serif">${esc(label)}</text>`;
}

/** A ship's helm (generic "orchestrator" symbol), ~44 x 44, slowly turning. */
export function helm(color = C.sky) {
  const spokes = [...Array(8)].map((_, i) => { const a = (i * Math.PI) / 4; return `<path d="M${22 + Math.cos(a) * 6} ${22 + Math.sin(a) * 6} L${22 + Math.cos(a) * 21} ${22 + Math.sin(a) * 21}" stroke="${tone(color, -12)}" stroke-width="3.4" stroke-linecap="round"/><circle cx="${22 + Math.cos(a) * 21}" cy="${22 + Math.sin(a) * 21}" r="2.8" fill="${ball(color)}"/>`; }).join('');
  return `<g class="spin-slow">${spokes}<circle cx="22" cy="22" r="14" fill="none" stroke="${color}" stroke-width="4.2"/><circle cx="22" cy="22" r="6" fill="${ball(color)}"/></g>`;
}

/** Ship hull (a cluster node carrying containers), ~120 x 50. */
export function ship({ color = C.steel2, cargo = [C.sky, C.coral, C.mint] } = {}) {
  return `${shadow(128, 60, 50)}${cargo.map((c, i) => `<g transform="translate(${16 + i * 30} 0) scale(.42)">${container({ color: c, w: 64 })}</g>`).join('')}
  <path d="M0 16 H120 L108 46 a6 6 0 0 1 -5 3 H17 a6 6 0 0 1 -5 -3z" fill="${round(color)}"/>${shine(4, 17.4, 116)}
  ${[0, 1, 2, 3].map((i) => `<circle cx="${30 + i * 20}" cy="30" r="3.2" fill="#E9EEFF" opacity=".85"/>`).join('')}`;
}

// ---------- DevOps ----------
/** Git history: commits as dots on lanes. spec: [{lane, label, color}] laid left to right. Returns ~ (n*38) x (lanes*30). */
export function gitGraph(commits, { gap = 38, lane = 30, colors = [C.sky, C.mint, C.coral, C.lilac], d = 0 } = {}) {
  let lines = '', dots = '';
  const pos = commits.map((c, i) => [14 + i * gap, 14 + (c.lane || 0) * lane]);
  commits.forEach((c, i) => {
    const [x, y] = pos[i];
    const from = c.from != null ? c.from : (() => { for (let j = i - 1; j >= 0; j--) if ((commits[j].lane || 0) === (c.lane || 0)) return j; return i > 0 ? i - 1 : null; })();
    if (from != null) { const [px, py] = pos[from]; lines += `<path d="M${px} ${py} C${px + gap * 0.6} ${py}, ${x - gap * 0.6} ${y}, ${x} ${y}" fill="none" stroke="${colors[(c.lane || 0) % colors.length]}" stroke-width="3.4" stroke-linecap="round" class="draw" style="--len:120;--d:${(d + i * 0.18).toFixed(2)}s"/>`; }
    if (c.merge != null) { const [mx, my] = pos[c.merge]; lines += `<path d="M${mx} ${my} C${mx + gap * 0.6} ${my}, ${x - gap * 0.6} ${y}, ${x} ${y}" fill="none" stroke="${colors[(commits[c.merge].lane || 0) % colors.length]}" stroke-width="3.4" stroke-linecap="round" class="draw" style="--len:160;--d:${(d + i * 0.18).toFixed(2)}s"/>`; }
    const col = c.color || colors[(c.lane || 0) % colors.length];
    dots += `<g class="pop" style="--d:${(d + 0.1 + i * 0.18).toFixed(2)}s"><circle cx="${x}" cy="${y}" r="8.5" fill="${ball(col)}" stroke="#fff" stroke-width="2.4"/>${c.label ? `<text x="${x}" y="${y + 23}" text-anchor="middle" font-size="9" font-weight="700" fill="${C.ink2}" font-family="DM Sans, sans-serif">${esc(c.label)}</text>` : ''}</g>`;
  });
  return lines + dots;
}

/** Pipeline stages as connected chips. stages: [{label, state:'ok'|'run'|'fail'|'wait'}]. width w (default 330). */
export function pipeline(stages, { w = 330, y = 0, d = 0 } = {}) {
  const n = stages.length, sw = (w - (n - 1) * 10) / n;
  const col = { ok: C.mint, run: C.sky, fail: C.coral, wait: '#B7BEDF' };
  return stages.map((s, i) => {
    const x = i * (sw + 10), c = col[s.state || 'wait'];
    const icon = s.state === 'ok' ? `<path d="M${x + 12} ${y + 19} l4 4 l7 -8" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
      : s.state === 'fail' ? `<path d="M${x + 12} ${y + 14} l8 8 M${x + 20} ${y + 14} l-8 8" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>`
      : s.state === 'run' ? `<circle cx="${x + 16}" cy="${y + 18}" r="5.5" fill="none" stroke="#fff" stroke-width="2.4" stroke-dasharray="20 10" class="spin"/>` : `<circle cx="${x + 16}" cy="${y + 18}" r="4" fill="#fff" opacity=".8"/>`;
    return `<g class="pop" style="--d:${(d + i * 0.2).toFixed(2)}s">${i ? `<path d="M${x - 10} ${y + 18} h10" stroke="#B7BEDF" stroke-width="2.4"/>` : ''}<rect x="${x}" y="${y}" width="${sw}" height="36" rx="12" fill="${round(c)}"/>${icon}
      <text x="${x + 28}" y="${y + 22}" font-size="${sw < 70 ? 9 : 10.5}" font-weight="800" fill="#fff" font-family="DM Sans, sans-serif">${esc(s.label)}</text></g>`;
  }).join('');
}

/** Gauge dial 0..1, ~70 x 44. */
export function gauge(value = 0.5, { color = null, label = '' } = {}) {
  const a = Math.PI * (1 - Math.max(0, Math.min(1, value)));
  const c = color || (value > 0.85 ? C.coral : value > 0.6 ? C.sun : C.mint);
  const x = 35 + Math.cos(a) * 24, y = 38 - Math.sin(a) * 24;
  const large = 0, ex = 35 + Math.cos(a) * 30, ey = 38 - Math.sin(a) * 30;
  return `<path d="M5 38 a30 30 0 0 1 60 0" fill="none" stroke="#DDE3F7" stroke-width="7" stroke-linecap="round"/>
  <path d="M5 38 A30 30 0 ${large} 1 ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/>
  <path d="M35 38 L${x.toFixed(1)} ${y.toFixed(1)}" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/><circle cx="35" cy="38" r="4.5" fill="${ball(C.ink)}"/>
  ${label ? `<text x="35" y="54" text-anchor="middle" font-size="9.5" font-weight="800" fill="${C.ink2}" font-family="DM Sans, sans-serif">${esc(label)}</text>` : ''}`;
}

/** Pager / alarm bell, ~30 x 32. ringing wiggles it. */
export function bell({ color = C.sun, ringing = true } = {}) {
  return `<g ${ringing ? 'class="wiggle"' : ''}><path d="M15 2 c-7 0 -11 5 -11 12 v7 l-3 5 h28 l-3 -5 v-7 c0 -7 -4 -12 -11 -12z" fill="${round(color)}"/><circle cx="15" cy="29" r="3.4" fill="${ball(tone(color, -18))}"/></g>
  ${ringing ? `<path d="M-3 8 a10 10 0 0 0 0 12 M33 8 a10 10 0 0 1 0 12" stroke="${color}" stroke-width="2.2" fill="none" stroke-linecap="round" class="blink"/>` : ''}`;
}

// ---------- AI ----------
/** Friendly robot, ~48 x 60. mood: 'happy' | 'think' | 'oops'. */
export function robot({ color = C.lilac, mood = 'happy' } = {}) {
  const eyes = mood === 'oops' ? `<path d="M15 25 l5 5 M20 25 l-5 5 M28 25 l5 5 M33 25 l-5 5" stroke="#5BE3B5" stroke-width="2.2" stroke-linecap="round"/>`
    : `<g class="eyes"><circle cx="17.5" cy="27" r="3.2" fill="#5BE3B5"/><circle cx="30.5" cy="27" r="3.2" fill="#5BE3B5"/></g>`;
  const mouth = mood === 'think' ? `<path d="M19 35 h10" stroke="#5BE3B5" stroke-width="2" stroke-linecap="round"/>` : mood === 'oops' ? `<path d="M19 37 q5 -4 10 0" stroke="#5BE3B5" stroke-width="2" fill="none" stroke-linecap="round"/>` : `<path d="M19 34 q5 4 10 0" stroke="#5BE3B5" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  return `${shadow(46, 24, 61)}
  <path d="M24 6 V12" stroke="${C.ink2}" stroke-width="2.4"/><circle cx="24" cy="5" r="3.6" fill="${ball(C.sun)}" class="throb"/>
  <rect x="4" y="12" width="40" height="30" rx="11" fill="${round(color)}"/>${shine(10, 13.4, 38)}
  <rect x="9" y="18" width="30" height="21" rx="7" fill="#161A36"/>${eyes}${mouth}
  <rect x="1" y="22" width="4" height="10" rx="2" fill="${lit(tone(color, -15))}"/><rect x="43" y="22" width="4" height="10" rx="2" fill="${lit(tone(color, -15))}"/>
  <rect x="12" y="44" width="24" height="16" rx="6" fill="${round(tone(color, -8))}"/><circle cx="24" cy="52" r="3" fill="${glow(C.mint, 0.9)}" class="throb"/>`;
}

/**
 * Neural network: layers = [3,4,2]. w x h box. Signals travel along the links.
 * colors per layer optional. pulse: animate signals.
 */
export function neuralNet(layers = [3, 4, 2], { w = 200, h = 140, pulse = true, colors = [C.sky, C.lilac, C.mint, C.coral], d = 0 } = {}) {
  const xs = layers.map((_, i) => 12 + (i * (w - 24)) / (layers.length - 1));
  const ys = layers.map((n) => [...Array(n)].map((_, j) => h / 2 + (j - (n - 1) / 2) * Math.min(34, (h - 24) / Math.max(1, n - 1))));
  let links = '', nodes = '';
  for (let i = 0; i < layers.length - 1; i++) for (const y1 of ys[i]) for (const y2 of ys[i + 1]) {
    links += `<path d="M${xs[i]} ${y1.toFixed(1)} L${xs[i + 1]} ${y2.toFixed(1)}" stroke="#AEB9E8" stroke-opacity=".7" stroke-width="1.3"/>`;
    if (pulse && (Math.round(y1 + y2) % 3 === 0)) links += `<circle r="2.6" fill="${colors[(i + 1) % colors.length]}" opacity="0"><animateMotion dur="1.6s" begin="${(d + i * 0.5 + (y1 % 7) / 10).toFixed(2)}s" repeatCount="indefinite" path="M${xs[i]} ${y1.toFixed(1)} L${xs[i + 1]} ${y2.toFixed(1)}"/><set attributeName="opacity" to="1" begin="${(d + i * 0.5 + (y1 % 7) / 10).toFixed(2)}s"/></circle>`;
  }
  layers.forEach((_, i) => ys[i].forEach((y, j) => { nodes += `<g class="pop" style="--d:${(d + i * 0.15 + j * 0.05).toFixed(2)}s"><circle cx="${xs[i]}" cy="${y.toFixed(1)}" r="13" fill="${glow(colors[i % colors.length], 0.4)}"/><circle cx="${xs[i]}" cy="${y.toFixed(1)}" r="8.5" fill="${ball(colors[i % colors.length])}" stroke="#fff" stroke-width="2"/></g>`; }));
  return links + nodes;
}

/** Text token chip, used for tokens and words. */
export function token(x, y, text, { color = C.sky, d = 0, size = 11 } = {}) {
  const w = Math.max(24, Math.round(text.length * size * 0.62 + 14));
  return `<g transform="translate(${x} ${y})"><g class="pop" style="--d:${d}s"><rect width="${w}" height="${size + 12}" rx="7" fill="${lit(tone(color, 38))}" stroke="${color}" stroke-width="1.6"/><text x="${w / 2}" y="${size + 4.5}" text-anchor="middle" font-size="${size}" font-weight="700" fill="${tone(color, -28)}" ${MONO}>${esc(text)}</text></g></g>`;
}
/** Width a token() will take, to lay tokens in a row. */
export const tokenW = (text, size = 11) => Math.max(24, Math.round(text.length * size * 0.62 + 14));

/** Dots on axes (a scatter plot). pts: [[x0..1, y0..1, colour?]]. Box w x h. */
export function scatter(pts, { w = 160, h = 120, color = C.sky, d = 0, axes = true } = {}) {
  return `${axes ? `<path d="M0 0 V${h} H${w}" stroke="${C.ink2}" stroke-width="2" fill="none" stroke-linecap="round"/>` : ''}
  ${pts.map(([px, py, c], i) => `<circle cx="${(px * (w - 10) + 6).toFixed(1)}" cy="${(h - py * (h - 10) - 6).toFixed(1)}" r="5" fill="${ball(c || color)}" stroke="#fff" stroke-width="1.4" class="pop" style="--d:${(d + i * 0.05).toFixed(2)}s"/>`).join('')}`;
}

// ---------- system design ----------
/** Stack of horizontal bars (a queue or log), n slots filled k. ~ (n*22) x 30, items slide in. */
export function queue({ n = 6, k = 4, color = C.lilac } = {}) {
  return `<rect x="-4" y="-4" width="${n * 22 + 6}" height="38" rx="10" fill="${lit('#EEF1FF')}" stroke="#CBD3F1" stroke-width="1.4"/>
  ${[...Array(n)].map((_, i) => i < k ? `<g class="rise" style="--d:${(i * 0.12).toFixed(2)}s"><rect x="${i * 22}" y="0" width="18" height="30" rx="5" fill="${round(color)}"/></g>` : `<rect x="${i * 22}" y="0" width="18" height="30" rx="5" fill="none" stroke="#C3CAEA" stroke-width="1.4" stroke-dasharray="3 3"/>`).join('')}`;
}

/** Hourglass-free stopwatch for latency, ~32 x 36. */
export function stopwatch(color = C.coral) {
  return `${shadow(30, 16, 37)}<rect x="12" y="0" width="8" height="5" rx="2" fill="${lit(C.ink2)}"/><circle cx="16" cy="20" r="15" fill="${lit('#FFFFFF')}" stroke="${color}" stroke-width="3"/>
  <path d="M16 20 V10" stroke="${C.ink}" stroke-width="2.4" stroke-linecap="round" class="spin" style="transform-origin:50% 100%"/><circle cx="16" cy="20" r="2.4" fill="${ball(C.ink)}"/>`;
}

/** Shield with a tick, ~34 x 40. */
export function shield(color = C.mint) {
  return `${shadow(34, 17, 41)}<path d="M17 0 L34 6 V18 C34 30 26 37 17 40 C8 37 0 30 0 18 V6z" fill="${round(color)}"/><path d="M17 3 L31 8 V18" stroke="#fff" stroke-opacity=".4" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="M10 20 l5 5 l9 -10" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
}

/** Key, ~40 x 18. */
export function key(color = C.sun) {
  return `<circle cx="9" cy="9" r="8.5" fill="${ball(color)}"/><circle cx="7" cy="9" r="3" fill="#fff" opacity=".85"/><path d="M16 7 H40 V11 H36 V15 H32 V11 H16z" fill="${lit(color)}"/>`;
}

/** Penguin-free "kernel" core: glowing chip with rings, ~60 x 60. */
export function core(color = C.lilac) {
  return `<circle cx="30" cy="30" r="29" fill="${glow(color, 0.4)}" class="throb"/><circle cx="30" cy="30" r="22" fill="none" stroke="${color}" stroke-width="2" stroke-dasharray="4 5" class="spin-slow"/>
  <rect x="16" y="16" width="28" height="28" rx="8" fill="${round(color)}"/>${[0, 1, 2].map((i) => `<path d="M${22 + i * 8} 12 v4 M${22 + i * 8} 44 v4 M12 ${22 + i * 8} h4 M44 ${22 + i * 8} h4" stroke="${tone(color, -15)}" stroke-width="2.4" stroke-linecap="round"/>`).join('')}<rect x="23" y="23" width="14" height="14" rx="4" fill="#fff" opacity=".85"/>`;
}

/** Big friendly number/stat card, centre-anchored text pill. */
export function stat(x, y, value, label, { color = C.sky, d = 0, w = 100 } = {}) {
  return `<g transform="translate(${x} ${y})"><g class="rise" style="--d:${d}s"><rect width="${w}" height="62" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><rect width="${w}" height="6" rx="3" fill="${color}"/>
  <text x="${w / 2}" y="34" text-anchor="middle" font-size="20" font-weight="800" fill="${tone(color, -20)}" font-family="Bricolage Grotesque, sans-serif">${esc(value)}</text>
  <text x="${w / 2}" y="52" text-anchor="middle" font-size="9.5" font-weight="700" fill="${C.muted}" font-family="DM Sans, sans-serif">${esc(label)}</text></g></g>`;
}
