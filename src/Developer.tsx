import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent, ReactNode } from 'react';
import { projects, moreProjects, engineeringIntro } from './data';
import { Picture } from './Picture';
import { SAFE, audit, insideSafeArea, metrics, trendScore } from './logic';
import type { Box, Product } from './logic';

const project = (name: string) => projects.find(item => item.name === name)!;
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

// Counts 0..steps once the demo is on screen. Without motion, or before JavaScript, it shows the finished state.
function useSteps(steps: number, interval: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(steps);
  const [run, setRun] = useState(0);
  useEffect(() => {
    if (calm()) return;
    const box = ref.current!.getBoundingClientRect();
    if (run === 0 && box.top < innerHeight && box.bottom > 0) return;
    setStep(0);
    let timer = 0;
    const start = () => { let current = 0; timer = window.setInterval(() => { current += 1; setStep(current); if (current >= steps) clearInterval(timer); }, interval); };
    if (run > 0) start();
    const observer = new IntersectionObserver(entries => { if (entries.some(item => item.isIntersecting)) { observer.disconnect(); if (run === 0) start(); } }, { threshold: 0.35 });
    observer.observe(ref.current!);
    return () => { observer.disconnect(); clearInterval(timer); };
  }, [run, steps, interval]);
  return { ref, step, done: step >= steps, replay: () => setRun(value => value + 1) };
}

function Range({ label, value, set, min = 0, max, step = 1, show = String(value) }: { label: string; value: number; set: (value: number) => void; min?: number; max: number; step?: number; show?: string }) {
  return <label className="range"><span>{label}</span><b aria-hidden="true">{show}</b>
    <input type="range" min={min} max={max} step={step} value={value} aria-valuetext={show} onChange={event => set(Number(event.target.value))} /></label>;
}

function Band({ name, tone, className = '', children }: { name: string; tone: 'dark' | 'light' | 'pink'; className?: string; children: ReactNode }) {
  const item = project(name);
  return <section className={'bench ' + tone + ' ' + className} aria-label={name}>
    <div className="bench-copy">
      <h2>{name}</h2>
      <p>{item.text}</p>
      <p className="bench-meta">{item.kind}. {item.stack}.</p>
      <div className="project-links">{item.links.map(([label, url]) => <a key={url} href={url} target="_blank" rel="noopener">{label}<span className="sr-only">: {name}</span></a>)}</div>
    </div>
    <div className="bench-demo">{children}</div>
  </section>;
}

