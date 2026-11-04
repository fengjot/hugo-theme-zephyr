+++
title = "Publishing with Zephyr: posts, moments & collections"
date = 2026-06-25
description = "Two content types and one front-matter convention — how publish date, tags and collections get recognized. Follow it and your first entry is live."
tags = ["Zephyr", "Guide"]
categories = ["Tech"]
collection = "hugo-notes"
+++

Zephyr separates *what you write* from *how it looks*: you only drop Markdown into `content/`, and the theme handles layout, lists and navigation. This post spells out the publishing conventions — how to choose between the two content types, what goes in the front matter, and how date, tags and collections are recognized.

## Two content types: posts and moments

The site holds two kinds of content, in different folders, rendered differently:

| Type | Folder | Best for | Rendered as |
|---|---|---|---|
| Posts | `content/<lang>/posts/` | full-length writing, tech notes | a timeline bound by year, groupable into collections |
| Moments | `content/<lang>/moments/` | asides, snapshots, one-liners | a masonry of cards, with an activity heatmap |

When in doubt, write a post; if you only want to leave a trace, drop a moment.

## The anatomy of a post

Each post opens with a block of TOML front matter wrapped in a pair of `+++`, followed by the body:

```toml
title = "My first post"
date = 2026-06-25
description = "A one-line summary for the card and for sharing."
tags = ["essay", "Hugo"]
categories = ["Tech"]
collection = "hugo-notes"   # optional: file it under a collection
```

Only `title` and `date` are required; the rest can be left out:

| Field | Purpose | Required |
|---|---|---|
| `title` | the heading, shown on the card and at the top of the page | yes |
| `date` | publish date `YYYY-MM-DD`, drives ordering and year grouping | yes |
| `description` | a one-line summary; if empty, the body's opening is used | no |
| `tags` | array of tags, auto-builds tag pages and feeds the filter | no |
| `categories` | array of categories, auto-builds category pages | no |
| `collection` | collection name, equal to a collection file's basename | no |

## How date, tags and collections are recognized

**Date** comes from `date`: everything sorts newest-first by it, the posts page binds entries by year, and the sidebar's year-jump is built from it too.

**Tags and categories** come from `tags` / `categories`: you never create these pages by hand — the theme gathers every post sharing a tag under `/tags/<tag>/`, and categories work the same way.

**Collections** come from matching a filename: drop a collection file in `content/<lang>/collections/` (say `hugo-notes.md`), then set `collection = "hugo-notes"` in a post. It joins that shelf, and a "Part of…" series box appears at the foot of the post. The order of collections on the shelf is set by `weight` in each collection file.

## Moments are simpler

A moment needs only a title and a date; tags are optional and the body can be a single line:

```toml
title = "Pour-over"
date = 2026-05-08
tags = ["life"]
```

> No need to write a whole piece — just leave a trace. That's the line between a moment and a post.

## Bilingual: same path, automatic translation

For a bilingual site, put the same piece in `content/zh-cn/posts/a.md` and `content/en/posts/a.md`. **Matching relative paths** pair them as translations automatically, and the language-switch button links between them. See *Native Multilingual Hugo* for the details.

## Wrap-up

Publishing is three steps: pick a type (post or moment), write `title` and `date` at the top of the file, and drop it in the right folder. Tags, categories, collections and translations are all recognized by convention — you never hand-write a single list page.
