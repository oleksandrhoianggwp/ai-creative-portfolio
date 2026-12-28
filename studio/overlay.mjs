// The floor plan is multiplied onto the paper in kiln-4. This lifts the food, crumbs and cup off the photograph so they stay on top of it.
import sharp from 'sharp';
for (const id of ['kiln-4', 'kiln-4-tall']) {
  const { data, info } = await sharp(`images/web/${id}.webp`).removeAlpha().raw().toBuffer({ resolveWithObject: true }), { width: w, height: h } = info, a = Buffer.alloc(w * h);
  for (let i = 0; i < w * h; i++) { const r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2], mx = Math.max(r, g, b), s = (mx - Math.min(r, g, b)) / (mx || 1); a[i] = s > .3 || mx < 95 ? 255 : 0; }
  const mask = await sharp(a, { raw: { width: w, height: h, channels: 1 } }).median(7).blur(1.4).extractChannel(0).raw().toBuffer();
  await sharp(data, { raw: { width: w, height: h, channels: 3 } }).joinChannel(mask, { raw: { width: w, height: h, channels: 1 } }).webp({ quality: 92, alphaQuality: 95 }).toFile(`images/web/${id}-over.webp`);
}
