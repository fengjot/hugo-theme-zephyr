+++
title = "Customizing Zephyr: colors & type"
date = 2025-04-11
description = "Every color, size and spacing comes from one set of design tokens — tweak a few variables to make the theme your own."
tags = ["Zephyr", "Customize"]
categories = ["Tech"]
collection = "hugo-notes"
+++

Zephyr's visuals aren't hardcoded into components; they're gathered into one set of design tokens, with colors, sizes and spacing each named. To change the mood, edit the tokens — no need to comb through every template.

## Colors: semantic roles, not values

The palette is named by **purpose**, not by hue. Components reference a role; the actual value appears once, in the token table:

```scss
.card {
  background: color(surface);   /* not #ffffff */
  color: color(ink);
  border: 1px solid color(border);
}
```

Light and dark are two maps each; switching swaps the variables and leaves component code untouched.

## Type and spacing

Headings, body copy and whitespace run through variables too, so scaling stays systematic:

```scss
.title { font-size: $font-h2; }
.stack > * + * { margin-top: $space-4; }
```

> Keep "how it looks" in the tokens and "what it says" in the config — the two never get in each other's way.

## What to expose, what to keep

Not every detail deserves a parameter. Key content and behavior (site name, author, social links) go to config; fine-grained color pairings stay in code, where editing the token directly is faster anyway.

| Hand to config | Keep in code |
|---|---|
| Site name, author, tagline | Actual color values & pairings |
| Social links, badges | Type scale, spacing steps |
| Light/dark default | Decorative artwork |

## Wrap-up

The right way to customize Zephyr is to edit tokens, not components. Colors speak in roles, type scales as a system, and you expose what matters while keeping the rest close — so the theme stays easy to change and hard to break.
