// Small 26 x 26 icons shared by the Advanced lessons. Scale them up with at(…, { s }).
import { C } from './art.js';

/** Lambda function tile. */
export const fn = (c = C.sun, ink = C.ink) => `<rect width="26" height="26" rx="8" fill="${c}"/><path d="M7.5 6 h3.6 l8 14.5 M12 12.5 L7.6 20.5" stroke="${ink}" stroke-width="2.7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
export const shield = (c = C.mint) => `<path d="M13 0 L25 4.5 v8 c0 7 -5.5 11.5 -12 13.5 c-6.5 -2 -12 -6.5 -12 -13.5 v-8z" fill="${c}"/><path d="M8 13 l3.6 3.6 l7 -7.4" stroke="#fff" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
export const key = (c = C.sun) => `<g stroke="${c}" stroke-width="3.6" fill="none" stroke-linecap="round"><circle cx="7.5" cy="13" r="5.5"/><path d="M13 13 H25 M20 13 v5 M25 13 v4"/></g>`;
export const doc = (c = C.sky) => `<path d="M5 1 h11 l6 6 v16 a2 2 0 0 1 -2 2 h-15 a2 2 0 0 1 -2 -2 v-20 a2 2 0 0 1 2 -2z" fill="#fff" stroke="${c}" stroke-width="2"/><path d="M7.5 11 h10 M7.5 15.5 h10 M7.5 20 h6" stroke="${c}" stroke-width="2" stroke-linecap="round"/>`;
/** Shipping container. */
export const crate = (c = C.sky) => `<rect x="0" y="4" width="26" height="18" rx="3" fill="${c}"/><path d="M5 8 v10 M9 8 v10 M13 8 v10 M17 8 v10 M21 8 v10" stroke="#fff" stroke-opacity=".55" stroke-width="1.8" stroke-linecap="round"/>`;
/** Loudspeaker. */
export const mega = (c = C.coral) => `<path d="M3 9.5 h5 l11 -6.5 v20 l-11 -6.5 h-5 a2 2 0 0 1 -2 -2 v-3 a2 2 0 0 1 2 -2z" fill="${c}"/><path d="M6 16.5 l1.8 7 h3.6 l-1.6 -7" fill="${C.ink2}"/><path d="M22.5 9 q2.6 4 0 8" stroke="${c}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
export const bot = (c = C.ink2, eye = C.coral) => `<path d="M13 5 V1" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/><rect x="2" y="5" width="22" height="18" rx="5" fill="${c}"/><circle cx="9" cy="14" r="2.6" fill="${eye}"/><circle cx="17" cy="14" r="2.6" fill="${eye}"/>`;
export const eye = (c = C.sky) => `<path d="M1 13 q12 -14 24 0 q-12 14 -24 0z" fill="#fff" stroke="${c}" stroke-width="2.2"/><circle cx="13" cy="13" r="4.6" fill="${c}"/><circle cx="14.5" cy="11.5" r="1.4" fill="#fff"/>`;
export const mail = (c = C.sky) => `<rect x="1" y="4" width="24" height="18" rx="4" fill="#fff" stroke="${c}" stroke-width="2"/><path d="M3 7 l10 8 l10 -8" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
export const photo = (c = C.mint) => `<rect x="1" y="3" width="24" height="20" rx="4" fill="#fff" stroke="${c}" stroke-width="2"/><circle cx="18.5" cy="9" r="2.2" fill="${C.sun}"/><path d="M3 20 l6.5 -8 l5 5.5 l3 -3 l5 5.500z" fill="${c}"/>`;
/** Service desk / API front door. */
export const desk = (c = C.lilac) => `<rect width="26" height="26" rx="8" fill="${c}"/><path d="M8 8 l-4 5 l4 5 M18 8 l4 5 l-4 5 M15 7 l-4 12" stroke="#fff" stroke-width="2.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
/** Flow-chart icon. */
export const steps = (c = C.pink) => `<rect width="26" height="26" rx="8" fill="${c}"/><g fill="#fff"><rect x="10" y="4" width="6" height="5" rx="1.5"/><rect x="4" y="16" width="6" height="5" rx="1.5"/><rect x="16" y="16" width="6" height="5" rx="1.5"/></g><path d="M13 9 v3.5 M7 16 v-3.5 h12 v3.5" stroke="#fff" stroke-width="1.8" fill="none"/>`;

/** Horizontal queue tube with n messages. Origin top-left, height 44. */
export const tube = (w, n = 0, { color = C.sky, item = C.sun, max = 99, d = 0.3 } = {}) => {
  const k = Math.min(n, max);
  return `<rect width="${w}" height="44" rx="22" fill="#fff" stroke="${color}" stroke-width="2.2"/>${Array.from({ length: k }, (_, i) => `<g transform="translate(${w - 34 - i * 28} 11)"><g class="pop" style="--d:${d + i * 0.1}s"><rect width="22" height="22" rx="6" fill="${item}"/><path d="M6 8 h10 M6 13 h7" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g></g>`).join('')}`;
};
