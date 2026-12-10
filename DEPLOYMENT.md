# Deploy from GitHub to Vercel

The repository is a Next.js app. Import `aa-Teye/fandlwedding` in Vercel with
the repository root as the Root Directory, Next.js as the Framework Preset,
Node.js 24.x, `npm ci` as the Install Command, and `npm run build` as the Build
Command. Leave the Output Directory at its framework default.

## Environment variables

| Name | Value |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | The final HTTPS address of this site, without a trailing slash |

Changes to environment variables require a new deployment. The site has no
database.

## Verify

```sh
npm ci
npm run lint
npm run typecheck
npm run build
```

After deployment:

1. Open `/` and a personalized invitation such as `/?to=Test%20Guest`.
2. Open `/invite`, generate a personal link and download a QR code. Generate
   shareable codes on the final public domain.
3. Check `/programme`, the photos, calendar download, and WhatsApp links.
