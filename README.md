# 星落平原 Wiki

「星落平原」Minecraft 服务器的游玩文档站：基于 **Docusaurus 3.10.2**，左侧边栏 + 右侧目录 + 本地搜索 + 暗色模式，首页用 Tailwind 自定义。内容复刻自服主的原始文档（docs.starfallplain.cn）。

## 技术栈

| 组件 | 版本 | 说明 |
| --- | --- | --- |
| Docusaurus | 3.10.2 | 站点框架 |
| React | 18.3.1 | 由 preset-classic 固定 |
| Tailwind CSS | 4.3.5 | 自定义页面样式（v4，PostCSS 插件方式接入） |
| @easyops-cn/docusaurus-search-local | 0.55.3 | 本地搜索，构建时生成索引 |
| @docusaurus/theme-mermaid | 3.10.2 | 文档内流程图 |
| docusaurus-plugin-image-zoom | 3.0.1 | 图片点击放大 |
| webpack | 5.101.3（overrides 锁定） | 见下方「已知坑」 |

## 常用命令

```bash
npm start        # 开发服务器（默认 3000 端口）
npm run build    # 生产构建，输出到 build/
npm run serve    # 预览 build/ 产物
npm run typecheck
```

## 本地调试

```bash
npm start                      # 开发服务器（默认 3000），改文件自动重编译 + 浏览器刷新
npm start -- --port 3101 --no-open
npm start -- --poll 1000       # 文件监听不生效时（虚拟机 / 网络盘 / WSL）改用轮询
npm run clear && npm start     # 删掉 .docusaurus 缓存重来
```

改动 `docs/*.md` 或 `src/**` 后，终端会多一行 `Compiled successfully`（实测 0.5–1 秒），页面自动刷新；刷新不生效就手动 F5。

**构建期报错**（SSG 阶段 React 抛错时，堆栈会被压缩成 `Can't render static file for pathname ...` 这种没用的东西）：

```bash
npm run build -- --dev            # 保留完整 React 错误信息，最容易定位
npm run build -- --no-minify      # 不压缩 JS，堆栈行号可读
npm run build -- --bundle-analyzer  # 打开包体积分析页
```

**断点调试**

- 前端：浏览器 DevTools + React DevTools，开发模式有 source map，可直接断在 `src/pages/index.tsx`。
- Node 侧（`docusaurus.config.ts`、`plugins/`、SSG 渲染）：
  `node --inspect-brk ./node_modules/@docusaurus/core/bin/docusaurus.mjs start --no-open`，再打开 `edge://inspect` 或 `chrome://inspect` attach 上去。
- 类型：`npm run typecheck`。

**两个容易误判的现象**

1. `npm start` 下用 `curl` 抓页面抓不到正文——开发服务器只返回客户端渲染的壳，正文由浏览器 JS 渲染；要看真实 HTML 得 `npm run build` 后看 `build/`。
2. 搜索框在 `npm start` 下提示 *The search index is only available when you run docusaurus build!*，属正常，搜索索引只在构建时生成。

## 目录结构

```text
.
├─ docs/                       # 文档正文（Markdown/MDX）
│  ├─ intro.md                 # 介绍
│  ├─ rules.md                 # 玩家游玩守则（必读）
│  ├─ play/                    # 登录方式、进服地址
│  ├─ features/                # 本服特色、玩家决策制度、举报制度
│  ├─ plugins/                 # 插件文档：SFP-main（玩家手册 / 腐竹手册）、SFP-login
│  └─ mod/                     # Mod 镜像文档（协作者维护，autogenerate）
├─ src/
│  ├─ css/custom.css           # 主题变量 + Tailwind 引入
│  └─ pages/                   # index.tsx / about.md
├─ static/img/                 # logo.svg、favicon.svg
├─ plugins/postcss-tailwindcss-loader/   # 把 Tailwind 接进 Docusaurus 的 PostCSS 管线
├─ docusaurus.config.ts
├─ sidebars.ts
└─ package.json
```

## 仓库里还有一份协作者搭的脚手架

仓库最初由协作者用 `create-docusaurus` 起了个雏形（提交「基础结构构建」「更改结构」），合并时全部保留，只是不上线：

