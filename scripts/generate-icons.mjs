// Generates Logo15 raster icons into dist/ at build time.
// public/*.png icons predate Logo15 (old green mark) and binary uploads
// are not possible through the push tooling, so the build rasterises
// public/favicon.svg's shapes (navy ring, gold arch + handle) itself.
// Pure Node: zlib for PNG IDAT, no dependencies.
import { deflateSync } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const NAVY = [11, 45, 84];
const GOLD = [204, 161, 37];
const WHITE = [255, 255, 255];

// Point tests in the favicon.svg 80x80 viewBox.
function segDist(x, y, x1, y1, x2, y2) {
  const dx = x2 - x1, dy = y2 - y1;
  const t = Math.max(0, Math.min(1, ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(x - (x1 + t * dx), y - (y1 + t * dy));
}
function arch(x, y, cx, top, r, bottom) {
  if (y >= top && y <= bottom && Math.abs(x - cx) <= r) return true;
  return y < top && Math.hypot(x - cx, y - top) <= r;
}
function pixel(x, y) {
  if (segDist(x, y, 53, 53, 71, 71) <= 5) return GOLD; // handle
  const ring = Math.abs(Math.hypot(x - 35, y - 35) - 25) <= 4;
  if (arch(x, y, 35, 38, 3.5, 50)) return WHITE; // arch cutout
  if (arch(x, y, 35, 33, 10, 50)) return GOLD;
  if (ring) return NAVY;
  return WHITE;
}

function render(size) {
  const SS = 4; // supersample for antialiasing
  const rows = [];
  for (let j = 0; j < size; j++) {
    const row = Buffer.alloc(1 + size * 3);
    for (let i = 0; i < size; i++) {
      let r = 0, g = 0, b = 0;
      for (let sy = 0; sy < SS; sy++) for (let sx = 0; sx < SS; sx++) {
        const c = pixel(((i + (sx + 0.5) / SS) / size) * 80, ((j + (sy + 0.5) / SS) / size) * 80);
        r += c[0]; g += c[1]; b += c[2];
      }
      const n = SS * SS, o = 1 + i * 3;
      row[o] = Math.round(r / n); row[o + 1] = Math.round(g / n); row[o + 2] = Math.round(b / n);
    }
    rows.push(row);
  }
  return Buffer.concat(rows);
}

const CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
function crc32(buf) {
  let c = 0xffffffff;
  for (const byte of buf) c = CRC_TABLE[(c ^ byte) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}
function png(size) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0); ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; ihdr[9] = 2; // 8-bit RGB
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(render(size), { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}
function ico(sizes) {
  const images = sizes.map(png);
  const head = Buffer.alloc(6);
  head.writeUInt16LE(1, 2); head.writeUInt16LE(sizes.length, 4);
  let offset = 6 + sizes.length * 16;
  const entries = sizes.map((size, i) => {
    const e = Buffer.alloc(16);
    e[0] = size >= 256 ? 0 : size; e[1] = e[0];
    e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
    e.writeUInt32LE(images[i].length, 8); e.writeUInt32LE(offset, 12);
    offset += images[i].length;
    return e;
  });
  return Buffer.concat([head, ...entries, ...images]);
}

mkdirSync(dist, { recursive: true });
const files = {
  'favicon-16x16.png': png(16),
  'favicon-32x32.png': png(32),
  'icon-48.png': png(48),
  'icon-96.png': png(96),
  'apple-touch-icon.png': png(180),
  'icon-192.png': png(192),
  'icon-512.png': png(512),
  'favicon.ico': ico([16, 32, 48]),
};
for (const [name, data] of Object.entries(files)) {
  writeFileSync(join(dist, name), data);
  console.log(`icon ${name} ${data.length} bytes`);
}
