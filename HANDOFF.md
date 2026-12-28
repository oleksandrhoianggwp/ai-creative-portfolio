# Handoff

How to pick this up without the original conversation.

1. Read `ART_DIRECTION.md`, `CREATIVE_BRIEFS.md`, then `TASKS.md`.
2. Text shown on the site lives in `docs/content.mjs`. Run `node docs/content.mjs` to write `src/content.json`.
3. An ad is one entry in `studio/ads/<brand>.mjs`. Change it, run `node render.mjs <id>` inside `studio`, look at the PNG at full size, then run `npm run images`.
4. A photograph is one entry in `studio/prompts/shots.json`. `node studio/prompts/generate.mjs <id>` asks Codex for it. Raw files stay local in `studio/images/raw`; `node studio/optimise.mjs` writes the WebP used by layouts.
5. A motion ad is a function of time in `studio/motion/scenes.mjs`. `node motion.mjs <brand> --at=1,4` renders single frames for review; without `--at` it encodes the MP4. The 720 px copies in `public/motion` are made from those files.
6. After any change to ads: `node docs/registry.mjs`.

## Good to know

- `render.mjs` prints "NOT SAVED" and keeps the old file when ad copy leaves the safe area. Use `--draft` to save anyway while working, never for release.
- PNG masters (48 files, about 73 MB) are not in git. `node render.mjs` recreates them.
- The repository sits in OneDrive. Builds are faster in a copy outside it.
- Codex could not run a browser or write to `.git` in its sandbox, so browser tests and commits were done by the lead.
