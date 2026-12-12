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
@use "sass:string";

@function color($role) {
  @return string.unquote("var(--color-#{$role})");
}

.seal { color: color(seal); }   /* 读起来就是「取印章红这个角色」 */
```

> token 的价值不在「少写几行」，而在改一处、全站生效，且明暗自动跟随。

## Dart Sass 的几个脾气

Hugo 0.172 起不再内置 LibSass，样式交给外部 Dart Sass 编译，所以入口和组件一律用 `@use`——模块系统按文件隔离作用域，用到 `color()` 的组件要各自 `@use "functions" as *`。全局 `unquote` / `map-get` / `nth` 也已弃用，改用 `sass:string` / `sass:map` / `sass:list`：

| 写法 | Dart Sass 下 | 说明 |
|---|---|---|
| `@use "x"` | 正常加载 | 名字按文件作用域隔离，助手要各自 `@use` |
| `min(680px, 100%)` | 原样透传 | 混合单位不再报错，老写法里的 `unquote()` 可以删 |
| `clamp(1rem, 2vw, 2rem)` | 原样透传 | 同上 |
| `min(320px, calc(100vw - 2rem))` | 去掉 `calc()` | 等价写法，无需干预 |
| `"var(--color-x)"` | 引号会进 CSS | 函数返回字符串要 `string.unquote()` |

## 小结

颜色进 map、`@each` 展开成变量、`color()` 助手统一取值，再记住 Dart Sass 的两三个脾气，主题样式就既集中又好改。
