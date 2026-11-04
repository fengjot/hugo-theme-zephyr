+++
title = "定制 Zephyr：配色与字体"
date = 2025-04-11
description = "颜色、字号、间距都出自同一套 design token；改几个变量，就能把主题调成你自己的气质。"
tags = ["Zephyr", "定制"]
categories = ["技术"]
collection = "hugo-notes"
+++

Zephyr 的视觉不写死在组件里，而是收敛成一套 design token：颜色、字号、间距各有其名。想换气质，改 token 即可，不必翻遍每个模板。

## 颜色：语义角色而非色值

配色按**用途**命名，而不是按颜色命名。组件里写的是角色，具体色值只在 token 表里出现一次：

```scss
.card {
  background: color(surface);   /* 而非 #ffffff */
  color: color(ink);
  border: 1px solid color(border);
}
```

明暗两套主题各是一张 map，切换时只换变量，组件代码一行不动。

## 字号与间距

标题、正文、留白同样走变量，放大缩小自成体系：

```scss
.title { font-size: $font-h2; }
.stack > * + * { margin-top: $space-4; }
```

> 把「长什么样」集中到 token，把「放什么内容」留给 config——两者互不打扰。

## 哪些该开放，哪些不该

不是所有细节都值得做成参数。关键的内容与行为（站点名、作者、社交链接）交给 config；而具体配色这类细节留在代码里，需要时直接改 token 反而更快。

| 交给 config | 留在代码 |
|---|---|
| 站名、作者、标语 | 具体色值与配色 |
| 社交链接、徽章 | 字号阶梯、间距刻度 |
| 明暗默认值 | 装饰性图形 |

## 小结

定制 Zephyr 的正确姿势是改 token，不是改组件。颜色认角色、字号成体系，再把该开放的开放、该收敛的收敛，主题就既好改又不乱。
