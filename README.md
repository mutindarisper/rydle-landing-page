# Rydle landing page

The marketing page for [Rydle](https://getrydle.app), built with Next.js (App Router), TypeScript and Tailwind CSS v4.

- `npm run dev`: start the dev server
- `npm run build`: type-check and build for production, including the files Cloudflare needs
- `npm run start`: serve the production build
- `npm run lint`: run ESLint

Sign-up and legal links point at the Rydle app. Set `NEXT_PUBLIC_APP_URL` (see `.env.example`) to change where it lives.
The sample order in the "Three screens" demo is in `src/lib/demoStages.ts`.

## Deployment

The site runs on Cloudflare Workers through [OpenNext](https://opennext.js.org/cloudflare). Cloudflare builds and deploys every push to `main`, once the repository is connected in the dashboard under the Worker's **Settings > Build**:

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Preview command | `npx wrangler preview` |

- The Worker's name in the dashboard must match `name` in `wrangler.jsonc`, or the build fails.
- `NEXT_PUBLIC_APP_URL` is read during the build, so set it as a build variable if it needs to change.
- `npm run cf:preview`: build and run the site locally in Cloudflare's runtime
- `npm run cf:deploy`: build and deploy by hand (needs `npx wrangler login`)
