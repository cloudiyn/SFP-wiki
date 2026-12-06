---
title: 用网页编辑
sidebar_label: 用网页编辑
description: 不装软件，在 GitHub 网页上完整走一遍改文档、开分支、提 PR 的流程
---

# 用网页编辑

网页编辑适合「改几处文字」：错别字、语病、过期命令、补一句提醒。不用装 Git，不用碰命令行。

如果你只是第一次试手，先看更短的[5 分钟改第一篇](/practical/github/start)；这篇把每一步和可能遇到的提示讲全。

## 一、Fork 仓库

1. 打开 [github.com/cloudiyn/SFP-wiki](https://github.com/cloudiyn/SFP-wiki)
2. 点右上角的 **Fork**
3. Owner 选你自己的账号，仓库名保持 `SFP-wiki`
4. 点 **Create fork**

完成后地址会变成 `https://github.com/你的用户名/SFP-wiki`。之后你就在这个副本里工作。

:::note 为什么不能直接改原仓库
原仓库只有维护者有写权限。Fork 出来的副本归你，随便改；改好后用 Pull Request 把改动「请求合并」回原仓库。
:::

## 二、找到要改的文件

Wiki 的内容都在 `docs/` 下，按板块分目录：

| 目录 | 线上地址 | 内容 |
| --- | --- | --- |
| `docs/guide/` | `/guide` | 游玩文档：守则、登录、进服、本服特色 |
| `docs/plugins/` | `/plugins` | 插件文档：SFP-main、SFP-login |
| `docs/practical/` | `/practical` | 实用文档：贡献指南、NeoForge 镜像 |

点目录、再点文件名就能打开。文件名和网址基本对应，例如 `docs/guide/rules.md` 对应 `/guide/rules`。

## 三、编辑

1. 文件页右上角点铅笔 **Edit this file**
2. 直接在文本框里改
3. 点 **Preview** 标签可以看渲染效果，再点 **Edit** 回到编辑

写作格式（front matter、标题、表格、提示框、图片）见[写作约定](/practical/github/markdown)。

:::warning 不要动无关内容
网页编辑器没有「只提交选中的行」这种功能，保存时会把整个文件算作一次修改。所以不要顺手格式化整篇、不要改无关段落，否则评审时很难看清你改了什么。
:::

## 四、提交到一个新分支

拉到页面底部，**Commit changes**：

- 说明（第一行）：`docs: 修正登录页的错别字`
- 说明（第二行，可选）：补充为什么改
- 选 **Create a new branch for this commit and start a pull request**
- 分支名保持默认，或自己起一个，例如 `docs/fix-login-typo`
- 点 **Propose changes**

:::tip 直接提交到 main 会怎样
在你的 Fork 里可以提交到 main，但这样 PR 的分支就是 main，后续再改别的内容会混在一起。养成「一次改动一个分支」的习惯，评审和回滚都简单。
:::

## 五、发起 Pull Request

跳转到 **Comparing changes** 后检查三件事：

1. **base repository** 是 `cloudiyn/SFP-wiki`，base 分支 `main`
2. **head repository** 是你的副本，compare 分支是你刚建的分支
3. **Files changed** 里只有你改的内容

然后填写：

- 标题：一句话说明，例如 `修正登录页的错别字`
- 描述：改了什么、为什么改；涉及页面就给个链接
- 点 **Create pull request**

## 六、继续修改同一个 PR

评审让你改，不用重新 Fork、也不用关掉 PR：

1. 回到你的副本仓库
2. 在 **Pull requests** 里找到这个 PR，点 **Files changed**
3. 找到文件，点铅笔继续编辑
4. 提交时选择 **Commit directly to the `你的分支` branch**

新提交会自动追加到 PR 里。

## 七、合并之后

- 维护者点 Merge 后，你的提交进入 `main`，网站会自动重新构建
- 可以在原仓库的 Commits 里看到你的名字
- 你的 Fork 会显示 `This branch is X commits behind`，点 **Sync fork → Update branch** 同步即可

## 网页编辑做不到的事

| 需求 | 限制 | 替代方案 |
| --- | --- | --- |
| 一次改十几个文件 | 每改一个文件都要单独 commit，很累 | 用 [GitHub Desktop](/practical/github/desktop) |
| 上传大图 | 网页单文件一般限制 25 MB，仓库不建议存大图 | 压缩到 WebP/JPG，或先本地处理 |
| 本地预览整站 | 网页只能预览单篇 Markdown | [本地预览](/practical/github/local) |
| 调整侧边栏、配置 | 可以改，但改错会影响整站 | 先在本地 `npm run build` 验证 |
