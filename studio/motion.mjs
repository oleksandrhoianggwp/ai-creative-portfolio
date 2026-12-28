// Motion ads: every frame is a pure function of time, captured with Playwright and encoded with ffmpeg.
// node motion.mjs [filter] [--at=1.5,3]   (--at writes still frames for review instead of video)
import { chromium } from 'playwright'; import { spawn } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
import { scenes } from './motion/scenes.mjs';
const root = import.meta.dirname, FPS = 30, out = path.join(root, 'out/video'); fs.mkdirSync(out, { recursive: true }); fs.mkdirSync(root + '/out/.html', { recursive: true });
const args = process.argv.slice(2), filter = args.find(a => !a.startsWith('--')) ?? '', at = args.find(a => a.startsWith('--at='))?.slice(5).split(',').map(Number);
const css = ['@fontsource/caprasimo/index.css', '@fontsource-variable/figtree/index.css', '@fontsource/barlow-condensed/700.css', '@fontsource/barlow/600.css', '@fontsource-variable/darker-grotesque/index.css', '@fontsource/young-serif/index.css', '@fontsource-variable/instrument-sans/index.css', '@fontsource-variable/schibsted-grotesk/index.css', '@fontsource-variable/bricolage-grotesque/standard.css'].map(f => `<link rel="stylesheet" href="${pathToFileURL(path.join(root, 'node_modules', f))}">`).join('');
const img = id => pathToFileURL(path.join(root, 'images/web', id + '.webp')).href;
const lib = `const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),p=(t,a,b)=>cl((t-a)/(b-a)),io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,out=x=>1-Math.pow(1-x,4),mix=(a,b,x)=>a+(b-a)*x,$=s=>document.querySelector(s),on=(s,v)=>{$(s).style.visibility=v?'visible':'hidden'};`;
const browser = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
await Promise.all(Object.entries(scenes).filter(([id]) => id.includes(filter)).map(async ([id, s]) => {
  const f = path.join(root, 'out/.html', id + '_motion.html');
  fs.writeFileSync(f, `<!doctype html><meta charset=utf-8>${css}<style>*{margin:0;padding:0;box-sizing:border-box}html,body{width:1080px;height:1920px;overflow:hidden}body{position:relative}.abs,.bg{position:absolute}.bg{inset:0;width:100%;height:100%;object-fit:cover}${s.css}</style><body>${s.html(img)}<script>${lib}${s.js};window.seek=seek;seek(0)</script>`);
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } }); page.on('pageerror', e => { console.log(id, e.message); process.exitCode = 1; });
  await page.goto(pathToFileURL(f).href, { waitUntil: 'load' }); await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map(i => i.decode())]));
  if (at) { for (const t of at) { await page.evaluate(t => seek(t), t); await page.screenshot({ path: `${out}/${id}_${t}.png` }); } return page.close(); }
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', FPS, '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', `${out}/${id}.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] });
  const n = Math.round(s.dur * FPS);
  for (let i = 0; i < n; i++) { await page.evaluate(t => seek(t), i / FPS); const b = await page.screenshot({ type: 'jpeg', quality: 94 }); if (!ff.stdin.write(b)) await new Promise(r => ff.stdin.once('drain', r)); if (i === Math.round((s.poster ?? s.dur - .5) * FPS)) fs.writeFileSync(`${out}/${id}.jpg`, b); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await page.close(); console.log(id, n, 'frames');
}));
await browser.close();
