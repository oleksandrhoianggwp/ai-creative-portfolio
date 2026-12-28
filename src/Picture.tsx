import type { CSSProperties } from 'react';
import imageManifest from './images.generated.json';
import type { AdEntry } from './data';

type Variant = { width: number; height: number; url: string };
const manifest: Record<string, Variant[]> = imageManifest;

export function imageVariants(key: string) {
  const variants = manifest[key];
  if (!variants) throw new Error('Image missing from manifest: ' + key);
  return variants;
}
export function adKey(entry: AdEntry, format = entry.ad.main) {
  return 'ads/' + entry.ad.id + '_' + format;
}
export function ratio(key: string) {
  const { width, height } = imageVariants(key).at(-1)!;
  return width / height;
}
export function Picture({ name, alt, sizes, eager = false, style, className }: {
  name: string; alt: string; sizes: string; eager?: boolean;
  style?: CSSProperties; className?: string;
}) {
  const variants = imageVariants(name);
  const largest = variants.at(-1)!;
  return <img className={className} src={variants[0].url} srcSet={variants.map(v => v.url + ' ' + v.width + 'w').join(', ')}
    sizes={sizes} width={largest.width} height={largest.height} alt={alt}
    loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined}
    decoding="async" style={style} />;
}
