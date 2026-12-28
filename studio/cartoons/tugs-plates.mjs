// raw -> web for "Two tugs". Green window openings become holes, green spill at their edge turns into the ink colour,
// and the holes are listed so the film can put people and light behind them. node cartoons/tugs-plates.mjs [id ...]
import fs from 'node:fs'; import { fileURLToPath } from 'node:url'; import sharp from 'sharp';
const raw = fileURLToPath(new URL('../images/raw/', import.meta.url)), web = fileURLToPath(new URL('../images/web/', import.meta.url));
const ids = process.argv.length > 2 ? process.argv.slice(2) : fs.readdirSync(raw).filter(f => /^tugs-.*\.png$/.test(f)).map(f => f.slice(0, -4));
for (const id of ids) {
  const { data: d, info: { width: w, height: h } } = await sharp(raw + id + '.png').ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const keyed = /wall|far|city|inside/.test(id), holes = [];
  if (keyed) {
    const key = new Float32Array(w * h);
    for (let i = 0; i < w * h; i++) { const r = d[i * 4], g = d[i * 4 + 1], b = d[i * 4 + 2]; key[i] = Math.min(1, Math.max(0, (g - Math.max(r, b) - 26) / 110)); }
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x; let near = 0; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) { const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < w && Y < h) near = Math.max(near, key[Y * w + X]); }
      if (near < .4) continue; const o = i * 4, m = Math.max(d[o], d[o + 2]), k = Math.max(0, d[o + 1] - m);
      if (key[i] > 0) { d[o + 3] = Math.round(255 * (1 - key[i])); d[o] = 24; d[o + 1] = 26; d[o + 2] = 66; } else if (k > 0) d[o + 1] = m;
    }
    // connected holes, biggest first: centre and size as fractions of the plate
    const seen = new Uint8Array(w * h);
    for (let s = 0; s < w * h; s++) { if (seen[s] || key[s] < .9) continue; const st = [s]; seen[s] = 1; let n = 0, x0 = w, x1 = 0, y0 = h, y1 = 0; while (st.length) { const i = st.pop(), x = i % w, y = (i / w) | 0; n++; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); for (const j of [x > 0 && i - 1, x < w - 1 && i + 1, i - w, i + w]) if (j !== false && j >= 0 && j < w * h && !seen[j] && key[j] > .6) { seen[j] = 1; st.push(j); } } if (n > 24) holes.push([x0, y0, x1 - x0 + 1, y1 - y0 + 1]); }
    holes.sort((a, b) => b[2] * b[3] - a[2] * a[3]);
  }
  await sharp(d, { raw: { width: w, height: h, channels: 4 } }).webp({ quality: 92, alphaQuality: 100, smartSubsample: true }).toFile(web + id + '.webp');
  console.log(id, w + 'x' + h, holes.length ? JSON.stringify(holes) : '');
}
