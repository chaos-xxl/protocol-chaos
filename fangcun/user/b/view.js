// 相机只在用户操作时移动。场景自己的钟仍然由 life.js 管，截图、录制和交互能看同一时刻。
import * as THREE from 'three';

const rad = Math.PI / 180;
const turn = a => Math.atan2(Math.sin(a), Math.cos(a));
const limit = (x, lo, hi) => Math.max(lo, Math.min(hi, x));

export function cameraView({ camera, target, frame, sun, sunlight, renderer, angle, still, overview, onChange }) {
  const up = new THREE.Vector3(0, 1, 0), look = target.clone();
  const front = { x: target.x, y: target.y, z: target.z, az: 0, tilt: Math.asin(frame.se), zoom: 1 };
  // 对厚土层稍降视线，给瀑布和雾留出空间。光照仍以地表为中心。
  if (overview) Object.assign(front, overview);
  const pose = { ...front, az: angle * rad }, from = {}, to = {};
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let duration = 0, age = 0, spin = 0, travel = 0;
  // 保留同一个全窗画布。图注、目录只改变镜头构图，变焦和转动仍围绕被选中的物件。
  const span = camera.right - camera.left, aspect = (camera.top - camera.bottom) / span;
  let width = 0, height = 0, cx = 0, cy = 0, size = 0;
  let x0, y0, s0, x1, y1, s1, progress = 1;
  function compose(w, h, x, y, s) {
    if (w === width && h === height && x === x1 && y === y1 && s === s1) return;
    x0 = cx; y0 = cy; s0 = size;
    x1 = x; y1 = y; s1 = s;
    progress = !width || w !== width || h !== height || still || reduce.matches ? 1 : 0;
    width = w; height = h;
    if (progress === 1) { cx = x; cy = y; size = s; place(); }
  }
  function place(full = false) {
    const c = Math.cos(pose.tilt) * Math.SQRT1_2;
    look.set(pose.x, pose.y, pose.z);
    camera.position.set(c, Math.sin(pose.tilt), c).applyAxisAngle(up, pose.az).multiplyScalar(150).add(look);
    camera.lookAt(look);
    camera.zoom = pose.zoom;
    if (width && !full) {
      camera.right = span * width * 0.5 / size; camera.left = -camera.right;
      camera.top = span * height * 0.5 / size; camera.bottom = -camera.top;
      camera.setViewOffset(width, height, width / 2 - cx, height / 2 - cy, width, height);
    } else {
      camera.right = span / 2; camera.left = -camera.right;
      camera.top = span * aspect / 2; camera.bottom = -camera.top;
      camera.clearViewOffset();
    }
    camera.updateMatrixWorld();
    sun.position.copy(sunlight).applyAxisAngle(up, pose.az).multiplyScalar(60).add(target);
    renderer.shadowMap.needsUpdate = true;
    onChange?.(look, pose.tilt, full);
  }
  function stop() { duration = spin = 0; }
  // 临时切换取景不会打断正在进行的转场或惯性。用于存图、恢复原位。
  function frameAt(dest, full = false) { Object.assign(pose, dest); place(full); }
  function go(dest, seconds = 0.62, rise = 0) {
    stop();
    if (still || reduce.matches || !seconds) { frameAt(dest); return; }
    Object.assign(from, pose);
    Object.assign(to, dest);
    to.az = pose.az + turn(dest.az - pose.az);
    duration = seconds;
    travel = rise;
    age = 0;
  }
  function tick(dt) {
    const composeNow = progress < 1;
    if (composeNow) {
      progress = Math.min(1, progress + dt / .49);
      const u = progress * progress * (3 - 2 * progress);
      cx = x0 + (x1 - x0) * u;
      cy = y0 + (y1 - y0) * u;
      size = s0 + (s1 - s0) * u;
    }
    if (duration) {
      age += dt;
      const p = Math.min(1, age / duration), u = p * p * (3 - 2 * p);
      pose.x = from.x + (to.x - from.x) * u;
      pose.y = from.y + (to.y - from.y) * u;
      pose.z = from.z + (to.z - from.z) * u;
      pose.az = from.az + (to.az - from.az) * u;
      pose.tilt = from.tilt + (to.tilt - from.tilt) * u;
      // 倍率按对数插值。两个远处物件之间切换时先后退一点，免得镜头贴着墙穿过。
      const back = Math.min(1.7, Math.hypot(from.x - to.x, from.y - to.y, from.z - to.z) * 0.14);
      pose.zoom = from.zoom * (to.zoom / from.zoom) ** u / (1 + back * limit(Math.min(from.zoom, to.zoom) - 1, 0, 1) * 4 * u * (1 - u));
      // 沿线索跨过街区时先升高看清方向，越过中点才落到另一处。相邻两件物品不用拉回全景。
      if (travel) {
        const mid = 4 * u * (1 - u) * travel;
        pose.tilt += mid * Math.max(0, .68 - pose.tilt);
        pose.zoom *= Math.min(1, 1.28 / pose.zoom) ** mid;
      }
      if (p === 1) duration = 0;
    } else if (Math.abs(spin) > 0.001) {
      pose.az += spin * dt;
      spin *= Math.exp(-dt * 5);
    } else if (!composeNow) return;
    place();
  }
  function orbit(dx, dy = 0) {
    stop();
    pose.az += dx;
    pose.tilt = limit(pose.tilt + dy, 3 * rad, 74 * rad);
    place();
  }
  function zoom(by, x, y) {
    stop();
    const z = limit(pose.zoom * by, .9 * front.zoom, 21);
    // 全景里向鼠标或双指的中点走近。拉回全景时让世界回到中央。
    if (size && x != null && y != null) {
      const m = camera.matrixWorld.elements;
      const k = span / size * (1 / Math.max(1, pose.zoom) - 1 / Math.max(1, z));
      const a = (x - cx) * k, b = (cy - y) * k;
      const range = Math.min(16, Math.max(0, z - 1) * 14);
      pose.x = limit(pose.x + m[0] * a + m[4] * b, front.x - range, front.x + range);
      pose.y = limit(pose.y + m[1] * a + m[5] * b, front.y - range, front.y + range);
      pose.z = limit(pose.z + m[2] * a + m[6] * b, front.z - range, front.z + range);
    }
    pose.zoom = z;
    place();
  }
  function focus(f, follow = false) {
    const [x, y, z] = f.center, [w, d, h] = f.size;
    const tilt = f.elevation;
    const size = Math.max(Math.hypot(w, d) * 0.88, h + d * Math.sin(rad * tilt));
    // 池边有一整圈石头和芦苇。再走近一点，才能看见水下的鱼。
    const span = f.kind === 'pond' ? 34 : 21;
    const zoom = f.focus ? 4.3 : f.companion ? 8.6 : limit(span / Math.max(size, 0.4), 1.13, 12.6);
    const rise = follow ? limit((Math.hypot(x - pose.x, y + pose.z) - 2) / 8, 0, 1) : 0;
    go({ x, y: z, z: -y, az: f.angle * rad, tilt: tilt * rad, zoom }, .62 + .78 * rise, rise);
  }
  place();
  return {
    front, pose, go, frameAt, compose, focus, tick, orbit, zoom, stop,
    destination() { return { ...(duration ? to : pose) }; },
    step(deg) { stop(); pose.az = deg * rad; place(); },
    release(v) { if (!still && !reduce.matches) spin = limit(v, -3, 3); },
  };
}

