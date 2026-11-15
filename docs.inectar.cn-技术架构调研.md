# docs.inectar.cn（易栈）技术架构调研报告

> 调研对象：<https://docs.inectar.cn/docs/easybot/intro/>（站点名「易栈」，主体内容为 EasyBot 与 EzOfflinePapi 两套 MineCraft 相关工具的文档）
> 调研时间：2026-11-15
> 方法：浏览器实测 + 原始 HTML/JS 产物静态分析 + HTTP/TLS/DNS 主动探测。全部结论均附证据，**未经证实的内容单独标注为「推断/未证实」**。
> 原始素材：`.tmp/site/`（页面 HTML、JS 包、sitemap、robots、搜索索引等）

---

## 一、结论速览（TL;DR）

| 维度 | 结论 |
| --- | --- |
| 站点框架 | **Docusaurus 3.9.2**（React 18.3.1），纯静态构建产物（SSG）+ 浏览器端水合 |
| 文档结构 | 单 docs 实例、两套侧边栏（EasyBot 115 页 / EzOfflinePapi 3 页）+ 11 个自定义 React 页面，sitemap 共 **129** 条 |
| 样式方案 | Docusaurus 默认 Infima + **Tailwind CSS v4**（通过自研本地 PostCSS 插件接入） |
| 搜索 | **@easyops-cn/docusaurus-search-local 0.52.1**，离线 lunr 索引，`/search-index.json` 体积 **1,542,332 B** |
| 下载分发 | 文档站只负责 UI，二进制托管在 **files.inectar.cn（OpenList v4.2.2）**，通过 `latest.json` 清单 + 直链分发（win-x64 / linux-x64，附 MD5） |
| 统计 | **GA4**（`G-TG2F1ESCE5`，`anonymizeIP: true`）；配置里另有一个自研 Umami 插件，但**线上未生效** |
| 托管 | 国内 VPS（114.66.24.153，AS136188 北京云林网络）+ **OpenResty** 反向代理静态目录；阿里云 DNS + ZeroSSL 证书；渝ICP备2025048496号 |
| 显著缺陷 | ① 任意不存在路径返回 200 + 首页内容（soft-404）② 所有页面存在 React 水合错误 #418/#423 ③ 构建机器绝对路径 `D:\Codes\Web\ez-website\...` 泄漏进产物 ④ 静态资源无 Cache-Control |

---

## 二、总体架构

```
                          用户浏览器
                              │ HTTPS (h2, TLS1.2/1.3, ZeroSSL)
                              ▼
                 ┌───────────────────────────────┐
                 │  OpenResty (nginx) 114.66.24.153│
                 │  · 静态目录托管 + try_files     │
                 │  · gzip on / br off            │
                 │  · HSTS 1 年                    │
                 └───────────┬───────────────────┘
                             │ 纯静态文件
                             ▼
     ┌────────────────────────────────────────────────────┐
     │ Docusaurus 3.9.2 构建产物（构建于 2026-11-13 16:02Z） │
     │  · HTML（SSG，每页预渲染）                          │
     │  · /assets/js/*.js  ~33 个 chunk / 页面            │
     │  · /assets/css/styles.*.css  (Infima + Tailwind v4) │
     │  · /search-index.json (lunr，1.5 MB)               │
     └────────────────────────────────────────────────────┘

     旁路服务：
     ┌──────────────────────────────┐      ┌────────────────────────┐
     │ files.inectar.cn (OpenList)  │      │ GA4 / gtag             │
     │  v4.2.2，二进制+图片托管      │      │  G-TG2F1ESCE5          │
     │  /p/... 直链, /api/fs/* API  │      └────────────────────────┘
     └──────────────────────────────┘
```

**一句话概括**：这是一个「Docusaurus 静态站 + 自研 Tailwind 落地页 + OpenList 文件站 + GA4」的组合拳：文档用 Docusaurus 标准能力，营销页/下载页用自研 React 组件（Tailwind 重构），二进制与图片走自建 OpenList，没有使用任何托管式 Jamstack 平台（Vercel / Netlify / Cloudflare Pages 均无特征）。

