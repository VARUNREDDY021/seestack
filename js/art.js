// SeeStack illustration kit — every scene is built from these pieces so the
// whole course shares one visual language. Scene space: 360 x 260.

import { lit, round, ball, glow, tone, named, contact, enhance } from './light.js';
import { globeLand, stripLand, mapLand } from './geo.js';

export const C = {
  ink: '#1B1F3B', ink2: '#3A3F63', muted: '#73779A', line: '#E2E5F6', white: '#FFFFFF',
  sky: '#4D7CFE', sky2: '#E4ECFF', sun: '#FFC23D', sun2: '#FFF1C9', coral: '#FF6F59', coral2: '#FFE3DD',
  mint: '#1FBF9A', mint2: '#D8F6EE', lilac: '#8B6CFF', lilac2: '#ECE6FF', pink: '#FF7BAC',
  steel: '#2B3160', steel2: '#3D4580', steel3: '#565F9E',
};

let uid = 0;
const id = (p) => `${p}${++uid}`;

/** Wrap a scene. */
export function svg(inner, { bg = true, label = 'Illustration' } = {}) {
  return `<svg viewBox="0 0 360 260" role="img" aria-label="${esc(label)}" xmlns="http://www.w3.org/2000/svg">
  ${bg ? backdrop(label) : ''}${enhance(inner)}</svg>`;
}

const spark = (x, y, s, d, c) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -5 Q.7 -.7 5 0 Q.7 .7 0 5 Q-.7 .7 -5 0 Q-.7 -.7 0 -5z" fill="${c}" data-flat="" class="twinkle" style="--d:${d}s"/>`;

/** Quiet sparkles and drifting light. The label picks the layout, so each scene differs but never changes. */
function backdrop(label) {
  let n = 7; for (const ch of label) n = (n * 31 + ch.charCodeAt(0)) >>> 0;
  const rnd = () => { n = (n * 1664525 + 1013904223) >>> 0; return n / 4294967296; };
  const cols = ['#FFFFFF', '#FFD98A', '#A9BEFF', '#CDBDFF'];
  let o = '';
  for (let i = 0; i < 9; i++) o += spark(Math.round(12 + rnd() * 336), Math.round(8 + rnd() * 130), (0.45 + rnd() * 0.6).toFixed(2), (rnd() * 4).toFixed(1), cols[i % 4]);
  for (let i = 0; i < 4; i++) o += `<circle cx="${Math.round(20 + rnd() * 320)}" cy="${Math.round(60 + rnd() * 150)}" r="${(1.4 + rnd() * 1.8).toFixed(1)}" fill="#fff" opacity=".8" class="drift" style="--d:-${(rnd() * 9).toFixed(1)}s"/>`;
  return `<g aria-hidden="true">${o}</g>`;
}

export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/** Position a piece. anim: 'pop' | 'rise' | 'fadein' | 'float' ... */
export function at(x, y, inner, { s = 1, anim = 'pop', d = 0, extra = '' } = {}) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><g class="${anim}" style="--d:${d}s" ${extra}>${inner}</g></g>`;
}

export const shadow = (w = 40, cx = 0, cy = 0) =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${w * 0.58}" ry="${w / 7}" fill="${contact()}"/>`;

/** Glowing status light. */
const led = (x, y, c, d = 0, r = 2.2, off = false) => off ? `<circle cx="${x}" cy="${y}" r="${r}" fill="#7D84B5"/>`
  : `<g class="blink" style="--d:${d}s"><circle cx="${x}" cy="${y}" r="${r * 2.5}" fill="${glow(c, 0.7)}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x - r * 0.25}" cy="${y - r * 0.3}" r="${r * 0.4}" fill="#fff" opacity=".85"/></g>`;
const glass = () => named('glass', '<linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".42" stop-color="#fff" stop-opacity=".12"/><stop offset=".43" stop-color="#fff" stop-opacity="0"/></linearGradient>');
const screenFill = (c) => (c === C.sky2 ? named('screen', '<linearGradient id="screen" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#F4F8FF"/><stop offset=".5" stop-color="#CFDDFF"/><stop offset="1" stop-color="#A9BFFF"/></linearGradient>') : lit(c));
const puff = () => named('puff', '<linearGradient id="puff" x1=".3" y1="0" x2=".45" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="#CBD9FF"/></linearGradient>');

// ---------- machines ----------
/** Server tower, ~44 x 62, origin top-left. */
export function server({ color = C.steel, led: lc = C.mint, off = false, label = '' } = {}) {
  return `${shadow(52, 23, 63)}
  <rect width="44" height="62" rx="8" fill="${round(color)}"/>
  <path d="M8 .9 H36 a7 7 0 0 1 7 7" stroke="#fff" stroke-opacity=".35" stroke-width="1.3" fill="none" stroke-linecap="round"/>
  ${[6, 21, 36].map((y, i) => `<rect x="5" y="${y}" width="34" height="11.5" rx="3" fill="${off ? '#4A507C' : lit(C.steel2)}"/><path d="M7.5 ${y + 0.8} h29" stroke="#fff" stroke-opacity=".2" stroke-width=".9" stroke-linecap="round"/>
  ${led(11, y + 5.7, lc, i * 0.3, 2.2, off)}<rect x="17" y="${y + 4.6}" width="17" height="2.2" rx="1.1" fill="#171C40" opacity=".55"/>${off ? '' : `<rect x="17" y="${y + 4.6}" width="17" height="2.2" rx="1.1" fill="#9FB2FF" class="act" style="--d:-${i * 0.7}s"/>`}`).join('')}
  <rect x="14" y="52.5" width="16" height="3" rx="1.5" fill="${C.steel3}"/>
  ${label ? `<text x="22" y="80" text-anchor="middle" class="svgtxt" font-size="10">${esc(label)}</text>` : ''}`;
}

