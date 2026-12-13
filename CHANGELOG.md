# Changelog · 维护增补

本文件与飞书《Zephyr 开发规范》《Hugo Themes 收录须知》互补。两份规范承载人读规则与 agent 行为约束，本文件只记版本事实，以及历次讨论中抽离、两份规范尚未覆盖的实测结论与契约。工具链命令、令牌红线、i18n 与发布门规则一律见《开发规范》，此处不重复。本文件同步飞书。版本遵循 SemVer，分类沿用 Keep a Changelog 的变更、新增、修复、移除。

## v2.0.0 · 待推送

构建链改为强制外部 Dart Sass，属破坏性变更，故相对 v1.0.0 升主版本。标签已定为 v2.0.0，推送与打标待用户本地验证后明确授权。

**变更**

- 工具链迁移到 Hugo 0.172.0 标准版加外部 Dart Sass 1.108.2，`css.Sass` 走 `transpiler = "dartsass"`，`min_version` 与 `[module.hugoVersion]` 钉到 0.172.0，LibSass 时代 workaround 清除。
- 阅读排版：首段、引文、小标、收尾与关于页改衬线，正文保持无衬线；中文长文首行缩进两字符并收紧段距。
- 头像统一为圆角印面方章，朱砂边加外框；卡片 hover 改印章下划线与墨晕封面，不再位移抬升；全站纸纹以极低不透明度铺在两套主题。
- 404 水墨场景重调：画布加宽、风纹加长、海色加深且海面随风无缝流动；发丝线在任意缩放下保持线重。

**新增**

- 404 插画配置解耦：`params.notFound.image / .motion / .width`，正文图片加载失败兜底复用同一配置。
- 正文图片三态：在途墨晕、失败风笺注记保留 alt、固有宽高预留盒子防跳动。
- `render-image` 与 `render-link` 子路径安全；404 双语语言跳转，`/en/` 拼错落英文 404。
- `demosite` 元数据与 GitHub Actions，push main 时把 exampleSite 发到 Pages。

**修复**

- 模板与正文图片链接的前导斜杠丢掉 baseURL 子路径，导致子路径部署下资源全 404。
- 正文图片加载前布局跳动，以及缺图时浏览器裂图占位符。

**移除**

- LibSass workaround 与失效文档引用、dead `jade` token、胶片插画上的样片水印（重绘为水墨场景）、从未打算发布的内部验证页。

## v1.0.0

- 首版：双语水墨主题、搜索、合集、手记、友链、留言簿、深浅色与无 JS 降级。

## 维护增补 · 规范未覆盖的实测结论

**URL 与子路径**

- 前导斜杠会让 relURL 与 relLangURL 丢掉 baseURL 子路径；模板字面量一律用不带斜杠的相对路径。
- render-image 与 render-link 先 `strings.TrimPrefix "/"` 再 relURL；TrimPrefix 是 prefix 在前 string 在后，pipe 形式 `$x | strings.TrimPrefix "/"`。

**图片固有尺寸**

- imageConfig 读不了 SVG 且会 throw；SVG 尺寸读根标签 width/height，正则用 `\swidth="…"` 避免命中 stroke-width，位图才走 imageConfig。
- 输出 width/height 属性配 CSS `height:auto` 预留盒子，既防 CLS 也给加载墨晕一个落点。

**404 与图片兜底契约**

- 404 与正文加载失败共用 `params.notFound.image / .motion / .width` 单一来源；image 留空用内置水墨场景，motion 只作用内置 SVG，width 对两者都生效。
- 内部阈值不开放配置：prose-image 的 GRACE 180、墨晕与 404 各动效时长，避免把调试旋钮暴露给使用者。
- 静态托管与 hugo server 对任意缺失路径都回落根 404，所以 `/en/` 拼错会先落中文 404；404.html 内的语言跳转脚本据此而设，勿删。
- hugo server 从 public 磁盘 serving，删页后旧路由仍在内存，需重启或 clean 才不残留。

**配置与模板陷阱**

- Hugo 把 params 键统一小写，模板读 `site.Params.notfound` 而非 notFound。
- 布尔配置用 isset 判断，default 会把 false 当空值吞掉。
- jsonify 进 `<script>` 必须接 safeJS，否则引号被转义成字面量。
- 演示页字符串放页面 `params.ui` 不进主题 i18n；演示页用 `[build] list="never" render="always"` 排除出列表与搜索。

**水墨场景工艺**

- 发丝线加 `vector-effect: non-scaling-stroke`，场景缩放时线重不变。
- 海面无缝流动：hill 路径向两侧多画一个以上波周期，动画平移恰好一个周期，首尾才接得上。
- motion 关闭与 prefers-reduced-motion 必须同时复位信笺漂移、风纹、墨点、海面四种动效，漏一种就出现静帧里仍在动的线。

**验证环境陷阱**

- 隐藏标签页 `document.hidden` 为 true 时过渡与动画冻结、IntersectionObserver 回调不触发、lazy 图片不开始加载；测加载态要强制 `img.loading='eager'`，用 initScript 把 src 改写到黑洞地址让监听器武装，或 `delete window.IntersectionObserver` 走无 IO 分支。
- `scroll-behavior: smooth` 在隐藏页不生效，滚动用 `behavior:'instant'`；截图需要真实可见表面，activate 不解锁截图。