---

## 三、前端框架层

### 3.1 框架与版本

证据（页面 `<head>`）：

```html
<meta name="generator" content="Docusaurus v3.9.2">
<html lang="zh-CN" dir="ltr" class="docs-wrapper plugin-docs docs-doc-page docs-doc-id-easybot/intro">
```

产物 `globalData` 中登记的包版本（构建期注入）：

| 包 | 版本 |
| --- | --- |
| @docusaurus/core / theme-classic / theme-mermaid / theme-search-algolia(未启用) | 3.9.2 |
| @docusaurus/plugin-content-docs / -blog / -pages | 3.9.2 |
| @docusaurus/plugin-google-gtag / -sitemap / -svgr / -ideal-image | 3.9.2 |
| react / react-dom | 18.3.1 |
| docusaurus-plugin-image-zoom（包名 `plugin-image-zoom`） | 1.2.0 |
| @easyops-cn/docusaurus-search-local | 0.52.1 |
| @docusaurus/theme-mermaid | 3.9.2 |

### 3.2 站点配置（从产物中还原）

Docusaurus 会把客户端配置打进 `main.7654e6aa.js` 的一个 chunk（对 `@generated/docusaurus.config` 的引用），因此可以近乎完整地还原 `docusaurus.config.ts`：

```js
{
  title: "易栈",
  tagline: "系列插件",
  favicon: "img/favicon.ico",
  url: "https://docs.inectar.cn",
  baseUrl: "/",
  organizationName: "facebook",     // 模板默认值未改
  projectName: "docusaurus",        // 模板默认值未改
  onBrokenLinks: "throw",
  markdown: { mermaid: true, format: "mdx", emoji: true },
  i18n: { defaultLocale: "zh-CN", locales: ["zh-CN"], path: "i18n" },
  plugins: [
    null,                                   // 疑为被禁用的插件占位
    "plugin-image-zoom",
    "./src/plugins/Docusaurus-plugin-umami", // 自研本地插件
    ["@docusaurus/plugin-ideal-image", { quality: 85, sizes: [480,960,1440,1920], disableInDev: true }]
  ],
  presets: [["classic", {
    docs: { sidebarPath: "./sidebars.ts" },
    gtag: { trackingID: "G-TG2F1ESCE5", anonymizeIP: true },
    theme: { customCss: "./src/css/custom.css" }
  }]],
  themes: [
    ["D:\\Codes\\Web\\ez-website\\node_modules\\@easyops-cn\\docusaurus-search-local\\dist\\server\\server\\index.js", { hashed: true }],
    "@docusaurus/theme-mermaid"
  ],
  themeConfig: {
    navbar: { /* 应用目录 / 文档列表 / 下载列表 / 赞助 / 加入QQ群 / 链接 */ },
    footer: { copyright: "<CustomFooter />" },
    prism: { additionalLanguages: ["bash","yaml","batch","java","gradle","toml","yaml","properties"] },
    imageZoom: { selector: ".markdown img", options: { background: "#00000080" } },
    mermaid: { theme: { light: "neutral", dark: "dark" } },
    colorMode: { defaultMode: "light", disableSwitch: false, respectPrefersColorScheme: false },
    docs: { sidebar: { hideable: false } },
    tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 }
  }
}
```

**配置层面的三个信号**：

1. `organizationName: "facebook"` / `projectName: "docusaurus"` 是官方模板默认值 —— 没配 GitHub 仓库，站点也**没有**「编辑此页」链接、没有 `editUrl`、页面无 `lastUpdated` → **文档不是从 GitHub 单仓直接发布**，更可能是本地/私有仓库构建后整目录上传。
2. `onBrokenLinks: "throw"` → 构建期对死链零容忍，说明构建流水线能通过，站点内部链接质量不错（但外链与运行时 API 不受其保护）。
3. theme 里出现 **Windows 绝对路径** `D:\Codes\Web\ez-website\node_modules\...`，说明**构建机是 Windows，项目目录 `D:\Codes\Web\ez-website`**，且配置里手写/生成了一条绝对路径依赖（本地 link 或 monorepo 解析残留）—— 这类路径本应在构建时被规范化，属于产物卫生问题。