/** Rack of servers, ~64 x 100. */
export function rack({ units = 5, led: lc = C.mint } = {}) {
  let u = '';
  for (let i = 0; i < units; i++) {
    const y = 8 + i * 17;
    u += `<rect x="6" y="${y}" width="52" height="13" rx="3" fill="${lit(C.steel2)}"/><path d="M9 ${y + 0.8} h46" stroke="#fff" stroke-opacity=".18" stroke-width=".9" stroke-linecap="round"/>
      ${led(13, y + 6.5, lc, (i * 0.37) % 1, 2)}${led(20, y + 6.5, C.sky, (i * 0.53) % 1, 2)}
      <rect x="27" y="${y + 5}" width="25" height="3" rx="1.5" fill="#171C40" opacity=".55"/><rect x="27" y="${y + 5}" width="25" height="3" rx="1.5" fill="#9FB2FF" class="act" style="--d:-${(i * 0.6).toFixed(1)}s"/>`;
  }
  const h = 12 + units * 17;
  return `${shadow(74, 33, h + 1)}<rect width="64" height="${h}" rx="8" fill="${round(C.steel)}"/><path d="M8 .9 H56 a7 7 0 0 1 7 7" stroke="#fff" stroke-opacity=".35" stroke-width="1.3" fill="none" stroke-linecap="round"/>${u}`;
}

/** Laptop, ~76 x 50. */
export function laptop({ screen = C.sky2, content = '' } = {}) {
  return `${shadow(86, 38, 50)}
  <rect x="8" y="0" width="60" height="42" rx="5" fill="${lit(C.ink)}"/>
  <rect x="11.5" y="3.5" width="53" height="33" rx="2.5" fill="${screenFill(screen)}"/>
  ${content}
  <path d="M11.5 6 a2.5 2.5 0 0 1 2.5 -2.5 H48 L26 36.5 H14 a2.5 2.5 0 0 1 -2.5 -2.5z" fill="${glass()}" opacity=".55"/>
  <path d="M0 42 h76 l-3.5 6 a2.5 2.5 0 0 1 -2 1 h-65 a2.5 2.5 0 0 1 -2 -1z" fill="${lit('#C7CCE6')}"/><path d="M1.5 42.7 h73" stroke="#fff" stroke-width="1.3" opacity=".8"/><rect x="30" y="42" width="16" height="2.2" rx="1.1" fill="#9AA1C8"/>`;
}

/** Phone, ~32 x 58. */
export function phone({ screen = C.sky2, content = '' } = {}) {
  return `${shadow(40, 16, 58)}
  <rect width="32" height="58" rx="7.5" fill="${round('#2A2F55')}"/><rect x="1.2" y="1.2" width="29.6" height="55.6" rx="6.5" fill="${C.ink}" data-flat=""/>
  <rect x="3" y="3.5" width="26" height="51" rx="5" fill="${screenFill(screen)}"/>${content}
  <path d="M3 9 a5.5 5.5 0 0 1 5.5 -5.5 H24 L5 47 H3z" fill="${glass()}" opacity=".5"/>
  <rect x="11.5" y="5.3" width="9" height="2.6" rx="1.3" fill="${C.ink}" opacity=".85"/>`;
}

// Hair: 0 short, 1 long, 2 bun. Each shirt colour always gets the same style.
const HAIR = { [C.coral]: 1, [C.pink]: 1, [C.lilac]: 2, [C.sun]: 2 };

/** Person avatar, ~30 x 52. */
export function person({ color = C.coral, skin = '#F3C9A8', hair = '#2C2440' } = {}) {
  const k = HAIR[color] ?? 0, hf = lit(hair);
  return `${shadow(34, 15, 52)}
  ${k === 1 ? `<path d="M3.6 14 C2.6 3 10 1.8 15 2 C20 1.8 27.4 3 26.4 14 C27.2 20 27.4 26 25.5 29.5 H4.5 C2.6 26 2.8 20 3.6 14z" fill="${hf}"/>` : k === 2 ? `<circle cx="15" cy="2.2" r="4.6" fill="${ball(hair)}"/>` : ''}
  <path d="M11.3 21 h7.4 v10 h-7.4z" fill="${tone(skin, -9, -4)}"/>
  <path d="M1 52 V42.5 C1 33 7 29.2 11 28.4 C12.5 31.3 17.5 31.3 19 28.4 C23 29.2 29 33 29 42.5 V52z" fill="${round(color)}"/>
  <path d="M6.8 52 V44.5 M23.2 52 V44.5" stroke="${tone(color, -20, 8)}" stroke-opacity=".45" stroke-width="1.2" stroke-linecap="round"/><path d="M11 28.6 C12.5 32.6 17.5 32.6 19 28.6" stroke="#fff" stroke-opacity=".65" stroke-width="1.3" fill="none" stroke-linecap="round"/>
  ${k === 1 ? '' : `<circle cx="5.5" cy="16" r="2" fill="${tone(skin, -5, -4)}"/><circle cx="24.5" cy="16" r="2" fill="${tone(skin, -5, -4)}"/>`}
  <ellipse cx="15" cy="15" rx="9.6" ry="9.9" fill="${ball(skin)}"/>
  <path d="${k === 1 ? 'M4.8 15 C4.8 6 10 3.6 15 3.7 C20 3.6 25.2 6 25.2 15 C22.5 13.5 18.5 11.5 15.5 7.6 C13.5 11 9 13.5 4.8 15z' : 'M4.9 14.5 C3.6 5.5 9 2.8 15.5 3.2 C22.5 2.8 26.6 7 25.1 14.5 C24.3 11.6 22.5 9.8 19.5 9.2 C14.5 10.4 8 8.8 4.9 14.5z'}" fill="${hf}"/>
  <g class="eyes"><circle cx="11.4" cy="16.2" r="1.45" fill="${C.ink}"/><circle cx="18.6" cy="16.2" r="1.45" fill="${C.ink}"/><circle cx="11.9" cy="15.7" r=".5" fill="#fff"/><circle cx="19.1" cy="15.7" r=".5" fill="#fff"/></g>
  <circle cx="8.8" cy="19" r="1.7" fill="#FF7B7B" opacity=".32"/><circle cx="21.2" cy="19" r="1.7" fill="#FF7B7B" opacity=".32"/>
  <path d="M12 19.9 q3 2.8 6 0" stroke="#7A3B3B" stroke-width="1.3" fill="none" stroke-linecap="round"/>`;
}

