+++
title = '{{ replace .File.ContentBaseName "-" " " | title }}'
date = '{{ .Date }}'
draft = true
# Moments are short jots rendered on the /moments/ month-grouped feed and the
# home moments rail. The body is the jot itself — keep it concise (the feed
# shows `.Summary | plainify`, capped by the theme's CSS).
tags = []
# Optional one-line summary. Becomes the jot's `<meta name="description">` and
# og:description. The home rail and the feed preview always show `.Summary`, so
# this field does not change them.
# description = ""
# Optional cover thumbnail for the home rail card (`home.html` reads `.Params.cover` for the
# moment photo). Also becomes the OpenGraph image on the moment's own page.
# cover = "images/jots/xxx.jpg"
# Attach images from `static/` (or page bundle paths) to render a photo grid
# under the jot text. The layout class is chosen automatically:
#   1 image  → single tile (4:3) · 2 → side-by-side · 3 → three equal tiles in one row
#   4        → 2×2 grid          · 5+ → three per row
# The feed caps at nine tiles and marks the last with a "+N" overlay; the jot's
# own page shows every photo.
# images = ["images/jots/foo.jpg", "images/jots/bar.jpg"]
# Optional explicit gallery count when the jot has images hosted elsewhere and
# you want the tile to render placeholders. Ignored when `images` is set.
# gallery = 0
# Optional photo-only jot — `true` marks the home rail card as photo-first even
# when no `cover` is set. Leave false/omit for a text-only jot.
# photo = false
+++

Write the jot here — a paragraph or two, no headings.
