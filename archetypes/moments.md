+++
title = '{{ replace .File.ContentBaseName "-" " " | title }}'
date = '{{ .Date }}'
draft = true
# Moments are short jots rendered on the /moments/ month-grouped feed and the
# home moments rail. The body is the jot itself — keep it concise (the feed
# shows `.Summary | plainify`, capped by the theme's CSS).
tags = []
# Optional one-line summary. Falls through to `<meta name="description">`, og:description,
# and the home rail / feed card preview when the jot has no explicit body preview text.
# description = ""
# Optional cover thumbnail for the home rail card (`home.html` reads `.Params.cover` for the
# moment photo). Also doubles as the OpenGraph image on the moment's own page
# (`layouts/moments/single.html`).
# cover = "images/jots/xxx.jpg"
# Attach images from `static/` (or page bundle paths) to render a photo grid
# under the jot text. The layout class is chosen automatically:
#   1 image  → single tile (4:3) · 2 → side-by-side · 3 → three equal tiles in one row
#   4        → 2×2 grid          · 5–8 → three per row · 9+ → 3×3 with a "+N" overlay
# images = ["images/jots/foo.jpg", "images/jots/bar.jpg"]
# Optional explicit gallery count when the jot has images hosted elsewhere and
# you want the tile to render placeholders. Ignored when `images` is set.
# gallery = 0
# Optional photo-only jot — `true` marks the home rail card as photo-first even
# when no `cover` is set. Leave false/omit for a text-only jot.
# photo = false
+++

Write the jot here — a paragraph or two, no headings.
