// Cartoons: every frame is a pure function of time, like the motion ads, plus a synthesised soundtrack.
// node cartoons/render.mjs cat                  full film, 1080x1920, 24 fps -> out/cartoons/cat.mp4, cat-web.mp4 (720 wide), cat.jpg
// node cartoons/render.mjs cat --at=1.5,12      review stills -> out/cartoons/cat_1.5.png, and a contact sheet cat_sheet.jpg
// node cartoons/render.mjs cat --from=8 --to=14 a short silent stretch -> out/cartoons/cat_8-14.mp4
import { chromium } from 'playwright'; import sharp from 'sharp'; import { spawn, execFileSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
import { writeWav } from './synth.mjs';
const here = import.meta.dirname, root = path.join(here, '..'), out = path.join(root, 'out/cartoons'), FPS = 24; fs.mkdirSync(out, { recursive: true }); fs.mkdirSync(root + '/out/.html', { recursive: true });
const args = process.argv.slice(2), id = args.find(a => !a.startsWith('--')), opt = k => args.find(a => a.startsWith(`--${k}=`))?.split('=')[1];
const film = (await import(pathToFileURL(path.join(here, id + '.mjs')))).default;
const img = n => { const f = path.join(root, 'images/web', n + '.webp'); if (!fs.existsSync(f)) throw new Error('missing image ' + n); return pathToFileURL(f).href; };
// Helpers available inside film.js: cl clamp, p progress of t between a and b, io ease in-out, out ease out, mix lerp, rnd seeded random, $ and $$.
const lib = `const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),p=(t,a,b)=>cl((t-a)/(b-a)),io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,out=x=>1-Math.pow(1-x,4),mix=(a,b,x)=>a+(b-a)*x,rnd=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)},$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];`;
const html = path.join(root, 'out/.html', id + '_cartoon.html');
fs.writeFileSync(html, `<!doctype html><meta charset=utf-8><style>*{margin:0;padding:0;box-sizing:border-box}html,body{width:1080px;height:1920px;overflow:hidden;background:#000}body{position:relative}.abs,.bg{position:absolute}.bg{inset:0;width:100%;height:100%;object-fit:cover}${film.css}</style><body>${film.html(img)}<script>${lib}${film.js};window.seek=seek;seek(0)</script>`);
const browser = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
async function open() {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } }); page.on('pageerror', e => { console.log('PAGE ERROR', e.message); process.exitCode = 1; });
  await page.goto(pathToFileURL(html).href, { waitUntil: 'load' }); await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map(i => i.decode())])); return page;
}
const at = opt('at')?.split(',').map(Number);
if (at) {
  const page = await open(), shots = [];
  for (const t of at) { await page.evaluate(t => seek(t), t); const b = await page.screenshot(); fs.writeFileSync(`${out}/${id}_${t}.png`, b); shots.push(b); }
  const w = 300, h = 533, cols = Math.min(6, shots.length);
  const tiles = await Promise.all(shots.map(async (b, i) => [{ input: await sharp(b).resize(w, h).toBuffer(), left: (i % cols) * (w + 6), top: Math.floor(i / cols) * (h + 26) }, { input: Buffer.from(`<svg width="${w}" height="20"><text x="4" y="15" font-size="15" font-family="Arial" fill="#fff">${at[i]} s</text></svg>`), left: (i % cols) * (w + 6), top: Math.floor(i / cols) * (h + 26) + h + 2 }]));
  await sharp({ create: { width: cols * (w + 6), height: Math.ceil(shots.length / cols) * (h + 26), channels: 3, background: '#444' } }).composite(tiles.flat()).jpeg({ quality: 85 }).toFile(`${out}/${id}_sheet.jpg`);
} else {
  const from = Number(opt('from') ?? 0), to = Number(opt('to') ?? film.dur), part = opt('from') || opt('to'), first = Math.round(from * FPS), last = Math.round(to * FPS), W = 4, size = Math.ceil((last - first) / W), tmp = path.join(out, `.${id}`); fs.mkdirSync(tmp, { recursive: true });
  const pieces = await Promise.all(Array.from({ length: W }, async (_, k) => {
    const page = await open(), f = path.join(tmp, k + '.mp4');
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', FPS, '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', f], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = first + k * size; i < Math.min(last, first + (k + 1) * size); i++) { await page.evaluate(t => seek(t), i / FPS); const b = await page.screenshot({ type: 'jpeg', quality: 95 }); if (!ff.stdin.write(b)) await new Promise(r => ff.stdin.once('drain', r)); if (!part && i === Math.round(film.poster * FPS)) fs.writeFileSync(`${out}/${id}.jpg`, b); }
    ff.stdin.end(); await new Promise(r => ff.on('close', r)); await page.close(); return f;
  }));
  const list = path.join(tmp, 'list.txt'); fs.writeFileSync(list, pieces.map(f => `file '${f.replaceAll('\\', '/')}'`).join('\n'));
  const run = a => execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...a], { stdio: 'inherit' });
  if (part) run(['-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', `${out}/${id}_${from}-${to}.mp4`]);
  else {
    const wav = path.join(tmp, 'sound.wav'); writeWav(wav, film.dur, film.sound);
    run(['-f', 'concat', '-safe', '0', '-i', list, '-i', wav, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-t', String(film.dur), '-movflags', '+faststart', `${out}/${id}.mp4`]);
    run(['-i', `${out}/${id}.mp4`, '-vf', 'scale=720:-2', '-c:v', 'libx264', '-preset', 'slow', '-crf', '24', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', `${out}/${id}-web.mp4`]);
    console.log(id, last - first, 'frames,', (fs.statSync(`${out}/${id}-web.mp4`).size / 1e6).toFixed(1), 'MB web');
  }
}
await browser.close();