### 3.3 插件清单与作用

| 插件 | 状态 | 作用 |
| --- | --- | --- |
| `@docusaurus/plugin-content-docs` | 启用（单实例） | 文档站核心，两套 sidebar |
| `@docusaurus/plugin-content-pages` | 启用 | 11 个自定义页（`/softs`、`/download/*`、`/pay`…） |
| `@docusaurus/plugin-content-blog` | 配置存在，**线上无产出** | 无 `/blog` 路由（被 soft-404 掩盖） |
| `@docusaurus/plugin-sitemap` | 启用 | 129 条 URL |
| `@docusaurus/plugin-google-gtag` | 启用 | GA4 |
| `@docusaurus/plugin-ideal-image` | 启用 | 响应式图片（480/960/1440/1920，quality 85） |
| `@docusaurus/plugin-svgr` | 启用（transitively） | SVG 当组件 |
| `@docusaurus/theme-mermaid` | 启用 | 文档内 Mermaid 图 |
| `docusaurus-plugin-image-zoom` 1.2.0 | 启用 | 文档图片点击放大（背景 50% 黑） |
| `@easyops-cn/docusaurus-search-local` 0.52.1 | 启用 | 离线搜索（替代 Algolia，后者命中数为 0） |
| `postcss-tailwindcss-loader`（本地，type: local） | 启用 | 把 Tailwind v4 接进 Docusaurus 的 PostCSS 管线 |
| `Docusaurus-plugin-umami`（本地，`src/plugins`） | 配了但**未生效** | 见 3.6 |

### 3.4 样式体系：Infima + Tailwind v4 双轨

- 构建产出的 CSS 只有一个大包：`/assets/css/styles.059ed3cb.css`，**186,580 B**（gzip 40,280 B）。
- 其中同时包含：
  - Infima 设计变量（`--ifm-*`）：Docusaurus 主题基座；
  - **Tailwind v4 特征**：`@layer base/components/properties/theme/utilities`、`--tw-*` 变量族、`--color-*-600`、`color-mix(in oklab, ...)`（v4 的 OKLab 混色）、`@property` 声明。
- 接入方式是自研本地插件 `postcss-tailwindcss-loader`（`type: local`），即：在 Docusaurus 的 PostCSS 配置里追加 Tailwind 的 PostCSS 插件，让 `@tailwindcss/postcss` 与 Infima 一起被 webpack 处理。
- 结论：**同一个产物里两套设计系统并存** —— 文档页走 Infima（`--ifm-*`），自研页面（`/softs`、`/download/*`）走 Tailwind 工具类。这也是 CSS 包偏大的原因之一（未做 PurgeCSS/内容扫描裁剪，或扫描范围覆盖了全部页面）。

### 3.5 自定义页面：Tailwind 重写的营销页

`/softs/` 是典型的「Docusaurus 壳 + Tailwind 内容」：

- `container mx-auto max-w-7xl`、`rounded-2xl`、`dark:` 前缀、`grid`/`gap-*` 等 Tailwind 工具类；
- 图标用 **lucide**（SVG 组件）；
- 自定义 keyframes：`float`、`ani-spin`、`text-pop-up`；
- 卡片式展示两个产品（EasyBot、EZOfflinePAPI）；
- **广告位**：顶部横幅「纯净水互联」游戏云 VPS（`idc.cjsyun.cn`，可关闭）+ 右下角固定广告卡；
- 页脚：`div.custom-footer`（`Copyright © 2024-2026 易栈` + 渝ICP备2025048496号）。

### 3.6 统计埋点：GA4 生效，Umami 未生效

- 生效：GA4 `gtag/js?id=G-TG2F1ESCE5`，网络面板可见 4 次 `google-analytics.com/g/collect`（204）。
- 未生效：配置里挂了 `./src/plugins/Docusaurus-plugin-umami`，且 `main.js` 里能搜到 `umami` 字符串，但**页面 `<head>` 里没有任何 umami script 标签**，HTML 中 umami 命中数 = 0 → 该插件要么实现不完整（未注入脚本），要么被构建裁剪。属于「装了但没跑」的死配置。

