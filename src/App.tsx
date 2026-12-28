import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent, PointerEvent, ReactNode, SyntheticEvent } from 'react';
import { allAds, campaigns, cartoons, railIds, findAd, campaignFor, workUrl, intro, formatLabel } from './data';
import type { AdEntry, Campaign } from './data';
import { Picture, adKey, ratio } from './Picture';
import { Developer } from './Developer';
import { Gate } from './Gate';

const theme = (campaign: Campaign): CSSProperties => ({
  '--ground': campaign.ground, '--ink': campaign.ink, '--accent': campaign.accent,
  '--readable-ink': campaign.slug === 'mizzle' ? '#191D20' : campaign.ink,
  '--brand-font': '"' + campaign.font + '"',
} as CSSProperties);
const adAlt = ({ campaign, ad }: AdEntry) => campaign.brand + ': ' + ad.headline;
const openLabel = (entry: AdEntry) => 'View ad: ' + adAlt(entry);
type OpenAd = (entry: AdEntry, format?: string) => void;

function Header({ engineering }: { engineering: boolean }) {
  return <header className="header">
    <a className="skip-link" href="#main">Skip to content</a>
    <a href="/" className="site-name">Oleksandr Hoian</a>
    <nav aria-label="Rooms" className="rooms">
      <a href="/creator/" aria-current={!engineering ? 'page' : undefined}>Creator</a>
      <a href="/developer/" aria-current={engineering ? 'page' : undefined}>Developer</a>
    </nav>
    <a className="header-contact" href="#contact">Contact</a>
  </header>;
}

function Footer({ engineering }: { engineering: boolean }) {
  return <footer id="contact" className="contact">
    <h2>{engineering ? 'Got something to build?' : 'Got a brand that needs ads?'}</h2>
    <a className="email" href="mailto:oleksandrhoianggwp@gmail.com">oleksandrhoianggwp<wbr />@gmail.com</a>
    <div className="contact-bottom">
      <div className="contact-links">
        <a href="https://t.me/Sa5haHoian" target="_blank" rel="noopener">Telegram</a>
        <a href="https://github.com/oleksandrhoianggwp" target="_blank" rel="noopener">GitHub</a>
      </div>
      {!engineering && <p>Spec work. All six brands, products and offers are fictional.</p>}
    </div>
  </footer>;
}

function AdButton({ entry, open, format = entry.ad.main, sizes, eager, caption, className = '', style }: {
  entry: AdEntry; open: OpenAd; format?: string; sizes: string; eager?: boolean;
  caption?: boolean; className?: string; style?: CSSProperties;
}) {
  return <button type="button" className={'ad-button ' + className} style={style}
    onClick={() => open(entry, format)} aria-label={(caption ? entry.campaign.brand + ' ' + entry.ad.angle + '. ' : '') + openLabel(entry) + ' (' + formatLabel(format) + ')'}>
    <Picture name={adKey(entry, format)} alt={adAlt(entry)} sizes={sizes} eager={eager} />
    {caption && <span className="ad-caption"><span>{entry.campaign.brand}</span>{' '}<span>{entry.ad.angle}</span></span>}
  </button>;
}

function Rail({ open }: { open: OpenAd }) {
  const drag = useRef<{ x: number; scroll: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  const rail = useRef<HTMLDivElement>(null);
  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    suppressClick.current = false;
    drag.current = { x: event.clientX, scroll: event.currentTarget.scrollLeft, moved: false };
  }
  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!drag.current) return;
    const dx = event.clientX - drag.current.x;
    if (Math.abs(dx) > 6 && !drag.current.moved) {
      drag.current.moved = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      event.currentTarget.classList.add('dragging');
    }
    if (drag.current.moved) event.currentTarget.scrollLeft = drag.current.scroll - dx;
  }
  function stop() {
    suppressClick.current = Boolean(drag.current?.moved);
    drag.current = null;
    rail.current?.classList.remove('dragging');
  }
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const direction = event.key === 'ArrowLeft' ? -1 : 1;
    event.currentTarget.scrollBy({ left: direction * Math.min(360, event.currentTarget.clientWidth * 0.8) });
  }
  return <div ref={rail} className="rail" role="region" aria-label="Opening ad rail" tabIndex={0}
    onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={stop} onPointerCancel={stop}
    onPointerLeave={() => { if (!drag.current?.moved) drag.current = null; }} onKeyDown={onKeyDown}
    onClickCapture={event => { if (suppressClick.current) { event.preventDefault(); event.stopPropagation(); suppressClick.current = false; } }}
    onDragStart={event => event.preventDefault()}>
    {railIds.map((id, index) => {
      const entry = findAd(id)!;
      return <AdButton key={id} entry={entry} open={open} eager={index < 2}
        sizes="(max-width: 600px) 272px, 40vh"
        style={{ '--ratio': ratio(adKey(entry)) } as CSSProperties} />;
    })}
  </div>;
}

