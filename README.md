# sjkim1127.dev

Personal website and bilingual (English / Korean) technical blog of Sung Joo Kim.

Built with [Astro](https://astro.build) and deployed to GitHub Pages via GitHub Actions.

## Development

```bash
npm install
npm run dev       # local dev server
npm run build     # production build to dist/
npm run preview   # preview production build
npm run check     # type-check Astro project
```

## Writing posts

Posts live in `src/content/blog/<lang>/`, where `<lang>` is `en` or `ko`.

```md
---
title: "Post title"
description: "Short summary shown in lists and meta tags."
pubDate: 2026-12-18
tags: ["tag"]
lang: "en"
translationKey: "my-post"
---

Post content...
```

To link translations, create the matching file in the other language directory with the same
`translationKey`. The language switcher and "Also available in" link will follow them.

## Routing

- `/` redirects to `/en/` or `/ko/` based on the saved preference or browser language.
- `/en/` and `/ko/` — localized home pages
- `/en/blog/` and `/ko/blog/` — localized post lists
- `/en/blog/<slug>/` and `/ko/blog/<slug>/` — individual posts
- `/en/rss.xml` and `/ko/rss.xml` — localized RSS feeds

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the site and deploys it
to GitHub Pages at https://sjkim1127.dev.