/** A small crowd of people (n heads), ~ n*14 wide. */
export function crowd(n = 5, colors = [C.coral, C.sky, C.mint, C.lilac, C.sun, C.pink]) {
  const skins = ['#F3C9A8', '#E2AC85', '#C98E66', '#F7D5BA'], hairs = ['#2C2440', '#4A2E22', '#1D1B2E'];
  const order = [...Array(n).keys()].sort((a, b) => (a % 2) - (b % 2));
  return order.map((i) => {
    const c = colors[i % colors.length], hr = hairs[(i * 2) % 3], long = i % 3 === 0;
    return `<g transform="translate(${i * 14} ${(i % 2) * 4})"><g class="bob" style="--d:-${((i * 0.37) % 2).toFixed(2)}s">${long ? `<path d="M1.2 9 C1 1 15 1 14.8 9 V16.5 H1.2z" fill="${lit(hr)}"/>` : ''}<path d="M0 30 v-6.5 a8 8 0 0 1 16 0 v6.5z" fill="${round(c)}"/><circle cx="8" cy="9" r="6.4" fill="${ball(skins[(i * 3) % 4])}"/><path d="M1.5 9.2 C.8 2.6 4.5 1.6 8 1.7 C11.5 1.6 15.2 2.6 14.5 9.2 C13 5.8 10.5 5.6 8 5.8 C5.5 5.6 3 5.8 1.5 9.2z" fill="${lit(hr)}"/></g></g>`;
  }).join('');
}

/** Office building, ~72 x 86. */
export function office({ color = '#DDE3FA', accent = C.sky } = {}) {
  const win = named('win', '<linearGradient id="win" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#D7E4FF"/><stop offset="1" stop-color="#B4C9FF"/></linearGradient>');
  const warm = named('warm', '<linearGradient id="warm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF3C4"/><stop offset="1" stop-color="#FFD166"/></linearGradient>');
  let w = '';
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
    const on = (r + c) % 3 === 0, x = 10 + c * 18, y = 14 + r * 13.5;
    w += `${on ? `<rect x="${x - 3}" y="${y - 3}" width="18" height="15" rx="6" fill="${glow('#FFC94D', 0.55)}"/>` : ''}<rect x="${x}" y="${y}" width="12" height="9.5" rx="2" fill="${on ? warm : win}"${on ? ` class="lamp" style="--d:-${(r * 1.7 + c).toFixed(1)}s"` : ''}/><path d="M${x} ${y + 9.5} h12" stroke="#8D9BD0" stroke-opacity=".5" stroke-width="1"/>`;
  }
  return `${shadow(90, 38, 86)}<rect y="4" width="72" height="82" rx="6" fill="${round(color)}"/>${w}
  <rect x="-1.5" width="75" height="9" rx="4.5" fill="${lit(accent)}"/><path d="M3 2 h66" stroke="#fff" stroke-opacity=".5" stroke-width="1.2" stroke-linecap="round"/>
  <rect x="26" y="69" width="20" height="17" rx="3" fill="${lit(C.ink2)}"/><path d="M36 70 v16" stroke="#fff" stroke-opacity=".25"/><circle cx="33.5" cy="78" r=".9" fill="#FFD97A"/><circle cx="38.5" cy="78" r=".9" fill="#FFD97A"/>`;
}

/** Data center hall, ~130 x 70. */
export function datacenter({ color = '#E7E9F7', roof = C.steel } = {}) {
  let fans = '';
  for (let i = 0; i < 4; i++) fans += `<g transform="translate(${18 + i * 30} 3)"><circle r="8" fill="${ball(C.steel2)}"/><g class="spin fast"><circle r="6.5" fill="none"/><path d="M0 -6 C3 -4 2 -1 0 0 C2 1 3 4 0 6 C-3 4 -2 1 0 0 C-2 -1 -3 -4 0 -6z M-6 0 C-4 -3 -1 -2 0 0 C1 2 4 3 6 0 C4 -3 1 -2 0 0 C-1 2 -4 3 -6 0z" fill="#C9D1F7"/></g><circle r="1.6" fill="#fff"/></g>`;
  let lights = '';
  for (let i = 0; i < 6; i++) lights += `<rect x="${12 + i * 19}" y="28" width="12" height="30" rx="2.5" fill="${round(C.steel)}"/>${led(18 + i * 19, 34, C.mint, i * 0.17, 1.6)}${led(18 + i * 19, 41, C.sky, i * 0.29, 1.6)}<path d="M${15 + i * 19} 48 h6 M${15 + i * 19} 52 h6" stroke="${C.steel3}" stroke-width="1.4" stroke-linecap="round"/>`;
  return `${shadow(150, 66, 70)}<rect y="10" width="130" height="60" rx="6" fill="${lit(color)}"/>
  <rect x="-3" y="8" width="136" height="9" rx="4.5" fill="${lit(roof)}"/><path d="M2 9.8 h126" stroke="#fff" stroke-opacity=".3" stroke-width="1.1" stroke-linecap="round"/>${fans}${lights}`;
}