### 3.7 主题定制点

| 定制 | 实现方式 |
| --- | --- |
| 页脚 | **swizzle** 成自研组件 `<CustomFooter />`（config `footer.copyright` 直接塞 JSX 字符串），标准 `footer.links` 不渲染 |
| 导航「文档列表」 | `docSidebar` 类型项（`easybotSidebar`、`ezofflinepapiSidebar`），即下拉里直接列 sidebar 条目 |
| 侧边栏徽章 | **纯 CSS `::after`**，不依赖文档 frontmatter 渲染逻辑：`.sidebar-badge-vip::after{content:"Premium"}`（金色 `#f6ca27`）、`.sidebar-badge-wip::after{content:"画饼"}`，另有 `new`/`free`/`beta` |
| 暗色模式 | 保留切换按钮（`disableSwitch: false`），但**不跟随系统**（`respectPrefersColorScheme: false`），默认 light |
| 文档目录 | 只显示 h2–h3（`minHeadingLevel: 2, maxHeadingLevel: 3`） |

---

## 四、内容层与路由

### 4.1 文档实例

- **单一 docs 实例**（HTML class 为 `plugin-id-default docs-version-current`），无版本化（`docs-version-current` 只是单版本标记）、无 i18n 多语言（locales 仅 zh-CN）。
- 两套侧边栏：
  - `easybotSidebar` — **115 页**，顶层：介绍 / 更新日志 / 升级指南、快速开始（1.安装主程序 / 2.安装插件 / 3.安装机器人 / 4.可选配置）、功能文档、开发教程（插件 / 图片模板 / 服务器扩展）、下载；
  - `ezofflinepapiSidebar` — **3 页**（离线变量插件，体量远小于主线）。
- 文档页 JS 开销：`/docs/easybot/intro/` 触发 **33 个 chunk** 请求；HTML 47,289 B（gzip 12,652 B）。代码块最重的页面（SDK database）达 131 KB HTML、37 个代码块。

### 4.2 页面清单（自定义页 11 个）

| 路由 | 说明 |
| --- | --- |
| `/` | 首页（Docusaurus 首页，15,600 B） |
| `/softs/` | 应用目录（自研 React + Tailwind，含广告） |
| `/pay` / `/join-qq-group/` | 赞助 / 加群（自研页） |
| `/search/` | 本地搜索页（search-local 主题提供） |
| `/services/install-help` | 安装协助服务页 |
| `/download/easybot` | 主程序下载（稳定版/开发版 Tab） |
| `/download/easybot_plugin` | 服务器插件下载 |
| `/download/extensions` | 扩展下载 |
| `/download/ezofflinepapi` | 离线变量插件下载 |
| `/download/plugin` | 插件（另一入口） |

自定义页的 HTML class 为 `plugin-pages`，与文档页（`plugin-docs`）区分明显。

### 4.3 sitemap 与 robots

- `/sitemap.xml`：**129** 个 `<loc>`，`changefreq=weekly`、`priority=0.5`，**无 `lastmod`**（Docusaurus 默认行为；说明文档没有配 `lastUpdated`，也就没有 git 时间信息可用）。
- `/robots.txt`：`User-agent: *` + `Disallow:`（空）→ 全站允许抓取，未指向 sitemap（可优化项）。

### 4.4 路由行为（重要发现）

| 请求 | 结果 |
| --- | --- |
| `/docs/easybot/intro`（无尾斜杠） | **301** → `/docs/easybot/intro/`（配置为 `trailingSlash: true` 的表现） |
| `/download/easybot` | 301 → 带斜杠 |
| `/nonexistent-xyz`、`/docs/easybot/nonexistent/`、`/blog/`、`/blog/archive`、`/assets/js/main.7654e6aa.js.map` | **全部 200，且与首页字节完全一致**（md5 `4fcf442f64e90271dd7d74375f59e2c8`，15,600 B） |
| `/404.html` | 存在（plugin-native，「找不到页面」），但线上几乎不会被触发 |