// 一个手指拖动，两个手指捏合。移动超过阈值或用过第二根手指就不能再触发点选。
export function gestures(canvas, view, { pick, hover, leave, home, close, changed, stage = canvas, anchored }) {
  const navigable = e => e.target === canvas || e.target === stage || e.target.classList?.contains('fc-pin');
  const zoom = (by, x, y) => anchored?.() ? view.zoom(by, x, y) : view.zoom(by);
  const pointers = new Map();
  let moved = false, speed = 0, lastTime = 0, lastDistance = 0;
  function distance() {
    let first;
    for (const p of pointers.values()) {
      if (first) return Math.hypot(first.x - p.x, first.y - p.y);
      first = p;
    }
    return 0;
  }
  canvas.style.touchAction = 'none';
  stage.addEventListener('pointerdown', e => {
    if (e.button !== 0 || !navigable(e)) return;
    leave();
    view.stop();
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, node: e.target });
    moved = pointers.size > 1;
    speed = 0; lastTime = e.timeStamp; lastDistance = distance();
    stage.setPointerCapture(e.pointerId);
    canvas.style.cursor = 'grabbing';
  });
  stage.addEventListener('pointermove', e => {
    const p = pointers.get(e.pointerId);
    if (!p) { if (!pointers.size && e.pointerType === 'mouse' && e.target === canvas) hover(e); return; }
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    if (!moved && dx * dx + dy * dy < 25) return;
    moved = true;
    p.x = e.clientX; p.y = e.clientY;
    if (pointers.size > 1) {
      const d = distance();
      if (d > 5 && lastDistance > 5) {
        for (const other of pointers.values()) if (other !== p) {
          zoom(d / lastDistance, (other.x + p.x) / 2, (other.y + p.y) / 2);
          break;
        }
      }
      lastDistance = d; speed = 0;
    } else {
      const a = -dx * 0.006;
      view.orbit(a, dy * 0.004);
      speed = a / Math.max(0.008, (e.timeStamp - lastTime) / 1000);
      lastTime = e.timeStamp;
    }
    changed();
  });
  function release(e) {
    const p = pointers.get(e.pointerId);
    if (!p) return;
    pointers.delete(e.pointerId);
    if (pointers.size) { lastDistance = distance(); return; }
    canvas.style.cursor = 'grab';
    if (e.type !== 'pointerup') return;
    if (!moved && Math.hypot(e.clientX - p.x, e.clientY - p.y) < 5) pick(e, p.node);
    else if (e.timeStamp - lastTime < 80) view.release(speed);
  }
  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) stage.addEventListener(name, release);
  stage.addEventListener('pointerleave', leave);
  stage.addEventListener('wheel', e => {
    if (!navigable(e)) return;
    e.preventDefault(); leave();
    zoom(Math.exp(-limit(e.deltaY * (e.deltaMode === 1 ? 0.033 : 0.0016), -0.4, 0.4)), e.clientX, e.clientY);
    changed();
  }, { passive: false });
  stage.addEventListener('dblclick', e => { if (navigable(e)) home(); });
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest?.('input,select,textarea')) return;
    if (e.key === 'Escape') { close(); return; }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') view.orbit(e.key === 'ArrowLeft' ? 0.19 : -0.19);
    else if (e.key === '+' || e.key === '=') view.zoom(1.22);
    else if (e.key === '-') view.zoom(1 / 1.22);
    else if (e.key === '0') { home(); return; }
    else return;
    leave(); changed(); e.preventDefault();
  });
}
