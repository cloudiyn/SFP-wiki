---
title: 关于
description: 关于星落平原与本站
---

# 关于本站

这里是「星落平原」的游玩文档站，收录取自服主维护的原始文档，并按「先读守则、再进服、然后熟悉特色玩法」的顺序重新排版。

- **必读优先**：[玩家游玩守则](/docs/rules) 放在最前面，进服前请一定读完
- **登录与进服**：三种登录方式与主备线路，见[游玩前看我](/docs/play/login)
- **特色玩法**：世界种子、[玩家决策制度](/docs/features/decision)与[举报制度](/docs/features/report)
- **本地搜索**：索引在构建时生成，离线可用，不依赖第三方服务
- **暗色模式与 Mermaid**：右上角可切换明暗主题，文档里支持流程图与时序图

## 关于服务器

星落平原是一个休闲向的 MC 生存冒险服务器，同时支持离线、正版与 LittleSkin 登录。
服务器地址：

```text
starfallplain.cn          # 主线路
mc.u616150.nyat.app       # 备用线路
```

## 维护方式

所有内容都是 `docs/` 下的普通 Markdown 文件，改完提交即可：

```text
sfp-wiki/
├─ docs/                 # 文档正文（介绍 / 守则 / 游玩前看我 / 本服特色）
├─ src/
│  ├─ css/custom.css     # 主题变量与 Tailwind 引入
│  └─ pages/             # 独立页面（首页 / 关于）
├─ static/img/           # logo、favicon 等静态资源
├─ docusaurus.config.ts  # 站点配置
└─ sidebars.ts           # 侧边栏结构
```

## 原始文档

内容以腾讯文档《[星落平原 游玩文档](https://docs.starfallplain.cn/)》为准；本站若与原文有出入，以原文为准。
