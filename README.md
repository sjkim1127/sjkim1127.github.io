# sjkim1127.dev

Personal website and bilingual (English / Korean) notebook of Sung Joo Kim.

Built with [Astro](https://astro.build) and deployed to GitHub Pages via GitHub Actions.

## Development

```bash
npm install
npm run dev          # local dev server
npm run build        # production build to dist/
npm run preview      # preview production build
npm run check        # type-check Astro project
npm run check:links  # check internal links in dist/ (run after build)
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
category: "engineering"
translationKey: "my-post"
---

Post content...
```

`category` is required and must be one of `engineering`, `research`, `essays`, `diary`, or `interests`.
The category determines which section lists the post and its URL (`/<lang>/<category>/<slug>/`).

To link translations, create the matching file in the other language directory with the same
`translationKey`. The language switcher and "Also available in" link will follow them. If a post
has no translation, only the current language is advertised in hreflang metadata.

## Routing

- `/` redirects to `/en/` or `/ko/` based on the saved preference or browser language.
- `/en/` and `/ko/` — localized home pages
- `/en/about/`, `/ko/about/` — about pages
- `/en/<section>/`, `/ko/<section>/` — section lists for `engineering`, `research`, `essays`, `diary`, `interests`
- `/en/<section>/<slug>/`, `/ko/<section>/<slug>/` — individual posts
- `/en/links/`, `/ko/links/` — links page
- `/en/archive/`, `/ko/archive/` — all posts
- `/en/rss.xml`, `/ko/rss.xml` — localized RSS feeds
- `/en/blog/` redirects to `/en/archive/`; old `/blog/<slug>/` post URLs redirect to their new section URLs.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which runs the type check, builds the
site, checks internal links, and deploys to GitHub Pages at https://sjkim1127.dev.