| 保留的东西 | 位置 | 为什么不上线 |
| --- | --- | --- |
| 示例文档 | `docs/intro.mdx`、`docs/tutorial-basics/`、`docs/tutorial-extras/` | 与本站 `docs/intro.md` 撞同一个文档 id，且是模板内容；已在 `docusaurus.config.ts` 的 `docs.exclude` 里排除 |
| 原始首页 | `src/pages/_scaffold/{index.js,index.module.css,markdown-page.mdx}` | 会和 `src/pages/index.tsx` 抢 `/` 路由；`_` 开头的目录 Docusaurus 不参与构建 |
| 原始配置 | `docusaurus.config.js`、`sidebars.js` | Docusaurus 优先读 `.ts`，这两个不会被加载，留作参考 |
| 博客示例 | `blog/` | 配置里 `blog: false` |
| IDEA 设置 | `.idea/` | 协作者的编辑器配置，原样保留 |

想恢复模板文档：删掉 `docs.exclude` 里的对应项，并在 `sidebars.ts` 里手动加入即可（注意先给 `docs/intro.mdx` 换个文件名或 id）。

## 插件文档（docs/plugins）

SFP-main 与 SFP-login 的 wiki 都在 `docs/plugins/`，侧边栏里归到「插件文档」这一栏：

```text
docs/plugins/
├─ index.md                    # 插件文档总览（/docs/plugins）
├─ sfp-main/                   # Paper 整合插件
│  ├─ index.md                 # 总览、功能地图、两种工作模式
│  ├─ player/                  # 玩家手册：菜单 / 传送 / 清扫与连锁 / 常见问题
│  └─ admin/                   # 腐竹手册：安装 / 配置 / 权限 / 假人 / 处罚 / 数据
└─ sfp-login/                  # Velocity 登录认证插件（HyperZoneLogin fork）
   ├─ index.md                 # 总览、架构、模块表
   ├─ player.md                # 玩家指南：注册登录、邮箱找回、TOTP
   └─ admin/                   # 腐竹手册：安装 / 配置 / 命令 / 排错
```

内容取自两个仓库的源码与配置默认值（克隆在 `.tmp/repos/`，不提交）：SFP-main 的 `features.md`、`玩家说明.md`、`src/main/resources/*.yml`；SFP-login 的各个 `*Config.kt` 与模块 README。改插件版本后记得同步版本号与默认值。

## 改内容的地方

- **加文档**：在 `docs/` 下新建 `.md`，然后在 `sidebars.ts` 里把 id 加进 `mainSidebar`。
- **改导航/页脚/站点名**：`docusaurus.config.ts` 的 `title`、`tagline`、`url`、`themeConfig.navbar`、`themeConfig.footer`。
- **改服务器地址/种子等事实信息**：`docs/play/join.md`、`docs/features/index.md`，首页 `src/pages/index.tsx` 里也有一份进服地址，记得同步。
- **改配色**：`src/css/custom.css` 顶部的 `--ifm-color-primary` 系列变量。
- **改首页**：`src/pages/index.tsx`（纯 Tailwind 写法）。

## 已知坑（都已在工程里处理）

1. **webpack 5.112 与 webpackbar 6 冲突**
   新版 webpack 增加了 `compiler.hooks.validate`，webpackbar 继承 `ProgressPlugin` 后会拿自己的选项去过 schema，构建直接报
   `Invalid options object. Progress Plugin ... unknown property 'name'`。
   处理：`package.json` 里 `overrides.webpack = 5.101.3`。

2. **Docusaurus 各包版本必须一致**
   只装 `theme-mermaid` 会通过 peer 依赖拉进 **最新** 的 `theme-classic`/`theme-common`，导致 React Context 分裂，SSG 阶段报
   `Hook useColorMode is called outside the <ColorModeProvider>`。
   处理：所有 `@docusaurus/*` 锁同一版本（当前 3.10.2）。

3. **`future: {v4: true}` 需要 `@docusaurus/faster`**
   3.10 里该开关会切到 Rspack 编译器，本项目没用，所以去掉了。

4. **Tailwind 的 utilities 不能放进 `@layer`**
   Infima 的 `a`/`h1` 等规则在开发模式下是未分层的，放进 layer 的 utilities 永远输给它（首页标题会变小、按钮文字消失）。
   处理：`@import "tailwindcss/utilities.css";` 不加 layer，只把 theme 放进层里。

6. **MDX 里 `<...>` 一律当 JSX 解析**
   `<https://github.com/foo/bar/>` 这种自动链接会报 `Unexpected character `/` (U+002F) before local name`；正文里直接写 `<节点>` 会报 `Expected a closing tag for `<节点>``。
   处理：链接写成 `[文本](url)`，尖括号文字放进反引号或写成 `&lt;节点&gt;`。

5. **搜索索引只在 `build` 后可用**
   `npm start` 下点搜索会提示 *The search index is only available when you run docusaurus build*，属正常现象。
