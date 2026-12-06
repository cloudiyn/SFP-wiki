---
title: 本地预览整站
sidebar_label: 本地预览整站
description: 安装 Node.js，在本地运行 Docusaurus 开发服务器并验证构建
---

# 本地预览整站

网页和 GitHub Desktop 只能看单篇 Markdown 的预览。要确认侧边栏、搜索、暗色模式、链接跳转是否正常，最好在本地把整站跑起来。

改纯文字可以不装；改配置、加页面、调样式时建议装。

## 一、安装环境

需要两样东西：

1. **Node.js 22 LTS**：[nodejs.org](https://nodejs.org/) 下载 LTS 版，一路下一步
2. **Git**：[git-scm.com](https://git-scm.com/) 下载 Windows 版，默认选项即可

装完打开终端（Windows 搜索「PowerShell」或「终端」），确认版本：

```bash
node -v
npm -v
```

Node 应显示 `v22.x` 或更高；`npm` 显示 `10.x` 左右。

## 二、克隆你的 Fork

```bash
git clone https://github.com/你的用户名/SFP-wiki.git
cd SFP-wiki
```

如果还没 Fork，先到仓库页面点 **Fork**。

## 三、安装依赖

```bash
npm install
```

国内网络慢的话，先切镜像：

```bash
npm config set registry https://registry.npmmirror.com
npm install
```

第一次安装会下载几百 MB，耐心等几分钟。

## 四、启动开发服务器

```bash
npm start
```

看到 `Docusaurus website is running at: http://localhost:3000/` 后，浏览器打开这个地址。

- 改 `docs/` 下的 Markdown，页面会自动刷新
- 改 `docusaurus.config.ts`、侧边栏，通常也会热更新；不生效就重启
- 按 `Ctrl + C` 停止

端口被占用时换一个：

```bash
npm start -- --port 3001
```

:::note 搜索在开发模式下不可用
本地搜索的索引只在 `npm run build` 后生成。`npm start` 下点搜索会提示 "The search index is only available when you run docusaurus build!"，这是正常的。
:::

## 五、验证构建

提交 PR 前建议跑一次生产构建：

```bash
npm run build
```

成功时会输出：

```text
[SUCCESS] Generated static files in "build".
```

构建约 3–4 分钟。构建产物在 `build/`，已在 `.gitignore` 里，不要提交。

想在本地预览构建结果：

```bash
npm run serve -- --port 3100 --no-open
```

然后打开 `http://localhost:3100`。

## 六、提交改动

```bash
git checkout -b docs/fix-login-typo
git add docs/guide/play/login.md
git commit -m "docs: 修正登录页错别字"
git push -u origin docs/fix-login-typo
```

推送后到 GitHub 页面创建 Pull Request。

:::warning 不要提交这些
`node_modules/`、`build/`、`.docusaurus/` 都是生成物，仓库的 `.gitignore` 已经忽略。不要用 `git add -f` 强行加进去。
:::

## 七、常见错误

| 报错 | 原因 | 处理 |
| --- | --- | --- |
| `node: command not found` | Node 没装或没进 PATH | 重装 Node，重开终端 |
| `npm install` 卡住 / 超时 | 网络问题 | 切 npmmirror 镜像，或重试 |
| `Error: listen EADDRINUSE` | 3000 端口被占用 | `npm start -- --port 3001` |
| `Can't render static file` | 配置或依赖版本不一致 | 删 `node_modules` 和 `package-lock.json` 后重装，或贴完整报错问维护者 |
| 构建很慢 | 首次编译正常 | 第二次有缓存会快很多 |
