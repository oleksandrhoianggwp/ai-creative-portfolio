# ai-creative-portfolio

Portfolio of Oleksandr Hoian, AI creator and developer. Six invented brands, 24 ads in 61 layouts, six short motion ads, five cartoons, the small studio that renders them, and a developer page with demos that run in the browser.

Live: https://hoian-creative.pages.dev/ asks which room you want. Direct links: [/creator/](https://hoian-creative.pages.dev/creator/) and [/developer/](https://hoian-creative.pages.dev/developer/).

All campaigns are spec work. The brands, products, prices and offers are fictional, and there are no results to quote.

## What is here

| Folder | What it holds |
|---|---|
| `src`, `scripts`, `tests` | The website: React, TypeScript, Vite, plain CSS, prerendered to static HTML |
| `studio/ads` | One module per brand. Type, prices, buttons and pack labels are HTML layers |
| `studio/motion` | Motion ads. Each frame is a function of time |
| `studio/cartoons` | Cartoons. Same idea as motion ads, plus synthesised sound |
| `studio/prompts` | Every image prompt and the queue that runs them |
| `studio/images/web` | Generated photographs before layout |
| `studio/out` | Finished ads (WebP) and motion ads (MP4). PNG masters are rendered locally |
| `docs` | Site brief, references, content source |

## Run the site

```
npm ci
npm run images   # responsive sizes, needed once before dev or build
npm run dev
npm run build
npm test
```

## Run the studio

```
cd studio && npm ci
node render.mjs            # every ad, every format, PNG and WebP
node render.mjs truce      # one brand
node render.mjs --guides   # with safe areas drawn
node motion.mjs            # motion ads, needs ffmpeg
node cartoons/render.mjs cat   # a cartoon with sound, needs ffmpeg
node gate.mjs              # entrance photograph and its line drawing
```

`render.mjs` exits with an error if copy leaves the margins of its format. Set `CHROMIUM` to use an installed browser. New photographs need the Codex CLI signed in to ChatGPT: `node studio/prompts/generate.mjs <shot id>`.

## Who did what

Oleksandr set the brief and the bar. Claude directed: concepts, copy, layouts, motion, cartoons, review, and the current entrance and developer page. Codex shot the images with its built-in GPT image generation and engineered the first version of the website. The images are generated, so no stock and no paid API. The review log is in `QUALITY_REPORT.md`.

## Rights

Fonts are under the SIL Open Font License. The photographs are AI generated. The people in them do not exist.