function SafeAreaDemo() {
  const frame = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLButtonElement>(null);
  const grab = useRef<{ x: number; y: number } | null>(null);
  const touched = useRef(false);
  const [at, setAt] = useState({ x: 60, y: 276 });
  const [box, setBox] = useState<Box>({ left: 60, top: 276, right: 1011, bottom: 527 });
  const saved = insideSafeArea(box);
  useIsoLayoutEffect(() => {
    const unit = 1080 / frame.current!.clientWidth;
    setBox({ left: Math.round(at.x), top: Math.round(at.y), right: Math.round(at.x + copy.current!.offsetWidth * unit), bottom: Math.round(at.y + copy.current!.offsetHeight * unit) });
  }, [at]);
  // The headline is wider once its own font has loaded, so it is measured again then.
  useEffect(() => { document.fonts.ready.then(() => setAt(current => ({ ...current }))); }, []);
  // On arrival the headline starts under the Reels interface, is refused, and moves to where it can be saved.
  useEffect(() => {
    if (calm()) return;
    setAt({ x: 60, y: 64 });
    let raf = 0;
    const timer = setTimeout(() => {
      const begin = performance.now();
      const tick = (now: number) => {
        if (touched.current) return;
        const k = Math.min(1, (now - begin) / 700);
        setAt({ x: 60, y: 64 + 212 * (1 - (1 - k) ** 4) });
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, 1700);
    return () => { clearTimeout(timer); cancelAnimationFrame(raf); };
  }, []);
  const move = (x: number, y: number) => { touched.current = true; setAt({ x: Math.max(-300, Math.min(500, x)), y: Math.max(-40, Math.min(1660, y)) }); };
  function onPointerDown(event: PointerEvent<HTMLButtonElement>) {
    const unit = 1080 / frame.current!.clientWidth;
    event.currentTarget.setPointerCapture(event.pointerId);
    grab.current = { x: event.clientX * unit - at.x, y: event.clientY * unit - at.y };
  }
  function onPointerMove(event: PointerEvent<HTMLButtonElement>) {
    if (!grab.current) return;
    const unit = 1080 / frame.current!.clientWidth;
    move(event.clientX * unit - grab.current.x, event.clientY * unit - grab.current.y);
  }
  function onKeyDown(event: KeyboardEvent) {
    const step = { ArrowLeft: [-40, 0], ArrowRight: [40, 0], ArrowUp: [0, -40], ArrowDown: [0, 40] }[event.key];
    if (!step) return;
    event.preventDefault();
    move(at.x + step[0], at.y + step[1]);
  }
  const place = { left: at.x / 10.8 + '%', top: at.y / 19.2 + '%' };
  return <div className={'safe-demo' + (saved ? '' : ' refused')}>
    <div className="safe-frame" ref={frame}>
      <Picture name="photo/truce-1-clean" alt="Truce jar on a pink tiled counter, 9:16 frame" sizes="(max-width: 760px) 70vw, 380px" eager />
      <div className="safe-box" style={{ left: SAFE.left / 10.8 + '%', top: SAFE.top / 19.2 + '%', width: (SAFE.right - SAFE.left) / 10.8 + '%', height: (SAFE.bottom - SAFE.top) / 19.2 + '%' }} />
      <button ref={copy} type="button" className="safe-copy" style={place} aria-describedby="safe-status"
        onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={() => { grab.current = null; }} onPointerCancel={() => { grab.current = null; }} onKeyDown={onKeyDown}>You don’t need<br />another acid.<span className="sr-only"> Drag this headline, or move it with the arrow keys</span></button>
    </div>
    <div className="safe-status">
      <p id="safe-status" role="status"><strong>{saved ? 'Saved' : 'Not saved'}</strong>{saved ? 'All copy is inside the safe area.' : 'Copy outside the safe area.'}</p>
      <p>Drag the headline. The outline is the part of a Reel that Instagram leaves clear. My ad studio will not export a file while copy sits outside it.</p>
      <dl><dt>Copy box</dt><dd>{box.left}, {box.top}, {box.right}, {box.bottom}</dd><dt>Allowed</dt><dd>{SAFE.left}, {SAFE.top}, {SAFE.right}, {SAFE.bottom}</dd></dl>
      <a href="https://github.com/oleksandrhoianggwp/ai-creative-portfolio/blob/main/studio/render.mjs" target="_blank" rel="noopener">The rule in the code</a>
    </div>
  </div>;
}

type Verdict = 'approved' | 'rejected';
function AuditDemo() {
  const [campaign, setCampaign] = useState({ impressions: 12_000, clicks: 96, spend: 640, conversions: 14 });
  const [verdicts, setVerdicts] = useState<Record<string, Verdict | undefined>>({ ctr: 'approved' });
  const change = (key: keyof typeof campaign) => (value: number) => setCampaign(current => ({ ...current, [key]: value }));
  const m = metrics(campaign);
  const found = audit(campaign);
  const real = found.filter(item => item.key !== 'baseline');
  const count = (verdict?: Verdict) => real.filter(item => verdicts[item.key] === verdict).length;
  return <div className="audit">
    <div className="audit-input" role="group" aria-label="Campaign data">
      <Range label="Impressions" value={campaign.impressions} set={change('impressions')} max={50_000} step={500} show={campaign.impressions.toLocaleString('en-US')} />
      <Range label="Clicks" value={campaign.clicks} set={change('clicks')} max={1000} step={2} />
      <Range label="Spend" value={campaign.spend} set={change('spend')} max={2000} step={10} show={'$' + campaign.spend.toLocaleString('en-US')} />
      <Range label="Conversions" value={campaign.conversions} set={change('conversions')} max={60} />
      <dl className="figures"><div><dt>CTR</dt><dd>{m.ctr.toFixed(2)}%</dd></div><div><dt>CPC</dt><dd>${m.cpc.toFixed(2)}</dd></div><div><dt>CPA</dt><dd>${m.cpa.toFixed(2)}</dd></div></dl>
    </div>
    <div className="audit-output">
      <ul>{found.map(item => <li key={item.key} className={item.severity + ' ' + (verdicts[item.key] ?? '')}>
        <h3>{item.title}</h3><p>{item.why}</p><p className="advice">{item.advice}</p>
        {item.key !== 'baseline' && <div className="verdict" role="group" aria-label={'Decision on: ' + item.title}>
          {(['approved', 'rejected'] as Verdict[]).map(verdict => <button key={verdict} type="button" aria-pressed={verdicts[item.key] === verdict}
            onClick={() => setVerdicts(current => ({ ...current, [item.key]: current[item.key] === verdict ? undefined : verdict }))}>{verdict === 'approved' ? 'Approve' : 'Reject'}</button>)}
        </div>}
      </li>)}</ul>
      <p className="audit-report" role="status">{real.length ? 'Report: ' + count('approved') + ' approved, ' + count('rejected') + ' rejected, ' + count() + ' waiting for a person.' : 'Report: no findings.'}</p>
    </div>
    <p className="demo-note">Same rules and limits as the repository. They are demo heuristics, not Google benchmarks. The model’s suggestions are left out here.</p>
  </div>;
}

function ScoreDemo() {
  const [item, setItem] = useState<Product>({ trend: 72, rating: 4.6, reviews: 850, boost: 14, status: 'fresh' });
  const set = (key: 'trend' | 'rating' | 'reviews' | 'boost') => (value: number) => setItem(current => ({ ...current, [key]: value }));
  const { parts, score } = trendScore(item);
  return <div className="score">
    <div className="score-total"><output aria-label="Score">{score}</output><span>out of 100</span></div>
    <div className="score-bars">{parts.map(part => <div key={part.name} style={{ flexGrow: part.max }}>
      <div className="score-track"><i style={{ transform: 'scaleX(' + part.points / part.max + ')' }} /></div>
      <b>{part.points.toFixed(1)}</b><span>{part.name}, of {part.max}</span>
    </div>)}</div>
    <div className="score-input">
      <Range label="Search trend" value={item.trend} set={set('trend')} max={100} />
      <Range label="Rating" value={item.rating} set={set('rating')} max={5} step={0.1} show={item.rating.toFixed(1)} />
      <Range label="Reviews" value={item.reviews} set={set('reviews')} max={10_000} step={50} show={item.reviews.toLocaleString('en-US')} />
      <Range label="Similarity to past winners" value={item.boost} set={set('boost')} max={20} />
    </div>
    <div className="choice" role="group" aria-label="Search trend data">
      {(['fresh', 'stale', 'unavailable'] as const).map(status => <button key={status} type="button" aria-pressed={item.status === status} onClick={() => setItem(current => ({ ...current, status }))}>Trend data {status}</button>)}
    </div>
    <p className="demo-note">This is the fallback formula from the repository. It takes over when the model has no key or returns something the schema rejects, so there is always a score and a reason for it.</p>
  </div>;
}

const claims = [
  { text: 'Night Ferry was written on the last crossing of the season.', source: 'Interview' },
  { text: 'The narrator is the ferry itself, counting who gets off.', source: 'Album notes' },
  { text: 'It is about the singer’s divorce.', source: null },
  { text: 'The hum under the second verse is a recording of the engine room.', source: 'Album notes' },
  { text: 'Critics call it the saddest song of the decade.', source: null },
];
function GroundingDemo() {
  const [material, setMaterial] = useState(true);
  const { ref, step, done, replay } = useSteps(claims.length, 750);
  return <div className="grounding" ref={ref}>
    {material ? <ol>{claims.map((claim, index) => {
      const checked = index < step;
      return <li key={claim.text} className={checked ? claim.source ? 'kept' : 'dropped' : 'waiting'}>
        {checked && !claim.source ? <s>{claim.text}</s> : <span>{claim.text}</span>}
        <small>{!checked ? 'Checking' : claim.source ? 'Source: ' + claim.source.toLowerCase() : 'No source, dropped'}</small>
      </li>;
    })}</ol> : <p className="grounding-empty">No source material. The model is not called.</p>}
    <div className="choice">
      <button type="button" disabled={!material || !done} onClick={replay}>Run the check again</button>
      <button type="button" aria-pressed={!material} onClick={() => setMaterial(value => !value)}>{material ? 'Take the sources away' : 'Put the sources back'}</button>
    </div>
    <p className="demo-note">A re-creation with an invented song. In the app, every claim has to cite a source that exists, or it is removed.</p>
  </div>;
}

type Turn = { who: 'Trainer' | 'Employee'; from: number; to: number; text: string; meets?: number };
const turns: Turn[] = [
  { who: 'Trainer', from: 0, to: 9, text: 'Hi. The jacket I ordered arrived with a broken zip.' },
  { who: 'Employee', from: 10, to: 20, text: 'Hello, I am Marta. I am sorry about the zip. Can I have your order number?', meets: 0 },
  { who: 'Trainer', from: 21, to: 28, text: 'It is 4417. I need it before Friday.' },
  { who: 'Employee', from: 29, to: 42, text: 'A repair takes ten days, so that would miss Friday. Would a new one be better for you?', meets: 1 },
  { who: 'Trainer', from: 43, to: 49, text: 'Yes, a new one. When will it come?' },
  { who: 'Employee', from: 50, to: 55, text: 'Soon. Have a nice day.' },
];
const criteria = [['Introduces themselves and takes the order', 30], ['Offers an option that fits the need', 40], ['Confirms the next step and the date', 30]] as const;
const bars = Array.from({ length: 56 }, (_, i) => {
  const turn = turns.find(item => i >= item.from && i <= item.to);
  const noise = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
  return { who: turn?.who, height: turn ? 0.25 + 0.75 * noise * Math.sin(Math.PI * (i - turn.from + 1) / (turn.to - turn.from + 2)) ** 0.5 : 0.04 };
});
function SessionDemo() {
  const { ref, step, done, replay } = useSteps(bars.length, 170);
  const met = (index: number) => turns.some(turn => turn.meets === index && turn.to < step);
  const score = criteria.reduce((sum, [, points], index) => sum + (met(index) ? points : 0), 0);
  const current = turns.filter(turn => turn.from < step).slice(-2);
  return <div className="session" ref={ref}>
    <div className="wave" role="img" aria-label="Voice session: the trainer and the employee take turns, six turns in total">
      {bars.map((bar, index) => <i key={index} className={(bar.who === 'Employee' ? 'employee' : 'trainer') + (index < step ? ' played' : '')} style={{ transform: 'scaleY(' + bar.height + ')' }} />)}
    </div>
    <div className="session-text">
      <div className="transcript">{current.map(turn => <p key={turn.from}><b>{turn.who}</b>{turn.text}</p>)}</div>
      <ul className="criteria">{criteria.map(([name, points], index) => <li key={name} className={met(index) ? 'met' : done ? 'missed' : ''}><span>{name}</span><b>{met(index) ? points : 0} of {points}</b></li>)}
        <li className="session-total"><span>Session score</span><b>{score} of 100</b></li></ul>
    </div>
    <div className="choice"><button type="button" onClick={replay}>Play the session again</button></div>
    <p className="demo-note">A re-creation with a made-up call. No sound. The product’s screens and client stay private under the NDA.</p>
  </div>;
}

const leads = [
  { name: 'Brask Toys', found: 'Online shop, 24 people, Denmark', fit: 91 },
  { name: 'Northline Freight', found: 'No online shop', fit: 0 },
  { name: 'Petal & Rye', found: 'Online shop, 11 people, Poland', fit: 78 },
  { name: 'Kestrel Optics', found: 'Online shop, 38 people, Austria', fit: 86 },
  { name: 'Hallow Pines', found: 'Closed in 2024', fit: 0 },
];
const ranked = [...leads].sort((a, b) => b.fit - a.fit);
function LeadsDemo() {
  const { ref, step, done, replay } = useSteps(leads.length + 1, 650);
  return <div className="leads" ref={ref}>
    <p className="leads-brief">Looking for: online shops in the EU, 10 to 50 people</p>
    <ol>{leads.map((lead, index) => {
      const read = index < step;
      const row = done ? ranked.indexOf(lead) : index;
      return <li key={lead.name} className={read && !lead.fit ? 'out' : ''} style={{ transform: 'translateY(' + (row - index) * 100 + '%)' }}>
        <b>{lead.name}</b><span>{read ? lead.found : 'Reading the website'}</span><em>{read ? lead.fit ? lead.fit : 'Out' : ''}</em>
      </li>;
    })}</ol>
    <div className="choice"><button type="button" disabled={!done} onClick={replay}>Score them again</button></div>
    <p className="demo-note">A re-creation with invented companies. In the product, three of these would reach the CRM with a draft for a person to review.</p>
  </div>;
}

export function Developer() {
  return <>
    <section className="dev-opening">
      <div className="dev-title"><h1>I build AI that has to pass a check.</h1><p>{engineeringIntro}</p></div>
      <SafeAreaDemo />
    </section>
    <Band name="AdPilot" tone="light" className="wide"><AuditDemo /></Band>
    <Band name="AI Training Platform" tone="dark"><SessionDemo /></Band>
    <Band name="SynchroneV" tone="pink" className="flip"><GroundingDemo /></Band>
    <Band name="Product Trend Intelligence" tone="light" className="wide"><ScoreDemo /></Band>
    <Band name="Laddoryx" tone="dark"><LeadsDemo /></Band>
    <section className="more-work">
      <h2>Also built</h2>
      <ul>{moreProjects.map(([name, text, kind, url]) => <li key={name}><h3>{url ? <a href={url} target="_blank" rel="noopener">{name}</a> : name}</h3><p>{text}</p><span>{kind}</span></li>)}</ul>
    </section>
    <section className="dev-about two-col">
      <div><h2>Where I have worked</h2>
        <dl className="tools"><dt>Since June 2026</dt><dd>Freelance: mobile apps, automations and integrations, landing pages. Part-time code review and development on B2B AI and CRM projects at Ettoryx.</dd>
          <dt>2025 to 2026</dt><dd>AI engineer at NooLogic, full time. Voice AI and document assistants for training, sales and internal knowledge.</dd></dl></div>
      <div><h2>What I work with</h2>
        <dl className="tools"><dt>Models</dt><dd>OpenAI, Claude and Gemini APIs, OpenAI Realtime, ElevenLabs, Soniox</dd><dt>Voice</dt><dd>LiveKit, live avatars</dd><dt>Back end</dt><dd>Python and FastAPI, TypeScript and Fastify, PostgreSQL, Redis, Qdrant</dd><dt>Front end</dt><dd>React, Next.js, Expo and React Native</dd></dl></div>
    </section>
  </>;
}
