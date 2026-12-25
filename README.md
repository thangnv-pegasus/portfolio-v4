# Brittany Chiang v4 on Next.js

A migration of [Brittany Chiang's v4 portfolio](https://github.com/bchiang7/v4) from Gatsby to the Next.js 16 App Router. The original design and content are by [Brittany Chiang](https://brittanychiang.com). See [LICENSE](./LICENSE).

## Development

Use Node.js 20.9 or later. This migration was verified with Node.js 24.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Production

```sh
npm run build
npm start
```

Deploy the generated `out/` directory to a static host with directory indexes. Configure the host to serve `404.html` for unknown URLs. Set `SITE_URL` at build time to use your deployment origin in canonical URLs, social metadata, and the sitemap. It defaults to the original portfolio domain.

On localhost or HTTPS, the production service worker caches pages and resources requested after it activates. Previously cached routes can be reloaded offline.

## Content

- `content/jobs/`, `content/featured/` and `content/projects/` supply the homepage and archive.
- `content/posts/` supplies Pensieve. Use a slug in the form `/pensieve/<slug>`. Drafts retain their direct URL with `noindex` and are omitted from the public listings and sitemap.
- Put images in `public/content/` under the same relative directory as their Markdown file. For example, `./draft-fail.png` in `content/posts/wordpress-publish-error/index.md` resolves to `public/content/posts/wordpress-publish-error/draft-fail.png`.
