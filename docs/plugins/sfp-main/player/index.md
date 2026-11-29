---
slug: /plugins/sfp-main/player
title: 玩家手册
sidebar_label: 玩家手册首页
---

这份手册只讲**玩家能用到的功能**：菜单、传送、垃圾桶、连锁挖矿。装插件、改配置、用假人和处罚命令请看[腐竹手册](/docs/plugins/sfp-main/admin)。

## 三分钟上手

1. 进服后输入 `/menu`（或 `/m`）打开主菜单 —— 之后所有功能都能从这里点。
2. 先 `/sethome` 存一个家，迷路了 `/home` 回来。
3. 想探险就点菜单里的「随机传送」，或者 `/rtp`。

:::tip 别忘了菜单钟
把一个**泥土**放进合成格，就能合成「菜单钟」。手持右键随时打开菜单，不用记命令。
:::

## 你会用到的命令

| 命令 | 作用 | 说明 |
| --- | --- | --- |
| `/menu` `/m` | 打开主菜单 | 菜单钟右键等效 |
| `/menuui` | 切换界面样式 | 弹窗 / 箱子两种 |
| `/back` | 回到上一个位置 | 上次传送前或死亡点 |
| `/home [名称]` | 回家 | 不带名称打开家列表 |
| `/sethome [名称]` | 设置家 | 默认名 `home` |
| `/warp [名称]` | 去公共传送点 | 不带名称打开列表 |
| `/tpa <玩家>` | 请求去对方身边 | 60 秒内有效 |
| `/tpahere <玩家>` | 请求对方来你身边 | |
| `/tpaccept` `/tpdeny` | 接受 / 拒绝 | 也可直接点弹窗按钮 |
| `/rtp` | 随机传送 | 主世界 ±50000，冷却 10 分钟 |
| `/trashbin` | 打开垃圾桶 | 取回被清扫的物品 |

## 权限

普通玩家不需要额外权限：`sfpmenu.player`（菜单、垃圾桶）与 `sfpmenu.teleport`（全部传送）**默认所有人都有**。

需要权限的只有：设置 / 删除公共传送点、假人、处罚命令、管理命令 —— 这些在[腐竹手册](/docs/plugins/sfp-main/admin/permissions)里。

## 分章阅读

| 章节 | 内容 |
| --- | --- |
| [菜单与界面](/docs/plugins/sfp-main/player/menu) | 主菜单九个按钮、菜单钟、界面样式、鞘翅兑换 |
| [传送](/docs/plugins/sfp-main/player/teleport) | `/back` `/home` `/warp` `/tpa` `/rtp` 的规则与冷却 |
| [清扫、垃圾桶与连锁挖矿](/docs/plugins/sfp-main/player/world) | 掉落物去哪了、怎么取回、蹲下连锁挖矿 |
| [玩家常见问题](/docs/plugins/sfp-main/player/faq) | 点不动、传不了、东西不见了 |
