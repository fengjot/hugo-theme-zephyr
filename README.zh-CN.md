# Zephyr · 风笺集

[English](README.md) | **简体中文**

一款为 [Hugo](https://gohugo.io) 打造的双语（中 / 英）个人博客主题，围绕中国水墨气质设计——*风 × 笺*。
自带明暗双主题、字体自托管，默认不引入任何第三方依赖。

> 来去皆是自由风，该相逢时自相逢。 — 风笺客

![Zephyr 截图](https://raw.githubusercontent.com/fengjot/hugo-theme-zephyr/main/images/screenshot.png)

## 特性

- 开箱即用的双语——借 Hugo 原生多语言能力，中文（默认）与英文并存，带语言切换器，标题、tagline、页脚各语言独立。
- 明暗双主题——由 `data-theme` 驱动的 CSS 自定义属性，偏好存进 `localStorage`，并在首屏内联一小段防闪脚本，避免刷新时主题闪错。
- 字体自托管——可变字体 Fraunces（标题衬线）、Hanken Grotesk（界面/正文无衬线）、JetBrains Mono（代码），经 Hugo Pipes 加指纹。不请求 Google Fonts；中文回落系统 CJK 字体。
- 丰富的首页——全屏 hero 配打字机副标题、置顶轮播、最新文章、合集书架、手记动态。
- 多种文章视图——时间轴（卡片）视图与紧凑列表视图，可切换密度；外加分类、标签两种 taxonomy 与按年跳转的归档。
- 内置搜索——纯前端、无依赖的全文搜索，覆盖标题、标签与正文。构建期由 Hugo 为每种语言生成一份 JSON 索引，弹层在浏览器里完成排序与高亮，不经过任何外部搜索服务。
- 阅读体验——目录、顶部阅读进度条、回到顶部按钮、文末署名卡片。三者都由 `params.reading.*` 全局开关；`toc` 额外支持单篇 front matter `toc = false` 覆盖。文末署名卡片是内容驱动——`params.postEndNote` 非空字符串才渲染，没有独立开关。
- 手记（Moments）——短文 / 图片动态流，带标签筛选与贡献热力图。
- 留言板、友链（互换）、关于、合集四类页面。
- 自定义 404 页。
- 可选评论——giscus 或 Waline；主题出厂默认是关的（不启用 provider 并填齐必填键前不会加载任何外部脚本）。演示站有意把 `enable` 打开但 provider 留空，好让你看到「请配置我」占位。
- 构建期数学公式——Goldmark passthrough 在构建时把 `$$…$$` / `\(…\)` 渲染成 MathML，不用 KaTeX、不用 CDN。
- 语法高亮——内置 Chroma，由主题自带样式着色（不用 highlight.js）。
- 无障碍——语义化 landmark、跳到正文链接、每页仅一个 `h1`、可见的焦点态、图标按钮均带 `aria-label`。
- 设计 token——每一处颜色、间距、字号、圆角、缓动都以 CSS 自定义属性集中在 `assets/scss/_tokens.scss`，换肤只改这一个文件。

## 环境要求

- **Hugo 0.172.0 标准版或更新。** 不需要 extended 版：主题通过 `css.Sass` 的 `transpiler = "dartsass"` 调用外部 Dart Sass 编译 SCSS。`theme.toml` 的 `min_version` 与根 `hugo.toml` 的 `[module.hugoVersion]` 都钉在 `0.172.0`。
- **需要外部 Dart Sass（实测版本 1.108.2）。** 两种装法二选一：把 `sass` 所在目录加进 `PATH`（Hugo 默认策略已放行 `sass`，不用改配置）；或用环境变量 `DART_SASS_BINARY` 指向可执行文件（Windows 下是 `sass.bat`）。后者是绝对路径，而 `[security.exec] allow` 按**完整路径**匹配，所以要把这条路径写进站点配置的白名单，exampleSite 的配置给了通用范例。样式源码只用 `@use` / `@forward`，仓库里不再有 `@import`。

## 安装

### 作为 git submodule（最省事）

在你的站点根目录执行：

```sh
git submodule add https://github.com/fengjot/hugo-theme-zephyr.git themes/hugo-theme-zephyr
```

然后在 `hugo.toml` 里指定主题：

```toml
theme = "hugo-theme-zephyr"
```

### 作为 Hugo Module

```sh
hugo mod init github.com/<your-user>/<your-site>
hugo mod get github.com/fengjot/hugo-theme-zephyr
```

并在 `hugo.toml` 里：

```toml
[module]
  [[module.imports]]
    path = "github.com/fengjot/hugo-theme-zephyr"
```

## 试用演示站

`exampleSite/` 的在线构建随每次 push 到 `main` 发布到 GitHub Pages：
<https://fengjot.github.io/hugo-theme-zephyr/>。

想在本地跑，克隆仓库后起服务：

```sh
git clone https://github.com/fengjot/hugo-theme-zephyr.git
cd hugo-theme-zephyr/exampleSite
hugo server --themesDir ../..
```

然后打开 <http://localhost:1313>。（`--themesDir ../..` 让演示站能向上一级找到主题；仓库文件夹必须
叫 `hugo-theme-zephyr`，`git clone` 默认就是这个名。）

## 装好后第一件事

无论你走的是上面哪条安装路径，打开你站点的 `hugo.toml`，把 `baseURL` 换成你自己的域名：

```toml
baseURL = "https://your-domain.com/"
```

`exampleSite/` 演示站出厂时是 `baseURL = "https://example.org/"`，本地预览没问题，但发到公网
就会污染 SEO——`<link rel="canonical">`、`og:url`、`og:image`、`twitter:image`、`hreflang`
和 RSS 里的 `<link>` 全部从这里派生，搜索引擎和社交卡片抓取会把 `example.org` 当成你的地址。
部署到子路径（例如 GitHub Pages 挂在 `/repo-name/`）时务必带末尾斜杠，相对路径才能正确解析。

## 配置

带完整注释的权威范例是 [`exampleSite/hugo.toml`](exampleSite/hugo.toml)——按需复制其中的键即可。
另外附赠一份 [`exampleSite/hugo.reference.zh-CN.toml`](exampleSite/hugo.reference.zh-CN.toml)
**中文注释对照版**（Hugo 不会加载带 `.reference.` 前缀的文件，它只作参考，不影响构建），
逐键解释每个参数在主题里被哪个模板消费、有哪些可选值和默认。中文使用者遇到不确定的键可以先查它。
下面挑重要的说：

### 站点标识与图片

- `params.theme`——首屏默认配色：`"light"` 或 `"dark"`。
- `params.favicon`——浏览器标签图标（用 `.svg` 会得到正确的 MIME 类型）。
- `params.heroImage`——首页全屏 hero 背景。
- `params.bannerImage`——列表页顶部的段头横幅。
- `params.avatar`——作者头像，被侧栏作者卡、关于页、文章旁栏、友链申请卡复用；也是 `og:image`
  级联的第三档。
- `params.ogImage`——OpenGraph / Twitter 卡片分享图的最后一级兜底，当页面既没有 `cover`
  也没有 `images` **且**你没设 `avatar` 时才轮到它。建议指向一张宽图（≥1200×630），社交卡片
  裁切比例才合适；整条级联是 `page.cover → page.images[0] → site.avatar → site.ogImage`。
- `params.notFound.image` / `.motion` / `.width`——404 的"被风吹走的那一页"插画：换自定义图、
  动效开关、最大宽度 px。正文图片加载失败时的替代画面复用同一张，全站"失踪"语义统一。

所有图片参数都指向你放在站点 `static/` 目录下的文件，均为可选并带门控——不设置时布局回落到 CSS
渐变，而不会出现裂图；`notFound.image` 不设置时回落到内置水墨场景。

### SEO 与分享元数据

每页都会输出 `<title>`、`<meta name="description">`、`<link rel="canonical">`、完整的 OpenGraph
块（`og:site_name / title / type / url / image / locale / description`）、匹配的 Twitter Card
（默认 `summary`，能解析到图时切 `summary_large_image`）、每种译文的 `hreflang` 备选、一个
自指的 `x-default`，以及有 RSS 输出格式时的 `<link rel="alternate" type="application/rss+xml">`。
常规页面还会多输出 `article:published_time`、`article:modified_time` 和前 5 条 `article:tag`。

描述文案的级联顺序是「页面优先、站点兜底」：

1. `page.description`——单篇文章或页面的 front matter（SEO 最佳实践：都自己写一份）
2. 截断到 160 字的 `page.Summary | plainify`（正文首段的纯文本）
3. `languages.<code>.params.description`——按语言分设的站点级兜底，用于首页与 term/taxonomy
   landing 这类没有自身正文可摘要的页面

每种语言各自配置一份即可，访问者看哪种语言就命中哪条兜底：

```toml
[languages.zh-cn.params]
  description = "你的中文站点简介（30–160 字最贴近 Google 摘要长度）"

[languages.en.params]
  description = "Your English site blurb (30–160 chars fits Google's snippet length)"
```

`<html lang>` 从 `languages.<code>.locale` 派生（BCP-47），`og:locale` 会把 `zh-cn` 映射成
`zh_CN`、其他映射成 `en_US`；如果你加第三种语言，记得改 `layouts/partials/head.html` 里的
`$ogLocale` 条件分支。

### 内容数量

- `params.home.latest` / `.collections` / `.moments`——首页各版块展示的卡片数。
- `params.posts.cardPerPage` / `.listPerPage` / `.categoryPreview`——分页与每个分类的预览数量。
- `params.moments.perPage`——手记每页条数。

### 阅读页

- `params.reading.toc` / `.progress` / `.backToTop`——全局开关目录、进度条、回到顶部按钮。**只有** `toc` 额外支持单篇覆盖：在那篇文章的 front matter 里写 `toc = false` 就能关掉这一篇的侧栏目录（短文常见需求）。进度条与回到顶部只有全局层级。

### 首页 hero 与轮播

- `params.typewriter.enable` / `.speed` / `.pause`——hero 副标题打字机。文案本身按语言配置（`languages.<code>.params.taglines`）。
- `params.carousel.autoplay`——轮播间隔（毫秒），`0` 关闭；`params.carousel.pinned`——置顶文章路径。

### 社交链接

`[[params.social]]` 是一个有序数组，每一项取以下两种形态之一：

- **跳转链接**——`{ icon, label, url }`，渲染成普通链接。`email` 自动补 `mailto:`；`rss` 在 `url`
  为空时使用站点订阅源。
- **联络弹窗**——`{ icon, label, value, qr? }`（注意是 `value` 不是 `url`），渲染成一张点击复制的
  卡片而非链接：点图标弹出小卡片，把 `value` 作为复制按钮显示，上方可选放一张 `qr` 图（站点
  `static/` 下的路径）。适合那些用来「复制」或「扫码」而非点击的联系方式——微信、QQ、或你不想
  做成链接的邮箱。

```toml
[[params.social]]
  icon = "github"
  label = "GitHub"
  url = "https://github.com/fengjot"
[[params.social]]
  icon = "wechat"
  label = "WeChat"
  value = "your-wechat-id"      # 点击复制的弹窗
  qr = "images/qr-wechat.png"   # 可选；显示在复制按钮上方
```

`icon` 对应 `layouts/partials/icon.html` 里的一个字形：`github`、`email`、`wechat`、`qq`、`rss`、
`x`、`telegram`、`linkedin`、`youtube`、`bilibili`。弹窗在没有 JavaScript 时也能用（原生
`<details>`），脚本只负责追加单开手风琴、点外/Esc 关闭与复制反馈。

> TOML 注意：所有标量 `params.*` 键必须写在 `[[params.social]]` 这个 array-of-tables **之前**，
> 否则后面的标量会被吞进数组里。

### 页脚

- `params.footer.since`——版权起始年（结束年永远取当前年份）。
- `params.footer.icp`——ICP 备案号；仅在设置时显示，链接到 `beian.miit.gov.cn`。
- `languages.<code>.params.footerTagline`——页脚标语（留空即隐藏）。
- `languages.<code>.params.footerBadges`——技术徽章；每项为 `{ label, text, url, tone }`，`tone` 取 `brand` / `accent` / `info`。

### 侧栏 widget

`params.sidebar.<context>` 是该页面上下文（`home`、`posts`、`categories`、`tags`、`moments`、
`friends`、`guestbook`）下 widget 名称的有序列表，列表顺序即显示顺序。每个名字对应
`layouts/partials/widgets/<name>.html`。可用 widget：`author`、`notice`、`categories`、`tags`、
`siteinfo`、`yearjump`、`heatmap`、`foverview`、`criteria`。没有列出的上下文回落到一套合理默认值。

### 语言

在 `[languages]` 下配置。主题自带 `zh-cn`（weight 1，默认）与 `en`（weight 2）。每种语言各自设置
`title`、`contentDir`，以及一个 `[languages.<code>.params]` 块用于 `author`、`heroEyebrow`、
`taglines`、`announcement`、`footerTagline`、`postEndNote`、`footerBadges`。翻译靠跨 `contentDir`
的相同相对路径自动配对。

### 菜单

`[[menus.main]]` 每一项带一个 `identifier`，其标签经 i18n 解析（见 `i18n/zh-cn.toml` /
`i18n/en.toml`），因此导航文字会自动翻译。

### Markup

启用原生目录、Chroma class 输出，以及用于数学公式的 Goldmark passthrough：

```toml
[markup]
  [markup.tableOfContents]
    startLevel = 2
    endLevel = 3
  [markup.highlight]
    noClasses = false   # 让主题样式表控制代码颜色
  [markup.goldmark.renderer]
    unsafe = false      # 转义内容里的裸 HTML
  [markup.goldmark.extensions.passthrough]
    enable = true
    [markup.goldmark.extensions.passthrough.delimiters]
      block  = [['$$', '$$'], ['\[', '\]']]
      inline = [['\(', '\)']]
```

## 评论

评论是可选项，挂载位置取决于哪个模板调用了 `partial "comments.html"`——exampleSite 内置的挂载点为单篇文章页、友链页与留言墙；要在别的页面启用评论就在该模板里加一行 partial 调用即可。设置 `params.comments.enable = true` 并选一个 `provider`：

- `"giscus"`——在仓库开启 Discussions 后，从 <https://giscus.app> 取到参数填进
  `[params.comments.giscus]` 块（`repo`、`repoId`、`category`、`categoryId` 等）。
- `"waline"`——把 `[params.comments.waline].serverURL` 填成你自己部署的
  [Waline](https://waline.js.org) 服务地址。
- `""`（空）——显示一个「请配置我」的占位。

**必填键校验。** 选了 provider 但任一必填键留空，主题会渲染占位而不是抛出一个静默坏掉的 embed
（例如 `data-repo=""`）——「配置悄悄错」变成「看得见的提示」。giscus 的必填集是
`repo / repoId / category / categoryId` 四个都非空，waline 是 `serverURL` 非空。可选键
（`mapping`、`theme`、`lang`、`reactions`、`inputPosition`、`cssURL`、`jsURL`）都落到内置默认。
语言映射默认走 `zh-cn → "zh-CN"`、其他都 `"en"`；想覆盖就显式设置 `params.comments.lang`。

**第三方来源。** 只有当你启用某个 provider **且**必填键都填齐时，页面才会加载外部脚本：giscus 来自 `https://giscus.app`，Waline 来自 `https://unpkg.com`（可用 `jsURL` / `cssURL` 覆盖为自托管）。主题出厂默认 `enable = false`（关），新装的用户不会有任何外部请求；`exampleSite/hugo.toml` 有意把 `enable` 设为 `true` 且 provider 留空，是为了让预览时能看到「请配置我」占位的样式。

## 搜索

搜索完全在前端进行、无任何依赖。构建期 Hugo 为每种语言生成一份 JSON 索引，收录每个常规页面
（标题、URL、日期、标签，以及截断后的正文）；顶栏的搜索按钮打开一个弹层，拉取一次该索引，随后
在浏览器里完成排序与高亮。多词查询按「连续、不区分大小写的子串」做 AND 匹配，标题命中优先计分，
结果条数封顶，同分再按日期从新到旧排。任何数据都不会发往外部服务。

开启方式：让首页在 HTML、RSS 之外再输出一份 JSON：

```toml
[outputs]
  home = ["html", "rss", "json"]
```

> 列出 `outputs` 会**替换**而非追加 Hugo 的默认值——数组里务必保留 `"html"` 和 `"rss"`，否则会
> 丢掉首页和订阅源。索引落在默认语言的 `/index.json` 与其它各语言的 `/<lang>/index.json`
> （如 `/en/index.json`），由 `layouts/index.json` 生成、`assets/js/search.js` 消费。

如果你在 `outputs` 里漏了 `json`，搜索按钮和弹层会**整体不输出**（而不是点开弹层后 fetch 404）——
`baseof.html` 与 `partials/header.html` 各自 `range site.Home.OutputFormats` 挑 `.Name == "json"`
一项来探，配错时视觉静默降级、控制台无红字。

另外单篇文章页（阅读态）会主动隐藏搜索按钮，避免阅读时视觉被导航件打断；弹层仍然挂载，键盘
`Escape` 依旧能正常关闭，只是这些页面上没有可点击的开启入口。

## 字体

三款拉丁字体以可变 WOFF2 文件（latin 子集，roman + italic）自托管在 `assets/fonts/`，通过
`layouts/partials/head/fonts.html` 里的 `@font-face` 注册并加指纹做缓存刷新。它们遵循 SIL Open
Font License 1.1，授权文本随字体一并放在 `assets/fonts/OFL-*.txt`。

主题不内置 CJK webfont——中文字体动辄 5–10 MB，而内容是你自己的——所以中文沿
`assets/scss/_tokens.scss` 里的字体栈回落到常见系统字体（衬线走宋体 / SimSun，无衬线走苹方 /
微软雅黑）。因此中文渲染会随操作系统略有差异，这是一个有意为之的取舍。

## 内容版块

演示内容覆盖了主题支持的每一种页面类型：

- `posts/`——长文（阅读页）。
- `moments/`——短文 / 图片，带标签筛选与热力图。
- `collections/`——成组的文章系列，以书架形式展示。
- `friends/`——友链互换，带申请卡。
- `about/`——信件风格的作者页。
- `guestbook/`——一个可交互的信封。

每个版块在 `layouts/<section>/` 下都有对应模板。主题用到的 front-matter 字段包括 `cover`
（卡片/hero 图）、`collection`（把文章归入某个合集）、`weight`，以及按篇的阅读开关。

**用 `hugo new` 起稿。** 主题附带四份 archetype，新建内容会带上模板真正读取的字段：

| 命令 | Archetype | 预置字段 |
|---|---|---|
| `hugo new posts/my-post.md` | `archetypes/posts.md` | `title`、`date`、`draft`、`description`、`tags`、`categories`、注释形式的 `collection` / `cover` |
| `hugo new moments/my-jot.md` | `archetypes/moments.md` | `title`、`date`、`draft`、`tags`、注释形式的 `description` / `cover` / `images` / `gallery` / `photo` |
| `hugo new collections/my-series.md` | `archetypes/collections.md` | `title`、`weight`、注释形式的 `description` / `cover` |
| 其他 | `archetypes/default.md` | `title`、`date`、`draft` |

`about`、`friends`、`guestbook` 这三个「一次性落地页」型 section **不**单独配 archetype——
它们各自只有一份 `_index.md` 需要写、不是重复创作。想抄字段的请直接看
`exampleSite/content/zh-cn/about/_index.md`、`friends/_index.md`、`guestbook/_index.md`
分别对应的：关于页 `authorHandle` / `letterHi` / `signoff`；友链页 `groups[]` /
`applyKeywords`；留言板 `invite*` 一族。

想看手把手的写作指南，请读演示站里附带的教程——
`exampleSite/content/{zh-cn,en}/posts/writing-with-zephyr.md`——它讲清了两种内容体裁（长文
`posts` 与短文 `moments`）、front-matter 各字段及哪些必填、`date` 如何决定排序与年份分组、
`tags` / `categories` 如何自动建 term 页，以及 `collection` 如何把文章归上书架并生成系列导航。

## 项目结构

```
hugo-theme-zephyr/
├── archetypes/         # 新建内容的模板
├── assets/
│   ├── fonts/          # 自托管 WOFF2 + OFL 授权
│   ├── js/             # 行为模块（主题切换、轮播、阅读……）
│   └── scss/           # _tokens.scss（设计 token）+ 每个组件一个文件
├── i18n/               # zh-cn.toml · en.toml
├── layouts/            # 模板：baseof、各 page kind、各 section、partials、widgets
├── exampleSite/        # 可运行的演示站（content + hugo.toml）
├── theme.toml          # themes.gohugo.io 用的主题元数据
├── LICENSE             # MIT
├── README.md           # 英文说明
└── README.zh-CN.md     # 中文说明（本文件）
```

## 定制

主题把*内容与行为*（在你的站点 config 里）和*视觉设计*（在代码里）分开。颜色、间距、字阶、圆角、
缓动全都是集中定义在一处的 CSS 自定义属性——`assets/scss/_tokens.scss`——并通过 `color($role)`
助手消费。要给主题换肤，改这一个文件即可，不必在各组件里翻找 hex 值。这是刻意为之：config 只暴露
关键的内容/行为开关，细粒度的视觉微调则作为二次开发放在 SCSS 里做，从而保持 config 精简。

## 已知限制与有意取舍

- **light 模式 `ink-faint` 只达 AA-large。** 该 token 对 paper 3.69:1、对 surface 4.16:1，达到
  大字（≥18px 粗体或 24px 常规）的 AA 门槛，但**没**有小字 4.5:1 的 AA。这是刻意为之：
  `ink-faint` 只用在 `--fs-xs` / `--fs-sm` 的次级文字（日期、标签 chip、计数徽标、页脚版权），
  把它推到 AA-small 会让视觉层级糊成一片。作为姊妹规则，所有实心填充按钮与正文链接一律用
  `wind-deep`（5.95:1），详见 `_tokens.scss` 行内注释。
- **`x-default` hreflang 指向本页自身。** 主题没有专门的「选择语言」落地页，所以
  `<link rel="alternate" hreflang="x-default">` 走的是自指——这在 Google 官方文档里明确允许。
  如果你以后加了一个语言选择中转页，把 `layouts/partials/head.html` 里 `hreflang="x-default"` 那条
  link 的地址改指到它即可。
- **中文渲染随操作系统变化。** 主题不内置 CJK webfont（每款 5–10 MB 而内容是你自己的），中文
  沿 `_tokens.scss` 里的字体栈回落到系统字体（衬线宋体/SimSun，无衬线苹方/微软雅黑）。要跨平台
  像素一致请按你的目标读者调整字体栈顺序。
- **评论占位是有意的。** `params.comments.enable = true` 但 provider 留空（或 provider 填了但
  必填键没齐）时，评论区渲染一个软提示「请配置我」而不是坏掉的 embed——exampleSite 就是这个
  默认状态，方便新用户接线 giscus / Waline 前先看清挂载位置。
- **SVG 头像会拖垮社交卡片抓取。** exampleSite 里 `params.avatar = "images/avatar.svg"` 便于本地
  预览，但 `head.html` 的 og:image 级联优先取 avatar——Facebook / Twitter / LinkedIn 爬虫不渲染
  SVG，分享到社交平台时缩略图会空白或降级。上线前把 avatar 换成 PNG/JPG 或仅设一个宽幅
  `params.ogImage`（≥1200×630），让级联走到 ogImage。
- **手记热力图锚定构建时刻。** `partials/widgets/heatmap.html` 用 Go `now` 作 52 周窗口右端点，
  每次重新构建都会把网格平移到"今天"。CI 缓存、分阶段预览或重建老快照会产生视觉不同的热力图。
  这是零 JS 静态 widget 的已知取舍；若需要确定性输出，可在站点 `lastmod` 或未来的 config 覆盖项
  里固定锚点。
- **找不到 Dart Sass 时会静默沿用旧缓存。** Hugo 找不到 Dart Sass 可执行文件时会回退读 `resources/_gen`
  里的缓存而不重编（冷缓存则直接报错），于是改了 SCSS 也不生效。升级或换机器后请确认 `PATH` /
  `DART_SASS_BINARY` 能解析到二进制，或删掉 `resources/` 重建。
- **仅在 Hugo 0.172.0（标准版）+ 外部 Dart Sass 1.108.2 上回归测试过。** `theme.toml` 的 `min_version`
  钉在 0.172.0——主题的全部模板 API 与 SCSS 管线都在这版验证通过。更新版 Hugo *应当*兼容，但主题未做
  跨 minor 版本的 CI 矩阵；若未来版本的 template API 或 transpiler 行为有变，可能需要跟进适配。

## 许可

[MIT](LICENSE) © 2026 fengjot

随包字体遵循 [SIL Open Font License 1.1](assets/fonts/)。