function BrandName({ campaign, heading = 'h2' }: { campaign: Campaign; heading?: 'h1' | 'h2' }) {
  const Heading = heading;
  return <Heading className={'brand-name brand-' + campaign.slug}>{campaign.brand}</Heading>;
}

// Plays only while on screen, never with reduced motion, and the visitor can always stop it.
function MotionAd({ campaign }: { campaign: Campaign }) {
  const video = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const element = video.current!;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) stopped.current = true;
    const observer = new IntersectionObserver(entries => {
      const item = entries[entries.length - 1];
      if (item.isIntersecting && !stopped.current) element.play().catch(() => undefined);
      else element.pause();
    }, { threshold: 0.5 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  function toggle() {
    const element = video.current!;
    stopped.current = !element.paused;
    if (element.paused) element.play().catch(() => undefined); else element.pause();
  }
  return <figure className="motion-ad">
    <video onError={loadWhole} ref={video} src={'/motion/' + campaign.motion.file + '.mp4'} poster={'/motion/' + campaign.motion.file + '.webp'} width={720} height={1280}
      muted loop playsInline preload="none" aria-label={campaign.brand + ' motion ad: ' + campaign.motion.idea}
      onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
    <figcaption><span>{campaign.motion.idea}</span>
      <button type="button" onClick={toggle} aria-label={(playing ? 'Pause ' : 'Play ') + campaign.brand + ' motion ad'}>{playing ? 'Pause' : 'Play'}</button>
    </figcaption>
  </figure>;
}

// Safari asks for a video in pieces, and Cloudflare Pages only sends whole files. If the player gives up, fetch the file and hand it over.
async function loadWhole({ currentTarget: video }: SyntheticEvent<HTMLVideoElement>) {
  if (video.src.startsWith('blob:')) return;
  try {
    const response = await fetch(video.src);
    if (!response.ok) return;
    video.src = URL.createObjectURL(await response.blob());
    await video.play();
  } catch { /* The controls stay on screen, so the visitor can press play again. */ }
}

const cartoonSeries = [
  { title: 'Small kindnesses', about: 'One plain idea per film, and a turn near the end.', films: ['umbrellas', 'tugs', 'walls'] },
  { title: 'Through their eyes', about: 'One moment, seen by a person and by an animal.', films: ['cat', 'squirrel'] },
];

function Cartoons() {
  return <section className="section cartoons">
    <h2>Five AI cartoons</h2>
    <p>Two short series, written for Reels, without dialogue. Turn the sound on.</p>
    {cartoonSeries.map(series => <div key={series.title} className={'series series-' + series.films.length}>
    <h3>{series.title}</h3><p>{series.about}</p>
    <div className="cartoon-row" tabIndex={0} role="group" aria-label={'Cartoons: ' + series.title}>{cartoons.filter(film => series.films.includes(film.file)).map(film => <article key={film.file} className="cartoon">
      <video onError={loadWhole} src={'/cartoons/' + film.file + '.mp4'} poster={'/cartoons/' + film.file + '.webp'} width={720} height={1280} controls playsInline preload="none" aria-label={'Cartoon: ' + film.title + '. ' + film.hook} />
      <div><h4>{film.title}</h4><p className="why">{film.hook}</p>
        {film.idea ? <p className="film-idea">{film.idea}</p>
          : <dl><dt>What we see</dt><dd>{film.person}</dd><dt>What {film.file === 'cat' ? 'he' : 'she'} sees</dt><dd>{film.animal}</dd></dl>}</div>
    </article>)}</div></div>)}
    <p className="cartoon-note">The places, the squirrel and the sleeper in Night shift are generated images. The cat and everyone in Small kindnesses are drawn in code. So are movement, camera and sound, frame by frame, without a video model.</p>
  </section>;
}

function Motion() {
  return <section className="section motion">
    <h2>Six in motion</h2>
    <p>One idea per clip, 6 to 8 seconds, 9:16. Animated in code from the same photographs and type as the stills. No video model, no sound.</p>
    <div className="motion-row" role="region" aria-label="Motion ads" tabIndex={0}>{campaigns.map(campaign => <MotionAd key={campaign.slug} campaign={campaign} />)}</div>
  </section>;
}

const bandFormat = (entry: AdEntry) => entry.ad.formats.includes('4x5') ? '4x5' : entry.ad.main;

function CampaignBand({ campaign, index, open }: { campaign: Campaign; index: number; open: OpenAd }) {
  const composition = ['a', 'b', 'c'][index % 3];
  return <section className={'campaign-band composition-' + composition} style={theme(campaign)} aria-label={campaign.brand}>
    <div className="campaign-nameplate">
      <BrandName campaign={campaign} />
      <div className="brand-details">
        <p>{campaign.line}</p>
        <div><span>{campaign.sector}</span><a href={workUrl(campaign)}>Read the case<span className="sr-only">: {campaign.brand}</span></a></div>
      </div>
    </div>
    <div className="band-art">
      {campaign.ads.map((ad, i) => <AdButton key={ad.id} entry={{ campaign, ad }} open={open} format={bandFormat({ campaign, ad })}
        sizes={composition === 'b' ? '(max-width: 760px) 46vw, 23vw' : (composition === 'a' ? i === 0 : i < 2) ? '(max-width: 760px) 92vw, 38vw' : '(max-width: 760px) 46vw, 20vw'} />)}
    </div>
  </section>;
}

const filters = ['All', 'Problem', 'Product', 'Offer and leads', 'Editorial'] as const;
type Filter = typeof filters[number];
const groups: Record<Exclude<Filter, 'All'>, string[]> = {
  Problem: ['Problem and solution', 'Us and them', 'Objection'],
  Product: ['Product breakdown', 'Product range', 'Benefit', 'Catalogue', 'Product demo'],
  'Offer and leads': ['Offer', 'Product drop', 'Lead generation', 'Lead magnet'],
  Editorial: ['Editorial portrait', 'Editorial', 'Lifestyle', 'Hero', 'Curiosity'],
};

function AllAds({ open }: { open: OpenAd }) {
  const [filter, setFilter] = useState<Filter>('All');
  const entries = allAds.filter(entry => filter === 'All' || groups[filter].includes(entry.ad.angle));
  const shown = (filter === 'All' ? filters.slice(1) : [filter]) as Exclude<Filter, 'All'>[];
  return <section className="section all-ads">
    <h2>All 24, by angle</h2>
    <div className="filter-bar" role="group" aria-label="Filter ads by angle">
      {filters.map(name => <button key={name} type="button" aria-pressed={name === filter} onClick={() => setFilter(name)}>{name}</button>)}
    </div>
    <p className="sr-only" role="status">{entries.length} ads</p>
    <div className="wall" data-testid="ad-wall">
      {shown.map(name => <div className="wall-group" key={name}>
        <h3>{name}</h3>
        <div className="wall-row">{entries.filter(entry => groups[name].includes(entry.ad.angle)).map(entry => <AdButton key={entry.ad.id} entry={entry} open={open} caption
          sizes="(max-width: 600px) 30vw, 18vw" style={{ flex: ratio(adKey(entry)) + ' 1 0' }} />)}</div>
      </div>)}
    </div>
  </section>;
}

const placements = [['4x5', 'Meta feed'], ['1x1', 'Meta and Google, square'], ['9x16', 'Reels, Stories and TikTok'], ['1.91x1', 'Google display and link ads']];
function Placements({ open }: { open: OpenAd }) {
  const entry = findAd('truce-1')!;
  return <section className="section placements">
    <h2>One ad, every placement</h2>
    <p>Twelve of the ads also have a landscape layout for Google. Where the wide frame needed it, the picture was shot again. The type is always set again, so no ad is a crop of another.</p>
    <div className="placement-row">{placements.map(([format, name]) => <figure key={format} style={{ '--ratio': ratio(adKey(entry, format)) } as CSSProperties}>
      <AdButton entry={entry} open={open} format={format} sizes={format === '1.91x1' ? '(max-width: 760px) 92vw, 42vw' : '(max-width: 760px) 46vw, 22vw'} />
      <figcaption>{name}, {formatLabel(format)}</figcaption>
    </figure>)}</div>
  </section>;
}

function Process({ open }: { open: OpenAd }) {
  const entry = findAd('truce-1')!;
  return <section className="section process">
    <h2>One ad, start to finish</h2>
    <div className="process-art">
      <figure className="brief-artefact">
        <blockquote>Sell one jar to someone who owns twenty.</blockquote>
        <figcaption>The brief.</figcaption>
      </figure>
      <figure><Picture name="photo/truce-1" alt="Truce bathroom shelf photograph before layout" sizes="(max-width: 600px) 46vw, 23vw" /><figcaption>The photograph as generated.</figcaption></figure>
      <figure><AdButton entry={entry} open={open} sizes="(max-width: 600px) 46vw, 23vw" /><figcaption>The finished 4:5.</figcaption></figure>
      <figure><AdButton entry={entry} open={open} format="9x16" sizes="(max-width: 600px) 46vw, 23vw" /><figcaption>The re-shot 9:16.</figcaption></figure>
    </div>
    <div className="two-col prose">
      <p>Type, prices, buttons and pack labels are live HTML layers over the photograph. One script renders every format to PNG. It will not save a file if the ad copy leaves the safe area, and in 9:16 that includes the part Reels covers with its own buttons.</p>
      <p>I wrote the project brief, set the quality bar, ruled out the looks I did not want and asked for a separate AI review. Claude turned that into concepts, copy, layouts and animation. Codex shot the images with GPT image generation. They built this site together.</p>
    </div>
    <div className="cut">
      <figure><Picture name="photo/cut-tenpast-4" alt="Rejected Tenpast ad: a man with closed eyes in golden light" sizes="(max-width: 600px) 46vw, 23vw" /><figcaption>Cut in review.</figcaption></figure>
      <figure><AdButton entry={findAd('tenpast-4')!} open={open} sizes="(max-width: 600px) 46vw, 23vw" /><figcaption>What replaced it.</figcaption></figure>
      <div><h3>Same headline, second try</h3>
        <p>A separate reviewer agent, one that had not made any of the work, scored every ad. This one had a man with closed eyes in golden light and looked like most AI coffee ads. It went, and so did three other concepts.</p>
        <p>The replacement keeps the line and drops the actor. One tin waits for the first bus instead.</p></div>
    </div>
  </section>;
}

function About() {
  return <section className="section about two-col">
    <div>
      <h2>About</h2>
      <div className="about-intro">
        <Picture name="photo/me" alt="Oleksandr Hoian" sizes="128px" />
        <p>I came to creative from AI engineering. For almost a year I built voice AI and document assistants full time at NooLogic, and since June 2026 I work freelance. What I bring to an ad team is production: briefs that turn into images, images that turn into variations ready to test, and tooling that keeps them consistent. Everything on this page is spec work. The brands are invented, so there are no results to quote.</p>
      </div>
      <ul className="facts"><li>Based in Ivano-Frankivsk, Ukraine, working remotely.</li><li>Ukrainian native, English B1.</li><li>BSc in Information Systems and Technologies; MSc in Computer Science in progress.</li></ul>
    </div>
    <div><h2>Tools and capabilities</h2>
      <dl className="tools">
        <dt>Images</dt><dd>GPT image generation through Codex: product packs that stay the same from shot to shot, people, interiors, edits of single details</dd>
        <dt>Layout</dt><dd>HTML, CSS and SVG layers, one source file per ad for all its formats</dd>
        <dt>Editors</dt><dd>Figma, Photoshop and Canva</dd>
        <dt>Motion</dt><dd>Frame-by-frame animation in code, ffmpeg</dd>
        <dt>Checks</dt><dd>Playwright for safe areas, screens and accessibility</dd>
        <dt>Agents</dt><dd>Claude and Codex, with a reviewer that did not make the work</dd>
      </dl><a href="/developer/">See the developer portfolio</a></div>
  </section>;
}

function Home({ open }: { open: OpenAd }) {
  return <>
    <section className="opening">
      <div className="opening-copy">
        <h1>Oleksandr Hoian makes ads with AI.</h1>
        <p>{intro}</p>
      </div>
      <Rail open={open} />
    </section>
    <Motion />
    <Cartoons />
    {campaigns.map((campaign, index) => <CampaignBand key={campaign.slug} campaign={campaign} index={index} open={open} />)}
    <AllAds open={open} />
    <Placements open={open} />
    <Process open={open} />
    <About />
  </>;
}

function CasePage({ campaign, open }: { campaign: Campaign; open: OpenAd }) {
  const next = campaigns[(campaigns.indexOf(campaign) + 1) % campaigns.length];
  const entries = campaign.ads.map(ad => ({ campaign, ad }));
  return <>
    <section className="section case-opening">
      <BrandName campaign={campaign} heading="h1" />
      <div className="case-nameplate"><p>{campaign.line}</p><p>Concept campaign, spec work</p></div>
      <div className="case-lead">
        <AdButton entry={entries[0]} open={open} sizes="(max-width: 760px) 92vw, 48vw" eager />
        <div className="case-context">
          <dl><dt>Audience</dt><dd>{campaign.audience}</dd><dt>Job</dt><dd>{campaign.job}</dd><dt>Idea</dt><dd>{campaign.idea}</dd></dl>
          <h2>{entries[0].ad.angle}</h2><p className="why">{entries[0].ad.why}</p><p>I would test: {entries[0].ad.test}</p>
        </div>
      </div>
    </section>
    <section className="case-ads section" aria-label="Campaign ads">
      {entries.slice(1).map((entry, index) => <article className={'case-ad ' + (index % 2 === 0 ? 'reverse' : '')} key={entry.ad.id}>
        <AdButton entry={entry} open={open} sizes="(max-width: 760px) 92vw, 45vw" />
        <div className="case-ad-copy">
          <h2>{entry.ad.angle}</h2><p className="why">{entry.ad.why}</p><p>I would test: {entry.ad.test}</p>
        </div>
      </article>)}
    </section>
    <section className="section case-motion">
      <h2>In motion</h2>
      <MotionAd campaign={campaign} />
    </section>
    <section className="section formats">
      <h2>Other formats</h2>
      <p>The type is laid out again for each placement. Stories and landscape get their own photograph where the frame needed one.</p>
      <div className="format-row" style={{ '--count': campaign.ads.reduce((sum, ad) => sum + ad.formats.length - 1, 0) } as CSSProperties}>
        {entries.flatMap(entry => entry.ad.formats.slice(1).map(format => <figure key={entry.ad.id + format}>
          <AdButton entry={entry} open={open} format={format} sizes="(max-width: 760px) 46vw, 23vw" />
          <figcaption>{entry.ad.headline} {formatLabel(format)}</figcaption>
        </figure>))}
      </div>
    </section>
    <section className="section system">
      <h2>System</h2>
      <div className="palette">{campaign.palette.map(color => <div key={color}>
        <div className="swatch" style={{ background: color }} /><span>{color}</span>
      </div>)}</div>
      <div className={'system-details' + (campaign.pack ? ' two-col' : '')}>
        <div><p className={'specimen brand-' + campaign.slug}>{campaign.brand}</p><p>{campaign.system}</p></div>
        {campaign.pack && <Picture name={'photo/' + campaign.pack} alt={campaign.brand + ' pack photograph'} sizes="(max-width: 760px) 92vw, 45vw" />}
      </div>
    </section>
    <section className="section raw">
      <h2>Straight from the generator</h2>
      <div className="raw-row">{campaign.raw.map(id => <Picture key={id} name={'photo/' + id} alt={campaign.brand + ' generated photograph before layout: ' + id} sizes="(max-width: 600px) 46vw, 30vw" />)}</div>
    </section>
    <a className={'next-campaign next-' + next.slug} href={workUrl(next)} style={theme(next)}>
      <span>Next campaign</span><span className={'brand-name brand-' + next.slug}>{next.brand}</span><span>{next.line}</span>
    </a>
  </>;
}

function Viewer({ entry, format, selectFormat, step, close }: {
  entry: AdEntry | undefined; format: string; selectFormat: (format: string) => void; step: (direction: number) => void; close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const isOpen = Boolean(entry);
  useEffect(() => {
    const element = dialog.current!;
    if (!isOpen) {
      if (element.open) element.close();
      return;
    }
    element.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButton.current?.focus();
    return () => {
      element.close();
      document.body.style.overflow = previous;
    };
  }, [isOpen]);
  return <dialog ref={dialog} className="viewer" aria-labelledby="viewer-title" style={entry ? theme(entry.campaign) : undefined}
    onCancel={event => { event.preventDefault(); close(); }}
    onKeyDown={event => {
      if (event.key === 'Tab') {
        const focusable = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('button, a[href]'));
        const first = focusable[0];
        const last = focusable.at(-1);
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault(); step(event.key === 'ArrowLeft' ? -1 : 1);
      }
    }}
    onTouchStart={event => { const touch = event.touches[0]; swipe.current = { x: touch.clientX, y: touch.clientY }; }}
    onTouchEnd={event => {
      if (!swipe.current) return;
      const touch = event.changedTouches[0];
      const dx = touch.clientX - swipe.current.x;
      const dy = touch.clientY - swipe.current.y;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx > 0 ? -1 : 1);
      swipe.current = null;
    }}>
    {entry && <div className="viewer-inner">
      <button ref={closeButton} className="viewer-close" aria-label="Close viewer" onClick={close}>×</button>
      <div className="viewer-art"><Picture name={adKey(entry, format)} alt={adAlt(entry)} sizes="(max-width: 760px) 94vw, 70vw" eager /></div>
      <div className="viewer-details">
        <p className="viewer-brand">{entry.campaign.brand}</p>
        <h2 id="viewer-title">{entry.ad.headline}</h2><p>{entry.ad.angle}</p><p className="viewer-why">{entry.ad.why}</p>
        <div className="format-buttons" role="group" aria-label="Ad format">
          {entry.ad.formats.map(value => <button key={value} type="button" aria-pressed={value === format} onClick={() => selectFormat(value)}>{formatLabel(value)}</button>)}
        </div>
        <a href={workUrl(entry.campaign)} onClick={event => {
          if (location.pathname === workUrl(entry.campaign)) { event.preventDefault(); close(); }
        }}>Read the case</a>
        <div className="viewer-nav"><button aria-label="Previous ad" onClick={() => step(-1)}>←</button><button aria-label="Next ad" onClick={() => step(1)}>→</button></div>
      </div>
    </div>}
  </dialog>;
}

