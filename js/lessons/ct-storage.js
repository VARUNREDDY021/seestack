import { svg, at, C, nimbus, check, cross, flow, pill, txt, bubble, ground, gear } from '../art.js';
import { pod, doc, shield } from '../art2.js';
import { tone } from '../light.js';
import { tx, widget, good, bad, note, pills, press, code, versus, area } from '../kit.js';

/** Straight arrow with a head. */
const arrow = (x1, y1, x2, y2, c = C.ink2, d = 0, w = 2.4) => {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
  const bx = x2 - ux * 9, by = y2 - uy * 9;
  return `<g class="fadein" style="--d:${d}s"><path d="M${x1} ${y1} L${bx.toFixed(1)} ${by.toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>
    <path d="M${x2} ${y2} L${(bx - uy * 5).toFixed(1)} ${(by + ux * 5).toFixed(1)} L${(bx + uy * 5).toFixed(1)} ${(by - ux * 5).toFixed(1)}z" fill="${c}" data-flat=""/></g>`;
};

/** A storage disk (cylinder), 56 x 62, with an optional label. */
const disk = (c = C.lilac, label = '') => `<path d="M0 10 V50 a28 10 0 0 0 56 0 V10z" fill="${c}"/>
  <path d="M0 26 a28 10 0 0 0 56 0 M0 40 a28 10 0 0 0 56 0" stroke="#fff" stroke-opacity=".35" stroke-width="1.6" fill="none"/>
  <ellipse cx="28" cy="10" rx="28" ry="10" fill="${tone(c, 16)}"/><ellipse cx="28" cy="10" rx="17" ry="5" fill="#fff" opacity=".35"/>
  ${label ? tx(28, 37, label, { size: 10, color: '#fff' }) : ''}`;

/** A claim ticket (the PVC), 96 x 58, with two short lines. */
const ticket = (a, b, c = C.sky) => `<path d="M0 8 a8 8 0 0 1 8 -8 H88 a8 8 0 0 1 8 8 V21 a8 8 0 0 0 0 16 V50 a8 8 0 0 1 -8 8 H8 a8 8 0 0 1 -8 -8 V37 a8 8 0 0 0 0 -16z" fill="#fff" stroke="${c}" stroke-width="2"/>
  <path d="M74 6 V52" stroke="${c}" stroke-width="1.6" stroke-dasharray="3 3"/><rect x="78" y="14" width="8" height="30" rx="3" fill="${c}" opacity=".85"/>
  ${tx(36, 24, a, { size: 12, color: tone(c, -22), weight: 800 })}${tx(36, 41, b, { size: 10, color: C.muted })}`;

/** Bin, ~44 x 50. */
const bin = (c = C.coral) => `<rect x="2" y="10" width="40" height="40" rx="7" fill="${c}"/><rect x="0" y="4" width="44" height="8" rx="4" fill="${tone(c, -12)}"/><rect x="16" y="0" width="12" height="6" rx="3" fill="${tone(c, -12)}"/>
  <path d="M14 20 V42 M22 20 V42 M30 20 V42" stroke="#fff" stroke-opacity=".55" stroke-width="2.4" stroke-linecap="round"/>`;

// Try it: which pods can use the volume under each access mode.
const MODES = [
  ['RWO', 'ReadWriteOnce', ['rw', 'rw', 'no'], 'Read-write, but only from one node. Both pods on node A may use it.'],
  ['RWOP', 'ReadWriteOncePod', ['rw', 'no', 'no'], 'Read-write by one single pod in the whole cluster.'],
  ['ROX', 'ReadOnlyMany', ['ro', 'ro', 'ro'], 'Meant for reading from many nodes. The mode alone does not block writes.'],
  ['RWX', 'ReadWriteMany', ['rw', 'rw', 'rw'], 'Many nodes may read and write. Needs storage that supports it, such as NFS.'],
];

