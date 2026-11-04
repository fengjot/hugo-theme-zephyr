+++
title = "Getting Started with Go Templates"
date = 2026-05-15
lastmod = 2026-05-18
description = "The Go template syntax you reach for most in Hugo: variables, conditionals, loops, pipes and functions."
tags = ["Hugo", "templates"]
categories = ["Tech"]
collection = "hugo-notes"   # joins the "Hugo Theme Notes" series box (reuses /collections/hugo-notes)
+++

The first time you open a Hugo template, the symbols inside `{{ }}` can be dizzying. This note untangles the handful of things you actually use, with snippets you can paste straight into a theme.

## Variables and context

In a template, `.` is the **current context** — it points at different objects in different places. Define variables with `$`; their scope ends with the block they live in.

- `.Title` — the current page's title
- `$x := .Param "foo"` — stash a parameter for later
- `$.Site` — the `$` prefix always reaches the top-level context

### Pipes and functions

The pipe `|` feeds the left-hand result into the function on the right, which reads cleanly when chained. Here is a loop over the five most recent posts:

```go-html-template
{{ range first 5 site.RegularPages }}
  <a href="{{ .RelPermalink }}">{{ .Title }}</a>
{{ end }}
```

> A template is really just data poured into a pre-set layout — the less logic, the easier it is to maintain.

## Conditionals and loops

`if` / `with` / `range` are the core trio. `with` tests for truthiness *and* rebinds the context to that value, saving you a level of `.`.

| Syntax | Purpose | Note |
|---|---|---|
| `if` | conditional render | leaves context unchanged |
| `with` | render when non-empty | rebinds `.` to the value |
| `range` | iterate a collection | `.` is each item |

## Wrap-up

Get clear on `.` versus `$`, get fluent with `if` / `with` / `range`, and look up the rest as you go. Templates written with restraint make a theme easy to maintain.
