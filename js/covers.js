// Cover art for each course: a small lit scene, 200 x 130, used on the home
// cards, the course header and the progress page.
import { C, at, flow, nimbus, bigCloud, laptop, phone, server, db, crowd, globe } from './art.js';
import { router, wifi, terminal, folder, ship, helm, pipeline, gitGraph, neuralNet, robot, queue, packet } from './art2.js';
import { enhance } from './light.js';

const SCENES = {
  cloud: () => `${at(46, 14, bigCloud(), { s: 0.72, anim: 'float' })}${flow('M40 112 C 52 86, 70 78, 86 70', { color: '#fff', dur: 1.8 })}${flow('M166 110 C 156 86, 140 78, 124 72', { color: C.sun, dur: 2.1, delay: .4 })}
    ${at(10, 96, laptop(), { s: 0.55, d: .2 })}${at(156, 84, phone(), { s: 0.62, d: .3 })}${at(150, 4, nimbus({ mood: 'wink' }), { s: 0.48, anim: 'float', d: .5 })}`,
  networking: () => `${at(68, 56, router({ color: C.coral }), { s: 0.95 })}${at(84, 12, wifi(C.coral), { s: 0.9, d: .2 })}
    ${flow('M64 82 C 44 82, 36 96, 30 102', { color: C.sky, dur: 1.4 })}${flow('M136 82 C 156 82, 164 92, 168 98', { color: C.mint, dur: 1.6, delay: .3 })}
    ${at(6, 96, laptop(), { s: 0.48, d: .2 })}${at(160, 86, phone(), { s: 0.55, d: .3 })}${at(150, 14, globe(16, { face: [20, 78] }), { s: 1, d: .4 })}${at(24, 22, packet({ color: C.sun, label: 'IP' }), { s: .9, anim: 'float', d: .5 })}`,
  linux: () => `${at(14, 10, terminal(['$ ls', 'home  etc  var', '$ cd home', '$ whoami', 'sam'], { w: 150, h: 104, title: 'bash', size: 9.5, cursor: false }), { s: 1 })}${at(150, 72, folder({ color: C.sun, label: '/' }), { s: 0.85, d: .6, anim: 'float' })}`,
  containers: () => `${at(26, 54, ship({ color: C.steel2, cargo: [C.mint, C.sky, C.coral] }), { s: 1.1, anim: 'float' })}${at(146, 8, helm(C.mint), { s: 1, d: .3 })}
    <path d="M0 118 Q 50 110 100 118 T 200 118 V130 H0z" fill="#7FD6C2" opacity=".55" data-flat=""/>`,
  'system-design': () => `${at(8, 78, crowd(4), { s: 0.9 })}${flow('M66 92 L 84 92', { color: C.lilac, dur: .8, dots: 1 })}${at(86, 70, queue({ n: 3, k: 2, color: C.lilac }), { s: 0.75, d: .2 })}
    ${flow('M140 82 C 150 60, 150 52, 156 48', { color: C.sky, dur: 1.2, delay: .4 })}${flow('M140 92 C 150 104, 152 108, 158 110', { color: C.mint, dur: 1.2, delay: .6 })}
    ${at(156, 10, server(), { s: 0.7, d: .3 })}${at(162, 86, `<g transform="scale(1.15)">${db(C.lilac)}</g>`, { s: 1, d: .5 })}${at(70, 12, nimbus({ mood: 'happy' }), { s: 0.45, anim: 'float', d: .7 })}`,
  devops: () => `${at(16, 10, gitGraph([{}, {}, { lane: 1, from: 1 }, { lane: 1 }, { merge: 3 }], { gap: 34, lane: 26, colors: [C.sun, C.coral] }), { s: 1, anim: 'fadein' })}
    ${at(12, 82, pipeline([{ label: 'Build', state: 'ok' }, { label: 'Test', state: 'ok' }, { label: 'Ship', state: 'run' }], { w: 176 }), { s: 1, anim: 'fadein', d: .4 })}`,
  ai: () => `${at(8, 10, neuralNet([3, 4, 2], { w: 118, h: 110, colors: [C.pink, C.lilac, C.sky] }), { s: 1, anim: 'fadein' })}${at(140, 40, robot({ color: C.pink }), { s: 1.05, anim: 'float', d: .4 })}`,
};

/** Cover for a course. */
export function cover(id, { label = '' } = {}) {
  const s = SCENES[id];
  return s ? `<svg viewBox="0 0 200 130" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${enhance(s())}</svg>` : '';
}
