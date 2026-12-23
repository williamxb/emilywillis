# Graphic Designer Portfolio

This is my recently graduated partner's portfolio. She wanted a super simple and sleek design with capacity for lots of images and content, and together we came up with this.

## Features

- Next.js App Router + Vercel
- Content managed in [Sanity](https://www.sanity.io/), with live previews of unpublished edits
- Optimized for SEO (sitemap, robots, Open Graph metadata)
- Tailwind CSS ([v4](https://tailwindcss.com/blog/tailwindcss-v4))
- Vercel Speed Insights / Analytics

## Getting Started

### Clone and Deploy

Prerequisites: Node.js and pnpm.

Clone this repo and install local dependencies.

```bash
pnpm install
```

Start the development server:

```bash
pnpm dev
```

The site will be accessible at `http://localhost:3000`.

### Content

All text and images come from Sanity, and published edits appear on the site within a few seconds. The site reads published content without any keys.

When something is published, a Sanity webhook calls `/api/revalidate` and the site drops its cached content. The webhook signs its requests with a secret, which must match `SANITY_REVALIDATE_SECRET` in the site's environment. If the webhook fails, the site still refreshes about once a minute.

The editor lives in `studio/` and is a separate app with its own dependencies:

```bash
cd studio
pnpm install
pnpm dev
```

It runs at `http://localhost:3333`. After changing the content types in `studio/schemaTypes`, publish the editor to [emilywillis.sanity.studio](https://emilywillis.sanity.studio) with `pnpm run deploy`.

The Preview tab shows unpublished edits on the real pages. It needs `SANITY_API_READ_TOKEN` in the site's environment, holding a Sanity token with the Viewer role. To preview your local site instead of the live one, start the editor with `SANITY_STUDIO_PREVIEW_URL=http://localhost:3000 pnpm dev`.

### Checks

Every pull request is linted and type checked, for both the site and the editor. To run the same checks yourself, use these in the main folder and again in `studio/`:

```bash
pnpm lint
pnpm typecheck
```

### Deployment

This site is deployed to [Vercel](https://vercel.com/) - ([Documentation](https://nextjs.org/docs/app/building-your-application/deploying)).