// Entrance page: the photograph, and the same photograph reduced to its edges for the developer half. -> public/gate
import sharp from 'sharp'; import fs from 'node:fs'; import path from 'node:path';
const r = import.meta.dirname, out = path.join(r, '../public/gate'); fs.mkdirSync(out, { recursive: true });
await Promise.all(['wide', 'tall'].map(async k => {
  const src = path.join(r, 'images/web', `gate-${k}.webp`), { data, info: { width: W, height: H } } = await sharp(src).greyscale().blur(1.6).raw().toBuffer({ resolveWithObject: true });
  const px = Buffer.alloc(W * H * 4);
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
    const g = (a, b) => data[(y + b) * W + x + a], gx = g(1, -1) + 2 * g(1, 0) + g(1, 1) - g(-1, -1) - 2 * g(-1, 0) - g(-1, 1), gy = g(-1, 1) + 2 * g(0, 1) + g(1, 1) - g(-1, -1) - 2 * g(0, -1) - g(1, -1);
    const i = (y * W + x) * 4, m = Math.hypot(gx, gy); px[i] = 0xd9; px[i + 1] = 0xd7; px[i + 2] = 0xe8; px[i + 3] = Math.max(0, Math.min(255, (m - 26) * 2.1));
  }
  await Promise.all([sharp(src).webp({ quality: 84 }).toFile(`${out}/${k}.webp`), sharp(px, { raw: { width: W, height: H, channels: 4 } }).webp({ quality: 70, alphaQuality: 80 }).toFile(`${out}/${k}-lines.webp`),
    sharp(px, { raw: { width: W, height: H, channels: 4 } }).flatten({ background: '#22123A' }).jpeg().toFile(process.env.TEMP + `/gate-${k}.jpg`)]);
}));
