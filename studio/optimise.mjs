// Cartoon plates and cut-outs have their own scripts in cartoons/, so they are skipped here.
// raw PNG from the generator -> full-resolution WebP kept in the repo (and used by the renderer)
import sharp from 'sharp'; import fs from 'node:fs'; import path from 'node:path';
const d = path.join(import.meta.dirname, 'images'); fs.mkdirSync(d + '/web', { recursive: true });
await Promise.all(fs.readdirSync(d + '/raw').filter(f => f.endsWith('.png') && !f.includes('.alt') && !/^(cat|squirrel|umbrellas|tugs|walls)-/.test(f)).map(async f => { const o = `${d}/web/${f.replace('.png', '.webp')}`, i = `${d}/raw/${f}`; if (!fs.existsSync(o) || fs.statSync(o).mtimeMs < fs.statSync(i).mtimeMs) { await sharp(i).webp({ quality: 93, smartSubsample: true }).toFile(o); console.log(f); } }));
