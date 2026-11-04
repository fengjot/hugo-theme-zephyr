+++
title = "Hugo 原生多语言实践"
date = 2026-05-20
description = "不靠插件，用 Hugo 原生能力搭一个中英双语站：两棵内容树、i18n 界面词、随语言切换的菜单与链接。"
tags = ["Hugo", "多语言"]
categories = ["技术"]
collection = "hugo-notes"
+++

做一个双语站，最省心的路子是用 Hugo 原生的多语言支持——不引第三方插件，配置写一处、全站生效。这篇把三个关键点理清楚。

## 两棵内容树

给每种语言指定独立的 `contentDir`，翻译靠**相同的相对路径**自动配对：

```toml
[languages.zh-cn]
  contentDir = "content/zh-cn"
  weight = 1
[languages.en]
  contentDir = "content/en"
  weight = 2
```

于是 `content/zh-cn/posts/a.md` 与 `content/en/posts/a.md` 便成了一对译文，在模板的 `.Translations` 里就能拿到对方。

## 界面词走 i18n

按钮、栏目标题这类固定文案，别写死在模板里，交给 `i18n/` 下的语言文件：

```go-html-template
{{ T "readMore" }}   {{/* 按当前站点语言自动取词 */}}
```

> 内容与界面分离：文章归 content，文案归 i18n，模板只管摆放。

## 语言切换链接

模板里遍历 `.Translations`，就能生成指向另一语言的链接；万一没有对应译文，再回退到对方语言的首页。

| 场景 | 取值 | 说明 |
|---|---|---|
| 普通页面 | `.Translations` | 直接指向同路径的另一语言 |
| 无对应译文 | `site.Home.AllTranslations` | 回退到对方语言首页 |

## 小结

原生多语言的要点就三条：内容按语言分树、界面词交给 i18n、切换链接优先找译文。配置写一次，中英两站同时成立。
