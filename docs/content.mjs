// Source of truth for site copy. node docs/content.mjs -> src/content.json
import fs from 'node:fs';
const ad = (id, main, also, angle, headline, why, test) => ({ id, main, formats: [main, ...also], angle, headline, why, test });
const campaigns = [
 { slug: 'truce', brand: 'Truce', sector: 'Skincare', ground: '#F9CF3A', ink: '#5A1020', accent: '#F2ABA3', font: 'Caprasimo',
   line: 'One balm for skin that has been overdone.',
   audience: 'Women 25 to 40 in the US and UK who own six actives and now have red, tight skin.', job: 'First order of a single $38 product.',
   idea: 'Skincare ads usually sell one more step. Truce sells fewer. The crowded bathroom shelf is the problem, so every picture sets one yellow jar against it.',
   system: 'Butter yellow, oxblood and bathroom pink. Caprasimo is round and heavy enough to be read over busy tiles. Hard flash, because soft light and stones would make it look like every other spa brand.',
   palette: ['#F9CF3A', '#5A1020', '#F2ABA3', '#6B0219'], pack: 'truce-pack', raw: ['truce-1', 'truce-2', 'truce-4'],
   ads: [
    ad('truce-1', '4x5', ['9x16', '1x1', '1.91x1'], 'Problem and solution', 'You don’t need another acid.', 'The headline names the habit, not the skin type. The crowd of bottles stays pale and the jar does not.', 'Against the portrait: does naming the culprit beat naming the feeling?'),
    ad('truce-2', '4x5', ['1x1', '1.91x1'], 'Product breakdown', 'Four things in it. There is no fifth.', 'The short ingredient list is the selling point, so there are four callouts, a price and nothing else.', 'Same layout with the price moved into the headline.'),
    ad('truce-3', '4x5', ['1x1'], 'Us and them', 'Nine steps. One.', 'A comparison ad without ticks and crosses. Nine products stay grey, and the jar steps over the line in front of them.', 'Order of the halves: product on top for warm audiences.'),
    ad('truce-4', '4x5', ['9x16'], 'Editorial portrait', 'Your face called. It wants a night off.', 'Freckles, pores and a stripe of unblended balm. Her expression carries the joke, so the copy can stay short.', 'Portrait against product-only for cold traffic.') ] },
 { slug: 'tenpast', brand: 'Tenpast', sector: 'Specialty coffee', ground: '#2BAFA7', ink: '#32103A', accent: '#FFF3DD', font: 'Barlow Condensed',
   line: 'Coffee roasted for a time of day.',
   audience: 'Home brewers 25 to 45 who like good coffee and do not want homework.', job: 'Start a tin subscription.',
   idea: 'Tasting notes make people feel tested. So the range is sorted by the clock instead: 06:10, 10:10 and 21:10.',
   system: 'Each time of day owns a colour and a kind of light. The tins carry the time and one line for the roast, so the range can grow without a redesign.',
   palette: ['#F26A1B', '#1FA7A0', '#4A1D4F', '#FFC98F'], pack: 'tenpast-pack', raw: ['tenpast-pack', 'tenpast-2', 'tenpast-4'],
   ads: [
    ad('tenpast-1', '4x5', ['9x16', '1.91x1'], 'Product range', 'What time do you drink it?', 'The question sorts the buyer before the shop does. Three painted sets keep the products apart without boxes.', 'Question headline against “Coffee by the clock”.'),
    ad('tenpast-2', '4x5', ['9x16'], 'Problem and solution', '3 pm coffee. 3 am ceiling.', 'Cause and effect in two short lines. The decaf stands on the bedside table, where the problem happens.', 'Night scene against a daytime desk.'),
    ad('tenpast-3', '1x1', ['4x5', '1.91x1'], 'Offer', 'Your first tin: $9.10', 'Every tin says ten past, so the price does too. The subscription terms are printed in full, because people should see what they sign up for.', '$9.10 against a plain $9, and against half price.'),
    ad('tenpast-4', '4x5', ['9x16'], 'Lifestyle', 'Nobody else is up.', 'For the person who already loves the early hour. The tin stands in for a person waiting for the first bus, so the scene needs no actor.', 'With and without the time printed in the headline.') ] },
 { slug: 'mizzle', brand: 'mizzle', sector: 'Streetwear', ground: '#FF2E4D', ink: '#23282B', accent: '#FFFFFF', font: 'Darker Grotesque Variable',
   line: 'Rainwear for a normal Tuesday.',
   audience: '18 to 32, Northern Europe and the Pacific Northwest.', job: 'Sell the $190 Standing Shell and build a drop list.',
   idea: 'Outdoor brands photograph mountains. Mizzle photographs the wait for the bus. Grey city, one loud shell.',
   system: 'Darker Grotesque at its heaviest, set very tight. Backgrounds stay grey so that the garment brings the only colour.',
   palette: ['#FF2E4D', '#23282B', '#8F9693', '#F5A800'], pack: null, raw: ['mizzle-1', 'mizzle-2', 'mizzle-4'],
   ads: [
    ad('mizzle-1', '4x5', ['9x16', '1.91x1'], 'Editorial', 'outside is the forecast.', 'The figure is cut out of the photograph and stands in front of the word, so type and jacket share one space. The price sits in the button.', 'Person first against fabric first.'),
    ad('mizzle-2', '4x5', ['1x1', '1.91x1'], 'Benefit', 'It can’t get in.', 'Water stands on the sleeve and runs down the hand. That comparison is easier to believe than a rating, so the rating stays small.', 'Benefit headline against “20,000 mm waterproof”.'),
    ad('mizzle-3', '4x5', [], 'Catalogue', 'Four colours. No umbrella.', 'One colour leads at full size and three follow, so it reads as a range and not as a grid of equals.', 'Grid against carousel.'),
    ad('mizzle-4', '9x16', ['4x5'], 'Product drop', '10:00 on Friday', 'People have to remember one thing, the time. It gets the biggest type in the campaign and the drop details stay small.', 'Date-led against scarcity-led.') ] },
 { slug: 'kiln-yard', brand: 'Kiln Yard', sector: 'Real estate', ground: '#F3EAD8', ink: '#0E4637', accent: '#D9552F', font: 'Young Serif',
   line: '42 homes in a former brickworks.',
   audience: 'Buyers 30 to 50 in and around Ghent, plus people relocating for remote work.', job: 'Qualified leads for floor plans and video viewings.',
   idea: 'Property ads tend to show empty lobbies. These start from something you would do at home: cook, sit in the sun, argue about the sofa.',
   system: 'Glazed-tile green, cream and brick orange, with dusk blue in the photographs. Young Serif is sturdy and has no luxury gloss.',
   palette: ['#0E4637', '#F3EAD8', '#D9552F', '#2B62B8'], pack: 'kiln-tile', raw: ['kiln-1', 'kiln-3', 'kiln-4'],
   ads: [
    ad('kiln-1', '4x5', ['9x16', '1.91x1'], 'Hero', 'They fired bricks here. You’d just be making dinner.', 'One window is lit and somebody is cooking in it. The history sits in the first line, the present in the second.', 'Dusk exterior against interior for first touch.'),
    ad('kiln-2', '4x5', ['9x16', '1.91x1'], 'Lead generation', 'Where would the sofa go?', 'A floor plan turns a viewer into a planner. It is drawn to scale, and the form gives them the other 41.', 'Plan-first against photo-first, judged on lead quality.'),
    ad('kiln-3', '4x5', ['9x16'], 'Benefit', 'The sun gets to the table around four.', '“South-west facing” is easy to skip in a listing. A time of day and a cat in the sun are harder to skip.', 'Time-specific line against “South-west facing”.'),
    ad('kiln-4', '4x5', ['9x16', '1x1'], 'Problem and solution', 'Stop viewing flats on your lunch break.', 'Working buyers lose lunch breaks to viewings. The sandwich on the floor plan is there to show it without words.', 'Video tour against evening viewing slot.') ] },
 { slug: 'redtip', brand: 'redtip', sector: 'B2B AI software', ground: '#14202B', ink: '#C9DAE6', accent: '#E0261B', font: 'Schibsted Grotesk Variable',
   line: 'AI that flags the one invoice that doesn’t match.',
   audience: 'Finance leads at companies of 50 to 500 people, US and EU.', job: 'Demo requests and checklist downloads.',
   idea: 'AI software ads are full of robots and glowing brains. Here a row of matches explains invoice matching: one of them is burnt.',
   system: 'Match red on paper blue. The dot of the i is a match head.',
   palette: ['#E0261B', '#BFD2E0', '#14202B', '#F3E6D6'], pack: null, raw: ['redtip-1', 'redtip-2', 'redtip-4'],
   ads: [
    ad('redtip-1', '4x5', ['1x1', '1.91x1'], 'Curiosity', 'One of these invoices is wrong.', 'The reader looks for the odd one out and finds a burnt match. The product does the same with invoices.', 'Metaphor against interface for demo requests.'),
    ad('redtip-2', '4x5', ['9x16'], 'Problem and solution', 'In case of month-end.', 'A pillow, a toothbrush and a sleep mask behind glass. Finance teams will not need it explained.', 'Humour against hours saved.'),
    ad('redtip-3', '4x5', ['9x16', '1.91x1'], 'Product demo', 'It asks before it pays.', 'Buyers worry about AI spending money alone. The screen shows it stopping at 120 lamps instead of 12 and asking a person.', 'Control message against speed message.'),
    ad('redtip-4', '4x5', ['1x1'], 'Lead magnet', '14 ways an invoice goes wrong', 'A free PDF usually gets a mock-up of a PDF. This one gets a matchbook with the title printed on it.', 'Checklist against template download.') ] },
 { slug: 'hale-and-heavy', brand: 'Hale & Heavy', sector: 'Fitness', ground: '#FFF0E4', ink: '#1A2FC4', accent: '#FDDF3C', font: 'Bricolage Grotesque Variable',
   line: 'Strength coaching from fifty up.',
   audience: 'People 50 to 70 in the US and UK who never felt a gym was for them.', job: 'Book the three free sessions.',
   idea: 'Fitness ads talk to people who already train. These talk to someone who lost to a jar of gherkins, and make winning look ordinary.',
   system: 'Cobalt, chalk pink and lemon, instead of black and neon. The type is condensed and loud. Skin keeps its lines and spots.',
   palette: ['#1A2FC4', '#FBC1C5', '#FDDF3C', '#FFFFFF'], pack: null, raw: ['hale-1', 'hale-2', 'hale-4'],
   ads: [
    ad('hale-1', '4x5', ['9x16', '1.91x1'], 'Benefit', 'Carry your own suitcase at eighty.', 'A concrete task at a concrete age. She wears ordinary clothes, because the promise is about travel and not about the gym.', 'Future self against today’s small defeat.'),
    ad('hale-2', '4x5', ['9x16'], 'Problem and solution', 'The jar won. Once.', 'A small defeat most people know. “Once.” turns it round without a before-and-after picture.', 'Object hook against portrait hook.'),
    ad('hale-3', '4x5', ['9x16'], 'Objection', 'Two sessions. That’s the week.', '“I don’t have time” answered with a timetable that is mostly nothing.', 'Timetable against “80 minutes a week”.'),
    ad('hale-4', '4x5', ['9x16', '1.91x1'], 'Offer', 'First three are on us.', 'Three free sessions, so three kettlebells, wrapped by someone who struggled. The button already picks the day.', '“Pick a Tuesday” against “Book now”.') ] },
];
const engineering = [
 { name: 'AdPilot', kind: 'Prototype, 2026', text: 'Prepares and audits Google Ads app campaigns. Code calculates the numbers, Gemini suggests, and a person approves or rejects every recommendation. It never touches the ad account.', flow: ['Campaign data', 'Audit in code', 'Gemini guidance', 'Human review', 'Report'], stack: 'React, TypeScript, FastAPI, PostgreSQL, Gemini API, Playwright', links: [['Code on GitHub', 'https://github.com/oleksandrhoianggwp/AdPilot']] },
 { name: 'AI Training Platform', kind: 'Commercial, 2025 to 2026, under NDA', text: 'Companies turn their own materials into a trainer that talks to employees by voice or video and scores each session. I built the multi-tenant platform on OpenAI Realtime and LiveKit, then added transcripts, scoring and dashboards.', flow: ['Learning materials', 'Criteria', 'Voice session', 'Transcript', 'Scoring'], stack: 'OpenAI Realtime, LiveKit, Fastify, React, TypeScript, PostgreSQL, Redis', links: [['Case study', 'https://oleksandr-hoian.pages.dev/work/ai-training-platform/']] },
 { name: 'Laddoryx', kind: 'Own project with a colleague, 2026, in progress', text: 'Finds companies that fit a client’s profile, researches their websites, scores the fit and sends qualified leads to the CRM with outreach drafts.', flow: ['Maps and Places', 'Website research', 'Fit scoring', 'CRM', 'Outreach'], stack: 'Python, FastAPI, Next.js, PostgreSQL, Qdrant, Claude API', links: [['Live demo', 'https://laddoryx-web.onrender.com/'], ['Case study', 'https://oleksandr-hoian.pages.dev/work/lead-intelligence/']] },
 { name: 'SynchroneV', kind: 'Own project, 2026, in progress', text: 'A music diary for Android and iOS that works offline and explains a song only when it has a real source. No material means no model call.', flow: ['Search', 'Identity match', 'Enrichment', 'Grounded AI', 'App'], stack: 'Expo, React Native, Fastify, Drizzle, PostgreSQL', links: [['Case study', 'https://oleksandr-hoian.pages.dev/work/synchronev/']] },
 { name: 'Product Trend Intelligence', kind: 'Technical assignment, 2026', text: 'Collects Amazon Best Sellers and Google Trends signals on a schedule and ranks products with an explainable score from 0 to 100.', flow: ['Best Sellers', 'Trends', 'Queue', 'Score'], stack: 'Python, FastAPI, Celery, Redis, PostgreSQL, Playwright', links: [['Code on GitHub', 'https://github.com/oleksandrhoianggwp/AdPilot1'], ['Case study', 'https://oleksandr-hoian.pages.dev/work/product-trend-intelligence/']] },
];
const moreProjects = [
 ['HR and knowledge agents', 'Telegram assistants that answer from a company’s own documents, read CVs and help screen candidates.', 'Commercial, under NDA', ''],
 ['Program operations automation', 'Keeps participants in sync between the CRM, the LMS, Telegram and Google Sheets, with one dashboard for admins.', 'Commercial, under NDA', ''],
 ['Real-time Avatar Teacher', 'A talking avatar that runs a lesson by voice. Its behaviour is set by prompts.', 'Prototype', 'https://oleksandr-hoian.pages.dev/work/realtime-avatar-teacher/'],
 ['AIKM', 'Watches channels and RSS feeds, drops ads and duplicates, rewrites posts and publishes them on schedule.', 'Prototype', 'https://oleksandr-hoian.pages.dev/work/telegram-content-automation/'],
 ['Diagnostic Fact Extractor', 'Turns mechanics’ free-form notes in three languages into structured facts, each with a word-for-word quote.', 'Technical assignment', 'https://oleksandr-hoian.pages.dev/work/diagnostic-fact-extractor/'],
];
const cartoons = [
 { file: 'umbrellas', title: 'Two umbrellas', hook: 'Same street, same rain. Only one of them shares.', idea: 'A split screen in one unbroken walk, until the line between the halves breaks.' },
 { file: 'tugs', title: 'Two tugs', hook: 'Two tugs mean “I’m here”. One night nobody tugs back.', idea: 'One window, one lifetime, and a string with somebody at the other end.' },
 { file: 'walls', title: 'Over the wall', hook: 'She lifted you up to see. Did she ever see it herself?', idea: 'What is behind the walls stays hidden until the last one.' },
 { file: 'cat', title: 'Night shift', hook: 'Why your cat stares at an empty corner at 3 am.', person: 'A cat knocks a glass over and runs in circles.', animal: 'Someone has to keep the shadows away from the bed.' },
 { file: 'squirrel', title: 'Forgotten', hook: 'What happens to the acorn a squirrel forgets.', person: 'A squirrel digs a hole and loses what was in it.', animal: 'She hides the only gold in the park, and years later it feeds her family.' },
];
const motion = {
 truce: [6.5, 'Nine product names, one flash, one jar.'],
 tenpast: [7.5, 'Four clock times on the way to a bad night.'],
 mizzle: [7, 'A clock that crawls to ten while the rain keeps falling.'],
 kiln: [8, 'One sofa tries three places.'],
 redtip: [8, 'The camera checks every match and stops at the burnt one.'],
 hale: [6.5, 'The jar holds out for three seconds.'],
};
for (const c of campaigns) { const file = c.ads[0].id.split('-')[0]; c.motion = { file, seconds: motion[file][0], idea: motion[file][1] }; }
fs.writeFileSync(new URL('../src/content.json', import.meta.url), JSON.stringify({ campaigns, engineering, moreProjects, cartoons }, null, 1)); console.log(campaigns.flatMap(c => c.ads).length, 'ads', campaigns.flatMap(c => c.ads).reduce((n, a) => n + a.formats.length, 0), 'files');
