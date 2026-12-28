// raw -> web for "Two umbrellas". Every generated picture is taken apart into two inks (petrol, coral) and printed again:
// solid tints become coarse dots, the coral plate sits a few pixels off, green is keyed out. node cartoons/umbrellas-plates.mjs [id ...]
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), sharp = createRequire(path.join(root, 'x.js'))('sharp');
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), PAP = hex('#F7ECD8'), lg = (c, b = PAP) => c.map((v, i) => -Math.log(Math.max(2, v) / b[i]));
const PO = lg(hex('#29566A')), P = lg(hex('#0E4A58')), C = lg(hex('#F2705F')), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], pp = dot(P, P), cc = dot(C, C), pc = dot(P, C), det = pp * cc - pc * pc;
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
// wash: rain-grey added everywhere; solid: how strong a full ink prints; pitch: dot spacing in plate pixels
const SET = { street: { wash: .1, solid: .74, coral: .55, pitch: 13, key: 1 }, bank: { wash: .08, solid: .55, coral: .6, pitch: 13, key: 1, mass: 1 }, wide: { wash: 0, solid: 1.12, coral: .95, pitch: 11 }, props: { wash: .06, solid: 1.1, coral: .95, pitch: 13, key: 1 } };
const ids = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync(path.join(root, 'images/raw')).filter(f => /^umbrellas-/.test(f) && !/ref/.test(f)).map(f => f.replace('.png', ''));
for (const id of ids) {
  const o = SET[Object.keys(SET).find(k => id.includes(k))], { data, info: { width: w, height: h } } = await sharp(path.join(root, `images/raw/${id}.png`)).ensureAlpha().raw().toBuffer({ resolveWithObject: true }), N = w * h;
  const A = new Float32Array(N), pd = new Float32Array(N), cd = new Float32Array(N), dist = new Uint8Array(N);
  for (let i = 0; i < N; i++) { let r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2]; const k = o.key ? g - Math.max(r, b) : 0, a = 1 - ss(20, 150, k); A[i] = a; if (o.key && k > 14) { pd[i] = 1; cd[i] = 0; continue; } const d = lg([r, g, b]), x = dot(d, P), y = dot(d, C); pd[i] = cl((x * cc - y * pc) / det, 0, 1.15); cd[i] = cl((y * pp - x * pc) / det, 0, 1.1); }
  if (o.mass) { // keep only what hangs together with the bottom edge: loose strokes in the sky go
    const seen = new Uint8Array(N), st = []; for (let x = 0; x < w; x++) st.push((h - 1) * w + x); while (st.length) { const i = st.pop(); if (seen[i] || A[i] < .5) continue; seen[i] = 1; const x = i % w; if (x) st.push(i - 1); if (x < w - 1) st.push(i + 1); if (i >= w) st.push(i - w); if (i < N - w) st.push(i + w); }
    for (let i = 0; i < N; i++) if (!seen[i]) { let near = 0; for (const j of [i - 1, i + 1, i - w, i + w]) near ||= seen[j]; if (!near) A[i] = 0; } }
  if (o.mass) for (let y = Math.round(h * .716); y < h; y++) for (let x = 0; x < w; x++) { pd[y * w + x] = 1; cd[y * w + x] = 0; } // plain water, the waves move and are drawn in the film
  const out = Buffer.alloc(N * 4), T = o.pitch, c45 = Math.SQRT1_2;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x, u = (x + y) * c45 / T, v = (x - y) * c45 / T, du = u - Math.round(u), dv = v - Math.round(v), R = Math.hypot(du, dv);
    const tone = pd[i], solid = ss(.62, .9, tone); let q = tone * .62; const tint = cl(tone * .8 - .05, 0, .55) * (1 - solid); if (tone > .12) { const rr = Math.sqrt(tint / Math.PI) * .98; q += ss(rr + .055, rr - .055, R) * .2 * (1 - solid); } q = q * (1 - solid) + solid * tone * o.solid + o.wash;
    const j = y >= 3 && x >= 5 ? i - 3 * w - 5 : i, ct = A[j] > .5 ? cd[j] : cd[i], cq = ct * o.coral;
    for (let k = 0; k < 3; k++) out[i * 4 + k] = Math.round(PAP[k] * Math.exp(-(q * PO[k] + cq * C[k]))); out[i * 4 + 3] = Math.round(255 * A[i]); }
  await sharp(out, { raw: { width: w, height: h, channels: 4 } }).webp({ quality: 90, alphaQuality: 100, smartSubsample: true }).toFile(path.join(root, `images/web/${id}.webp`)); console.log(id, w, h);
}
