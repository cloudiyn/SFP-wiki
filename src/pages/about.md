---
title: 关于
description: 关于星落平原与本站
---

# 关于本站

这里是「星落平原」的 Wiki，分成三个互相独立的板块，从首页或顶部导航进入：

| 板块 | 地址 | 内容 |
| --- | --- | --- |
| **游玩文档** | [/guide](/guide) | 玩家守则、登录方式、进服地址、本服特色 |
| **插件文档** | [/plugins](/plugins) | SFP-main 与 SFP-login 的玩家手册、腐竹手册 |
| **镜像文档** | [/mod](/mod) | NeoForge 官方文档的中文镜像 |

- **必读优先**：[玩家游玩守则](/guide/rules) 放在游玩文档最前面，进服前请一定读完
- **本地搜索**：三个板块共用一个索引，索引在构建时生成，离线可用，不依赖第三方服务
- **暗色模式与 Mermaid**：右上角可切换明暗主题，文档里支持流程图与时序图

## 关于服务器

星落平原是一个休闲向的 MC 生存冒险服务器，同时支持离线、正版与 LittleSkin 登录。
服务器地址：

```text
starfallplain.cn          # 主线路
mc.u616150.nyat.app       # 备用线路
```

## 维护方式

所有内容都是普通 Markdown 文件，一个板块一个目录、一份侧边栏，改完提交即可：

```text
sfp-wiki/
├─ docs/
│  ├─ guide/             # 游玩文档（介绍 / 守则 / 游玩前看我 / 本服特色）
│  ├─ plugins/           # 插件文档（SFP-main / SFP-login）
│  └─ mod/               # 镜像文档（NeoForge）
├─ src/
│  ├─ css/custom.css     # 主题变量与 Tailwind 引入
│  └─ pages/             # 独立页面（首页 / 关于）
├─ static/img/           # logo、favicon 等静态资源
├─ docusaurus.config.ts  # 站点配置（三个 docs 实例）
├─ sidebars.ts           # 游玩文档侧边栏
├─ sidebars.plugins.ts   # 插件文档侧边栏
└─ sidebars.mod.ts       # 镜像文档侧边栏
```

## 原始文档

游玩文档的内容以腾讯文档《[星落平原 游玩文档](https://docs.starfallplain.cn/)》为准；本站若与原文有出入，以原文为准。
