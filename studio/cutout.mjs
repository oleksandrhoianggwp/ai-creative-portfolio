// Cuts a red-garment figure out of its photo so type can run behind it. node cutout.mjs <id> <yMaxFraction>
import sharp from 'sharp'; import path from 'node:path';
const [, , id, yMax = '1'] = process.argv, dir = path.join(import.meta.dirname, 'images/raw');
const { data, info: { width: w, height: h } } = await sharp(path.join(dir, id + '.png')).removeAlpha().raw().toBuffer({ resolveWithObject: true });
let m = new Uint8Array(w * h); for (let i = 0; i < w * h; i++) { const [r, g, b] = [data[i * 3], data[i * 3 + 1], data[i * 3 + 2]]; m[i] = r - Math.max(g, b) > 34 ? 1 : 0; }
const comp = (src, val, seeds) => { const s = new Uint8Array(w * h), q = [...seeds].filter(i => src[i] === val); q.forEach(i => s[i] = 1); let n = 0; while (q.length) { const i = q.pop(); n++; const x = i % w; for (const j of [x && i - 1, x < w - 1 && i + 1, i - w, i + w]) if (j !== false && j >= 0 && j < w * h && !s[j] && src[j] === val) { s[j] = 1; q.push(j); } } return [s, n]; };
let best = [null, 0]; const seen = new Uint8Array(w * h);
for (let i = 0; i < w * h; i += 97) if (m[i] && !seen[i]) { const c = comp(m, 1, [i]); for (let k = 0; k < w * h; k++) if (c[0][k]) seen[k] = 1; if (c[1] > best[1]) best = c; }
const border = []; for (let x = 0; x < w; x++) border.push(x, (h - 1) * w + x); for (let y = 0; y < h; y++) border.push(y * w, y * w + w - 1);
const [out] = comp(best[0], 0, border); const a = Buffer.alloc(w * h); for (let i = 0; i < w * h; i++) a[i] = out[i] || i / w > h * +yMax ? 0 : 255;
const alpha = await sharp(a, { raw: { width: w, height: h, channels: 1 } }).blur(1.1).linear(1.5, -80).extractChannel(0).raw().toBuffer();
await sharp(data, { raw: { width: w, height: h, channels: 3 } }).joinChannel(alpha, { raw: { width: w, height: h, channels: 1 } }).png().toFile(path.join(dir, id + '-cut.png')); console.log(id, best[1]);
