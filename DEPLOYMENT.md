# Deployment

Static site on the Cloudflare Pages free plan. No Workers, no storage, no custom domain, no paid service.

- Pages project: `hoian-creative`
- Method: direct upload with Wrangler, signed in through Cloudflare's own OAuth page. No API token is stored in this repository.
- Output folder: `dist`

## Release

```
npm ci
npm run images
npm run build
npm test                      # optional: CHROMIUM=<path to an installed Chromium>
npx wrangler pages deploy dist --project-name hoian-creative --branch main
```

## Automatic deployment

Not set up. A direct-upload Pages project cannot be switched to the Git integration later. To deploy on every push, either create a new Pages project from the dashboard with this GitHub repository connected (build command `npm run images && npm run build`, output `dist`), or add a GitHub Action with a Cloudflare API token kept in GitHub Secrets. Both need the account owner to approve access.

## Rollback

Cloudflare dashboard, Workers & Pages, `hoian-creative`, Deployments, choose an earlier deployment, "Rollback to this deployment".

## Log

| Date | Commit | Deployment | Checked |
|---|---|---|---|
| 2026-12-28 | `59013fb9d3bd9e6c8793d3b45e8d0f32fb4609e9` | https://47325239.hoian-creative.pages.dev | https://hoian-creative.pages.dev/ serves the same HTML as the build. 8 pages at 1440 and 390 px: 16 of 16 without console errors, failed requests, broken images or overflow. Unknown address returns 404. Viewer opens and closes, all six clips play. All external links return 200. |
| 2026-12-28 | `7b8a54609fddc6250b7677e9231e1e0a5da4ae48` | https://0b3dfc94.hoian-creative.pages.dev | Second release. 9 pages at 1440 and 390 px: 18 of 18 without console errors, failed requests, broken images or overflow. Both cartoons play, `/engineering/` redirects to `/developer/`, old `#ad=` links open the ad, all external links return 200. |
| 2026-12-29 | `58627cc4ce4bd72c2a6478e1166ecd6fcf47aad0` | https://0f47dca6.hoian-creative.pages.dev | Third release, three more cartoons. 9 pages at 1440 and 390 px: 18 of 18 without console errors, failed requests, broken images or overflow. All five cartoons play in Chromium, old `#ad=` link opens. Not checked: Safari and real phones. |

Later commits that only touch documents do not change the site. Screenshots of the live pages: `docs/screenshots`.
