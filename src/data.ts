import content from './content.json' with { type: 'json' };

export type Campaign = typeof content.campaigns[number];
export type Ad = Campaign['ads'][number];
export type AdEntry = { campaign: Campaign; ad: Ad };
export const campaigns = content.campaigns;
export const projects = content.engineering;
export const moreProjects = content.moreProjects;
export const cartoons = content.cartoons;
export const allAds: AdEntry[] = campaigns.flatMap(campaign => campaign.ads.map(ad => ({ campaign, ad })));
export const siteUrl = 'https://hoian-creative.pages.dev';
export const workUrl = (campaign: Campaign) => '/work/' + campaign.slug + '/';
export const intro = '24 ads, six motion ads and five cartoons. The ads are for six invented brands. Each ad takes one angle, the way a performance team would test it. The photographs are generated. Type, prices and buttons are set in code, so they stay editable.';
export const engineeringIntro = 'Voice AI, retrieval, scoring and automation. Each system has a step that can say no: a rule, a source, a score or a person. The demos below run in your browser on sample data.';
const gateIntro = 'Oleksandr Hoian makes ads and cartoons with AI, and builds the software behind them. Choose the creator or the developer portfolio.';
export const routes = ['/', '/creator/', ...campaigns.map(workUrl), '/developer/', '/404.html'];
export const railIds = ['redtip-1', 'truce-4', 'hale-2', 'mizzle-1', 'kiln-4', 'tenpast-1', 'truce-1', 'hale-1', 'redtip-4', 'kiln-1'];
export const findAd = (id: string) => allAds.find(entry => entry.ad.id === id);
export const campaignFor = (pathname: string) => campaigns.find(c => workUrl(c) === pathname);
export const normalizePath = (pathname: string) => pathname.endsWith('/') || pathname.endsWith('.html') ? pathname : pathname + '/';
export const formatLabel = (format: string) => format.replace('x', ':');

export function pageMeta(pathname: string) {
  const campaign = campaignFor(pathname);
  const engineering = pathname === '/developer/';
  const home = pathname === '/creator/';
  const gate = pathname === '/';
  const title = campaign ? campaign.brand + ' — Concept campaign | Oleksandr Hoian'
    : engineering ? 'AI Developer | Oleksandr Hoian'
    : home ? 'AI Creator | Oleksandr Hoian' : gate ? 'Oleksandr Hoian: AI creator and developer' : 'Page not found | Oleksandr Hoian';
  const description = campaign ? campaign.line + ' Concept campaign, spec work.'
    : engineering ? engineeringIntro : home ? intro : gate ? gateIntro : 'Page not found.';
  const image = siteUrl + (gate ? '/og-gate.jpg' : engineering ? '/og-developer.jpg' : '/og.jpg');
  const room = gate ? 'gate' : engineering ? 'developer' : home ? 'creator' : 'page';
  return { title, description, canonical: siteUrl + pathname, image, room };
}
