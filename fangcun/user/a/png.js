// 最小的 PNG 编码器（只在 Node 里用）：默认 RGBA，商店图标可选纯 RGB。
import zlib from 'node:zlib';

// Node 20 的早期版本尚无 zlib.crc32。小图只在导出时算一次校验。
const crc32 = zlib.crc32 || (bytes => {
  let crc = -1;
  for (const byte of bytes) {
    crc ^= byte;
    for (let j = 0; j < 8; j++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
  }
  return ~crc >>> 0;
});

export function encodePng(pixels, w, h, scale = 1, opaque = false) {
  const channels = opaque ? 3 : 4;
  const W = w * scale, H = h * scale, row = W * channels + 1, raw = Buffer.alloc(row * H);
  for (let y = 0; y < H; y++) {
    const src = ((y / scale) | 0) * w;
    for (let x = 0; x < W; x++) {
      const pixel = pixels[src + ((x / scale) | 0)], offset = y * row + 1 + x * channels;
      if (opaque) raw.writeUIntLE(pixel & 0xffffff, offset, 3);
      else raw.writeUInt32LE(pixel, offset);
    }
  }
  const chunk = (type, data) => {
    const len = Buffer.alloc(4), crc = Buffer.alloc(4), td = Buffer.concat([Buffer.from(type), data]);
    len.writeUInt32BE(data.length); crc.writeUInt32BE(crc32(td) >>> 0);
    return Buffer.concat([len, td, crc]);
  };
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(W, 0); ihdr.writeUInt32BE(H, 4); ihdr[8] = 8; ihdr[9] = opaque ? 2 : 6;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}
