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