/** Nimbus — the friendly guide cloud. ~74 x 50. mood: happy | wow | worried | wink */
export function nimbus({ mood = 'happy', color = '#FFFFFF' } = {}) {
  const eyes = mood === 'wink'
    ? `<circle cx="28" cy="28" r="3" fill="${C.ink}"/><path d="M42 28 q4 -3 8 0" stroke="${C.ink}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`
    : mood === 'worried'
      ? `<circle cx="29" cy="29" r="3" fill="${C.ink}"/><circle cx="47" cy="29" r="3" fill="${C.ink}"/><path d="M24 22 l8 2 M52 22 l-8 2" stroke="${C.ink}" stroke-width="2" stroke-linecap="round"/>`
      : `<circle cx="29" cy="28" r="3.3" fill="${C.ink}"/><circle cx="47" cy="28" r="3.3" fill="${C.ink}"/><circle cx="30.2" cy="26.8" r="1" fill="#fff"/><circle cx="48.2" cy="26.8" r="1" fill="#fff"/>`;
  const mouth = mood === 'wow' ? `<ellipse cx="38" cy="37" rx="3.4" ry="4" fill="${C.ink}"/>`
    : mood === 'worried' ? `<path d="M32 39 q6 -4 12 0" stroke="${C.ink}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`
      : `<path d="M32 35 q6 6 12 0" stroke="${C.ink}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  return `${shadow(60, 38, 54)}
  <path d="M14 46 a13 13 0 0 1 -2 -26 a17 17 0 0 1 31 -10 a14 14 0 0 1 22 11 a12.5 12.5 0 0 1 -3 25 z" fill="${color === '#FFFFFF' ? puff() : lit(color)}" stroke="#BFD0FF" stroke-width="1.6"/>
  <path d="M9 33 a10 10 0 0 1 5 -10.5 M20 13 a13 13 0 0 1 12 -5.5" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <g class="eyes">${eyes}</g>${mouth}<circle cx="21.5" cy="35" r="5.5" fill="${glow(C.pink, 0.6)}"/><circle cx="55.5" cy="35" r="5.5" fill="${glow(C.pink, 0.6)}"/>`;
}

/** Plain decorative cloud, ~70 x 40. */
export function cloud({ color = '#FFFFFF', stroke = '#D5DCF7' } = {}) {
  return `<path d="M12 38 a11 11 0 0 1 -1 -22 a15 15 0 0 1 27 -8 a12 12 0 0 1 19 9 a10.5 10.5 0 0 1 -2 21 z" fill="${color === '#FFFFFF' ? puff() : lit(color)}" stroke="${stroke}" stroke-width="1.6"/>`;
}

/** Big "the cloud" — a cloud containing a data center silhouette. ~150 x 90 */
export function bigCloud({ color = '#FFFFFF' } = {}) {
  return `<path d="M26 86 a24 24 0 0 1 -2 -48 a32 32 0 0 1 58 -18 a26 26 0 0 1 40 20 a23 23 0 0 1 -4 46 z" fill="${color === '#FFFFFF' ? puff() : lit(color)}" stroke="#BFD0FF" stroke-width="2"/><path d="M11 64 a17 17 0 0 1 11 -20 M36 26 a25 25 0 0 1 22 -14" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  ${[0, 1, 2, 3].map((i) => `<rect x="${40 + i * 20}" y="42" width="14" height="33" rx="3" fill="${round(C.steel)}"/>${led(47 + i * 20, 49, C.mint, i * 0.2, 1.8)}${led(47 + i * 20, 57, C.sky, i * 0.35, 1.8)}<path d="M${43 + i * 20} 65 h8 M${43 + i * 20} 69 h8" stroke="${C.steel3}" stroke-width="1.4" stroke-linecap="round"/>`).join('')}`;
}

// ---------- objects ----------
export const coin = (sym = '₹', color = C.sun) =>
  `<circle cx="12" cy="12" r="12" fill="${ball(color)}"/><circle cx="12" cy="12" r="9.2" fill="none" stroke="#B97C0B" stroke-opacity=".75" stroke-width="1.3"/><circle cx="12" cy="12.8" r="9.2" fill="none" stroke="#FFF0B8" stroke-opacity=".8" stroke-width=".8"/><text x="12" y="16.5" text-anchor="middle" font-size="12" font-weight="800" fill="#8A5A00" font-family="DM Sans, sans-serif">${sym}</text><path d="M4 8 a9.5 9.5 0 0 1 6 -5" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round" class="glint"/>`;

export const db = (color = C.lilac) =>
  `${shadow(46, 18, 46)}<path d="M0 8 v30 a18 7 0 0 0 36 0 v-30z" fill="${round(color)}"/>
  <path d="M0 18 a18 7 0 0 0 36 0 M0 28 a18 7 0 0 0 36 0" stroke="${tone(color, -20, 8)}" stroke-opacity=".5" stroke-width="1.6" fill="none"/><path d="M0 19.6 a18 7 0 0 0 36 0 M0 29.6 a18 7 0 0 0 36 0" stroke="#fff" stroke-opacity=".5" stroke-width="1.2" fill="none"/>
  <ellipse cx="18" cy="8" rx="18" ry="7" fill="${tone(color, 13, -4)}"/><ellipse cx="18" cy="8" rx="13.5" ry="4.6" fill="${tone(color, 19, -6)}"/><path d="M3 6.5 a15.5 5.6 0 0 1 12 -4.2" stroke="#fff" stroke-opacity=".9" stroke-width="1.3" fill="none" stroke-linecap="round"/>
  ${[21, 31, 41].map((y, i) => led(30, y - 1.5, '#8CFFD9', i * 0.4, 1.3)).join('')}`;

export const bucket = (color = C.mint) =>
  `${shadow(48, 20, 45)}<path d="M0 6 l6 38 a14 4 0 0 0 28 0 l6 -38z" fill="${round(color)}"/><path d="M6.5 14 l4.2 27" stroke="#fff" stroke-opacity=".45" stroke-width="2.6" stroke-linecap="round"/><path d="M2.4 20 a19 5 0 0 0 35.2 0" stroke="${tone(color, -14, 6)}" stroke-opacity=".5" stroke-width="1.4" fill="none"/>
  <ellipse cx="20" cy="6" rx="20" ry="6" fill="${tone(color, 22, -4)}"/><ellipse cx="20" cy="6.4" rx="16" ry="4.2" fill="${tone(color, -16, 6)}"/><path d="M7 8.5 a14 3.2 0 0 0 26 0 q-13 -3 -26 0z" fill="${tone(color, -5)}"/>`;

export const lock = (color = C.ink) =>
  `<path d="M6 13 v-5 a8 8 0 0 1 16 0 v5" stroke="${color}" stroke-width="3.6" fill="none"/><path d="M6.6 8 a7.6 7.6 0 0 1 5 -6.6" stroke="#fff" stroke-opacity=".55" stroke-width="1.2" fill="none" stroke-linecap="round"/><rect x="2" y="12" width="24" height="18" rx="4.5" fill="${lit(C.sun)}"/><path d="M5.5 13.6 h17" stroke="#fff" stroke-opacity=".75" stroke-width="1.2" stroke-linecap="round"/><circle cx="14" cy="20" r="2.6" fill="${color}"/><rect x="12.8" y="21" width="2.4" height="5" rx="1" fill="${color}"/>`;

export const bolt = (color = C.sun) => `<circle cx="11" cy="15" r="17" fill="${glow(color === '#fff' ? '#ffffff' : color, 0.45)}" class="throb"/><path d="M12 0 L2 16 h8 l-3 14 L20 11 h-8 l3 -11z" fill="${lit(color)}" stroke="${color === '#fff' ? '#fff' : tone(color, -14, -4)}" stroke-width="1.2" stroke-linejoin="round"/>`;

export const snow = (color = C.sky) => `<g stroke="${color}" stroke-width="2.6" stroke-linecap="round"><path d="M12 0v24M1.6 6l20.8 12M1.6 18l20.8-12"/><path d="M9 2.5l3 3l3 -3M9 21.5l3 -3l3 3" stroke-width="1.8" fill="none"/></g>`;

export const wrench = (color = C.ink2) => `<path d="M17 2 a6 6 0 0 0 -6 8 l-9 9 a2.4 2.4 0 0 0 3.4 3.4 l9 -9 a6 6 0 0 0 8 -6 l-3.5 3.5 -3.4 -1 -1 -3.4z" fill="${lit(color)}"/><path d="M4 20 l7.5 -7.5" stroke="#fff" stroke-opacity=".4" stroke-width="1.2" stroke-linecap="round"/>`;

export const clock = (color = C.ink) => `<circle cx="13" cy="13" r="12" fill="${lit('#ffffff')}" stroke="${color}" stroke-width="2.4"/>${[0, 90, 180, 270].map((a) => `<path d="M13 4.2 v1.6" stroke="${color}" stroke-opacity=".45" stroke-width="1.4" stroke-linecap="round" transform="rotate(${a} 13 13)"/>`).join('')}<path d="M13 13 l4 2.6" stroke="${color}" stroke-width="2.4" stroke-linecap="round"/><path d="M13 13 v-6.6" stroke="${C.coral}" stroke-width="2" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" from="0 13 13" to="360 13 13" dur="7s" repeatCount="indefinite"/></path><circle cx="13" cy="13" r="1.6" fill="${color}"/>`;

export const check = (color = C.mint) => `<circle cx="11" cy="11" r="11" fill="${ball(color)}"/><path d="M3.6 8.5 a8.2 8.2 0 0 1 5 -5.2" stroke="#fff" stroke-opacity=".6" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M6 11.5 l3.4 3.4 l6.6 -7" stroke="#fff" stroke-width="2.7" fill="none" stroke-linecap="round" stroke-linejoin="round" class="tick-draw"/>`;

export const cross = (color = C.coral) => `<circle cx="11" cy="11" r="11" fill="${ball(color)}"/><path d="M3.6 8.5 a8.2 8.2 0 0 1 5 -5.2" stroke="#fff" stroke-opacity=".6" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M7 7 l8 8 M15 7 l-8 8" stroke="#fff" stroke-width="2.7" stroke-linecap="round" class="tick-draw"/>`;

export const warn = () => `<path d="M13 1 L25 23 H1z" fill="${lit(C.sun)}" stroke="#D08E10" stroke-width="1.5" stroke-linejoin="round"/><path d="M12.2 4.5 L4.5 18.5" stroke="#fff" stroke-opacity=".7" stroke-width="1.4" stroke-linecap="round"/><rect x="11.8" y="8" width="2.4" height="8" rx="1.2" fill="${C.ink}"/><circle cx="13" cy="19" r="1.4" fill="${C.ink}"/>`;

export const fire = () => `<circle cx="12" cy="16" r="20" fill="${glow('#FF8A3D', 0.5)}" class="throb"/><g class="flame"><path d="M12 0 c3 7 10 10 10 18 a10 10 0 0 1 -20 0 c0 -5 3 -7 4 -11 c1 3 2 4 4 5 c1 -4 0 -8 2 -12z" fill="${named('fl1', '<linearGradient id="fl1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFB03A"/><stop offset=".5" stop-color="#FF6F45"/><stop offset="1" stop-color="#F0412E"/></linearGradient>')}"/></g><g class="flame" style="--d:-.35s"><path d="M12 12 c2 3 5 5 5 9 a5 5 0 0 1 -10 0 c0 -3 3 -5 5 -9z" fill="${named('fl2', '<linearGradient id="fl2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC23D"/><stop offset="1" stop-color="#FFF3B0"/></linearGradient>')}"/></g>`;

const landFill = () => named('land', '<linearGradient id="land" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5FE0B8"/><stop offset="1" stop-color="#12987A"/></linearGradient>');
let strip = '';

/** Globe centred on the origin, with real coastlines. It turns, unless you pass face: [lat, lon] to hold one side still for city pins. */
export const globe = (r = 30, { face = null } = {}) => {
  const k = id('gl'), z = r / 30;
  strip ||= stripLand(30);
  const land = face ? `<path d="${globeLand(face, r)}" fill="${landFill()}"/>`
    : `<g transform="scale(${z})"><g fill="${landFill()}"><animateTransform attributeName="transform" type="translate" values="-26 0;94 0" dur="26s" repeatCount="indefinite"/><path d="${strip}"/><path d="${strip}" transform="translate(-120 0)"/></g></g>`;
  return `${shadow(r * 2, 0, r + 6)}<circle r="${r * 1.22}" fill="${glow(C.sky, 0.4)}"/><clipPath id="${k}"><circle r="${r}"/></clipPath>
  <circle r="${r}" fill="${named('sea', '<radialGradient id="sea" cx=".34" cy=".28" r=".9"><stop offset="0" stop-color="#E9F3FF"/><stop offset=".45" stop-color="#9CC2FF"/><stop offset="1" stop-color="#3F6CF0"/></radialGradient>')}"/>
  <g clip-path="url(#${k})">${land}
  <ellipse rx="${r}" ry="${r * 0.35}" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="1"/><ellipse rx="${r * 0.4}" ry="${r}" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="1"/>
  <circle r="${r}" fill="${named('globeshade', '<radialGradient id="globeshade" cx=".34" cy=".28" r=".85"><stop offset=".55" stop-color="#14286B" stop-opacity="0"/><stop offset="1" stop-color="#14286B" stop-opacity=".42"/></radialGradient>')}"/></g>
  <circle r="${r}" fill="none" stroke="#CFE0FF" stroke-opacity=".9" stroke-width="1.3"/><ellipse cx="${-r * 0.42}" cy="${-r * 0.56}" rx="${r * 0.24}" ry="${r * 0.1}" fill="#fff" opacity=".5" transform="rotate(-38 ${-r * 0.42} ${-r * 0.56})"/>`;
};

/** Flat world map card, w wide and 0.4 w tall. Place cities on it with onMap() from geo.js. */
export const worldMap = (w) => {
  const k = id('wm'), h = w * 0.4;
  return `<g fill="#33408F"><rect x="4" y="6" width="${w - 8}" height="${h}" rx="16" opacity=".07"/><rect x="1" y="3" width="${w - 2}" height="${h}" rx="16" opacity=".08"/></g>
  <clipPath id="${k}"><rect width="${w}" height="${h}" rx="16"/></clipPath><rect width="${w}" height="${h}" rx="16" fill="${named('seaflat', '<linearGradient id="seaflat" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#C9DEFF"/><stop offset="1" stop-color="#7FA5FF"/></linearGradient>')}"/>
  <g clip-path="url(#${k})"><path d="${mapLand(w)}" transform="translate(0 2)" fill="#2C4FB8" opacity=".25"/><path d="${mapLand(w)}" fill="${landFill()}"/></g><rect x=".6" y=".6" width="${w - 1.2}" height="${h - 1.2}" rx="15.5" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="1.2"/>`;
};

/** City pin: a glowing dot that pulses. */
export const pin = (color = C.coral) => `<circle r="13" fill="${glow(color, 0.7)}" class="throb"/><circle r="5.6" fill="${ball(color)}" stroke="#fff" stroke-width="2"/>`;

export const chip = () => `<rect x="4" y="4" width="28" height="28" rx="5" fill="${round(C.steel)}"/><circle cx="18" cy="18" r="14" fill="${glow(C.sky, 0.8)}" class="throb"/><rect x="11" y="11" width="14" height="14" rx="2.5" fill="${lit(C.sky)}"/><path d="M13 12.5 h9" stroke="#fff" stroke-opacity=".6" stroke-linecap="round"/>${[8, 14, 20, 26].map((p) => `<rect x="${p}" y="0" width="2" height="4" fill="#C9A24A"/><rect x="${p}" y="32" width="2" height="4" fill="#C9A24A"/><rect x="0" y="${p}" width="4" height="2" fill="#C9A24A"/><rect x="32" y="${p}" width="4" height="2" fill="#C9A24A"/>`).join('')}`;

const wheel = (x) => `<circle cx="${x}" cy="36" r="5.5" fill="${ball(C.ink)}"/><g class="spin fast"><circle cx="${x}" cy="36" r="3" fill="#E9EDFB"/><path d="M${x - 2.6} 36 h5.2 M${x} 33.4 v5.2" stroke="#8B93BE" stroke-width="1"/></g>`;
export const truck = () => `${shadow(78, 35, 41)}<rect y="4" width="46" height="30" rx="4" fill="${lit(C.sky)}"/><path d="M4 5.5 h38" stroke="#fff" stroke-opacity=".55" stroke-width="1.3" stroke-linecap="round"/><path d="M0 24 h46" stroke="#fff" stroke-opacity=".28" stroke-width="3"/><path d="M46 13 h11 a3 3 0 0 1 2 1 l8 8.5 a3 3 0 0 1 1 2 v9.5 h-22z" fill="${lit(C.ink2)}"/><path d="M50 16 h6.5 l5.5 6.5 h-12z" fill="${screenFill(C.sky2)}"/><circle cx="67" cy="28" r="5" fill="${glow('#FFD35C', 0.9)}"/><circle cx="66.5" cy="28" r="1.5" fill="#FFF2BD"/>${wheel(14)}${wheel(56)}`;

export const boxPkg = (color = '#E8B77A') => `<rect y="6" width="26" height="22" rx="2.5" fill="${round(color)}"/><path d="M0 7 l4 -6.5 h18 l4 6.5z" fill="${tone(color, 12)}"/><path d="M0 7 h26" stroke="#9C6A30" stroke-opacity=".45" stroke-width="1"/><path d="M11 .5 h4 v15 l-2 -1.6 l-2 1.6z" fill="#C98F4E"/><path d="M17 22 h5 M17 24.5 h3.5" stroke="#9C6A30" stroke-opacity=".6" stroke-width="1.2" stroke-linecap="round"/>`;

export const gear = (color = C.ink2) => `<g class="spin"><path d="M14 0 l3 0 l1 4 l4 2 l3.5 -2 l2.2 2.2 l-2 3.5 l2 4 l4 1 v3 l-4 1 l-2 4 l2 3.5 l-2.2 2.2 l-3.5 -2 l-4 2 l-1 4 h-3 l-1 -4 l-4 -2 l-3.5 2 l-2.2 -2.2 l2 -3.5 l-2 -4 l-4 -1 v-3 l4 -1 l2 -4 l-2 -3.5 l2.2 -2.2 l3.5 2 l4 -2z" fill="${color === '#fff' ? '#fff' : ball(color)}"/><circle cx="15.5" cy="15.5" r="8" fill="none" stroke="${color === '#fff' ? C.steel3 : '#fff'}" stroke-opacity=".3" stroke-width="1.4"/><circle cx="15.5" cy="15.5" r="4.6" fill="${color === '#fff' ? C.steel2 : '#fff'}"/></g>`;

// ---------- annotation ----------
/** Label pill. align: 'middle' centers on x. */
export function pill(x, y, text, { bg = C.ink, fg = '#fff', size = 11, align = 'middle', d = 0, anim = 'pop' } = {}) {
  const w = Math.round(text.length * size * 0.58 + 16), h = size + 11;
  const x0 = align === 'middle' ? x - w / 2 : x;
  return `<g transform="translate(${x0} ${y - h / 2})"><g class="${anim}" style="--d:${d}s"><rect width="${w}" height="${h}" rx="${h / 2}" fill="${bg}"/><text x="${w / 2}" y="${h / 2 + size * 0.36}" text-anchor="middle" font-size="${size}" font-weight="700" fill="${fg}" font-family="DM Sans, sans-serif">${esc(text)}</text></g></g>`;
}

/** Plain text. */
export function txt(x, y, text, { size = 12, color = C.ink, anchor = 'middle', weight = 700, d = 0, anim = 'fadein', head = false } = {}) {
  return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${color}" font-family="${head ? 'Bricolage Grotesque, sans-serif' : 'DM Sans, sans-serif'}" class="${anim}" style="--d:${d}s">${esc(text)}</text>`;
}

/** Speech bubble, tail pointing down-left by default. lines: array of strings. */
export function bubble(x, y, lines, { w = 120, d = 0, tail = 'bl', bg = '#fff', fg = C.ink, size = 11 } = {}) {
  const h = lines.length * (size + 4) + 14, m = h / 2, q = 13;
  // One outline, tail included, so the edge never breaks.
  const right = tail === 'r' ? `V${m - 6} L${w + 9} ${m} L${w} ${m + 6}` : '';
  const left = tail === 'l' ? `V${m + 6} L-9 ${m} L0 ${m - 6}` : '';
  const foot = tail === 'br' ? `H${w - 13} L${w - 10} ${h + 10} L${w - 25} ${h}` : tail === 'bl' ? `H25 L10 ${h + 10} L13 ${h}` : '';
  const out = `M${q} 0 H${w - q} Q${w} 0 ${w} ${q} ${right} V${h - q} Q${w} ${h} ${w - q} ${h} ${foot} H${q} Q0 ${h} 0 ${h - q} ${left} V${q} Q0 0 ${q} 0z`;
  return `<g transform="translate(${x} ${y})"><g class="pop" style="--d:${d}s">
  <g fill="#33408F"><path d="${out}" transform="translate(0 4.5)" opacity=".05"/><path d="${out}" transform="translate(0 2)" opacity=".07"/></g>
  <path d="${out}" fill="${lit(bg)}" stroke="#CDD7F6" stroke-width="1.2" stroke-linejoin="round"/>
  ${lines.map((l, i) => `<text x="${w / 2}" y="${16 + i * (size + 4)}" text-anchor="middle" font-size="${size}" font-weight="700" fill="${fg}" font-family="DM Sans, sans-serif">${esc(l)}</text>`).join('')}
  </g></g>`;
}

/** Animated data flow: a soft rail, glowing packets and a comet trail behind each one. */
export function flow(d, { color = C.sky, dur = 1.8, delay = 0, dots = 2, width = 2.4, dashed = true, r = 4.5 } = {}) {
  const pid = id('p'), gap = 100 / dots, tail = Math.min(15, gap * 0.45);
  let pk = '';
  for (let i = 0; i < dots; i++) {
    const b = `${(delay + (i * dur) / dots).toFixed(2)}s`;
    pk += `<g opacity="0"><circle r="${(r * 2.3).toFixed(1)}" fill="${glow(color, 0.55)}"/><circle r="${r}" fill="${ball(color)}" stroke="#fff" stroke-width="1.4"/><circle cx="${(-r * 0.28).toFixed(1)}" cy="${(-r * 0.32).toFixed(1)}" r="${(r * 0.3).toFixed(1)}" fill="#fff" opacity=".85"/>
      <animateMotion dur="${dur}s" begin="${b}" repeatCount="indefinite"><mpath href="#${pid}"/></animateMotion>
      <set attributeName="opacity" to="1" begin="${b}"/></g>`;
  }
  const trail = `<path d="${d}" pathLength="100" fill="none" stroke="${color}" stroke-width="${(r * 1.05).toFixed(1)}" stroke-linecap="round" stroke-dasharray="${tail.toFixed(1)} ${(gap - tail).toFixed(1)}" opacity="0"><animate attributeName="stroke-dashoffset" from="${tail.toFixed(1)}" to="${(tail - 100).toFixed(1)}" dur="${dur}s" begin="${delay}s" repeatCount="indefinite"/><animate attributeName="opacity" from="0" to=".38" dur=".4s" begin="${(delay + dur * (dots - 1) / dots + 0.1).toFixed(2)}s" fill="freeze"/></path>`;
  return `<path id="${pid}" d="${d}" fill="none" stroke="${color}" stroke-opacity=".38" stroke-width="${width}" stroke-linecap="round" ${dashed ? 'class="dash"' : ''}/>${trail}${pk}`;
}

/** A line that draws itself. */
export const drawLine = (d, { color = C.ink2, width = 2.4, d: delay = 0, len = 400 } = {}) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" class="draw" style="--len:${len};--d:${delay}s"/>`;

/** Rounded panel (for diagrams). */
export function panel(x, y, w, h, { fill = '#fff', stroke = '#D5DCF7', r = 14, dash = false, d = 0, anim = 'fadein', sw = 1.8 } = {}) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" ${dash ? 'stroke-dasharray="6 5"' : ''} class="${anim}" style="--d:${d}s"/>`;
}