export function App({ pathname }: { pathname: string }) {
  const campaign = campaignFor(pathname);
  const engineering = pathname === '/developer/';
  const [entry, setEntry] = useState<AdEntry>();
  const [format, setFormat] = useState('');
  const trigger = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (pathname === '/') {
      // Links to single ads used to live on the front page.
      if (location.hash.startsWith('#ad=')) location.replace('/creator/' + location.hash);
      return;
    }
    function sync() {
      const id = new URLSearchParams(location.hash.slice(1)).get('ad');
      const next = id ? findAd(id) : undefined;
      setEntry(next);
      setFormat(next?.ad.main ?? '');
      if (!next && trigger.current) {
        const element = trigger.current;
        trigger.current = null;
        requestAnimationFrame(() => { if (element.isConnected) element.focus({ preventScroll: true }); });
      }
    }
    sync();
    window.addEventListener('hashchange', sync);
    window.addEventListener('popstate', sync);
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('popstate', sync);
    };
  }, []);
  function open(next: AdEntry, selected = next.ad.main) {
    trigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    history.pushState({ adViewer: true }, '', '#ad=' + next.ad.id);
    setEntry(next); setFormat(selected);
  }
  function close() {
    if (history.state?.adViewer) history.back();
    else {
      history.replaceState(null, '', location.pathname + location.search);
      setEntry(undefined);
      setFormat('');
    }
  }
  function step(direction: number) {
    if (!entry) return;
    const index = allAds.findIndex(item => item.ad.id === entry.ad.id);
    const next = allAds[(index + direction + allAds.length) % allAds.length];
    history.replaceState(history.state, '', '#ad=' + next.ad.id);
    setEntry(next); setFormat(next.ad.main);
  }
  let page: ReactNode = <section className="section not-found"><h1>Page not found</h1><a href="/">Back to the start</a></section>;
  if (pathname === '/') return <main id="main"><Gate /></main>;
  if (pathname === '/creator/') page = <Home open={open} />;
  else if (campaign) page = <CasePage campaign={campaign} open={open} />;
  else if (engineering) page = <Developer />;
  return <div className={'site' + (engineering ? ' engineering' : '')} style={campaign ? theme(campaign) : undefined}>
    <Header engineering={engineering} />
    <main id="main" tabIndex={-1}>{page}</main>
    <Footer engineering={engineering} />
    <Viewer entry={entry} format={format} selectFormat={setFormat} close={close} step={step} />
  </div>;
}


