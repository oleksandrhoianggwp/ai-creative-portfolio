// Finished film -> website: 720 wide, broadcast colour range, -16 LUFS for phones, poster. node cartoons/publish.mjs cat squirrel
import { execFile } from 'node:child_process'; import { promisify } from 'node:util'; import fs from 'node:fs'; import path from 'node:path'; import sharp from 'sharp';
const run = promisify(execFile), r = path.join(import.meta.dirname, '../out/cartoons'), out = path.join(import.meta.dirname, '../../public/cartoons'); fs.mkdirSync(out, { recursive: true });
const POSTER = { squirrel: 3 }, CRF = { tugs: 30, umbrellas: 32, walls: 27 }; // printed grain is expensive, so grainy films take a higher value
await Promise.all(process.argv.slice(2).map(async id => {
  const { stderr } = await run('ffmpeg', ['-hide_banner', '-i', `${r}/${id}.mp4`, '-vn', '-af', 'ebur128', '-f', 'null', '-'], { maxBuffer: 1e8 });
  const gain = -16 - Number(stderr.match(/I:\s+(-[\d.]+) LUFS\s+Threshold[\s\S]*$/)[1]);
  await run('ffmpeg', ['-v', 'error', '-y', '-i', `${r}/${id}.mp4`, '-vf', 'scale=720:-2:flags=lanczos:out_range=tv:out_color_matrix=bt709,format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-crf', String(CRF[id] ?? 26), '-tune', 'animation',
    '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', '-af', `volume=${gain.toFixed(1)}dB,alimiter=limit=0.84:level=disabled`, '-ar', '44100', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', `${out}/${id}.mp4`]);
  if (POSTER[id]) await run('ffmpeg', ['-v', 'error', '-y', '-ss', String(POSTER[id]), '-i', `${r}/${id}.mp4`, '-frames:v', '1', '-q:v', '2', `${r}/${id}.jpg`]);
  await sharp(`${r}/${id}.jpg`).resize(720).webp({ quality: 84 }).toFile(`${out}/${id}.webp`);
  console.log(id, `gain ${gain.toFixed(1)} dB`, (fs.statSync(`${out}/${id}.mp4`).size / 1e6).toFixed(1) + ' MB');
}));