/** Ground: far hills, near hills and a lit floor. */
export const ground = (y = 232) => {
  const h = (id0, a, b) => named(id0, `<linearGradient id="${id0}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`);
  return `<g aria-hidden="true"><path d="M0 ${y - 22} C40 ${y - 52} 78 ${y - 50} 118 ${y - 26} C160 ${y - 54} 208 ${y - 62} 252 ${y - 30} C286 ${y - 50} 326 ${y - 52} 360 ${y - 28} V260 H0z" fill="${h('hill1', '#D9E3FF', '#EEF2FF')}" opacity=".75"/>
  <path d="M0 ${y - 10} C60 ${y - 30} 110 ${y - 24} 170 ${y - 10} C230 ${y - 28} 300 ${y - 30} 360 ${y - 12} V260 H0z" fill="${h('hill2', '#C9D7FF', '#E2E9FF')}" opacity=".8"/>
  <path d="M0 ${y} Q180 ${y - 11} 360 ${y} V260 H0z" fill="${h('floor', '#B9CBFF', '#DDE6FF')}"/><path d="M0 ${y} Q180 ${y - 11} 360 ${y}" stroke="#fff" stroke-opacity=".9" stroke-width="1.6" fill="none"/></g>`;
};

/** Emoji-free icon in a coloured tile (used in maps/lists). */
export function tile(x, y, inner, { bg = C.sky2, size = 44, d = 0 } = {}) {
  return `<g transform="translate(${x} ${y})"><g class="pop" style="--d:${d}s"><rect width="${size}" height="${size}" rx="${size * .28}" fill="${bg}"/><g transform="translate(${size / 2 - 13} ${size / 2 - 13})">${inner}</g></g></g>`;
}

export const logo = () => `<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="2" y="22" width="36" height="9" rx="4.5" fill="#1B1F3B"/><rect x="6" y="12" width="28" height="9" rx="4.5" fill="#4D7CFE"/><rect x="10" y="2" width="20" height="9" rx="4.5" fill="#FFC23D"/><circle cx="20" cy="35.5" r="3" fill="#FF6F59"/></svg>`;
