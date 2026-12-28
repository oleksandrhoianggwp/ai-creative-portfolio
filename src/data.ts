import content from './content.json' with { type: 'json' };

export type Campaign = typeof content.campaigns[number];
export type Ad = Campaign['ads'][number];
export type AdEntry = { campaign: Campaign; ad: Ad };
export const campaigns = content.campaigns;
export const projects = content.engineering;
export const allAds: AdEntry[] = campaigns.flatMap(campaign => campaign.ads.map(ad => ({ campaign, ad })));
export const siteUrl = 'https://hoian-creative.pages.dev';
export const workUrl = (campaign: Campaign) => '/work/' + campaign.slug + '/';
export const intro = '24 ads and six motion ads for six invented brands. Each ad takes one angle, the way a performance team would test it. The photographs are generated. Type, prices and buttons are set in code, so they stay editable.';
export const engineeringIntro = 'Voice AI, retrieval, lead research and automation. The habits carry over: check the output, keep a person in charge, make it repeatable.';
export const routes = ['/', ...campaigns.map(workUrl), '/engineering/', '/404.html'];
export const railIds = ['redtip-1', 'truce-4', 'hale-2', 'mizzle-1', 'kiln-4', 'tenpast-1', 'truce-1', 'hale-1', 'redtip-4', 'kiln-1'];
export const findAd = (id: string) => allAds.find(entry => entry.ad.id === id);
export const campaignFor = (pathname: string) => campaigns.find(c => workUrl(c) === pathname);
export const normalizePath = (pathname: string) => pathname.endsWith('/') || pathname.endsWith('.html') ? pathname : pathname + '/';
export const formatLabel = (format: string) => format.replace('x', ':');

export function pageMeta(pathname: string) {
  const campaign = campaignFor(pathname);
  const engineering = pathname === '/engineering/';
  const home = pathname === '/';
  const title = campaign ? campaign.brand + ' — Concept campaign | Oleksandr Hoian'
    : engineering ? 'AI Engineering | Oleksandr Hoian'
    : home ? 'Oleksandr Hoian — AI Creative' : 'Page not found | Oleksandr Hoian';
  const description = campaign ? campaign.line + ' Concept campaign, spec work.'
    : engineering ? engineeringIntro : home ? intro : 'Page not found.';
  const image = siteUrl + '/og.jpg';
  return { title, description, canonical: siteUrl + pathname, image };
}
