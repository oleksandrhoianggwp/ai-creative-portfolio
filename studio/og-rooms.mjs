// Link previews for the entrance and the developer page, taken from the built site. BASE=http://127.0.0.1:4175 node og-rooms.mjs
import { chromium } from 'playwright'; import path from 'node:path';
const out = path.join(import.meta.dirname, '../public'), base = process.env.BASE ?? 'http://127.0.0.1:4175';
const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
await Promise.all([['/', 'og-gate', 1200, 630, 1], ['/developer/', 'og-developer', 1440, 756, 1200 / 1440]].map(async ([route, name, width, height, deviceScaleFactor]) => {
  const p = await b.newPage({ viewport: { width, height }, deviceScaleFactor, reducedMotion: 'reduce' });
  await p.goto(base + route); await p.evaluate(() => Promise.all([document.fonts.ready, ...Array.from(document.images, i => { i.loading = 'eager'; return i.decode(); })])); await p.waitForTimeout(600);
  await p.screenshot({ path: `${out}/${name}.jpg`, type: 'jpeg', quality: 88 });
})); await b.close();
