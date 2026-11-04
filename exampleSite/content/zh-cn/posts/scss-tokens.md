+++
title = "用 SCSS token 组织主题样式"
date = 2026-03-08
description = "把颜色收进 map、用 @each 展开成 CSS 变量，再配一个 color() 助手——主题样式集中、明暗切换零成本。"
tags = ["SCSS", "Zephyr"]
categories = ["技术"]
collection = "hugo-notes"
+++

主题的样式一多，散落的色值和字号就成了债。Zephyr 的做法是把它们收敛成 token：一处定义，处处引用。这篇讲讲背后的 SCSS 组织方式。

## 颜色：从 map 到 CSS 变量

明暗各存成一张 Sass map，键是**语义角色**、值是色值；再用 `@each` 一次性展开成 CSS 自定义属性：

```scss
$light-colors: (paper: "#F6EFDD", ink: "#22303A", seal: "#9A3F38");
$dark-colors:  (paper: "#141C20", ink: "#E7E2D4", seal: "#C97A6D");

@each $role, $hex in $light-colors {
  :root[data-theme="light"] { --color-#{$role}: #{$hex}; }
}
```

切换明暗时只是换一组变量，组件代码一行不动。

## 一个 color() 助手

组件里不直接写 `var(--color-seal)`，而是走一个助手，语义更清晰：

```scss
@function color($role) {
  @return unquote("var(--color-#{$role})");
}

.seal { color: color(seal); }   /* 读起来就是「取印章红这个角色」 */
```

> token 的价值不在「少写几行」，而在改一处、全站生效，且明暗自动跟随。

## 一个 LibSass 的坑

Hugo 自带的是 LibSass，不认 `@use` / `@forward`——会原样透传成死文本，产出无样式的站却**不报错**。入口老实用 `@import`。另外 `min()` / `max()` 是真 Sass 函数，混合单位要 `unquote()`：

| 写法 | LibSass 下 | 说明 |
|---|---|---|
| `@use "x"` | 透传成文本 | 改回 `@import` |
| `min(680px, 100%)` | 报单位不兼容 | 包 `unquote("min(680px,100%)")` |
| `clamp(1rem, 2vw, 2rem)` | 原样透传 | 纯 clamp 无需 unquote |

## 小结

颜色进 map、`@each` 展开成变量、`color()` 助手统一取值，再记住 LibSass 的两三个脾气，主题样式就既集中又好改。
