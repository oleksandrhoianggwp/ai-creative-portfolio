# Progress

| Stage | Result |
|---|---|
| Access check | Codex CLI, GitHub, Wrangler and image generation each used once for real |
| Research | 22 references with notes, `docs/REFERENCES.md` |
| Concepts and briefs | six brands, 24 ads, one angle each |
| Photography | 43 photographs through Codex, 12 of them shot again after review |
| Layouts | 24 main ads and 24 re-laid formats, 48 files |
| Motion | six 9:16 clips, 6.5 to 8 seconds |
| Ad review, round 1 | separate reviewer agent, all 24 ads scored; three concepts replaced, most layouts changed |
| Review, round 2 | second reviewer agent, ads and site; hale-4 replaced, mizzle-2 shot again, safe-area gate added, copy corrected |
| Third cycle | 13 ads changed and scored again: average 8.57, 18 of 24 at 8.5 or above |
| Website | built by Codex, art-directed and extended by Claude |

## Second release: paused, not published

Committed locally only. The live site is still the first release.

| Part | State |
|---|---|
| Entrance `/`, `/creator/`, `/developer/` with demos | done, tests pass |
| 12 landscape ads 1200x628, one more square, editors listed | done, viewed by eye |
| Cartoon "Night shift" (cat), 47 s | accepted, `public/cartoons/cat.mp4` |
| Cartoon "Forgotten" (squirrel), 49.5 s | rendered in `studio/out/cartoons`; its last version has not been reviewed yet |

Next steps, in order:

1. Review the last squirrel render (contact sheets, sound levels). The web file is 9.5 MB, aim for under 8.
2. `cd studio && node cartoons/publish.mjs squirrel`
3. Build in a copy outside OneDrive, run the whole test suite, look at `/creator/` at 1440 and 390 px.
4. `node docs/registry.mjs`, then update `QUALITY_REPORT.md`, `DEPLOYMENT.md`, `TASKS.md` (T-53) and `docs/screenshots`.
5. Push, deploy with Wrangler, check the live pages and the old `/engineering/` address.
