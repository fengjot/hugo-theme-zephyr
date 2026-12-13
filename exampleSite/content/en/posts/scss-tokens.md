+++
title = "Organizing theme styles with SCSS tokens"
date = 2026-03-08
description = "Fold colors into a map, expand them into CSS variables with @each, add a color() helper — centralized styles and free light/dark switching."
tags = ["SCSS", "Zephyr"]
categories = ["Tech"]
collection = "hugo-notes"
+++

Once a theme has a lot of styling, scattered color values and font sizes become debt. Zephyr's answer is to fold them into tokens: define once, reference everywhere. Here's how the SCSS is organized.

## Colors: from map to CSS variables

Light and dark each live in a Sass map, keyed by **semantic role** with a color value; then a single `@each` expands them into CSS custom properties:

```scss
$light-colors: (paper: "#F6EFDD", ink: "#22303A", seal: "#9A3F38");
$dark-colors:  (paper: "#141C20", ink: "#E7E2D4", seal: "#C97A6D");

@each $role, $hex in $light-colors {
  :root[data-theme="light"] { --color-#{$role}: #{$hex}; }
}
```

Switching themes just swaps one set of variables; component code never moves.

## A color() helper

Components don't write `var(--color-seal)` directly — they go through a helper that reads more clearly:

```scss
@use "sass:string";

@function color($role) {
  @return string.unquote("var(--color-#{$role})");
}

.seal { color: color(seal); }   /* reads as "take the seal-red role" */
```

> The value of tokens isn't "fewer lines" — it's that one edit applies site-wide, and light/dark follow automatically.

## A few Dart Sass quirks

Hugo 0.172 no longer bundles LibSass — styles compile on an external Dart Sass — so the entry point and every component use `@use`. The module system scopes names per file, so a component that calls `color()` declares `@use "functions" as *` itself. The global `unquote` / `map-get` / `nth` are deprecated too; use `sass:string` / `sass:map` / `sass:list`:

| Writing | Under Dart Sass | Note |
|---|---|---|
| `@use "x"` | loads normally | names are file-scoped, so helpers need their own `@use` |
| `min(680px, 100%)` | passes through | mixed units no longer error, so the old `unquote()` wrapper can go |
| `clamp(1rem, 2vw, 2rem)` | passes through | same |
| `min(320px, calc(100vw - 2rem))` | drops the `calc()` | equivalent, nothing to do |
| `"var(--color-x)"` | quotes reach the CSS | a string returned from a function needs `string.unquote()` |

## Wrap-up

Colors into a map, `@each` out to variables, a `color()` helper for every lookup — plus a couple of Dart Sass quirks remembered — and theme styling stays centralized and easy to change.
