# Zephyr · 风笺集

**English** | [简体中文](README.zh-CN.md)

A bilingual (Chinese / English) personal blog theme for [Hugo](https://gohugo.io), built around a
Chinese-ink aesthetic — *wind & letter* (风 × 笺). Light and dark modes, self-hosted fonts, and no
third-party dependencies by default.

> 来去皆是自由风，该相逢时自相逢。 — fengjot

![Zephyr screenshot](https://raw.githubusercontent.com/fengjot/hugo-theme-zephyr/main/images/screenshot.png)

## Features

- Bilingual out of the box — Chinese (default) and English via Hugo's native multilingual support, with a language switcher and per-language titles, taglines, and footers.
- Light and dark modes — CSS custom properties driven by `data-theme`, persisted in `localStorage`, with an inline first-paint guard so there is no flash of the wrong theme.
- Self-hosted variable fonts — Fraunces (display serif), Hanken Grotesk (UI/body sans), and JetBrains Mono (code), fingerprinted through Hugo Pipes. No Google Fonts request. Chinese text falls back to system CJK fonts.
- Rich home page — full-screen hero with a typewriter subtitle, a pinned carousel, latest posts, collections shelf, and a moments feed.
- Multiple post views — a timeline (card) view and a compact list view with a density toggle, plus category and tag taxonomies and a year-jump archive.
- Built-in search — a dependency-free, client-side full-text search over titles, tags, and body text. Hugo emits a per-language JSON index at build time; the overlay ranks and highlights matches in the browser. No external search service.
- Reading experience — table of contents, a top reading-progress bar, back-to-top button, and an end-of-article sign-off card. Each is toggleable globally via `params.reading.*`; `toc` additionally supports a per-post `toc = false` front-matter override. The sign-off card is content-driven — it renders iff `params.postEndNote` is a non-empty string.
- Moments — a short-post / photo feed with a tag filter and a contribution heatmap.
- Guestbook, Friends (link exchange), About, and Collections pages.
- Custom 404 page.
- Opt-in comments — giscus or Waline; the theme's fallback default is off (nothing external loads until you enable a provider and fill its required keys). The demo turns `enable` on with an empty provider to show the "configure me" placeholder.
- Server-side math — Goldmark passthrough renders `$$…$$` / `\(…\)` to MathML at build time. No KaTeX, no CDN.
- Syntax highlighting — built-in Chroma, styled by the theme (no highlight.js).
- Accessible — semantic landmarks, a skip-to-content link, one `h1` per page, visible focus states, and `aria-label`s on icon-only controls.
- Design tokens — every color, spacing step, font size, radius, and easing lives in `assets/scss/_tokens.scss` as CSS custom properties, so re-skinning is a single-file edit.

## Requirements

- **Hugo 0.172.0 (standard build) or newer.** The extended build is not required: the theme compiles SCSS through `css.Sass` with `transpiler = "dartsass"`, which shells out to an external Dart Sass. `min_version` in `theme.toml` and `[module.hugoVersion]` in the root `hugo.toml` are both pinned to `0.172.0`.
- **External Dart Sass (verified with 1.108.2).** Either add the directory holding `sass` to `PATH` (Hugo's default policy already allows `sass`, so no config change is needed), or point the `DART_SASS_BINARY` environment variable at the executable (`sass.bat` on Windows). The latter is an absolute path, and `[security.exec] allow` is matched against the **full path**, so that path must be allow-listed in your site config — the demo config shows the pattern. The stylesheets use `@use` / `@forward` only; no `@import` is left in the repo.

## Installation

### As a git submodule (simplest)

From your site's root:

```sh
git submodule add https://github.com/fengjot/hugo-theme-zephyr.git themes/hugo-theme-zephyr
```

Then set the theme in your `hugo.toml`:

```toml
theme = "hugo-theme-zephyr"
```

### As a Hugo Module

```sh
hugo mod init github.com/<your-user>/<your-site>
hugo mod get github.com/fengjot/hugo-theme-zephyr
```

And in your `hugo.toml`:

```toml
[module]
  [[module.imports]]
    path = "github.com/fengjot/hugo-theme-zephyr"
```

## Try the demo site

A hosted build of `exampleSite/` is published to GitHub Pages on every push to `main`:
<https://fengjot.github.io/hugo-theme-zephyr/>.

To run it locally instead, clone the repo and serve it:

```sh
git clone https://github.com/fengjot/hugo-theme-zephyr.git
cd hugo-theme-zephyr/exampleSite
hugo server --themesDir ../..
```

Then open <http://localhost:1313>. (`--themesDir ../..` lets the example site find the theme one
level above it; the repo folder must be named `hugo-theme-zephyr`, which `git clone` does by default.)

## First-time setup

Whichever install path you chose, open your site's `hugo.toml` and set `baseURL` to your real
domain:

```toml
baseURL = "https://your-domain.com/"
```

The demo in `exampleSite/` ships with `baseURL = "https://example.org/"`, which is fine for local
preview but produces wrong absolute URLs on the live site — `<link rel="canonical">`,
`og:url`, `og:image`, `twitter:image`, `hreflang`, and the RSS feed's `<link>` all derive from
it, and search-engine / social-card scrapers will index or share `example.org` instead of your
domain. If you deploy to a sub-path (e.g. GitHub Pages at `/repo-name/`), include the trailing
slash so relative URLs resolve correctly.

## Configuration

The canonical, fully-commented example is [`exampleSite/hugo.toml`](exampleSite/hugo.toml) — copy the
keys you need. The important ones:

### Site identity & images

- `params.theme` — default color scheme for first paint: `"light"` or `"dark"`.
- `params.favicon` — browser tab icon (an `.svg` gets the correct MIME type).
- `params.heroImage` — home full-screen hero background.
- `params.bannerImage` — section header banner on list pages.
- `params.avatar` — author avatar, reused by the sidebar author card, About page, post aside, and friends apply-card. Also the third tier of the `og:image` cascade.
- `params.ogImage` — the last-tier OpenGraph / Twitter share image, used when a page has no `cover`
  and no `images` **and** you have unset `avatar`. Point it at a wide image (≥1200×630) so social
  cards crop well; the cascade is `page.cover → page.images[0] → site.avatar → site.ogImage`.
- `params.notFound.image` / `.motion` / `.width` — the 404 wind-letter illustration: swap in your
  own picture, toggle its motion, cap its width in px. The same picture stands in for prose images
  that fail to load, so "missing" reads the same everywhere.

All image params point at files you place in your site's `static/` directory. They are optional and
gated — if unset, the layout falls back to a CSS gradient rather than a broken image; `notFound.image`
falls back to the built-in ink scene instead.

### SEO & social preview

Every page emits a `<title>`, `<meta name="description">`, `<link rel="canonical">`, a full
OpenGraph block (`og:site_name / title / type / url / image / locale / description`), a matching
Twitter Card (`summary`, or `summary_large_image` when an image resolves), `hreflang` alternates
for every translation, an `x-default` self-reference, and an RSS `<link rel="alternate">` where the
output format exists. Regular pages additionally emit `article:published_time`,
`article:modified_time`, and the first five `article:tag` entries.

The description cascade is page-first, site-wide last:

1. `page.description` — front matter on the individual post / page (best SEO practice)
2. Truncated `page.Summary | plainify` — the first ~160 characters of the page's auto-summary (Hugo's Summary is essentially the opening paragraph stripped of markup)
3. `languages.<code>.params.description` — a per-language site-wide fallback used for the home
   page and term/taxonomy landing pages, which have no body content of their own

Set the fallback under each language block so a viewer's language picks the right string:

```toml
[languages.zh-cn.params]
  description = "你的中文站点简介（30–160 字最近 Google 摘要长度）"

[languages.en.params]
  description = "Your English site blurb (30–160 chars fits Google's snippet length)"
```

`<html lang>` derives from `languages.<code>.locale` (BCP-47), and `og:locale` maps `zh-cn → zh_CN`
/ `else → en_US`. If you add a third language, extend the `ogLocale` conditional in
`layouts/partials/head.html` accordingly.

### Content counts

- `params.home.latest` / `.collections` / `.moments` — how many cards each home section shows.
- `params.posts.cardPerPage` / `.listPerPage` / `.categoryPreview` — pagination and per-category preview counts.
- `params.moments.perPage` — moments per page.

### Reading page

- `params.reading.toc` / `.progress` / `.backToTop` — toggle the table of contents, progress bar, and back-to-top button at the site level. **Only** `toc` also supports a per-post override — set `toc = false` in an individual article's front matter to hide the sidebar TOC on that page (useful for very short posts). Progress bar and back-to-top are site-wide.

### Home hero & carousel

- `params.typewriter.enable` / `.speed` / `.pause` — the hero subtitle typewriter. The phrases themselves are per-language (`languages.<code>.params.taglines`).
- `params.carousel.autoplay` — interval in ms, `0` disables; `params.carousel.pinned` — the featured post paths.

### Social links

`[[params.social]]` is an ordered array. Each entry takes one of two shapes:

- **Jump link** — `{ icon, label, url }` renders a plain link. `email` auto-prefixes `mailto:`; `rss`
  with an empty `url` uses the site feed.
- **Contact popover** — `{ icon, label, value, qr? }` (note `value`, not `url`) renders a click-to-copy
  card instead of a link: tapping the icon opens a small popover showing `value` as a copy button, with
  an optional `qr` image (a path under your site's `static/`) displayed above it. Use this for contacts
  people copy or scan rather than click — WeChat, QQ, an email address you'd rather not link.

```toml
[[params.social]]
  icon = "github"
  label = "GitHub"
  url = "https://github.com/fengjot"
[[params.social]]
  icon = "wechat"
  label = "WeChat"
  value = "your-wechat-id"      # click-to-copy popover
  qr = "images/qr-wechat.png"   # optional; shown above the copy button
```

`icon` maps to a glyph in `layouts/partials/icon.html`: `github`, `email`, `wechat`, `qq`, `rss`, `x`,
`telegram`, `linkedin`, `youtube`, `bilibili`. The popover works without JavaScript (native
`<details>`); the script only adds single-open, click-outside/Esc close, and copy feedback.

> TOML note: define all scalar `params.*` keys **before** the `[[params.social]]` array-of-tables, or
> later scalars will be swallowed into the array.

### Footer

- `params.footer.since` — copyright start year (the end year is always the current year).
- `params.footer.icp` — China ICP filing number; shown only when set, linked to `beian.miit.gov.cn`.
- `languages.<code>.params.footerTagline` — the footer line (leave empty to hide).
- `languages.<code>.params.footerBadges` — tech badges; each is `{ label, text, url, tone }` where `tone` is `brand` / `accent` / `info`.

### Sidebar widgets

`params.sidebar.<context>` is an ordered list of widget names for that page context (`home`, `posts`,
`categories`, `tags`, `moments`, `friends`, `guestbook`). Each name maps to
`layouts/partials/widgets/<name>.html`. Available widgets: `author`, `notice`, `categories`, `tags`,
`siteinfo`, `yearjump`, `heatmap`, `foverview`, `criteria`. Contexts you don't list fall back to a
sensible default.

### Languages

Configure under `[languages]`. The theme ships `zh-cn` (weight 1, default) and `en` (weight 2). Each
language sets its own `title`, `contentDir`, and a `[languages.<code>.params]` block for `author`,
`heroEyebrow`, `taglines`, `announcement`, `footerTagline`, `postEndNote`, and `footerBadges`.
Translations pair by matching relative path across `contentDir`s.

### Menus

`[[menus.main]]` entries carry an `identifier` whose label is resolved through i18n (see
`i18n/zh-cn.toml` / `i18n/en.toml`), so nav labels translate automatically.

### Markup

Enable native TOC, Chroma class output, and Goldmark passthrough for math:

```toml
[markup]
  [markup.tableOfContents]
    startLevel = 2
    endLevel = 3
  [markup.highlight]
    noClasses = false   # let the theme stylesheet control code colors
  [markup.goldmark.renderer]
    unsafe = false      # escape raw HTML in content
  [markup.goldmark.extensions.passthrough]
    enable = true
    [markup.goldmark.extensions.passthrough.delimiters]
      block  = [['$$', '$$'], ['\[', '\]']]
      inline = [['\(', '\)']]
```

## Comments

Comments are opt-in and mount wherever a template calls `partial "comments.html"` — the
shipped exampleSite mounts it on single posts, the friends page, and the guestbook; add it to
any other template to enable comments there. Set `params.comments.enable = true` and pick a
`provider`:

- `"giscus"` — fill in the `[params.comments.giscus]` block (`repo`, `repoId`, `category`,
  `categoryId`, …) from <https://giscus.app> after enabling Discussions on your repo.
- `"waline"` — fill in `[params.comments.waline].serverURL` with your own deployed
  [Waline](https://waline.js.org) server.
- `""` (empty) — shows a "configure me" placeholder.

**Required-key validation.** If you pick a provider but leave any required key blank, the theme
renders the placeholder rather than emitting a broken embed (`data-repo=""` etc.) — a silent
misconfiguration becomes a visible hint. The required set is `repo / repoId / category / categoryId`
for giscus and `serverURL` for waline. Optional keys (`mapping`, `theme`, `lang`, `reactions`,
`inputPosition`, `cssURL`, `jsURL`) fall through to sensible defaults. To override the language
detection (which maps `zh-cn → "zh-CN"` and every other site language to `"en"`), set
`params.comments.lang` explicitly.

**Third-party sources.** When (and only when) you enable a provider AND fill all its required keys, the page loads an external script: giscus from `https://giscus.app`, Waline from `https://unpkg.com` (override with `jsURL` / `cssURL` to self-host). The theme's built-in default is `enable = false` (off) so a fresh install never calls out; `exampleSite/hugo.toml` intentionally sets `enable = true` with an empty provider so you can see the placeholder UI.

## Search

Search is fully client-side and dependency-free. At build time Hugo emits a JSON index of every regular
page (title, URL, date, tags, and a truncated body) per language; the header's search button opens an
overlay that fetches that index once, then ranks and highlights matches in the browser. Multi-word
queries are AND-ed as contiguous, case-insensitive substrings, scored title-first, and results are
capped and sorted newest-first on ties. Nothing is sent to any external service.

To turn it on, let the home page emit JSON in addition to HTML and RSS:

```toml
[outputs]
  home = ["html", "rss", "json"]
```

> Listing `outputs` **replaces** Hugo's defaults rather than adding to them — keep `"html"` and
> `"rss"` in the array or you'll lose the home page and the feed. The index lands at `/index.json`
> for the default language and `/<lang>/index.json` for each other language (e.g. `/en/index.json`),
> generated by `layouts/index.json` and consumed by `assets/js/search.js`.

If you omit `json` from the home output list, the search button and overlay are **hidden entirely**
(rather than clicking through to a broken fetch) — `baseof.html` and `partials/header.html` each scan
`site.Home.OutputFormats` for an entry whose `.Name` equals `"json"`, so misconfiguration fails
visually quiet instead of producing a 404 in the console.

Separately, the search button is intentionally hidden on single-post pages (reading mode) so the
reader's focus isn't broken by a nav affordance; the overlay stays mounted so a keyboard `Escape`
still closes it cleanly, but there is no click-to-open path on those pages.

## Fonts

The three Latin families are self-hosted from `assets/fonts/` as variable WOFF2 files (latin subset,
roman + italic), registered with `@font-face` in `layouts/partials/head/fonts.html` and fingerprinted
for cache-busting. They are licensed under the SIL Open Font License 1.1; the license texts ship
alongside them in `assets/fonts/OFL-*.txt`.

No CJK webfont is bundled — Chinese fonts are 5–10 MB each and your content is your own — so Chinese
text falls through the font stacks in `assets/scss/_tokens.scss` to common system faces (Songti /
SimSun for serif, PingFang / Microsoft YaHei for sans). Rendering therefore varies slightly by
operating system, which is an intentional trade-off.

## Content sections

The demo content shows every page type the theme supports:

- `posts/` — long-form articles (the reading page).
- `moments/` — short posts / photos with a tag filter and heatmap.
- `collections/` — grouped series of posts, shown as a bookshelf.
- `friends/` — link exchange with an apply-card.
- `about/` — a letter-styled author page.
- `guestbook/` — an interactive envelope.

Each section has a matching template under `layouts/<section>/`. Front-matter fields used by the
theme include `cover` (card/hero image), `collection` (group a post into a collection), `weight`, and
the per-post reading toggles.

**Scaffolding with `hugo new`.** The theme ships four archetypes so new content starts with the
right front matter — the fields that a template actually reads:

| Command | Archetype | Fields scaffolded |
|---|---|---|
| `hugo new posts/my-post.md` | `archetypes/posts.md` | `title`, `date`, `draft`, `description`, `tags`, `categories`, commented `collection` / `cover` |
| `hugo new moments/my-jot.md` | `archetypes/moments.md` | `title`, `date`, `draft`, `tags`, commented `description` / `cover` / `images` / `gallery` / `photo` |
| `hugo new collections/my-series.md` | `archetypes/collections.md` | `title`, `weight`, commented `description` / `cover` |
| anything else | `archetypes/default.md` | `title`, `date`, `draft` |

The three "one-off landing" sections (`about`, `friends`, `guestbook`) don't have dedicated
archetypes because they are configured once via their section's `_index.md` front matter rather
than authored repeatedly. Look at `exampleSite/content/zh-cn/about/_index.md`,
`friends/_index.md`, `guestbook/_index.md` for the fields each template consumes
(`authorHandle` / `letterHi` / `signoff` on about; `groups[]` / `applyKeywords` on friends;
`invite*` on guestbook).

For a hands-on authoring guide, see the tutorial bundled with the demo —
`exampleSite/content/{zh-cn,en}/posts/writing-with-zephyr.md` — which walks through the two content
types (long-form `posts` vs. short `moments`), the front-matter fields and which are required, how
`date` drives ordering and year grouping, how `tags` / `categories` auto-create term pages, and how
`collection` files a post onto a shelf with series navigation.

## Project structure

```
hugo-theme-zephyr/
├── archetypes/         # new-content templates
├── assets/
│   ├── fonts/          # self-hosted WOFF2 + OFL licenses
│   ├── js/             # behavior modules (theme toggle, carousel, reading, …)
│   └── scss/           # _tokens.scss (design tokens) + one file per component
├── i18n/               # zh-cn.toml · en.toml
├── layouts/            # templates: baseof, page kinds, sections, partials, widgets
├── exampleSite/        # runnable demo site (content + hugo.toml)
├── theme.toml          # theme metadata for themes.gohugo.io
├── LICENSE             # MIT
├── README.md           # English docs
└── README.zh-CN.md     # Chinese docs
```

## Customization

The theme separates *content and behavior* (in your site config) from *visual design* (in code).
Colors, spacing, type scale, radii, and easing are all CSS custom properties defined in one place —
`assets/scss/_tokens.scss` — and consumed through a `color($role)` helper. To re-skin the theme, edit
that file; you should not need to hunt hex values across components. Deliberately, only key
content/behavior knobs are exposed in config — fine-grained visual tweaks are meant to be made in the
SCSS as secondary development, keeping config lean.

## Known limitations & deliberate trade-offs

- **`ink-faint` is AA-large only in light mode.** Its contrast against `paper` is 3.69:1 and
  against `surface` is 4.16:1 — clears WCAG AA at large-text (≥18px bold or 24px regular) but not
  at the small-text 4.5:1 threshold. By design: the token is only used for `--fs-xs` / `--fs-sm`
  de-emphasized chrome (post dates, tag chips, count badges, footer copyright). Bumping it to
  AA-small would flatten that hierarchy; instead, every solid-fill button and body-text link uses
  `wind-deep` (5.95:1) — see the inline note in `_tokens.scss`.
- **`x-default` hreflang is a self-reference.** Because the theme has no dedicated language-picker
  landing page, `<link rel="alternate" hreflang="x-default">` points at the current page's own
  permalink. This is a valid pattern per Google's own docs, but if you build a picker page later,
  repoint the `hreflang="x-default"` link in `layouts/partials/head.html` at it.
- **CJK rendering varies by OS.** No Chinese webfont is bundled (each family is 5-10 MB and the
  content is yours to write); Chinese glyphs fall through the stacks in `_tokens.scss` to system
  faces (Songti / SimSun for serif, PingFang / Microsoft YaHei for sans). Fine-tune the stacks for
  your target audience if you need pixel-consistency across platforms.
- **Comments placeholder is intentional.** With `params.comments.enable = true` but an empty
  provider (or a provider whose required keys are incomplete), the section renders a soft
  "configure me" placeholder instead of a broken embed — that placeholder is the demo's default
  state so new users can see the mount point before wiring giscus / Waline.
- **SVG avatars break social-card image scraping.** The demo ships `params.avatar = "images/avatar.svg"`
  for local-preview clarity; but the og:image cascade in `partials/head.html` picks `avatar` before
  `ogImage`, and Facebook / Twitter / LinkedIn crawlers do not render SVG. Before deploying, either
  point `params.avatar` at a PNG/JPG or set a wide `params.ogImage` (≥1200×630) and remove `avatar`
  from the cascade by setting `ogImage` alone.
- **Moments heatmap anchors to build time.** `partials/widgets/heatmap.html` uses Go's `now` as the
  52-week window endpoint, so every rebuild shifts the grid forward to "today." CI caches, staged
  previews, or rebuilding an older snapshot will produce a visually different heatmap. This is a
  known trade-off for a zero-JS static widget; if deterministic output matters, set a fixed anchor
  via a site-level `lastmod` or a future config override.
- **Stale CSS when Dart Sass is missing.** If Hugo cannot find the Dart Sass executable it falls back to
  the `resources/_gen` cache instead of recompiling (with a cold cache it fails loudly), so SCSS edits
  silently do nothing. After upgrading or switching machines, make sure `PATH` / `DART_SASS_BINARY`
  resolves to the binary, or delete `resources/` and rebuild.
- **Only Hugo 0.172.0 (standard) with external Dart Sass 1.108.2 is regression-tested.** `min_version`
  in `theme.toml` is pinned to the Hugo version the theme was developed and verified against. Newer
  Hugo releases *should* work, but the theme has not been CI-tested against every minor release;
  template API or transpiler behaviour changes in a future Hugo version could require follow-up.

For Chinese-speaking users, [`exampleSite/hugo.reference.zh-CN.toml`](exampleSite/hugo.reference.zh-CN.toml)
is a fully Chinese-annotated parallel config Hugo does not load (files with a `.reference.` prefix
are inert) — check it when a `params.*` key needs more explanation than the inline English comment
provides.

## License

[MIT](LICENSE) © 2026 fengjot

The bundled fonts are licensed under the [SIL Open Font License 1.1](assets/fonts/).