→ 这是 **nginx `try_files $uri $uri/ /index.html` 兜底**的典型后果：SPA 式 fallback 被套在纯 SSG 站上，产生 **soft-404**（对 SEO 与监控都不友好：爬虫拿到 200 + 首页内容，Uptime 监控也永远绿）。缺失的 sourcemap 同样返回首页 HTML 而不是 404，会让调试工具静默失败。

---

## 五、搜索实现

- 组件：`@easyops-cn/docusaurus-search-local` **0.52.1**，配置 `{ hashed: true }`（索引文件名带哈希做缓存失效）。
- 索引：`https://docs.inectar.cn/search-index.json` → **200，1,542,332 B**，结构为 lunr 序列化格式：

```json
[{"documents":[{"i":1,"t":"更新日志","u":"/docs/easybot/changelog","b":[]},
               {"i":136,"t":"介绍","u":"/docs/easybot/dev/image_template/","b":["开发教程","图片模板开发教程"]},
               ...]}]
```

  `i`=文档 id、`t`=标题、`u`=URL、`b`=面包屑。中文分词依赖该插件内置的 lunr 中文处理（无外部分词服务）。
- 交互：导航栏 inline 搜索框（`navbar__search-input`，快捷键 ctrl+K）+ 独立页 `/search/`（`searchQueryInput_CFBF`）。实测输入 `papi` 命中「扩展功能」「功能文档 › 命令列表」等结果，命中词以 `<mark>` 高亮，结果项类名 `searchResultItemPath_uIbk`。
- 优缺点：完全离线、无第三方依赖、隐私友好、零费用；代价是 **1.5 MB 索引**（首次搜索需下载，gzip 后约数百 KB），且索引随文档规模线性增长 —— 目前 118 页已到 1.5 MB，继续增长建议考虑分片或换 Algolia DocSearch。

---

## 六、下载分发架构（重点）

这是整个站点最「工程化」的部分：**文档站不托管二进制**，只做 UI 与清单解析。

### 6.1 拓扑

```
 /download/easybot  (Docusaurus 自定义页)
        │  fetch(latest.json)
        ▼
 files.inectar.cn  (OpenList v4.2.2)
   · /p/easybot/stable/latest.json   ← 稳定版清单
   · /p/easybot/dev/latest.json      ← 开发版清单
   · /d/easybot/stable/2.0.1/win-x64/easybot-stable-win-x64-2.0.1.zip  ← 直链
        │  <a href> 下载
        ▼
   用户
```

### 6.2 清单格式

`/p/easybot/stable/latest.json`：

```json
{
  "version": "2.0.1",
  "downloads": {
    "win-x64":   { "url": "https://files.inectar.cn/d/easybot/stable/2.0.1/win-x64/easybot-stable-win-x64-2.0.1.zip",
                   "hash": "https://files.inectar.cn/d/easybot/stable/2.0.1/win-x64/easybot-stable-win-x64-2.0.1.zip.md5" },
    "linux-x64": { "url": "...", "hash": "..." }
  }
}
```

`/p/easybot/dev/latest.json` → `2.2.0-dev.2`（同样的 `win-x64`/`linux-x64` 结构）。
目录下另有历史版本 `1.5.0-preview.0`、`latest.json`（598 B）。

要点：
- **按平台分卷**（win-x64 / linux-x64），每卷带 **.zip.md5 校验文件**（hash 字段指向 md5 文件而非内联值，页面需二次请求）；
- 稳定版与开发版**两套独立清单**，页面用 Tab 切换 → 发布新版本只需覆盖对应 `latest.json` + 上传目录，文档站**无需重新构建**（除非文案变更）。这是「文档与二进制解耦」的实用做法。
- 候选改进：把 md5 内联进 JSON（少一次请求）、提供 SHA-256、增加 `releaseDate`/`changelog` 字段。

### 6.3 文件站：OpenList v4.2.2

证据（`files.inectar.cn` 首页与 API 探测）：

