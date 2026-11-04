+++
title = '{{ replace .File.ContentBaseName "-" " " | title }}'
date = '{{ .Date }}'
draft = true
# One-line summary shown in card lists, RSS, and OpenGraph. Also used to fall
# back as `<meta name="description">` when present; leave empty to let Hugo
# truncate the page summary instead.
description = ""
# Taxonomy entries. Both are optional but drive the /tags/ and /categories/
# term pages the theme renders.
tags = []
categories = []
# Optional collection key (the basename of a file under `content/<lang>/collections/`).
# Sets membership for the /collections/<key>/ detail page and the shelf badge count
# computed by partials/collection-count.html. Leave empty for a standalone post.
# collection = "hugo-notes"
# Optional card cover. Suggested size 1200×630 (also doubles as the OpenGraph image).
# cover = "images/covers/my-post.svg"
+++

Body starts here.
