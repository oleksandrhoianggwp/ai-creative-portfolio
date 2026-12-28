// raw -> web for "Over the wall". Plates stay plain WebP; the dry-brush scan becomes a seamless white tile whose alpha is
// the paint, and a paper-grain tile is made from seeded noise. node cartoons/walls-plates.mjs [id ...]   (no id = everything)
import sharp from 'sharp'; import fs from 'node:fs'; import path from 'node:path';
const root = path.join(import.meta.dirname, '../images'), raw = path.join(root, 'raw'), web = path.join(root, 'web'); fs.mkdirSync(web, { recursive: true });
const ids = process.argv.slice(2).length ? process.argv.slice(2) : ['walls-grain', ...fs.readdirSync(raw).filter(f => /^walls-.*\.png$/.test(f)).map(f => f.slice(0, -4))];
const save = (buf, width, height, id) => sharp(buf, { raw: { width, height, channels: 4 } }).webp({ quality: 90, alphaQuality: 90 }).toFile(path.join(web, id + '.webp'));
for (const id of ids) {
  if (id === 'walls-grain') { // fibres: two octaves of soft noise plus speckle, dark and light, very low alpha
    const n = 512, d = Buffer.alloc(n * n * 4); let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647, lat = k => { const a = Array.from({ length: k * k }, r); return (x, y) => { const u = x / n * k, v = y / n * k, i = Math.floor(u), j = Math.floor(v), f = u - i, g = v - j, q = (a0, b0) => a[(b0 % k) * k + a0 % k]; return (q(i, j) * (1 - f) + q(i + 1, j) * f) * (1 - g) + (q(i, j + 1) * (1 - f) + q(i + 1, j + 1) * f) * g; }; };
    const A = lat(128), B = lat(256);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const v = (A(x, y) - .5) * .9 + (B(x, y) - .5) * .9 + (r() - .5) * .5, i = (y * n + x) * 4, c = v > 0 ? 255 : 58; d[i] = c; d[i + 1] = v > 0 ? 250 : 38; d[i + 2] = v > 0 ? 236 : 46; d[i + 3] = Math.min(255, Math.abs(v) * 150); }
    await save(d, n, n, id);
  } else if (id === 'walls-brush') {
    const n = 700, { data } = await sharp(path.join(raw, id + '.png')).extract(await sharp(path.join(raw, id + '.png')).metadata().then(m => ({ left: Math.round(m.width * .08), top: Math.round(m.height * .08), width: Math.round(m.width * .84), height: Math.round(m.height * .84) }))).resize(n, n).greyscale().raw().toBuffer({ resolveWithObject: true });
    const d = Buffer.alloc(n * n * 16, 255); // mirrored 2 x 2, so it tiles
    for (let y = 0; y < 2 * n; y++) for (let x = 0; x < 2 * n; x++) d[(y * 2 * n + x) * 4 + 3] = Math.min(255, Math.max(0, (data[(y < n ? y : 2 * n - 1 - y) * n + (x < n ? x : 2 * n - 1 - x)] - 40) * 1.35));
    await save(d, 2 * n, 2 * n, id);
  } else await sharp(path.join(raw, id + '.png')).webp({ quality: 90, smartSubsample: true }).toFile(path.join(web, id + '.webp'));
  console.log(id);
}