- 版本：**OpenList v4.2.2**，Commit `b28208b`，前端 v4.2.2，构建时间 **2026-05-25**；站点标题「EasyBot 下载站」，公告提及数据恢复与用户群。
- API：`POST /api/fs/list`、`/api/fs/get`（CORS 预检 **204**，说明已配置跨域，供文档站前端直接 fetch）；`/p/<path>` 为文件浏览/直链前缀，`/d/<path>` 为下载直链。
- OpenList 是 AList 的社区分支，说明作者选择了**自建网盘式文件托管**而非对象存储（OSS/COS）—— 成本低、可挂多存储，但**没有 CDN 加速**，大文件下载速度取决于 VPS 带宽。

---

## 七、托管与网络层

| 项 | 观测值 |
| --- | --- |
| Server | `openresty`（nginx 衍生），HTTP/1.1 语义，ALPN 协商到 **h2** |
| 压缩 | `gzip` 开启，**`br` 不支持**（未开 Brotli，静态 JS/CSS 可再省 15–20%） |
| 缓存 | 静态资源只有 `ETag` + `Last-Modified`，**没有 `Cache-Control`/`Expires`** → 浏览器靠启发式缓存，回访性能不稳定 |
| 安全头 | `Strict-Transport-Security: max-age=31536000`；无 CSP、无 X-Frame-Options、无 X-Content-Type-Options |
| 构建时间 | 所有 HTML/JS/CSS 的 `Last-Modified` 统一为 `Fri, 13 Nov 2026 16:02:46/47 GMT`（= 北京时间 2026-11-14 00:02）→ **整站一次性上传**，非增量部署 |
| 证书 | ZeroSSL ECC DV（`ZeroSSL ECC DV SSL CA 2`），CN=`docs.inectar.cn`，2026-10-05 → 2027-01-03（**90 天 ACME**，未用 Let's Encrypt） |
| DNS | `inectar.cn` NS = `vip1.alidns.com` / `vip2.alidns.com`（阿里云 DNS） |
| IP / ASN | `114.66.24.153`，APNIC RDAP：`114.66.0.0–114.66.31.255`，netname **YLWL**，北京云林网络科技（**AS136188**） |
| 地理位置 | ipinfo 标 Ningbo/Zhejiang，ipwho 标 Beijing —— 地理库不一致，以 APNIC 注册信息（北京云林）为准 |
| CDN / WAF | **无**：无 `cf-ray`、`x-vercel-*`、`x-nf-*` 等特征头，无 WAF 拦截页 |
| 备案 | 渝ICP备2025048496号（页脚链接工信部） |
| 其他子域 | `files.inectar.cn`（OpenList）、`idc.cjsyun.cn`（赞助商，站外） |

**判断**：自购国内 VPS（云林网络，属中小 IDC/云厂商）跑 OpenResty，前面没有 CDN。优点是可控、成本低、备案合规；缺点是**无边缘缓存**、无 Brotli、无安全响应头，且单机故障即全站不可用。

---

## 八、数据流时序

### 8.1 文档页首次访问

```
GET /docs/easybot/intro/           → HTML 47 KB（SSG 预渲染，含正文）
GET styles.*.css                   → 186 KB (gzip 40 KB)
GET runtime~main.js                → 11 KB   （chunk 映射表）
GET main.js                        → 643 KB (gzip 225 KB)
GET <33 个路由/主题 chunk>          → 文档内容、代码高亮、Mermaid 等按需
GET gtag/js + /g/collect           → GA4 打点
```
水合阶段报 React #418/#423（见第九章）。

### 8.2 下载页

```
GET /download/easybot/  → HTML（SSG 外壳）
JS 挂载后 fetch files.inectar.cn/p/easybot/{stable|dev}/latest.json
   → 渲染版本号 + 平台按钮（win-x64 / linux-x64）
点击 → GET files.inectar.cn/d/.../easybot-stable-win-x64-2.0.1.zip
     → （可选）GET ....zip.md5 做校验
```
注意：清单是**运行时拉取**，因此下载页在 `files.inectar.cn` 不可用时表现为「按钮不出现/一直 loading」，与文档站可用性解耦但也形成了隐性依赖。

