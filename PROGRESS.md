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

## Second release

| Part | Result |
|---|---|
| Entrance | `/` asks for Creator or Developer; old addresses redirect |
| Developer page | six demos that run in the browser on sample data |
| Ads | 12 landscape layouts for Google and one more square, 61 files |
| Cartoons | "Night shift", 47 s, and "Forgotten", 49.5 s |
| Tests | 62 of 62 |

## Paused 2026-12-28, 20:45: three more cartoons

Stopped at the owner's request. Nothing of this set is on the website yet; the live release is unchanged. Brief: `docs/CARTOONS.md`, "Second set". Masters are only on the owner's disk in `studio/out/cartoons` (ignored by git).

| Film | State |
|---|---|
| `tugs`, Two tugs, 49.75 s | Rendered in full and handed in by its animator. Not reviewed by the lead. |
| `umbrellas`, Two umbrellas | Rendered in full at 20:42. The animator was stopped before the last check. Not reviewed by the lead. |
| `walls`, Over the wall | Animated, only stretches rendered (0-14 s, 13.5-49.75 s). Known defects: in shot `up` her hand covers his eye; in shot `her` the hands are cropped and the eyelids angular; in the last picture the child's head is not visible. |

Next steps:
1. Review `tugs` and `umbrellas` (contact sheets, strips, sound levels). For `tugs`, a re-render raises the audio peak again; it was lowered by 1 dB after the render.
2. Fix the three defects in `walls`, then render it: `bash cartoons/render1.sh walls` from `studio/`.
3. Web files: both are over 23 MB; use `cartoons/publish.mjs`, aim at 8 MB.
4. Site: five films instead of two in `src/App.tsx` (section heading, intro, entrance text), the count in `tests/site.spec.ts`, `docs/registry.mjs`, README, TASKS, QUALITY_REPORT.
5. Full tests, deploy, live check, log in `DEPLOYMENT.md`.
