# sjkim1127.dev

Personal website and bilingual (English / Korean) notebook of Sung Joo Kim.

Built with [Astro](https://astro.build) and deployed to GitHub Pages via GitHub Actions.

## Development

```bash
npm install
npm run dev           # local dev server
npm run build         # production build to dist/ + Pagefind search index
npm run preview       # preview production build
npm run check         # type-check Astro project
npm run check:links   # check internal links in dist/ (run after build)
npm run search:index  # rebuild the Pagefind index from dist/
```

Search (`/en/search/`, `/ko/search/`) uses the Pagefind index generated during `npm run build`,
so use `npm run preview` to test search locally.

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

### Technical writing

- Math: inline `$...$` or display `$$...$$` via KaTeX.
- Diagrams: a ` ```mermaid ` fenced code block is rendered client-side with Mermaid.
- Footnotes: use `[^label]` in the text and `[^label]: note` at the bottom (GitHub-flavored Markdown).
- Tables, headings, and automatic tables of contents are supported; headings also get anchor links.
- The **Reading mode** button on post pages hides sidebars and the page pattern and remembers the choice.
- Regular fenced code blocks are highlighted and set in IBM Plex Mono.

## Personal pages and data

Bilingual pages live under `src/pages/[lang]/`: `about`, `archive`, `links`, `now`, `guestbook`, `music`,
`library`, `shrines`, `webring`, `search`, along with category pages and posts.

Edit these data files to add personal content:

- `src/data/links.ts` — favorite sites on the Links page
- `src/data/now.ts` — Now page entries
- `src/data/music.ts` — Music Room albums/artists/tracks
- `src/data/library.ts` — papers, books, and docs
- `src/data/shrines.ts` — Shrine pages
- `src/data/webring.ts` — webring members

The guestbook signs entries through GitHub Issues labeled `guestbook` (visitors click through to a
prefilled GitHub issue form; entries are read from the public GitHub API and rendered client-side).

## Routing

- `/` redirects to `/en/` or `/ko/` based on the saved preference or browser language.
- `/en/` and `/ko/` — localized home pages
- `/en/about/`, `/ko/about/` — about pages
- `/en/<section>/`, `/ko/<section>/` — section lists for `engineering`, `research`, `essays`, `diary`, `interests`
- `/en/<section>/<slug>/`, `/ko/<section>/<slug>/` — individual posts
- `/en/links/`, `/ko/links/` — links page
- `/en/archive/`, `/ko/archive/` — all posts
- `/en/now/`, `/ko/now/` — current projects and interests
- `/en/guestbook/`, `/ko/guestbook/` — GitHub Issues guestbook
- `/en/music/`, `/ko/music/` — Music Room
- `/en/library/`, `/ko/library/` — Library
- `/en/shrines/`, `/ko/shrines/` — Shrines
- `/en/webring/`, `/ko/webring/` — webring and 88×31 buttons
- `/en/search/`, `/ko/search/` — Pagefind full-text search
- `/en/rss.xml`, `/ko/rss.xml` — localized RSS feeds
- `/en/blog/` redirects to `/en/archive/`; old `/blog/<slug>/` post URLs redirect to their new section URLs.

## Visual assets and credits

- The banner photo, pixel mascot, and free-license 88×31 buttons are sourced public/open-license assets;
  see [CREDITS.md](./CREDITS.md) for authors, sources, licenses, and modifications.
- `public/og-image.png` is the 1200×630 Open Graph image used by all pages.
- The site button (`/buttons/sjkim1127.png`) and favicon are original assets for this site.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which runs the type check, builds the
site, checks internal links, and deploys to GitHub Pages at https://sjkim1127.dev.