export default {
  id: 'ct-storage',
  title: 'Persistent volumes',
  steps: [
    {
      tag: 'Story',
      title: 'Rooms get cleaned at checkout',
      body: `<p>In a hotel, your room is cleaned after you leave. Anything you left behind is gone. A container is like that: files written inside it are lost when it is replaced.</p>
             <p>A database cannot live like that. It needs a <b>locker</b> that stays when the guest leaves. In Kubernetes that locker is a <b>[[PersistentVolume|persistent-volume]]</b>.</p>`,
      key: 'Pods come and go; a persistent volume stays.',
      scene: () => svg(`${ground(232)}
        ${at(20, 34, pod({ n: 1, colors: [C.sky], label: 'old pod' }), { s: 1.15, d: 0 })}
        ${at(86, 26, cross(), { d: .5 })}
        ${arrow(100, 70, 146, 70, C.ink2, .5)}
        ${at(152, 34, pod({ n: 1, colors: [C.mint], label: 'new pod' }), { s: 1.15, d: .6 })}
        ${bubble(236, 22, ['my files', 'are gone!'], { w: 104, tail: 'l', d: .9 })}
        <path d="M58 104 C 58 150, 150 140, 166 162 M190 104 C 190 130, 186 140, 184 160" stroke="${C.lilac}" stroke-width="2.4" stroke-dasharray="5 5" fill="none" class="fadein" style="--d:1s"/>
        ${at(152, 154, disk(C.lilac), { s: 1.05, d: 1.1 })}
        ${at(118, 172, `<g transform="scale(.7)">${doc({ accent: C.lilac, lines: 3 })}</g>`, { d: 1.3 })}
        ${pill(280, 196, 'volume: data stays', { bg: C.lilac, size: 10.5, d: 1.4 })}
      `, { label: 'An old pod is replaced by a new pod whose files are gone, while a purple disk underneath keeps the data for both' }),
    },
    {
      tag: 'Big idea',
      title: 'The locker and the ticket',
      body: `<p>Two objects work together:</p>
             <ul><li>A <b>PersistentVolume (PV)</b> is a piece of real storage in the cluster: a cloud disk, an NFS share and so on.</li><li>A <b>[[PersistentVolumeClaim|persistent-volume-claim]] (PVC)</b> is a request for storage: “10Gi, please”.</li></ul>
             <p>Kubernetes finds a PV that fits and <b>binds</b> them, one to one.</p>`,
      key: 'PVC asks, PV provides, Kubernetes binds them.',
      scene: () => svg(`
        ${txt(76, 44, 'what you ask for', { size: 11, color: C.muted, d: .1 })}
        ${at(22, 62, ticket('PVC', '10Gi · RWO', C.sky), { s: 1.15, d: .1 })}
        ${pill(76, 150, 'the claim', { bg: C.sky, size: 10.5, d: .3 })}
        ${flow('M136 96 H 236', { color: C.mint, dur: 1.2, dots: 2, delay: .6 })}
        ${pill(186, 74, 'bound 1 : 1', { bg: C.mint, size: 10.5, d: .8 })}
        ${txt(282, 44, 'real storage', { size: 11, color: C.muted, d: .4 })}
        ${at(244, 56, disk(C.lilac, 'PV 10Gi'), { s: 1.35, d: .4 })}
        ${pill(282, 150, 'the volume', { bg: C.lilac, size: 10.5, d: .6 })}
        ${[['cloud disk', C.sky], ['NFS share', C.mint], ['iSCSI', C.sun]].map(([l, c], i) => pill(84 + i * 96, 214, l, { bg: '#fff', fg: tone(c, -22), size: 10.5, d: 1 + i * .15 })).join('')}
        ${txt(180, 192, 'a PV can be many kinds of storage', { size: 10.5, color: C.ink2, d: .9 })}
      `, { label: 'A PVC ticket asking for 10Gi is bound one to one with a 10Gi PersistentVolume disk; a PV can be a cloud disk, NFS share or iSCSI' }),
    },
    {
      tag: 'Big idea',
      title: 'Storage made on demand',
      body: `<p>An admin could create PVs by hand, one by one. Most clusters use <b>[[dynamic provisioning|dynamic-provisioning]]</b> instead.</p>
             <p>The admin sets up <b>[[StorageClasses|k8s-storage-class]]</b>, such as <code>fast</code> or <code>slow</code>. Your PVC names a class. That class’s <b>provisioner</b> creates a new disk and its PV for you. A PVC that names no class gets the cluster’s default class, if there is one.</p>`,
      key: 'Name a StorageClass; a matching disk is created for you.',
      scene: () => svg(`
        ${at(10, 100, ticket('PVC', 'class: fast', C.sky), { s: .95, d: .1 })}
        ${flow('M104 128 H 128', { color: C.sky, dur: .9, dots: 1, delay: .4 })}
        ${at(130, 54, `<rect width="112" height="150" rx="16" fill="#fff" stroke="#D5DCF7" stroke-width="1.8"/><path d="M0 16 a16 16 0 0 1 16 -16 h80 a16 16 0 0 1 16 16 v14 h-112z" fill="${C.ink}"/>
          ${tx(56, 21, 'StorageClass', { size: 11, color: '#fff' })}
          <rect x="10" y="42" width="92" height="44" rx="11" fill="${C.mint}"/>${tx(56, 61, 'fast', { size: 13, color: '#fff', weight: 800 })}${tx(56, 77, 'SSD-like', { size: 10, color: '#fff', weight: 600 })}
          <rect x="10" y="94" width="92" height="44" rx="11" fill="#EEF1FB"/>${tx(56, 113, 'slow', { size: 13, color: C.ink2, weight: 800 })}${tx(56, 129, 'disk-like', { size: 10, color: C.muted, weight: 600 })}`, { d: .3, anim: 'rise' })}
        ${at(258, 40, gear(C.ink2), { s: 1.1, d: .7 })}
        ${txt(276, 92, 'provisioner', { size: 10.5, color: C.muted, d: .8 })}
        ${flow('M244 118 C 262 118, 262 150, 278 150', { color: C.mint, dur: 1, dots: 1, delay: 1 })}
        ${at(282, 120, disk(C.mint, 'new PV'), { s: 1.05, d: 1.2 })}
        ${pill(296, 214, 'made for you', { bg: C.mint, size: 10.5, d: 1.4 })}
      `, { label: 'A PVC asking for class fast goes to a StorageClass menu; its provisioner creates a new disk and PV' }),
    },
    {
      tag: 'Try it',
      title: 'Who may use the volume?',
      body: `<p>Every PVC asks for an <b>[[access mode|access-mode]]</b>. Here, three pods want one volume. Two run on node A, one on node B. Pick a mode.</p>
             <p>Not every kind of storage offers every mode. NFS can do read-write from many nodes; iSCSI cannot.</p>`,
      key: 'The access mode decides which pods and nodes may mount it.',
      mount(el) {
        let m = 0;
        const paint = widget(el, {
          view: '0 0 360 222', label: 'One volume and three pods on two nodes; lines show read-write, read-only or blocked for each access mode',
          controls: pills(MODES.map(([s], i) => [String(i), s]), '0', 'data-m'),
        }, (sv, ro) => {
          const [, full, acc, why] = MODES[m];
          const pos = [[34, 'pod 1'], [116, 'pod 2'], [262, 'pod 3']];
          const col = { rw: C.mint, ro: C.sky, no: C.coral };
          const word = { rw: 'read + write', ro: 'read only', no: 'blocked' };
          let o = `<g transform="translate(152 6)">${disk(C.lilac, 'volume').replace('font-size="10"', 'font-size="11"')}</g>
            ${tx(242, 30, full, { size: 11.5, anchor: 'start', color: C.ink2, weight: 800 })}
            <rect x="10" y="96" width="196" height="122" rx="14" fill="#fff" fill-opacity=".6" stroke="${C.sky}" stroke-width="1.8" stroke-dasharray="6 5"/>${tx(22, 113, 'node A', { size: 10.5, anchor: 'start', color: C.sky, weight: 800 })}
            <rect x="214" y="96" width="136" height="122" rx="14" fill="#fff" fill-opacity=".6" stroke="${C.sun}" stroke-width="1.8" stroke-dasharray="6 5"/>${tx(226, 113, 'node B', { size: 10.5, anchor: 'start', color: '#B07A00', weight: 800 })}`;
          pos.forEach(([x, name], i) => {
            const a = acc[i], c = col[a];
            o += `<path d="M180 68 C 180 96, ${x + 30} 96, ${x + 30} 126" fill="none" stroke="${c}" stroke-width="${a === 'no' ? 2 : 3.2}" ${a === 'no' ? 'stroke-dasharray="4 5"' : ''} stroke-linecap="round"/>
              <g transform="translate(${x} 124)">${pod({ n: 1, colors: [[C.sky, C.mint, C.sun][i]], label: name }).replace('font-size="9.5"', 'font-size="10.6"')}</g>
              <rect x="${x - 6}" y="188" width="72" height="20" rx="10" fill="${c}"/>${tx(x + 30, 202, word[a], { size: 10.5, color: '#fff' })}`;
            if (a === 'no') o += `<g transform="translate(${x + 32} 86) scale(.8)">${cross()}</g>`;
          });
          sv.innerHTML = o;
          const blocked = acc.filter((a) => a === 'no').length;
          ro.innerHTML = (blocked ? bad(`${blocked} pod${blocked > 1 ? 's' : ''} blocked. `) : good('All three pods may mount it. ')) + note(why);
          press(el, String(m), 'data-m');
        });
        el.onclick = (e) => { const b = e.target.closest('[data-m]'); if (b) { m = +b.dataset.m; paint(); } };
      },
    },
    {
      tag: 'Fact',
      title: 'A pod uses the claim',
      body: `<p>A pod does not name the disk. It names the <b>claim</b>, then mounts it at a folder. Kubernetes looks up which PV is bound to that claim and mounts it there.</p>
             <p>The claim must be in the <b>same namespace</b> as the pod.</p>`,
      key: 'Pods point at the PVC, never at the disk.',
      scene: () => svg(`
        ${code(12, 24, 206, [
          ['volumes:', '#8FB0FF'],
          '- name: mypd',
          '  persistentVolumeClaim:',
          ['    claimName: myclaim', '#5BE3B5'],
          ['containers:', '#8FB0FF'],
          '- name: myfrontend',
          '  image: nginx',
          '  volumeMounts:',
          ['  - mountPath: /var/www/html', '#FFD98A'],
          '    name: mypd',
        ], { size: 10, d: .1 })}
        ${at(238, 24, pod({ n: 1, colors: [C.sky], label: 'mypod' }), { s: 1.3, d: .4 })}
        ${arrow(278, 106, 278, 124, C.ink2, .7)}
        ${at(232, 124, ticket('PVC', 'myclaim', C.mint), { s: 1, d: .8 })}
        ${arrow(278, 184, 278, 198, C.ink2, 1)}
        ${at(258, 199, disk(C.lilac), { s: .72, d: 1.1 })}
        ${txt(318, 232, 'PV', { size: 11, color: C.lilac, d: 1.2 })}
      `, { label: 'Pod YAML mounting claim myclaim at /var/www/html; the pod points to the PVC, which points to the PV' }),
    },
    {
      tag: 'Fact',
      title: 'When is the disk made?',
      body: `<p>Some disks can only be used from one <b>zone</b> (one data-centre area). With the default <code>volumeBindingMode: Immediate</code>, the disk is made as soon as the PVC appears. The pod may later land in another zone and fail to start.</p>
             <p><code>WaitForFirstConsumer</code> waits for the pod to be placed, then makes the disk next to it.</p>`,
      key: 'WaitForFirstConsumer makes the disk where the pod runs.',
      scene: () => svg(`
        ${[[6, 'Immediate (default)', false], [134, 'WaitForFirstConsumer', true]].map(([y, label, ok], r) => `
          ${area(12, y + 24, 164, 92, 'zone a', { color: C.sky, d: .1 + r * .6, size: 10 })}${area(184, y + 24, 164, 92, 'zone b', { color: C.sun, d: .1 + r * .6, size: 10 })}
          ${pill(180, y + 10, label, { bg: ok ? C.mint : C.coral, size: 10.5, d: .2 + r * .6 })}
          ${ok ? '' : at(70, y + 46, disk(C.lilac), { s: .8, d: .3 })}
          ${at(ok ? 204 : 238, y + 44, pod({ n: 1, colors: [C.sky], label: 'pod' }), { s: 1, d: .4 + r * .6 })}
          ${ok ? at(282, y + 46, disk(C.lilac), { s: .8, d: 1 }) : ''}
          ${ok ? `<path d="M262 ${y + 76} H 282" stroke="${C.mint}" stroke-width="3" stroke-linecap="round" class="fadein" style="--d:1.1s"/>${at(316, y + 30, check(), { s: .9, d: 1.2 })}`
            : `<path d="M116 ${y + 76} H 236" stroke="${C.coral}" stroke-width="2.4" stroke-dasharray="5 5" class="fadein" style="--d:.6s"/>${at(165, y + 65, cross(), { s: .9, d: .7 })}`}
        `).join('')}
      `, { label: 'Immediate: the disk is made in zone a but the pod lands in zone b and cannot reach it. WaitForFirstConsumer: pod and disk are both in zone b' }),
    },
    {
      tag: 'Careful',
      title: 'Deleting the claim can delete the data',
      body: `<p>A PV has a <b>[[reclaim policy|reclaim-policy]]</b> that says what happens when its claim is deleted. Dynamically made volumes take it from their StorageClass, and the default is <b>Delete</b>: the PV <b>and the real disk</b> are removed.</p>
             <p>For data you must keep, use <code>reclaimPolicy: Retain</code> and keep backups.</p>`,
      key: 'Default Delete: no claim, no disk, no data.',
      scene: () => svg(`
        ${versus(
          { title: 'Delete (default)', color: C.coral, icon: `<g transform="translate(-2 -8)">${bin(C.coral)}</g>`, lines: ['delete the PVC', 'PV is removed', 'the disk is erased'] },
          { title: 'Retain', color: C.mint, icon: `<g transform="translate(2 -8)">${shield(C.mint)}</g>`, lines: ['delete the PVC', 'PV stays, data kept', 'admin cleans up'] },
          { y: 20, h: 222 },
        )}
        ${at(118, 76, `<g transform="scale(.55)">${disk(C.lilac)}</g>`, { d: .6 })}${at(284, 76, `<g transform="scale(.55)">${disk(C.lilac)}</g>`, { d: .9 })}
      `, { label: 'Comparison: with Delete, removing the PVC erases the disk; with Retain, the PV and data stay for an admin' }),
    },
    {
      tag: 'Recap',
      title: 'Lockers that outlive the guests',
      body: `<ul><li>A <b>PVC</b> asks for storage: size and <b>access mode</b>.</li><li>A <b>PV</b> is the real storage, <b>bound</b> one to one.</li><li>A <b>StorageClass</b> lets PVs be made <b>on demand</b>.</li><li>Pods mount the <b>claim</b>.</li><li>Watch the <b>reclaim policy</b>: the default for new disks is Delete.</li></ul>`,
      scene: () => svg(`${ground(226)}
        ${at(26, 134, pod({ n: 2, colors: [C.sky, C.mint], label: 'pod' }), { s: 1.1, d: .1 })}
        ${flow('M142 170 H 214', { color: C.lilac, dur: 1.2, dots: 2, delay: .5 })}
        ${at(222, 118, disk(C.lilac, 'PV'), { s: 1.4, d: .3 })}
        ${pill(70, 50, 'PVC asks', { bg: C.sky, d: .8 })}${pill(180, 34, 'PV stores', { bg: C.lilac, d: 1 })}${pill(290, 50, 'class creates', { bg: C.mint, d: 1.2 })}
        ${at(142, 62, nimbus({ mood: 'happy' }), { s: .75, anim: 'float', d: 1.3 })}
      `, { label: 'Recap: a pod sends data to a persistent volume disk that outlives it' }),
    },
  ],
  quiz: [
    { q: 'A pod writes files inside its container, with no volume. The pod is replaced. What happens to the files?', options: ['They are lost', 'They move to the new pod', 'They are saved to a PVC', 'They go to the node’s disk forever'], answer: 0, why: 'Files inside a container go away with it. A [[PersistentVolume|persistent-volume]] keeps data after the pod is gone.' },
    { q: 'Your PVC asks for StorageClass <code>fast</code> and no PV exists yet. What happens in a cluster with dynamic provisioning?', options: ['The PVC is rejected straight away', 'A pod is deleted to free space', 'A new disk and PV are made for it', 'It borrows the node’s memory'], answer: 2, why: '[[Dynamic provisioning|dynamic-provisioning]] creates the storage when the claim names a class.' },
    { q: 'Two pods on different nodes must both write to one volume. Which access mode do they need?', options: ['ReadWriteOnce', 'ReadWriteMany', 'ReadOnlyMany', 'ReadWriteOncePod'], answer: 1, why: 'Only ReadWriteMany allows read-write from many nodes, and the storage must support it.' },
    { q: 'A dynamically made PV uses the default reclaim policy. You delete its PVC. What happens?', options: ['Nothing: the disk stays exactly as is', 'The PV is kept for later reuse', 'The PVC is recreated at once', 'The PV and the real disk are deleted'], answer: 3, why: 'The StorageClass default is Delete, so the disk and its data go. Use Retain for data you must keep.' },
  ],
  recap: 'A <b>PersistentVolumeClaim</b> asks for storage, a <b>PersistentVolume</b> is the real storage it is <b>bound</b> to, and a <b>StorageClass</b> lets volumes be made <b>on demand</b>. Pick the right <b>access mode</b>, and watch the <b>reclaim policy</b>.',
  sources: [
    { label: 'Kubernetes docs: Persistent Volumes', url: 'https://kubernetes.io/docs/concepts/storage/persistent-volumes/' },
    { label: 'Kubernetes docs: Storage Classes', url: 'https://kubernetes.io/docs/concepts/storage/storage-classes/' },
    { label: 'Kubernetes docs: Dynamic Volume Provisioning', url: 'https://kubernetes.io/docs/concepts/storage/dynamic-provisioning/' },
  ],
};