---

## 九、问题与风险清单

| # | 问题 | 证据 | 影响 | 建议 |
| --- | --- | --- | --- | --- |
| 1 | **soft-404**：任意不存在路径 200 + 首页 | `/nonexistent-xyz`、`/blog/`、`*.js.map` 均 200 且 md5 与首页相同 | SEO 收录垃圾页；监控误判健康；调试 sourcemap 静默失败 | nginx 改为 `try_files $uri $uri/ $uri.html =404`，或对 `/assets/` 直接 `try_files $uri =404` |
| 2 | **全站 React 水合错误** #418/#423 | 控制台 `onRecoverableError: Minified React error #418` / `#423`（`/search/` 与文档页均有） | 首屏 DOM 被客户端重渲染，CLS/性能受损，服务端渲染白费 | 定位 SSR/CSR 不一致源（常见：`Date.now()`、`window` 判断、随机 id、广告组件条件渲染） |
| 3 | **构建机路径泄漏** | 配置里 `D:\Codes\Web\ez-website\node_modules\...` | 暴露内部目录结构；跨机构建易失败 | 用包名 `@easyops-cn/docusaurus-search-local` 引用，勿写绝对路径 |
| 4 | 静态资源无 `Cache-Control` | 响应头只有 ETag/Last-Modified | 回访重复校验，首屏变慢 | 哈希文件名资源设 `max-age=31536000, immutable`；HTML 设 `no-cache` |
| 5 | 未开 Brotli | `Accept-Encoding: br` 返回 identity | JS/CSS 多传 15–20% | OpenResty 开 `brotli` 模块 |
| 6 | 搜索索引 1.5 MB 单体 | `/search-index.json` 1,542,332 B | 首搜延迟、流量成本 | 分片索引 / 文档量再涨换 Algolia |
| 7 | Umami 插件空转 | 配置有插件，HTML 无脚本 | 死代码、误导维护者 | 删插件或补全实现 |
| 8 | GA4 与备案/隐私 | 无 cookie 同意提示 | 合规风险（境内站点同样受个保法约束） | 加同意横幅或改用无 cookie 统计（Umami 本可胜任） |
| 9 | `organizationName/projectName` 仍为模板值 | `facebook`/`docusaurus` | 若启用 editUrl 会指向错误仓库 | 修正配置 |
| 10 | 无 CSP / X-Content-Type-Options | 响应头缺失 | XSS 与 MIME 嗅探风险 | 增加基础安全头 |
| 11 | 下载依赖外部文件站 | 下载页运行时 fetch `files.inectar.cn` | 文件站故障 → 下载页空转 | 加超时/降级提示与静态兜底链接 |
| 12 | md5 而非 sha256 | 清单 `hash` 指向 `.zip.md5` | 校验强度弱 | 切 SHA-256，内联到 JSON |

---

## 十、如果要复刻这套站（实施指南）

1. **脚手架**：`npx create-docusaurus@latest`，选 TypeScript；升级到 3.9.x。
2. **接 Tailwind v4**：写本地插件 `postcss-tailwindcss-loader`，在 `configurePostCss` 里 `plugins.push(require("@tailwindcss/postcss"))`；`custom.css` 里 `@import "tailwindcss"` 并处理与 Infima 的 layer 顺序（Tailwind 的 `@layer utilities` 要能覆盖 `--ifm-*` 组件样式）。
3. **搜索**：装 `@easyops-cn/docusaurus-search-local`，`hashed: true`、`language: ["zh","en"]`；注意它**不能**与 Algolia 同时启用。
4. **自定义页**：`src/pages/*.tsx` 直接写 Tailwind；Docusaurus 会把 `plugin-pages` class 加在 `<html>` 上，可用于隔离两种样式。
5. **页脚 swizzle**：`docusaurus swizzle @docusaurus/theme-classic Footer --wrap`，或直接在 `footer.copyright` 里塞组件（本文站点用的是后者）。
6. **徽章**：纯 CSS `.sidebar-badge-vip::after`，比改 sidebar item 渲染便宜。
7. **下载页**：静态页 + 运行时 `fetch(latest.json)`；清单与二进制放 OpenList/对象存储，文档站构建与发版解耦。
8. **部署**：`pnpm build` 产物整目录 rsync/上传到 VPS 静态目录；nginx：

