// Renders ad compositions (HTML layers over photography) to final PNG + web WebP.
// Copy outside the safe area stops that file from being saved; --draft saves it anyway.
// node render.mjs [filter] [--draft]   e.g. node render.mjs truce   node render.mjs truce-1_9x16
import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = import.meta.dirname;
const SIZES = { '4x5': [1080, 1350], '1x1': [1080, 1080], '9x16': [1080, 1920], '1.91x1': [1200, 628] };
const [filter = ''] = process.argv.slice(2).filter(a => !a.startsWith('--'));
const guides = process.argv.includes('--guides');

const FONTS = ['@fontsource/caprasimo/index.css', '@fontsource-variable/figtree/index.css', '@fontsource/barlow-condensed/500.css', '@fontsource/barlow-condensed/600.css', '@fontsource/barlow-condensed/700.css', '@fontsource/barlow/500.css', '@fontsource/barlow/600.css', '@fontsource-variable/darker-grotesque/index.css', '@fontsource/young-serif/index.css', '@fontsource-variable/instrument-sans/index.css', '@fontsource-variable/schibsted-grotesk/index.css', '@fontsource-variable/bricolage-grotesque/standard.css']
  .map(f => `<link rel="stylesheet" href="${pathToFileURL(path.join(root, 'node_modules', f))}">`).join('');
const img = id => {
  for (const [dir, ext] of [['web', 'webp'], ['raw', 'png']]) {
    const p = path.join(root, 'images', dir, `${id}.${ext}`);
    if (fs.existsSync(p)) return pathToFileURL(p).href;
  }
  throw new Error(`missing image ${id}`);
};
const jobs = [];
for (const file of fs.readdirSync(path.join(root, 'ads')).filter(f => f.endsWith('.mjs'))) {
  const brand = await import(pathToFileURL(path.join(root, 'ads', file)));
  for (const [id, ad] of Object.entries(brand.ads)) for (const f of ad.formats) {
    if (`${id}_${f}`.includes(filter)) jobs.push({ id, f, brand, ad });
  }
}
for (const d of ['png', 'webp', '.html']) fs.mkdirSync(path.join(root, 'out', d), { recursive: true });
const browser = await chromium.launch((process.env.CHROMIUM ??= '') ? { executablePath: process.env.CHROMIUM } : {});
const problems = [];
async function run({ id, f, brand, ad }) {
  const [w, h] = SIZES[f];
  const html = `<!doctype html><meta charset="utf-8">${FONTS}<style>
*{margin:0;padding:0;box-sizing:border-box}html,body{width:${w}px;height:${h}px;overflow:hidden}
body{position:relative;-webkit-font-smoothing:antialiased;font-kerning:normal;text-wrap:balance}
.bg,.abs{position:absolute}.bg{inset:0;width:100%;height:100%;object-fit:cover}
${brand.css}</style><body class="f${f} ${id}">${f === '1.91x1' ? ad.wide(img) : ad.html(f, img)}${guides && f === '9x16' ? '<div style="position:absolute;inset:250px 65px 670px;outline:4px dashed lime;z-index:99"></div>' : ''}`;
  const p = path.join(root, 'out', '.html', `${id}_${f}.html`);
  fs.writeFileSync(p, html);
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  page.on('requestfailed', r => problems.push(`${id}_${f}: failed ${r.url()}`));
  await page.goto(pathToFileURL(p).href, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  // Automatic pre-flight: copy must stay inside the canvas and must not be clipped.
  // Feed formats: 24 px margin. 9:16: clear of the Reels interface, top 250 px and everything below y 1250.
  const box = f === '9x16' ? [24, 246, w - 24, 1256] : [24, 24, w - 24, h - 24];
  const bad = await page.evaluate(([x0, y0, x1, y1]) => [...document.querySelectorAll('[data-copy]')].flatMap(e => {
    const parts = [...e.querySelectorAll('.btn,.pill')].map(p => p.getBoundingClientRect());
    const walk = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
    for (let n; (n = walk.nextNode());) {
      if (!n.data.trim()) continue;
      const r = document.createRange(); r.selectNodeContents(n);
      const line = parseFloat(getComputedStyle(n.parentElement).lineHeight);
      for (const b of r.getClientRects()) { const trim = Math.max(0, (b.height - line) / 2 || 0); parts.push({ left: b.left, right: b.right, top: b.top + trim, bottom: b.bottom - trim }); }
    }
    const b = [Math.min(...parts.map(p => p.left)), Math.min(...parts.map(p => p.top)), Math.max(...parts.map(p => p.right)), Math.max(...parts.map(p => p.bottom))].map(Math.round);
    return b[0] < x0 || b[1] < y0 || b[2] > x1 || b[3] > y1 ? [`"${e.textContent.trim().slice(0, 30)}" ${b}`] : [];
  }), box);
  if (bad.length) { bad.forEach(b => problems.push(`${id}_${f}: NOT SAVED, copy outside the safe area ${b}`)); if (!process.argv.includes('--draft')) { await page.close(); return; } }
  const png = await page.screenshot({ type: 'png' });
  await page.close();
  await Promise.all([
    sharp(png).png({ compressionLevel: 9 }).toFile(path.join(root, 'out', 'png', `${id}_${f}.png`)),
    sharp(png).webp({ quality: 86 }).toFile(path.join(root, 'out', 'webp', `${id}_${f}.webp`)),
  ]);
}
const queue = [...jobs];
await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) { const j = queue.shift(); try { await run(j); } catch (e) { problems.push(`${j.id}_${j.f}: ${e.message}`); } } }));
await browser.close();
console.log(`rendered ${jobs.length}`); if (problems.length) { console.log(problems.join('\n')); process.exitCode = 1; }
