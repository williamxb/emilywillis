# Graphic Designer Portfolio

This is my recently graduated partner's portfolio. She wanted a super simple and sleek design with capacity for lots of images and content, and together we came up with this.

## Features

- Next.js App Router + Vercel
- Content managed in [Sanity](https://www.sanity.io/), with live previews of unpublished edits
- Optimized for SEO (sitemap, robots, JSON-LD schema)
- Tailwind CSS ([v4.0]([https://tailwindcss.com/blog/tailwindcss-v4-alpha](https://tailwindcss.com/blog/tailwindcss-v4)))
- Vercel Speed Insights / Analytics

## Getting Started

### Clone and Deploy

Prerequisites: Node.js, npm, pnpm.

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

All text and images come from Sanity, and published edits appear on the site within about a minute. The site reads published content without any keys.

The editor lives in `studio/` and is a separate app with its own dependencies:

```bash
cd studio
pnpm install
pnpm dev
```

It runs at `http://localhost:3333`. After changing the content types in `studio/schemaTypes`, publish the editor with `pnpm run deploy --url emilywillis`. If you use a different hostname, update `studioUrl` in `app/sanity/client.ts`.

The Preview tab shows unpublished edits on the real pages. It needs `SANITY_API_READ_TOKEN` in the site's environment, holding a Sanity token with the Viewer role. To preview your local site instead of the live one, start the editor with `SANITY_STUDIO_PREVIEW_URL=http://localhost:3000 pnpm dev`.

### Deployment

This site is deployed to [Vercel](https://vercel.com/) - ([Documentation](https://nextjs.org/docs/app/building-your-application/deploying)).