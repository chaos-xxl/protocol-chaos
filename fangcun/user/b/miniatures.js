// 活动的小动物和行人。局部 +x 朝前，y 向上，z 向右。各关节只作刚性变换和等比缩放。
// 颜色、拓扑和关节归属一次建好。整组只上传一份位置和法线，共用一个不透明材质。
import * as THREE from 'three';

export function joint(parent, x = 0, y = 0, z = 0) {
  const part = new THREE.Object3D();
  part.position.set(x, y, z);
  part.rotation.order = 'YZX';
  parent.add(part);
  return part;
}

export function miniatures() {
  const root = new THREE.Object3D(), positions = [], colors = [], indices = [], spans = [];
  const tint = new THREE.Color();
  function vertex(x, y, z, color) {
    positions.push(x, y, z);
    tint.setHex(color);
    colors.push(tint.r, tint.g, tint.b);
  }
  function begin(part) {
    const last = spans[spans.length - 1];
    if (last?.part !== part) spans.push({ part, start: positions.length });
    return positions.length / 3;
  }
  // 依次连接横截面。可在背、侧、腹分色，适合画弯曲的鱼背和收尖的鸟尾。
  function body(part, rings, back, belly = back, side = back, n = 8) {
    const base = begin(part);
    for (let i = 0; i < rings.length; i++) {
      const [x, y, h, w] = rings[i];
      for (let j = 0; j < n; j++) {
        const a = 2 * Math.PI * j / n, v = Math.cos(a);
        vertex(x, y + v * h, Math.sin(a) * w, v < -.25 ? belly : v > .25 ? back : side);
        if (i) {
          const p = base + (i - 1) * n + j, q = j === n - 1 ? p + 1 - n : p + 1;
          indices.push(p, q, p + n, q, q + n, p + n);
        }
      }
    }
  }
  function oval(part, color, x, y, z, rx, ry, rz, tilt = 0, yaw = 0) {
    const base = begin(part);
    const n = Math.max(rx, ry, rz) < .11 ? 6 : 8, m = n - 2;
    const c = Math.cos(tilt), s = Math.sin(tilt), l = Math.cos(yaw), k = Math.sin(yaw);
    for (let i = 0; i <= m; i++) {
      const b = i * Math.PI / m;
      for (let j = 0; j < n; j++) {
        const a = j * 2 * Math.PI / n, u = rx * Math.sin(b) * Math.cos(a);
        const v = ry * Math.cos(b), w = rz * Math.sin(b) * Math.sin(a), p = u * c - v * s;
        vertex(x + p * l + w * k, y + u * s + v * c, z - p * k + w * l, color);
        if (i) {
          const a0 = base + (i - 1) * n + j, a1 = j === n - 1 ? a0 + 1 - n : a0 + 1;
          if (i > 1) indices.push(a0, a1, a0 + n);
          if (i < m) indices.push(a1, a1 + n, a0 + n);
        }
      }
    }
  }
  function wing(part, color, ...corners) {
    const start = begin(part);
    for (let i = 0; i < corners.length; i++) {
      vertex(...corners[i], color);
      if (i > 1) indices.push(start, start + i - 1, start + i);
    }
  }
  function mount(scene, updates, lite) {
    if (!indices.length) return;
    const g = new THREE.BufferGeometry();
    g.setIndex(indices);
    g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    g.computeVertexNormals();
    const p = g.attributes.position, n = g.attributes.normal;
    const base = p.array.slice(), normals = n.array.slice(), v = new THREE.Vector3();
    p.setUsage(THREE.DynamicDrawUsage); n.setUsage(THREE.DynamicDrawUsage);
    const mesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: .83 }));
    mesh.castShadow = !lite;
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    scene.add(mesh);
    // 路线和姿势先算完，再将一个关节所带的连续顶点一起变换到世界坐标。
    updates.push(() => {
      root.updateMatrixWorld(true);
      for (let j = 0; j < spans.length; j++) {
        const span = spans[j], mat = span.part.matrixWorld;
        const end = j + 1 < spans.length ? spans[j + 1].start : base.length;
        for (let i = span.start; i < end; i += 3) {
          v.fromArray(base, i).applyMatrix4(mat).toArray(p.array, i);
          v.fromArray(normals, i).transformDirection(mat).toArray(n.array, i);
        }
      }
      p.needsUpdate = n.needsUpdate = true;
    });
  }
  return { root, body, oval, wing, mount };
}
