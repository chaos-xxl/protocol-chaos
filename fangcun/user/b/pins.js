// 圆点和引线共用可见性判断。正交镜头下，先把每一小块面投到屏幕平面，
// 只对落入候选位置的块求交。只在相机变化时执行，不读回 GPU，不随海浪每帧重排。
const likely = ['cottage', 'shop', 'flat', 'house', 'boat', 'ski_lift', 'greenhouse', 'tent', 'rose_arch',
  'stroller', 'medals', 'finish_arch', 'landmark', 'bike', 'surfboard', 'dog', 'cat', 'rose', 'pond', 'track', 'studio', 'office'];
const offsets = [0, -.06, .14, -.18, -.15, -.18, 0, .16, .22, .08, -.22, .08, 0, -.33, .32, -.08, -.32, -.08, .08, .32];
const roomTypes = ['cottage', 'shop', 'flat', 'house', 'studio', 'office'];

// 父子关系从绘制范围取得。两间房都有猫时，不会从一间穿墙指向另一间。
export function groupPins(entries) {
  const pins = entries.map(f => ({
    f, parent: null, children: 0, room: typeof f.inside === 'string' ? f.inside : null,
    x: 0, y: 0, matches: true, rank: f.landStory ? 0 : f.chamber ? [1, 4, -1, 5][f.chamber.key] : likely.indexOf(f.kind),
  }));
  for (const p of pins) {
    if (!p.f.inside) continue;
    const f = p.f;
    for (const b of pins) {
      if (p === b || !roomTypes.includes(b.f.kind) || b.f.start > f.start || b.f.end < f.end) continue;
      if (!p.parent || p.parent.f.end - p.parent.f.start > b.f.end - b.f.start) p.parent = b;
    }
    if (p.parent) {
      p.parent.children++;
      if (p.room) p.parent.room ??= p.room;
    }
  }
  return pins;
}

export function surfaceLocator(world, face, { chunks, visible, cover }) {
  const { pos } = world;
  const box = new Float32Array(chunks.length * 5);
  let xx, xy, xz, yx, yy, yz, zx, zy, zz, x0, y0, scale, cut;
  // x 向右，y 向下，z 指向眼睛，都用积木的原坐标。平移缩放时复用已经算好的遮挡范围。
  function frame(camera, width, height, hidden) {
    const e = camera.matrixWorld.elements, m = camera.projectionMatrix.elements;
    scale = m[0] * width * .5;
    x0 = (1 + m[12]) * width * .5 - scale * (e[12] * e[0] + e[13] * e[1] + e[14] * e[2]);
    y0 = (1 - m[13]) * height * .5 + scale * (e[12] * e[4] + e[13] * e[5] + e[14] * e[6]);
    cut = hidden;
    if (zx === e[8] && zy === -e[10] && zz === e[9]) return;
    xx = e[0]; xy = -e[2]; xz = e[1];
    yx = -e[4]; yy = e[6]; yz = -e[5];
    zx = e[8]; zy = -e[10]; zz = e[9];
    for (let i = 0; i < chunks.length; i++) {
      const b = chunks[i], j = i * 5;
      box[j] = b.x * xx + b.y * xy + b.z * xz;
      box[j + 1] = b.x * yx + b.y * yy + b.z * yz;
      box[j + 2] = Math.abs(xx) * b.dx + Math.abs(xy) * b.dy + Math.abs(xz) * b.dz + .0001;
      box[j + 3] = Math.abs(yx) * b.dx + Math.abs(yy) * b.dy + Math.abs(yz) * b.dz + .0001;
      box[j + 4] = b.x * zx + b.y * zy + b.z * zz + b.r;
    }
  }

  // 取投影点上最前面的三角形，楼板和山会挡住后方。水面允许看见其下的物体。
  function front(x, y, wanted) {
    let best = -Infinity, first = -1;
    for (let i = 0, j = 0; i < chunks.length; i++, j += 5) {
      if (box[j + 4] < best || Math.abs(x - box[j]) > box[j + 2] || Math.abs(y - box[j + 1]) > box[j + 3]) continue;
      const block = chunks[i];
      for (let t = block.a, k = t * 9; t < block.b; t++, k += 9) {
        if ((!visible[t] && face[t] !== wanted) || (cut && cover[t] === cut)) continue;
        const a = pos[k], b = pos[k + 1], c = pos[k + 2];
        const dx = x - xx * a - xy * b - xz * c, dy = y - yx * a - yy * b - yz * c;
        const u = pos[k + 3] - a, v = pos[k + 4] - b, w = pos[k + 5] - c;
        const p = pos[k + 6] - a, q = pos[k + 7] - b, r = pos[k + 8] - c;
        const ux = xx * u + xy * v + xz * w, vx = xx * p + xy * q + xz * r;
        if (dx < Math.min(0, ux, vx) || dx > Math.max(0, ux, vx)) continue;
        const uy = yx * u + yy * v + yz * w, vy = yx * p + yy * q + yz * r;
        const area = ux * vy - uy * vx;
        if (Math.abs(area) < 1e-10) continue;
        const l = (dx * vy - dy * vx) / area, m = (dy * ux - dx * uy) / area;
        if (l < 0 || m < 0 || l + m > 1) continue;
        const z = zx * (a + l * u + m * p) + zy * (b + l * v + m * q) + zz * (c + l * w + m * r);
        if (z > best) { best = z; first = face[t]; }
      }
    }
    return first;
  }

  function locate(p, leader, portrait) {
    const f = p.f, a = f.center, s = f.size;
    const u = xx * a[0] + xy * a[1] + xz * a[2], v = yx * a[0] + yy * a[1] + yz * a[2];
    const w = Math.abs(xx) * s[0] + Math.abs(xy) * s[1] + Math.abs(xz) * s[2];
    const h = Math.abs(yx) * s[0] + Math.abs(yy) * s[1] + Math.abs(yz) * s[2];
    // 注释指向主体偏外一侧，避开动物的眼睛。镂空物体再尝试实际面片的中心。
    for (let k = leader ? -2 : 0; k < offsets.length + (leader ? 48 : 12); k += 2) {
      let x, y;
      if (k >= offsets.length) {
        const n = (k - offsets.length) / 2;
        const i = f.start + Math.floor((f.end - f.start) * ((.37 + n * .61803) % 1));
        if (face[i] !== f.id) continue;
        const j = i * 9;
        const ax = (pos[j] + pos[j + 3] + pos[j + 6]) / 3;
        const ay = (pos[j + 1] + pos[j + 4] + pos[j + 7]) / 3;
        const az = (pos[j + 2] + pos[j + 5] + pos[j + 8]) / 3;
        x = xx * ax + xy * ay + xz * az;
        y = yx * ax + yy * ay + yz * az;
      } else {
        x = u + w * (k < 0 ? (portrait ? -.16 : .19) : offsets[k]);
        y = v + h * (k < 0 ? -.13 : offsets[k + 1]);
      }
      const px = Math.round(x0 + x * scale), py = Math.round(y0 + y * scale);
      if (front((px - x0) / scale, (py - y0) / scale, f.id) === f.id) {
        p.x = px; p.y = py;
        return true;
      }
    }
    return false;
  }
  return { frame, locate };
}
