---
title: "Math, diagrams, and long-form notes"
description: "A short formatting test for KaTeX, Mermaid diagrams, footnotes, and automatic tables of contents."
pubDate: 2026-12-18
tags: ["meta", "writing"]
lang: "en"
category: "engineering"
translationKey: "math-diagrams-and-footnotes"
---

This note is a small formatting test for the technical writing setup on this site: math, diagrams, code, footnotes, and an automatically generated table of contents.

## Inline and display math

Inline math uses KaTeX, like $e^{i\pi} + 1 = 0$ or a simple definition such as $f(x) = x^2$.

Display math works too:

$$
\sum_{k=1}^{n} k = \frac{n(n+1)}{2}
$$

## Diagrams with Mermaid

Fenced code blocks marked as `mermaid` are rendered as diagrams:

```mermaid
flowchart LR
  A[Source code] --> B[Frontend]
  B --> C[Intermediate representation]
  C --> D[Analysis pass]
  D --> E[Result]
```

## Code blocks

Regular code blocks keep syntax highlighting and use IBM Plex Mono for readability:

```rust
fn main() {
    let numbers = [1, 2, 3];
    let total: i32 = numbers.iter().sum();
    println!("total = {total}");
}
```

## Tables and footnotes

GitHub-flavored Markdown tables are supported as well:

| Part | Purpose |
| --- | --- |
| KaTeX | Math notation |
| Mermaid | Diagrams |
| Pagefind | Full-text search |

Footnotes can be attached to a statement like this one.[^note]

[^note]: This footnote is rendered as a small reference section at the end of the post.

## Reading mode

Use the **Reading mode** button at the top of a post to hide the sidebars and page pattern while reading long documents. The setting is remembered in this browser.
