---
title: 5 分钟改第一篇
sidebar_label: 5 分钟改第一篇
description: 用网页版 GitHub 改一处错别字并提交第一个 Pull Request
---

# 5 分钟改第一篇

这是最短的一条路：不装任何软件，只在网页上改一处文字，走完 Fork → 修改 → Pull Request 的全流程。

## 开始之前

- 有一个 GitHub 账号。没有的话先看[注册与设置账号](/practical/github/account)，大约 3 分钟。
- 知道要改哪里：比如某句话有错别字，或者某个命令写错了。

:::note 仓库必须是公开的
外部贡献者只能给 **Public** 仓库提 PR。如果你打开仓库地址看到 404，或者提示没有权限，说明仓库还是 Private，需要维护者先改成 Public，或者把你加为 Collaborator。
:::

## 第 1 步：打开仓库

在浏览器访问：

```text
https://github.com/cloudiyn/SFP-wiki
```

仓库里的文档都在 `docs/` 目录下。点进目录，再点要改的文件，例如 `docs/guide/rules.md`。

## 第 2 步：进入编辑模式

文件页面右上角有一排按钮，点铅笔图标的 **Edit this file**（编辑此文件）。

第一次编辑别人的仓库时，GitHub 会提示你没有权限，并自动帮你 Fork 一份。点 **Fork this repository** 继续。Fork 就是「复制一份到我自己的账号下」，之后所有修改都发生在你的副本里。

## 第 3 步：改文字

编辑器里就是 Markdown 原文。找到要改的句子，直接改。上方的 **Preview** 可以切换预览，看看渲染后的效果。

几个注意点：

- 只改你要改的那一处，不要顺手重排整篇
- 不要动文首两行 `---` 之间的 front matter，除非你明确知道要改什么
- 命令、文件名保留在反引号里，例如 `/menu`

## 第 4 步：提交（Commit）

改完拉到页面底部，找到 **Commit changes** 区域：

1. 上方两个输入框：第一行写一句话说明，例如 `docs: 修正守则里的错别字`；第二行可留空
2. 选择 **Create a new branch for this commit and start a pull request**
3. 分支名会自动生成，保持默认即可
4. 点 **Propose changes**

这一步会在你的副本里新建一个分支并保存修改，不会直接影响线上。

## 第 5 步：发起 Pull Request

页面会跳到 **Comparing changes**。确认：

- base repository 是 `cloudiyn/SFP-wiki`，base 分支是 `main`
- head repository 是你自己的副本，compare 分支是你刚建的分支
- 下面的文件差异里只有你想改的那几行

然后：

1. 标题写清楚，例如 `修正玩家守则里的错别字`
2. 描述里写「改了什么、为什么改」，一两句就够
3. 点 **Create pull request**

到这里就完成了。维护者会收到通知，评审后合并；合并后网站会自动更新。

## 之后会发生什么

- 维护者可能留言请你再改一处：回到你的分支继续改、继续 Commit，PR 会自动更新，不用重新开
- 评审通过后点 **Merge pull request**（维护者操作），你的名字会出现在提交记录里
- 如果 PR 被关闭，也不代表你白做了，先看看评审意见

## 常见卡点

| 现象 | 原因 | 怎么办 |
| --- | --- | --- |
| 打开仓库 404 | 仓库是 Private | 让维护者改 Public 或加你为 Collaborator |
| 点编辑提示要 Fork | 正常流程 | 点 Fork，继续编辑 |
| Commit 按钮是灰的 | 没有实际改动，或没写说明 | 改一处文字，填写 commit 说明 |
| 创建 PR 时提示没有共同历史 | 分支选错了 | 确认 base 是 `cloudiyn/SFP-wiki:main`，head 是你的分支 |
