+++
title = "Go 模板语言入门笔记"
date = 2026-05-15
lastmod = 2026-05-18
description = "梳理 Hugo 模板里最常用的 Go template 语法：变量、条件、循环、管道与自定义函数。"
tags = ["Hugo", "模板"]
categories = ["技术"]
collection = "hugo-notes"   # joins the "Hugo Theme Notes" series box (reuses /collections/hugo-notes)
+++

第一次写 Hugo 模板，常被 `{{ }}` 里那串符号绕晕。这篇把最常用的几样语法理清楚，配可直接套用的小例子，看完就能上手改主题。

## 变量与上下文

模板里的 `.` 表示**当前上下文**，在不同位置指代不同对象。用 `$` 定义变量，作用域到所在代码块结束。

- `.Title`：当前页面标题
- `$x := .Param "foo"`：把参数存进变量备用
- `$.Site`：用 `$` 前缀始终指向最外层上下文

### 管道与函数

竖线 `|` 把左边的结果喂给右边的函数，链式书写很顺手，可读性也好。下面这段遍历最近 5 篇文章并输出链接：

```go-html-template
{{ range first 5 site.RegularPages }}
  <a href="{{ .RelPermalink }}">{{ .Title }}</a>
{{ end }}
```

> 模板的本质，是把数据「摆」进预先排好的版式里——逻辑越少，越好维护。

## 条件与循环

`if` / `with` / `range` 是三件套。`with` 在判断真值的同时把上下文切到该值，省去一层 `.`。

| 语法 | 作用 | 备注 |
|---|---|---|
| `if` | 条件渲染 | 不改变上下文 |
| `with` | 非空才渲染 | 把 `.` 切到该值 |
| `range` | 遍历集合 | `.` 为每一项 |

## 小结

先认清 `.` 与 `$`，再把 `if` / `with` / `range` 用熟，剩下的查文档即可。模板写得克制，主题才好维护。
