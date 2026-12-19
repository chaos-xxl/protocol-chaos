// 和 Mac 菜单栏版本同一座灯塔。按像素尺寸生成电脑和手机图标，Android 复用这组路径。
import { encodePng } from '../user/a/png.js';

const loop = (x, y, r) => Array.from({ length: 32 }, (_, i) => {
  const a = 2 * Math.PI * i / 32;
  return [x + Math.cos(a) * r, y + Math.sin(a) * r];
});
const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
const layers = [
  ['FFCF76', loop(86, 38, 10)],
  ['9B593E', [[17, 74], [63, 94], [111, 74], [111, 86], [64, 107], [17, 86]]],
  ['CA7850', [[64, 94], [111, 73], [111, 86], [64, 107]]],
  ['369998', [[17, 64], [63, 84], [111, 64], [111, 75], [64, 95], [17, 75]]],
  ['68C2BA', [[17, 64], [64, 43], [111, 64], [64, 85]]],
  ['F2C880', [[27, 63], [62, 47], [98, 62], [62, 77]]],
  ['8DAB59', [[27, 62], [63, 44], [90, 58], [62, 71]]],
  ['739B58', loop(37, 51, 9)], ['B5C96D', loop(42, 45, 8)],
  ['FFECCD', [[48, 63], [68, 63], [64, 38], [52, 38]]],
  ['EF6841', [[50, 54], [66, 54], [65, 47], [51, 47]]],
  ['834C37', rect(55, 55, 5, 9)], ['FFDA74', rect(50, 29, 16, 9)],
  ['B84630', rect(46, 37, 24, 4)], ['F26B44', [[45, 30], [58, 19], [71, 30]]],
  ['FFEECB', rect(75, 77, 12, 3)], ['DBF0CB', rect(87, 68, 9, 2)],
];

export function vector() {
  const shapes = layers.map(([c, p]) => {
    const points = p.map(([x, y]) => x.toFixed(2) + ',' + y.toFixed(2));
    return `  <path android:fillColor="#${c}" android:pathData="M${points.join(' L')} Z"/>`;
  });
  return `<vector xmlns:android="http://schemas.android.com/apk/res/android" android:width="48dp" android:height="48dp" android:viewportWidth="128" android:viewportHeight="128">
  <path android:fillColor="#184339" android:pathData="M32,4 H96 Q124,4 124,32 V96 Q124,124 96,124 H32 Q4,124 4,96 V32 Q4,4 32,4 Z"/>
${shapes.join('\n')}
</vector>`;
}

function inside(x, y, poly) {
  let odd = false, prev = poly.at(-1);
  for (const p of poly) {
    if ((p[1] < y) !== (prev[1] < y) && x < p[0] + (prev[0] - p[0]) * (y - p[1]) / (prev[1] - p[1])) odd = !odd;
    prev = p;
  }
  return odd;
}

function badge(size, square = false) {
  const points = new Uint32Array(size * size), samples = size < 48 ? 5 : 2;
  const front = [...layers].reverse().map(([c, p]) => [Number.parseInt(c, 16), p]);
  for (let i = 0; i < points.length; i++) {
    let r = 0, g = 0, b = 0, n = 0;
    for (let j = 0; j < samples; j++) for (let k = 0; k < samples; k++) {
      const x = (i % size + (j + .5) / samples) * 128 / size;
      const y = (Math.floor(i / size) + (k + .5) / samples) * 128 / size;
      if (!square && Math.hypot(Math.max(0, Math.abs(x - 64) - 34), Math.max(0, Math.abs(y - 64) - 34)) > 26) continue;
      let color = 0x184339;
      for (const [c, p] of front) if (inside(x, y, p)) { color = c; break; }
      r += color >>> 16; g += (color >>> 8) & 255; b += color & 255; n++;
    }
    if (n) points[i] = Math.round(r / n) | Math.round(g / n) << 8 | Math.round(b / n) << 16 | Math.round(n * 255 / samples ** 2) << 24;
  }
  return encodePng(points, size, size, 1, square);
}

export function iosIcon() { return badge(1024, true); }

export function windowsIcon() {
  const sizes = [16, 20, 24, 32, 48, 64, 128, 256];
  const header = Buffer.alloc(6 + 16 * sizes.length);
  header.writeUInt16LE(1, 2); header.writeUInt16LE(sizes.length, 4);
  let offset = header.length;
  const images = sizes.map((n, i) => {
    const data = badge(n), p = 6 + 16 * i;
    header[p] = header[p + 1] = n & 255;
    header.writeUInt16LE(1, p + 4); header.writeUInt16LE(32, p + 6);
    header.writeUInt32LE(data.length, p + 8); header.writeUInt32LE(offset, p + 12);
    offset += data.length;
    return data;
  });
  return Buffer.concat([header, ...images]);
}
