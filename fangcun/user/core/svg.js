// 把一个单色 SVG 标志（Simple Icons 那种：一个 viewBox、几条 path）变成 w × h 的黑白格子，
// 用来画招牌。不依赖浏览器，在 Node 里也能跑。只认 path 的 d 属性，支持 M L H V C S Q T A Z 和小写。

function parsePath(d) {
  let i = 0;
  const n = d.length;
  const skip = () => { while (i < n && /[\s,]/.test(d[i])) i++; };
  const isCmd = () => { skip(); return i < n && /[a-zA-Z]/.test(d[i]); };
  const num = () => {
    skip();
    const m = /^[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?/.exec(d.slice(i));
    if (!m) throw new Error(`SVG path 读不懂：…${d.slice(i, i + 12)}`);
    i += m[0].length;
    return parseFloat(m[0]);
  };
  const flag = () => { skip(); const c = d[i++]; if (c !== '0' && c !== '1') throw new Error('SVG 弧线标志不对'); return c === '1'; };
  const polys = [];
  let cur = null, x = 0, y = 0, sx = 0, sy = 0, cmd = null, lcx = 0, lcy = 0, lqx = 0, lqy = 0, prev = '';
  const line = (nx, ny) => { cur.push([nx, ny]); x = nx; y = ny; };
  const cubic = (x1, y1, x2, y2, x3, y3) => {
    const x0 = x, y0 = y;
    for (let k = 1; k <= 12; k++) {
      const t = k / 12, u = 1 - t;
      cur.push([u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3, u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3]);
    }
    x = x3; y = y3; lcx = x2; lcy = y2;
  };
  const quad = (x1, y1, x2, y2) => {
    const x0 = x, y0 = y;
    for (let k = 1; k <= 8; k++) {
      const t = k / 8, u = 1 - t;
      cur.push([u * u * x0 + 2 * u * t * x1 + t * t * x2, u * u * y0 + 2 * u * t * y1 + t * t * y2]);
    }
    x = x2; y = y2; lqx = x1; lqy = y1;
  };
  const arc = (rx, ry, rot, large, sweep, x2, y2) => {
    const x1 = x, y1 = y;
    if (rx === 0 || ry === 0) { line(x2, y2); return; }
    rx = Math.abs(rx); ry = Math.abs(ry);
    const phi = (rot * Math.PI) / 180, cp = Math.cos(phi), sp = Math.sin(phi);
    const dx = (x1 - x2) / 2, dy = (y1 - y2) / 2;
    const xp = cp * dx + sp * dy, yp = -sp * dx + cp * dy;
    const lam = (xp * xp) / (rx * rx) + (yp * yp) / (ry * ry);
    if (lam > 1) { rx *= Math.sqrt(lam); ry *= Math.sqrt(lam); }
    const num2 = rx * rx * ry * ry - rx * rx * yp * yp - ry * ry * xp * xp;
    let coef = Math.sqrt(Math.max(0, num2 / (rx * rx * yp * yp + ry * ry * xp * xp)));
    if (large === sweep) coef = -coef;
    const cxp = (coef * rx * yp) / ry, cyp = (-coef * ry * xp) / rx;
    const cx = cp * cxp - sp * cyp + (x1 + x2) / 2, cy = sp * cxp + cp * cyp + (y1 + y2) / 2;
    const ang = (ux, uy, vx, vy) => { const a = Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy); return a; };
    const t1 = ang(1, 0, (xp - cxp) / rx, (yp - cyp) / ry);
    let dt = ang((xp - cxp) / rx, (yp - cyp) / ry, (-xp - cxp) / rx, (-yp - cyp) / ry);
    if (!sweep && dt > 0) dt -= 2 * Math.PI;
    if (sweep && dt < 0) dt += 2 * Math.PI;
    const steps = Math.max(4, Math.ceil(Math.abs(dt) / (Math.PI / 12)));
    for (let k = 1; k <= steps; k++) {
      const t = t1 + (dt * k) / steps;
      cur.push([cx + rx * Math.cos(t) * cp - ry * Math.sin(t) * sp, cy + rx * Math.cos(t) * sp + ry * Math.sin(t) * cp]);
    }
    x = x2; y = y2;
  };
  while (true) {
    skip();
    if (i >= n) break;
    if (isCmd()) cmd = d[i++];
    else if (!cmd) throw new Error('SVG path 开头不是命令');
    const rel = cmd === cmd.toLowerCase(), C = cmd.toUpperCase();
    const ox = rel ? x : 0, oy = rel ? y : 0;
    if (C === 'Z') {
      if (cur) { x = sx; y = sy; }
      prev = 'Z'; cmd = null; continue;
    }
    if (C === 'M') {
      const nx = num() + ox, ny = num() + oy;
      cur = [[nx, ny]]; polys.push(cur); x = sx = nx; y = sy = ny;
      cmd = rel ? 'l' : 'L'; prev = 'M'; continue;
    }
    if (!cur) { cur = [[x, y]]; polys.push(cur); }
    if (prev === 'Z') { cur = [[x, y]]; polys.push(cur); }
    if (C === 'L') line(num() + ox, num() + oy);
    else if (C === 'H') line(num() + ox, y);
    else if (C === 'V') line(x, num() + oy);
    else if (C === 'C') { const a = num() + ox, b = num() + oy, c = num() + ox, e = num() + oy, f = num() + ox, g = num() + oy; cubic(a, b, c, e, f, g); }
    else if (C === 'S') {
      const rx1 = /[CS]/.test(prev) ? 2 * x - lcx : x, ry1 = /[CS]/.test(prev) ? 2 * y - lcy : y;
      const c = num() + ox, e = num() + oy, f = num() + ox, g = num() + oy; cubic(rx1, ry1, c, e, f, g);
    } else if (C === 'Q') { const a = num() + ox, b = num() + oy, c = num() + ox, e = num() + oy; quad(a, b, c, e); }
    else if (C === 'T') {
      const qx = /[QT]/.test(prev) ? 2 * x - lqx : x, qy = /[QT]/.test(prev) ? 2 * y - lqy : y;
      const c = num() + ox, e = num() + oy; quad(qx, qy, c, e);
    } else if (C === 'A') {
      const rx = num(), ry = num(), rot = num(), large = flag(), sweep = flag(), ex = num() + ox, ey = num() + oy;
      arc(rx, ry, rot, large, sweep, ex, ey);
    } else throw new Error(`SVG 命令不支持：${cmd}`);
    prev = C;
  }
  return polys.filter((p) => p.length > 2);
}

