# Made in Bastrop County (`madeinbastropcounty.com`)

Astro web application deployed on Cloudflare Workers via the Cloudflare CLI (`cf`) and `cloudflare.config.ts`.

## Configuration

- **Worker name:** `madeinbastropcounty`
- **Custom domains:** `madeinbastropcounty.com`, `www.madeinbastropcounty.com`
- **Cloudflare config:** [`cloudflare.config.ts`](./cloudflare.config.ts)
- **Astro config:** [`astro.config.mjs`](./astro.config.mjs)

## Commands

| Command | Action |
| :------ | :----- |
| `npm install` | Install dependencies |
| `npm run dev` | Start local Astro dev server (`http://localhost:4321`) |
| `npm run build` | Build production output into `.cloudflare/output/v1` |
| `npm run preview` | Build and preview locally |
| `npm run generate-types` | Regenerate Cloudflare Worker binding types |
| `npm run deploy` | Build and deploy to Cloudflare Workers (`cf deploy --prebuilt`) |

## First-Time Deployment Auth

Sign in with the Cloudflare CLI once before deploying:

```sh
npx cf auth login
npm run deploy
```
