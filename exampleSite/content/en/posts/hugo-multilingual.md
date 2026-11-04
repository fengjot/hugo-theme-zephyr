+++
title = "Hugo native multilingual in practice"
date = 2026-05-20
description = "No plugins — build a bilingual site with Hugo's native i18n: two content trees, translation strings, and language-aware menus and links."
tags = ["Hugo", "Multilingual"]
categories = ["Tech"]
collection = "hugo-notes"
+++

The calmest way to build a bilingual site is Hugo's native multilingual support — no third-party plugin, configured once and applied site-wide. Three points matter.

## Two content trees

Give each language its own `contentDir`; translations pair up automatically by **matching relative path**:

```toml
[languages.zh-cn]
  contentDir = "content/zh-cn"
  weight = 1
[languages.en]
  contentDir = "content/en"
  weight = 2
```

So `content/zh-cn/posts/a.md` and `content/en/posts/a.md` become a translation pair, reachable from the template through `.Translations`.

## UI strings go through i18n

Fixed copy — buttons, section titles — shouldn't be hardcoded in templates. Hand it to the language files under `i18n/`:

```go-html-template
{{ T "readMore" }}   {{/* resolves against the current site language */}}
```

> Separate content from chrome: posts live in content, copy lives in i18n, and templates only arrange.

## The language-switch link

Loop over `.Translations` in a template to build a link to the other language; when no matching translation exists, fall back to that language's home page.

| Case | Value | Note |
|---|---|---|
| Regular page | `.Translations` | points straight at the same path in the other language |
| No translation | `site.Home.AllTranslations` | falls back to the other language's home |

## Wrap-up

Native multilingual comes down to three things: split content into per-language trees, hand UI copy to i18n, and prefer real translations for the switch link. Write the config once and both sites stand up together.
