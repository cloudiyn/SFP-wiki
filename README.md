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

## 目录结构

```text
.
├─ docs/                       # 文档正文（Markdown/MDX）
│  ├─ intro.md                 # 介绍
│  ├─ rules.md                 # 玩家游玩守则（必读）
│  ├─ play/                    # 登录方式、进服地址
│  └─ features/                # 本服特色、玩家决策制度、举报制度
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

5. **搜索索引只在 `build` 后可用**
   `npm start` 下点搜索会提示 *The search index is only available when you run docusaurus build*，属正常现象。
