---
title: GitHub 贡献指南
sidebar_label: 指南总览
description: 从零开始给 SFP-wiki 仓库提交内容：注册、网页编辑、GitHub Desktop、本地预览与 PR
---

# GitHub 贡献指南

## 这份指南写给谁

完全没接触过 GitHub、Git，但想给 Wiki 补内容的人：改错别字、补攻略、加常见问题、修正命令、帮忙校对镜像文档。

不需要会编程。会用浏览器、会打字就够了；想改得多一点，再装一个 GitHub Desktop。

## 先选一条路

| 方式 | 要装什么 | 适合 | 大概耗时 |
| --- | --- | --- | --- |
| [网页编辑](/practical/github/web-edit) | 什么都不用装 | 改一两处文字、补一段话 | 3–10 分钟 |
| [GitHub Desktop](/practical/github/desktop) | GitHub Desktop（可选 VS Code） | 改多篇、加图片、反复修改 | 20 分钟起 |
| [本地开发](/practical/github/local) | Node.js + 编辑器 | 调样式、加页面、验证构建 | 30 分钟起 |

三条路最后都落到同一个 Pull Request，维护者的评审流程也一样。

## 贡献流程（所有方式通用）

1. **Fork**：把仓库复制一份到自己账号下（网页版编辑时会自动做）
2. **改**：在自己的副本上编辑
3. **Commit**：写一句说明，保存这次改动
4. **Push**：把改动推回自己的副本
5. **Pull Request**：请求维护者把你的改动合并进 `cloudiyn/SFP-wiki` 的 `main`
6. 维护者评审、合并，合并后自动部署到线上

```mermaid
flowchart LR
  A[Fork 仓库] --> B[修改文件]
  B --> C[Commit]
  C --> D[Push]
  D --> E[Pull Request]
  E --> F{评审}
  F -->|通过| G[合并进 main]
  F -->|要改| B
  G --> H[自动部署上线]
```

## 可以贡献什么

- 修正错别字、语病、失效链接、过时的命令
- 补充玩家常见问题、命令示例、注意事项
- 把 QQ 群里的高频问答整理成文档
- 给 NeoForge 镜像文档补翻译、做校对
- 发现页面打不开、搜索搜不到：开 Issue 反馈，不用改文件（游戏里的问题和建议走[问题反馈与建议](/guide/feedback)）

## 三条底线

1. 一次 PR 只做一件事，别把十个不相关的修改塞在一起
2. 不提交 `node_modules`、`build`、`.docusaurus` 这类生成物
3. 不写违法、引战、侵权内容；图片要确认自己有权使用

## 下一步

- 先花 5 分钟走一遍：[5 分钟改第一篇](/practical/github/start)
- 还没有账号：[注册与设置 GitHub 账号](/practical/github/account)
