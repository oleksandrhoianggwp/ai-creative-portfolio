import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const readJson = async (file) => JSON.parse((await fs.readFile(file, 'utf8')).replace(/^\uFEFF/, ''));
const content = await readJson('src/content.json');
const manifest = {};
const expectedAds = content.campaigns.flatMap(campaign =>
  campaign.ads.flatMap(ad => ad.formats.map(format => ad.id + '_' + format + '.webp'))
);
const expectedPhotos = [...new Set(content.campaigns.flatMap(c => [...c.raw, ...(c.pack ? [c.pack] : [])]))];

async function requireFile(file) {
  try {
    await fs.access(file);
  } catch {
    throw new Error('Missing image: ' + file);
  }
}

for (const name of expectedAds) await requireFile(path.join('studio/out/webp', name));
for (const id of expectedPhotos) await requireFile(path.join('studio/images/web', id + '.webp'));
await requireFile('public/me.jpg');

async function generate(source, folder, id, widths) {
  const metadata = await sharp(source).metadata();
  if (!metadata.width || !metadata.height) throw new Error('Invalid dimensions: ' + source);
  const variants = [];
  for (const width of widths) {
    const target = path.join('public', folder, id + '-' + width + '.webp');
    const fresh = await Promise.all([fs.stat(target), fs.stat(source)]).then(([a, b]) => a.mtimeMs > b.mtimeMs, () => false);
    if (!fresh) await sharp(source).resize({ width }).webp({ quality: 82 }).toFile(target);
    variants.push({ width, height: Math.round(metadata.height * width / metadata.width), url: '/' + folder + '/' + path.basename(target) });
  }
  manifest[folder + '/' + id] = variants;
}

await fs.mkdir('public/ads', { recursive: true });
await fs.mkdir('public/photo', { recursive: true });
const jobs = [
  ...expectedAds.map(name => [path.join('studio/out/webp', name), 'ads', path.basename(name, '.webp'), [400, 600, 800, 1080]]),
  ...[...new Set([...expectedPhotos, 'truce-1', 'truce-1-clean', 'cut-tenpast-4'])].map(id => [path.join('studio/images/web', id + '.webp'), 'photo', id, [640, 1080]]),
  ['public/me.jpg', 'photo', 'me', [320, 640]],
];
const queue = [...jobs];
await Promise.all(Array.from({ length: 6 }, async () => { for (let job; (job = queue.shift());) await generate(...job); }));
await fs.writeFile('src/images.generated.json', JSON.stringify(manifest, null, 2) + '\n');
console.log('Generated responsive images for ' + Object.keys(manifest).length + ' originals.');