/** svgText → { w, h, data }，data[y * w + x] 为 1 的格子在标志里（非零环绕规则）。 */
export function svgMask(svgText, w, h, pad = 0.06) {
  const vb = /viewBox="([^"]+)"/.exec(svgText)?.[1].split(/[\s,]+/).map(Number) || [0, 0, 24, 24];
  const polys = [...svgText.matchAll(/<path[^>]*\sd="([^"]+)"/g)].flatMap((m) => parsePath(m[1]));
  const data = new Uint8Array(w * h);
  const sx = vb[2] * (1 + 2 * pad), sy = vb[3] * (1 + 2 * pad), x0 = vb[0] - vb[2] * pad, y0 = vb[1] - vb[3] * pad;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const px = x0 + ((i + 0.5) / w) * sx, py = y0 + ((j + 0.5) / h) * sy;
    let wind = 0;
    for (const p of polys) for (let k = 0; k < p.length; k++) {
      const [ax, ay] = p[k], [bx, by] = p[(k + 1) % p.length];
      if (ay <= py) { if (by > py && (bx - ax) * (py - ay) - (px - ax) * (by - ay) > 0) wind++; }
      else if (by <= py && (bx - ax) * (py - ay) - (px - ax) * (by - ay) < 0) wind--;
    }
    data[j * w + i] = wind !== 0 ? 1 : 0;
  }
  return { w, h, data };
}
