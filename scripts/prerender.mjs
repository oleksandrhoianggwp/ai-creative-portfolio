import fs from 'node:fs/promises';
import path from 'node:path';
import { render, routes, pageMeta, siteUrl } from '../dist-ssr/entry-server.js';

const template = await fs.readFile('dist/index.html', 'utf8');
const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const textFont = (await fs.readdir('dist/assets')).find(name => /^mona-sans-latin-standard.*\.woff2$/.test(name));
for (const route of routes) {
  const meta = pageMeta(route);
  const tags = [
    '<title>' + escape(meta.title) + '</title>',
    '<meta name="description" content="' + escape(meta.description) + '">',
    '<link rel="preload" href="/assets/' + textFont + '" as="font" type="font/woff2" crossorigin>',
    '<link rel="canonical" href="' + escape(meta.canonical) + '">',
    ...Object.entries({ title: meta.title, description: meta.description, url: meta.canonical, image: meta.image, type: 'website' })
      .map(([key, value]) => '<meta property="og:' + key + '" content="' + escape(value) + '">'),
    '<meta property="og:image:width" content="1200">', '<meta property="og:image:height" content="630">', '<meta name="twitter:card" content="summary_large_image">',
    ...(route === '/404.html' ? ['<meta name="robots" content="noindex">'] : [])
  ].join('\n    ');
  const target = route === '/404.html' ? 'dist/404.html' : path.join('dist', route.slice(1), 'index.html');
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.writeFile(target, template.replace('<html', () => '<html data-room="' + meta.room + '"').replace('<!--page-meta-->', () => tags).replace('<!--page-content-->', () => render(route)));
}
await fs.writeFile('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  routes.filter(r => r !== '/404.html').map(r => '  <url><loc>' + siteUrl + r + '</loc></url>').join('\n') + '\n</urlset>\n');
await fs.writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + siteUrl + '/sitemap.xml\n');
console.log('Prerendered ' + routes.length + ' pages.');
