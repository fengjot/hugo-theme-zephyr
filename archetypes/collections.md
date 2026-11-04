+++
title = '{{ replace .File.ContentBaseName "-" " " | title }}'
# Sort key for the home shelf and the /collections/ landing page (both use
# `.ByWeight`). Assign 1, 2, 3… or 10, 20, 30… with gaps if you plan to insert
# more collections later without renumbering.
weight = 10
# Optional one-line blurb. When omitted the shelf card falls back to
# `.Summary | plainify` of the body below.
description = ""
# Optional shelf cover. Suggested size 900×600. Doubles as the OpenGraph image
# on the collection detail page when posts inside don't have their own covers.
# cover = "images/collections/xxx.svg"
+++

The collection's intro paragraph. Members are pulled automatically from posts
whose front matter carries `collection = "<this file's basename, without .md>"`
— no hand-maintained list needed, and the shelf badge count stays in sync via
`partials/collection-count.html`.
