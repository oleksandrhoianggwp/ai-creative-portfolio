// Source of truth for site copy. node docs/content.mjs -> src/content.json
import fs from 'node:fs';
const ad = (id, main, also, angle, headline, why, test) => ({ id, main, formats: [main, ...also], angle, headline, why, test });
const campaigns = [
 { slug: 'truce', brand: 'Truce', sector: 'Skincare', ground: '#F2ABA3', ink: '#5A1020', accent: '#F9CF3A', font: 'Caprasimo',
   line: 'One balm for skin that has been overdone.',
   audience: 'Women 25 to 40 in the US and UK who own six actives and now have red, tight skin.', job: 'First order of a single $38 product.',
   idea: 'Skincare ads usually sell one more step. Truce sells fewer. The clutter of the bathroom shelf is the villain, and the yellow jar is the only calm thing in the frame.',
   system: 'Butter yellow, oxblood and bathroom pink. Caprasimo is round and a little stubborn, like the tone of voice. Hard flash keeps it out of spa territory.',
   palette: ['#F9CF3A', '#5A1020', '#F2ABA3', '#6B0219'], pack: 'truce-pack', raw: ['truce-1', 'truce-2', 'truce-4'],
   ads: [
    ad('truce-1', '4x5', ['9x16'], 'Problem and solution', 'You don’t need another acid.', 'The headline names the habit, not the skin type. The eye reads the mess first and lands on the only saturated object.', 'Against the portrait: does naming the culprit beat naming the feeling?'),
    ad('truce-2', '4x5', ['1x1'], 'Product breakdown', 'Four things in it. There is no fifth.', 'A short ingredient list is the claim, so the callouts point straight into the balm and nothing else is on the page.', 'Same layout with the price moved into the headline.'),
    ad('truce-3', '4x5', ['1x1'], 'Us and them', 'Nine steps. One.', 'A comparison ad without ticks and crosses. Grey against red does the arguing.', 'Order of the halves: product on top for warm audiences.'),
    ad('truce-4', '4x5', ['9x16'], 'Editorial portrait', 'Your face called. It wants a night off.', 'Freckles, pores and a stripe of unblended balm. The look on her face is the hook.', 'Portrait against product-only for cold traffic.') ] },
 { slug: 'tenpast', brand: 'Tenpast', sector: 'Specialty coffee', ground: '#F26A1B', ink: '#3A1540', accent: '#FFF3DD', font: 'Barlow Condensed',
   line: 'Coffee roasted for a time of day.',
   audience: 'Home brewers 25 to 45 who like good coffee and do not want homework.', job: 'Start a tin subscription.',
   idea: 'Tasting notes make people feel tested. Everyone knows what time it is. Three tins, three times, always ten past.',
   system: 'Each time of day owns a colour and a kind of light. The tins carry nothing but the time, so the range can grow without a redesign.',
   palette: ['#F26A1B', '#1FA7A0', '#4A1D4F', '#FFC98F'], pack: 'tenpast-pack', raw: ['tenpast-pack', 'tenpast-2', 'tenpast-4'],
   ads: [
    ad('tenpast-1', '4x5', ['9x16'], 'Product range', 'What time do you drink it?', 'The question sorts the buyer before the shop does. Three painted sets keep the products apart without boxes.', 'Question headline against “Coffee by the clock”.'),
    ad('tenpast-2', '4x5', ['9x16'], 'Problem and solution', '3 pm coffee. 3 am ceiling.', 'Two short lines, one bad night. The decaf tin sits where the phone usually does.', 'Night scene against a daytime desk.'),
    ad('tenpast-3', '1x1', ['4x5'], 'Offer', 'Your first tin: $9', 'The price is the picture. The whole range stands next to it and the terms sit underneath in plain words.', '$9 first tin against half price.'),
    ad('tenpast-4', '4x5', ['9x16'], 'Lifestyle', 'Nobody else is up.', 'For the person who already loves the early hour. One tin waits for the first bus, so the product is the character.', 'With and without the time printed in the headline.') ] },
 { slug: 'mizzle', brand: 'mizzle', sector: 'Streetwear', ground: '#FF2E4D', ink: '#23282B', accent: '#FFFFFF', font: 'Darker Grotesque Variable',
   line: 'Rainwear for a normal Tuesday.',
   audience: '18 to 32, Northern Europe and the Pacific Northwest.', job: 'Sell the $190 Standing Shell and build a drop list.',
   idea: 'Outdoor brands photograph mountains. Mizzle photographs the wait for the bus. Grey city, one loud shell.',
   system: 'One heavy lowercase voice, set so tight it looks waterproof. Colour comes only from the garment.',
   palette: ['#FF2E4D', '#23282B', '#8F9693', '#F5A800'], pack: null, raw: ['mizzle-1', 'mizzle-2', 'mizzle-4'],
   ads: [
    ad('mizzle-1', '4x5', ['9x16'], 'Editorial', 'outside is the forecast.', 'The word stands behind the figure like weather. The figure is cut out of the photograph so type and jacket share one space.', 'Person first against fabric first.'),
    ad('mizzle-2', '4x5', ['1x1'], 'Benefit', 'It can’t get in.', 'A dry hand coming out of a wet sleeve is the whole argument. Specs stay at caption size.', 'Benefit headline against “20,000 mm waterproof”.'),
    ad('mizzle-3', '4x5', [], 'Catalogue', 'Four colours. No umbrella.', 'Four people, one cut, one light, so colour is the only variable.', 'Grid against carousel.'),
    ad('mizzle-4', '9x16', ['4x5'], 'Product drop', 'Friday 10:00', 'The time is the only thing you need to remember, so it gets the whole sky.', 'Date-led against scarcity-led.') ] },
 { slug: 'kiln-yard', brand: 'Kiln Yard', sector: 'Real estate', ground: '#0E4637', ink: '#F3EAD8', accent: '#D9552F', font: 'Young Serif',
   line: '42 homes in a former brickworks.',
   audience: 'Buyers 30 to 50 in and around Ghent, plus people relocating for remote work.', job: 'Qualified leads for floor plans and video viewings.',
   idea: 'Property ads show lobbies. People buy evenings. Every ad starts from something you would do at home: cook, sit in the sun, argue about the sofa.',
   system: 'Glaze green from the tiles the site used to fire, brick as the only accent, a sturdy serif with no gloss.',
   palette: ['#0E4637', '#F3EAD8', '#D9552F', '#2B62B8'], pack: 'kiln-tile', raw: ['kiln-1', 'kiln-3', 'kiln-4'],
   ads: [
    ad('kiln-1', '4x5', ['9x16'], 'Hero', 'They fired bricks here. You’d just be making dinner.', 'Every window is dark but one. That window is the ad.', 'Dusk exterior against interior for first touch.'),
    ad('kiln-2', '4x5', ['9x16'], 'Lead generation', 'Where would the sofa go?', 'A floor plan turns a viewer into a planner. It is drawn to scale, and the form gives them the other 41.', 'Plan-first against photo-first, judged on lead quality.'),
    ad('kiln-3', '4x5', ['9x16'], 'Benefit', 'The sun gets to the table around four.', 'Orientation is a spec nobody reads. The cat has already found the best spot in the flat.', 'Time-specific line against “South-west facing”.'),
    ad('kiln-4', '4x5', ['9x16', '1x1'], 'Problem and solution', 'Stop viewing flats on your lunch break.', 'The buyer’s real enemy is the calendar. The sandwich says it faster than a stopwatch.', 'Video tour against evening viewing slot.') ] },
 { slug: 'redtip', brand: 'redtip', sector: 'B2B AI software', ground: '#BFD2E0', ink: '#14202B', accent: '#E0261B', font: 'Schibsted Grotesk Variable',
   line: 'AI that flags the one invoice that doesn’t match.',
   audience: 'Finance leads at companies of 50 to 500 people, US and EU.', job: 'Demo requests and checklist downloads.',
   idea: 'No robots, no glowing brains. A row of matches explains invoice matching faster than a product tour: one of them is burnt.',
   system: 'Match red on paper blue. The dot of the i is a match head, and it is the whole logo idea.',
   palette: ['#E0261B', '#BFD2E0', '#14202B', '#F3E6D6'], pack: null, raw: ['redtip-1', 'redtip-2', 'redtip-4'],
   ads: [
    ad('redtip-1', '4x5', ['1x1'], 'Curiosity', 'One of these invoices is wrong.', 'You find the burnt match before you finish the sentence, which is the product demo.', 'Metaphor against interface for demo requests.'),
    ad('redtip-2', '4x5', ['9x16'], 'Problem and solution', 'In case of month-end.', 'A pillow, a toothbrush and a sleep mask behind glass. Finance teams will not need it explained.', 'Humour against hours saved.'),
    ad('redtip-3', '4x5', ['9x16'], 'Product demo', 'It asks before it pays.', 'The fear is AI spending money alone. So the screen shows the opposite: a question and two buttons.', 'Control message against speed message.'),
    ad('redtip-4', '4x5', ['1x1'], 'Lead magnet', '14 ways an invoice goes wrong', 'The checklist gets a cover worth wanting. The object is the brand.', 'Checklist against template download.') ] },
 { slug: 'hale-and-heavy', brand: 'Hale & Heavy', sector: 'Fitness', ground: '#1A2FC4', ink: '#FBC1C5', accent: '#FDDF3C', font: 'Bricolage Grotesque Variable',
   line: 'Strength coaching from fifty up.',
   audience: 'People 50 to 70 in the US and UK who never felt a gym was for them.', job: 'Book the three free sessions.',
   idea: 'Fitness ads talk to people who already train. These talk to someone who lost to a jar of gherkins, and make winning look ordinary.',
   system: 'Cobalt, chalk pink and lemon, colours the category leaves alone. Condensed, friendly, loud. Skin is never retouched.',
   palette: ['#1A2FC4', '#FBC1C5', '#FDDF3C', '#FFFFFF'], pack: null, raw: ['hale-1-tall', 'hale-2', 'hale-4'],
   ads: [
    ad('hale-1', '4x5', ['9x16'], 'Benefit', 'Carry your own suitcase at eighty.', 'The goal is not a body, it is a train platform. Two suitcases, no fuss, ordinary clothes.', 'Future self against today’s small defeat.'),
    ad('hale-2', '4x5', ['9x16'], 'Problem and solution', 'The jar won. Once.', 'Everyone has had this fight. Two words turn it into a comeback.', 'Object hook against portrait hook.'),
    ad('hale-3', '4x5', ['9x16'], 'Objection', 'Two sessions. That’s the week.', '“I don’t have time” answered with a timetable that is mostly nothing.', 'Timetable against “80 minutes a week”.'),
    ad('hale-4', '4x5', ['9x16'], 'Offer', 'First three are on us.', 'Real laughter, ordinary T-shirts, a button that already picked the day.', '“Pick a Tuesday” against “Book now”.') ] },
];
const engineering = [
 { name: 'AdPilot', kind: 'Prototype, 2026', text: 'Prepares and audits Google Ads app campaigns. Code calculates the numbers, Gemini suggests, and a person approves or rejects every recommendation. It never touches the ad account.', flow: ['Campaign data', 'Audit in code', 'Gemini guidance', 'Human review', 'Report'], stack: 'React, TypeScript, FastAPI, PostgreSQL, Gemini API, Playwright', links: [['Code on GitHub', 'https://github.com/oleksandrhoianggwp/AdPilot']] },
 { name: 'AI Training Platform', kind: 'Commercial, 2025 to 2026, under NDA', text: 'Companies turn their own materials into a trainer that talks to employees by voice or video and scores each session. I built the multi-tenant platform on OpenAI Realtime and LiveKit, then added transcripts, scoring and dashboards.', flow: ['Learning materials', 'Criteria', 'Voice session', 'Transcript', 'Scoring'], stack: 'OpenAI Realtime, LiveKit, Fastify, React, TypeScript, PostgreSQL, Redis', links: [['Case study', 'https://oleksandr-hoian.pages.dev/work/ai-training-platform/']] },
 { name: 'Laddoryx', kind: 'Own project with a colleague, 2026, in progress', text: 'Finds companies that fit a client’s profile, researches their websites, scores the fit and sends qualified leads to the CRM with outreach drafts.', flow: ['Maps and Places', 'Website research', 'Fit scoring', 'CRM', 'Outreach'], stack: 'Python, FastAPI, Next.js, PostgreSQL, Qdrant, Claude API', links: [['Live demo', 'https://laddoryx-web.onrender.com/'], ['Case study', 'https://oleksandr-hoian.pages.dev/work/lead-intelligence/']] },
 { name: 'SynchroneV', kind: 'Own project, 2026, in progress', text: 'A music diary for Android and iOS that works offline and explains a song only when it has a real source. No material means no model call.', flow: ['Search', 'Identity match', 'Enrichment', 'Grounded AI', 'App'], stack: 'Expo, React Native, Fastify, Drizzle, PostgreSQL', links: [['Case study', 'https://oleksandr-hoian.pages.dev/work/synchronev/']] },
 { name: 'Product Trend Intelligence', kind: 'Technical assignment, 2026', text: 'Collects Amazon Best Sellers and Google Trends signals on a schedule and ranks products with an explainable score from 0 to 100.', flow: ['Best Sellers', 'Trends', 'Queue', 'Score'], stack: 'Python, FastAPI, Celery, Redis, PostgreSQL, Playwright', links: [['Case study', 'https://oleksandr-hoian.pages.dev/work/product-trend-intelligence/']] },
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
fs.writeFileSync(new URL('../src/content.json', import.meta.url), JSON.stringify({ campaigns, engineering }, null, 1)); console.log(campaigns.flatMap(c => c.ads).length, 'ads', campaigns.flatMap(c => c.ads).reduce((n, a) => n + a.formats.length, 0), 'files');
