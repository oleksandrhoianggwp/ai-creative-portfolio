# Tasks
| ID | Task | Owner | Acceptance | Deliverable | Status | Evidence |
|---|---|---|---|---|---|---|
| T-01 | Access check: Codex, GitHub, Cloudflare, image generation | Claude | each tool used once for real | working sign-ins | PASS | Codex test image, `wrangler whoami` |
| T-02 | Agency and reference research | Claude | 20+ references | `docs/REFERENCES.md` | PASS | 22 references with notes |
| T-03 | Art direction and briefs | Claude | 24 distinct ideas | `ART_DIRECTION.md`, `CREATIVE_BRIEFS.md` | PASS | both files |
| T-10 | Photography | Codex | no lettering, correct anatomy, consistent packs | `studio/images/web` | PASS | 43 photographs in `ASSET_REGISTRY.md`, prompts in `studio/prompts` |
| T-11 | Ad compositions, 24 | Claude | 8.5 average each, copy inside the safe area | `studio/ads` | FAIL on score for 6, PASS for 18 | `QUALITY_REPORT.md`; the six are at 8.25 to 8.44 after three cycles |
| T-12 | Other formats, 24 files for at least 12 ads (first release) | Claude | type laid out again | `studio/ads` | PASS | 48 files rendered through the gate |
| T-13 | Motion ads, 6 | Claude | 9:16, copy inside the safe area | `public/motion` | PASS | frames viewed, motion test |
| T-20 | Website | Codex, then Claude | `docs/SITE_BRIEF.md` | `src` | PASS | 51 tests |
| T-21 | Visual review of the site | Claude | every route at 5 widths | `docs/screenshots` | PASS | automated at 5 widths; viewed by eye mainly at 1440 and 390 |
| T-30 | Independent review of ads and site | separate reviewer agents | written findings, fixes | `QUALITY_REPORT.md` | PASS | two reviewers, four scoring passes |
| T-50 | Entrance with a choice of Creator or Developer | Claude | one click to either room, old links still work | `src/Gate.tsx` | PASS | entrance test, screenshots |
| T-51 | Developer page with working demos | Claude | real rules, sample data labelled, no motion when the visitor asks for none | `src/Developer.tsx`, `src/logic.ts` | PASS | demo tests |
| T-52 | Landscape 1200x628 for Google | Claude, photographs by Codex | 12 ads, copy inside the margins | `studio/ads` | PASS | 12 files rendered and viewed; not scored by the separate reviewer |
| T-53 | Two cartoons, 30 to 60 s | two subagents, directed and accepted by Claude | story reads without words, sound, loop | `public/cartoons` | PASS | both viewed as contact sheets and single frames; sound checked by level only, not by ear |
| T-54 | Three more cartoons, "Small kindnesses" | three subagents, directed by Claude; backgrounds generated through Codex | original stories, story reads without words, three different looks, sound | `public/cartoons` | PASS | contact sheets, large frames and motion strips viewed; two films sent back and fixed; sound checked by level only, not by ear |
| T-40 | GitHub and Cloudflare Pages | Claude | live URL checked | https://hoian-creative.pages.dev/ | PASS | `DEPLOYMENT.md` log |
| T-41 | Automatic deployment from GitHub | owner approval needed | push to main releases the site | none | BLOCKED | reason in `DEPLOYMENT.md` |
