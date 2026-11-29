---
slug: /plugins
title: 插件文档
sidebar_label: 插件文档总览
---

服务器自研与自用的插件文档都收在这里。每个插件分成两份：**玩家手册**讲怎么玩，**腐竹手册**讲怎么装、怎么配、怎么排错。

| 插件 | 是什么 | 版本 | 文档 |
| --- | --- | --- | --- |
| **SFP-main** | 星落平原整合插件：主菜单、传送、自动扫地、垃圾桶、连锁挖矿、假人、Tab/计分板、处罚系统 | 2.16.8 | [玩家手册](/docs/plugins/sfp-main/player) · [腐竹手册](/docs/plugins/sfp-main/admin) |
| **SFP-login** | 登录认证框架（基于 HyperZoneLogin）：离线注册登录、正版验证、Floodgate 基岩版、邮箱找回、TOTP 二步验证 | 跟随 HyperZoneLogin 主线 | [玩家指南](/docs/plugins/sfp-login/player) · [腐竹手册](/docs/plugins/sfp-login/admin/install) |

## 两份手册怎么选

:::tip 玩家看这里
想知道菜单怎么开、家怎么设、被扫地清掉的物品去哪找 —— 看 [SFP-main 玩家手册](/docs/plugins/sfp-main/player)。
进服登录、改密码、忘记密码 —— 看 [SFP-login 玩家指南](/docs/plugins/sfp-login/player)。
:::

:::info 腐竹看这里
装插件、改配置、发权限、备份数据、查报错 —— 看各插件的**腐竹手册**。
SFP-main 的假人系统与处罚系统只在腐竹手册里讲，因为它们默认只有 OP 能用。
:::

## 相关仓库

- SFP-main：[github.com/cloudiyn/SFP-main](https://github.com/cloudiyn/SFP-main)（AGPL-3.0）
- SFP-login：[github.com/cloudiyn/SFP-login](https://github.com/cloudiyn/SFP-login)（上游为 HyperZoneLogin，AGPL-3.0）
