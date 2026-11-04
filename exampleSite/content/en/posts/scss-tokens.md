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
@function color($role) {
  @return unquote("var(--color-#{$role})");
}

.seal { color: color(seal); }   /* reads as "take the seal-red role" */
```

> The value of tokens isn't "fewer lines" — it's that one edit applies site-wide, and light/dark follow automatically.

## A LibSass gotcha

Hugo ships with LibSass, which doesn't understand `@use` / `@forward` — it passes them through as dead text, producing an unstyled site that **still exits 0**. Stick to `@import` at the entry point. Also, `min()` / `max()` are real Sass functions, so mixed units need `unquote()`:

| Writing | Under LibSass | Note |
|---|---|---|
| `@use "x"` | passes through as text | switch back to `@import` |
| `min(680px, 100%)` | incompatible-units error | wrap as `unquote("min(680px,100%)")` |
| `clamp(1rem, 2vw, 2rem)` | passes through fine | plain clamp needs no unquote |

## Wrap-up

Colors into a map, `@each` out to variables, a `color()` helper for every lookup — plus a couple of LibSass quirks remembered — and theme styling stays centralized and easy to change.