```nginx
location / {
    try_files $uri $uri/ $uri.html =404;   # 关键：不要 fallback 到 /index.html
}
location /assets/ {
    try_files $uri =404;
    add_header Cache-Control "public, max-age=31536000, immutable";
}
location = /index.html { add_header Cache-Control "no-cache"; }
```

9. **合规**：ICP 备案 + 页脚链接；分析工具加同意机制。

---

## 十一、附录

### A. 取证命令（可复现）

```bash
# 框架指纹
curl -s https://docs.inectar.cn/docs/easybot/intro/ | grep -oE 'Docusaurus v[0-9.]+|<html[^>]*class="[^"]*"'
# 服务器/缓存/压缩
curl -sSI https://docs.inectar.cn/ | grep -iE 'server|cache|etag|last-modified|strict'
# 搜索索引
curl -s -o /dev/null -w '%{http_code} %{size_download}\n' https://docs.inectar.cn/search-index.json
# soft-404 判定
curl -s https://docs.inectar.cn/nonexistent-xyz | md5sum    # 与首页一致即 fallback
curl -s https://docs.inectar.cn/            | md5sum
# 证书
echo | openssl s_client -connect docs.inectar.cn:443 -servername docs.inectar.cn 2>/dev/null | openssl x509 -noout -issuer -dates -ext subjectAltName
# DNS / IP / ASN
curl -s 'https://dns.alidns.com/resolve?name=docs.inectar.cn&type=A'
curl -s https://ipinfo.io/114.66.24.153/json
curl -s https://rdap.apnic.net/ip/114.66.24.153
# 下载清单
curl -s https://files.inectar.cn/p/easybot/stable/latest.json
curl -s https://files.inectar.cn/p/easybot/dev/latest.json
# OpenList 版本
curl -s https://files.inectar.cn/ | grep -oE 'v[0-9]+\.[0-9]+\.[0-9]+'
```

### B. 原始素材清单（`.tmp/site/`）

| 文件 | 内容 |
| --- | --- |
| `intro.html` | 文档页完整 HTML（含 globalData 片段，47,289 B） |
| `main.js` / `runtime.js` | 主包 642,917 B / chunk 映射 11,271 B |
| `styles.css` | Infima + Tailwind 产物，186,580 B |
| `search.html` / `search-index.json` | 搜索页 / lunr 索引，1,542,332 B |
| `softs.html` / `download.html` / `dl.html` | 应用目录页、下载页（两种状态快照） |
| `p.html` | 侧边栏完整渲染快照（37,951 B） |
| `win.html` | 下载页切到 win-x64 后的清单渲染（48,256 B） |
| `files_root.html` / `files_root.h` / `ol.json` | OpenList 首页、响应头、版本/公告 API 返回 |
| `b.html` / `h.html` / `t.html` | soft-404 对照：不存在路径、首页、`/blog/ ` |
| `dev.html` | 开发版清单响应片段 |
| `1a4e3797...js` / `138e0e15...js` | 搜索页按需加载的分包（用于排查索引加载方式） |
| `sitemap.xml` / `robots.txt` | 129 条 URL / 抓取规则 |

### C. 未证实 / 待确认

- OpenResty 前面是否有面板（宝塔/1Panel 等）：无公开指纹，仅凭响应头无法判定。
- `plugin-content-blog` 是否真的启用了内容（线上 `/blog` 被 soft-404 掩盖，无法区分「没启用」与「启用了但被兜底」）。
- React 水合错误的具体触发组件：已确认存在于 `/search/` 与文档页，未定位到源码（需 sourcemap，线上未提供）。

---

*报告结束。所有数值均来自 2026-11-15 的实测，站点若重新构建可能变化（尤其哈希文件名与 `Last-Modified`）。*
