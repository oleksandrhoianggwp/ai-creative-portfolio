// Finished film -> website: louder sound for phones, fast start, poster. node cartoons/publish.mjs cat squirrel
import { execFileSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path'; import sharp from 'sharp';
const r = path.join(import.meta.dirname, '../out/cartoons'), out = path.join(import.meta.dirname, '../../public/cartoons'); fs.mkdirSync(out, { recursive: true });
for (const id of process.argv.slice(2)) {
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', `${r}/${id}-web.mp4`, '-c:v', 'copy', '-af', 'volume=4dB,alimiter=limit=0.84:level=disabled', '-ar', '44100', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', `${out}/${id}.mp4`]);
  await sharp(`${r}/${id}.jpg`).resize(720).webp({ quality: 84 }).toFile(`${out}/${id}.webp`);
  console.log(id, (fs.statSync(`${out}/${id}.mp4`).size / 1e6).toFixed(1) + ' MB');
}
