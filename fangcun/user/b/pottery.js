import * as THREE from 'three';
import { canRound, roundBox, roundFir, roundPebbles } from '../core/sculpt.js';
import { crownFlex } from './breeze.js';
import { glaze } from './glaze.js';

// 只替换选中的显示批次。原面号连接拾取、拼装、故事和屋顶，切换后仍然有效。
function press(batch, world, trees, flex) {
  const { source, faces, boxes, mesh } = batch;
  const blocks = [];
  for (const n of boxes) {
    const shape = roundBox(world.pos, faces[n], mesh.userData.def.id);
    if (shape) blocks.push({ n, shape });
  }
  const size = faces.length + blocks.length * 34;
  const ids = new Uint32Array(size);
  ids.set(faces);
  const g = new THREE.BufferGeometry();
  for (const [key, src] of Object.entries(source.attributes)) {
    if (key === 'inkId' || key === 'flex') continue;
    const array = new src.array.constructor(size * 3 * src.itemSize);
    array.set(src.array);
    g.setAttribute(key, new THREE.BufferAttribute(array, src.itemSize, src.normalized));
  }
  const { position, normal, uv, dropPlan, slotId } = g.attributes;
  const put = (a, p, i, j) => {
    a[j] = p[i]; a[j + 1] = p[i + 2]; a[j + 2] = -p[i + 1];
  };
  function triangle(shape, from, to) {
    for (let v = 0; v < 9; v += 3) {
      put(position.array, shape.pos, from * 9 + v, to * 9 + v);
      put(normal.array, shape.nrm, from * 9 + v, to * 9 + v);
    }
  }
  let tail = faces.length;
  for (const { n, shape } of blocks) {
    for (let q = 0; q < 44; q++) {
      const dest = q < 10 ? n + q : tail++;
      triangle(shape, q, dest);
      if (q >= 10) {
        ids[dest] = faces[n];
        if (slotId) slotId.array.fill(slotId.array[n * 3], dest * 3, dest * 3 + 3);
        if (dropPlan) dropPlan.array.set(dropPlan.array.subarray(n * 9, n * 9 + 9), dest * 9);
      }
      for (let c = 0; c < 3; c++) {
        const src = n * 3 + shape.source[3 * q + c];
        uv.setXY(dest * 3 + c, source.attributes.uv.getX(src), source.attributes.uv.getY(src));
      }
    }
  }
  if (batch.fir) for (let i = 0; i < faces.length; i++) {
    const branch = trees.get(faces[i]);
    if (branch) triangle(branch.shape, faces[i] - branch.start, i);
  }
  if (source.attributes.flex) flex(g, ids);
  batch.soft?.dispose();
  batch.soft = g;
  batch.ids = ids;
  batch.version = source.attributes.position.version;
}

export function pottery(world, meshes, sun, renderer, lite, strength, edge) {
  const skin = glaze(meshes, strength, lite);
  const batches = [], trees = new Map();
  let built = false, active = false, flex, extra = 0;
  const radius = sun.shadow.radius;
  function rub(mesh) {
    const { forms } = mesh.userData;
    if (!forms) return;
    const g = mesh.geometry;
    if (!mesh.userData.smooth) {
      if (!active) return;
      const flat = g.attributes.normal;
      const normal = roundPebbles(g.attributes.position.array, flat.array, forms);
      mesh.userData.smooth = { flat, soft: new THREE.BufferAttribute(normal, 3) };
    }
    const { flat, soft } = mesh.userData.smooth;
    g.setAttribute('normal', active ? soft : flat);
  }
  function prepare() {
    built = true;
    // 最深的洞室在首次进入时才搭好。此时只处理刚加入的这一层。
    edge?.addEventListener('childadded', e => { if (active) e.child.traverse(rub); });
    // 一层松枝有三种材质，换形时仍然共用原来的面号和风向。
    if (world.firStarts.length) {
      flex = crownFlex(world);
      for (const tree of world.firStarts) for (let layer = 0; layer < 3; layer++) {
        const start = tree + layer * 48, shape = roundFir(world.pos, start, layer);
        if (!shape) continue;
        const branch = { shape, start };
        for (let k = start; k < start + 48; k++) trees.set(k, branch);
      }
    }
    const mask = new Uint8Array(world.count);
    for (const start of world.boxStarts) mask[start] = 1;
    // 即使自建世界里有大量窗框，额外面数也不超过原来场景的一成。
    let budget = Math.floor(world.count / 340);
    for (const mesh of meshes) {
      const { faces, def } = mesh.userData;
      if (!faces) continue;
      const boxes = [];
      let fir = false;
      if (canRound(def) && budget) {
        for (let i = 0; i < faces.length && budget; i++) {
          const t = faces[i];
          if (!mask[t] || faces[i + 9] !== t + 9) continue;
          boxes.push(i); budget--;
        }
      }
      if (trees.size && def.sway) fir = faces.some(t => trees.has(t));
      if (boxes.length || fir) batches.push({ mesh, source: mesh.geometry, faces, boxes, fir });
    }
  }
  function refresh() {
    if (!active) return;
    extra = 0;
    for (const b of batches) {
      // 改放第一件事时，只重建实际换过顶点的批次。闲置时不做检查。
      if (b.version !== b.source.attributes.position.version) press(b, world, trees, flex);
      b.mesh.geometry = b.soft;
      b.mesh.userData.faces = b.ids;
      extra += b.ids.length - b.faces.length;
    }
    renderer.shadowMap.needsUpdate = true;
  }
  function change(on) {
    if (on === active) return;
    active = on;
    if (!built) prepare();
    skin(on);
    edge?.traverse(rub);
    if (on) refresh();
    else for (const b of batches) {
      b.mesh.geometry = b.source;
      b.mesh.userData.faces = b.faces;
    }
    sun.shadow.radius = on ? (lite ? 4.3 : 8.6) : radius;
    renderer.shadowMap.needsUpdate = true;
  }
  return {
    change, refresh,
    get count() { return active ? extra / 34 : 0; },
    get extra() { return active ? extra : 0; },
    get enabled() { return active; },
  };
}
