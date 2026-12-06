---
title: 用 GitHub Desktop
sidebar_label: 用 GitHub Desktop
description: 用 GitHub Desktop 批量修改文档、提交分支并创建 Pull Request
---

# 用 GitHub Desktop

一次要改好几篇、要加图片，或者想用 VS Code 舒服地写 Markdown，就走这条路。

GitHub Desktop 是 GitHub 官方的图形客户端，把 clone、branch、commit、push 这些命令变成按钮，不需要背 Git 命令。

## 一、准备

- 一个 GitHub 账号（[注册](/practical/github/account)）
- 安装 [GitHub Desktop](https://desktop.github.com/)（Windows / macOS）
- 可选：安装 [VS Code](https://code.visualstudio.com/)，写 Markdown 更顺手

## 二、Fork 并克隆

1. 打开 [github.com/cloudiyn/SFP-wiki](https://github.com/cloudiyn/SFP-wiki)，点 **Fork → Create fork**
2. 打开 GitHub Desktop，登录你的账号
3. 菜单 **File → Clone repository**
4. 选 **GitHub.com** 标签，列表里选 `你的用户名/SFP-wiki`
5. Local path 选一个空目录，例如 `D:\SFP-wiki`
6. 点 **Clone**

:::warning 克隆的是你的副本
列表里如果同时出现 `cloudiyn/SFP-wiki` 和 `你的用户名/SFP-wiki`，选你自己的那个。克隆原仓库也能改，但推送时会因为没有权限失败。
:::

## 三、新建分支

在 GitHub Desktop 顶部点 **Current Branch → New Branch**，名字例如：

```text
docs/fix-login-typo
```

点 **Create branch**。之后所有修改都在这个分支上，main 保持干净。

分支命名没有强制规定，建议 `docs/` 开头表示改文档，`fix/` 开头表示修问题。

## 四、编辑文件

在 GitHub Desktop 里点 **Repository → Open in Visual Studio Code**（没装 VS Code 就选 **Show in Explorer**，用任意编辑器打开）。

常用编辑位置：

- `docs/guide/` 游玩文档
- `docs/plugins/` 插件文档
- `docs/practical/` 实用文档
- `static/img/` 图片资源

改完保存。GitHub Desktop 左侧 **Changes** 会列出所有改动文件，点文件名可以看具体差异。

## 五、提交（Commit）

1. 左下角 **Summary** 写一句话，例如 `修正登录页错别字`
2. **Description** 可选，写详细说明
3. 确认只勾选了要提交的文件
4. 点 **Commit to docs/fix-login-typo**

提交只发生在本地，还没上传。

## 六、推送（Push）

点顶部的 **Push origin**。第一次推送后，GitHub Desktop 会提示 **Create Pull Request**，点它会在浏览器打开比较页面。

## 七、创建 Pull Request

在浏览器里确认：

- base：`cloudiyn/SFP-wiki` 的 `main`
- compare：`你的用户名/SFP-wiki` 的 `docs/fix-login-typo`

填标题和描述，点 **Create pull request**。

## 八、之后同步上游

原仓库更新后，你的 Fork 会落后。两种同步方式：

**网页版（简单）**

1. 打开你的 Fork 页面
2. 看到 `This branch is X commits behind cloudiyn:main` 时，点 **Sync fork → Update branch**

**GitHub Desktop**

1. 点 **Fetch origin**
2. 菜单 **Branch → Update from main**（部分版本叫 **Choose a branch to merge into...**，选 `main`）
3. 如果提示冲突，按提示处理，或到 PR 页面用网页冲突编辑器

## 九、常见问题

| 现象 | 原因 | 处理 |
| --- | --- | --- |
| Push 提示权限不足 | 克隆了原仓库而不是 Fork | 重新克隆自己的副本 |
| 左侧 Changes 为空 | 文件没保存，或改的是被 .gitignore 忽略的目录 | 保存文件；确认没改 `node_modules`、`build` |
| 不小心提交到 main | 建分支前就改了 | 把改动移到新分支，或重置 main 后重来 |
| 图片显示不出来 | 路径写错，或图片没提交 | 检查 `static/img/` 路径，确认图片在 Changes 列表里 |
| 想撤销某次提交 | 还没 Push | 右键提交 → **Undo commit** |

:::tip 大文件不要进仓库
视频、PSD、几十 MB 的原图不要提交。图片先压到 WebP/JPG，单张控制在几百 KB。仓库会记录每一次提交，大文件删掉也还在历史里。
:::
