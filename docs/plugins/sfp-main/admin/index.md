---
slug: /plugins/sfp-main/admin
title: 腐竹手册
sidebar_label: 腐竹手册首页
---

面向服主 / 管理员：怎么装、怎么配、怎么发权限、怎么用假人和处罚系统、数据怎么备份。

:::tip 玩家别在这页找命令
玩家向的菜单、传送、垃圾桶用法在[玩家手册](/docs/plugins/sfp-main/player)。
:::

## 部署前检查

| 检查项 | 要求 |
| --- | --- |
| 服务端 | **Paper 26.1+**（26.1 / 26.2 / 26.3 均可，Purpur 也行）。Spigot / CraftBukkit 加载不了 |
| Java | **25** |
| Folia | **不支持**（用了 Bukkit 调度器与 `PlayerMoveEvent`） |
| 数据库 | 无需另装，SQLite 驱动已 shade 进 jar |
| 可选插件 | Dominion（领地按钮）、PlaceholderAPI（占位符与清扫倒计时） |

## 五分钟装好

1. 把 `sfp-main-<版本>.jar` 丢进 `plugins/`，重启服务器。
2. 首次启动生成 `plugins/SFP-main/`（配置）与 `plugins/SFP-main/data/`（数据）。
3. 进游戏 `/menu` 看菜单、`/sfp status` 看各模块状态、`/sfp test` 跑一遍自检。
4. 按需改配置：**参数类** `/sfp reload` 生效，**开关类**必须重启。

## 章节

| 章节 | 什么时候看 |
| --- | --- |
| [安装与部署](/docs/plugins/sfp-main/admin/install) | 第一次装、升级、群组服只跑处罚 |
| [配置文件](/docs/plugins/sfp-main/admin/config) | 改菜单、改冷却、改文案、改 Tab |
| [权限与命令](/docs/plugins/sfp-main/admin/permissions) | 发权限、查全部管理命令 |
| [假人系统](/docs/plugins/sfp-main/admin/bots) | 创建 / 驱动假人、动作序列、可编辑背包 |
| [处罚系统](/docs/plugins/sfp-main/admin/punish) | 封禁 / 禁言 / 踢出 / 警告、跨服代理注意事项 |
| [数据、备份与排错](/docs/plugins/sfp-main/admin/data) | 备份、迁移旧库、`/sfp test`、常见故障 |

## 常用管理命令速查

| 命令 | 作用 | 权限 |
| --- | --- | --- |
| `/sfp status` | 各模块开关与实时数据 | `sfpmenu.admin` |
| `/sfp test` | 全量自检，逐项 `[OK]` / `[注意]` / `[错误]` | `sfpmenu.admin` |
| `/sfp reload` | 重载参数（开关仍需重启） | `sfpmenu.admin` |
| `/sfp db checkpoint` | 把 WAL 并回主库，方便拷贝备份 | `sfpmenu.admin` |
| `/sfp sweep on / off` | 临时开关自动扫地 | `sfpmenu.clean.manage` |
| `/sfp player help` | 假人 39 个子命令 | `sfpmenu.bot` |
| `/sfpcheck <ID 或玩家>` | 查处罚记录 | `sfpmenu.punish.check` |

## 版本

本文档对应 **SFP-main 2.16.8**。插件仍在快速迭代，26.3 官方目前只有 beta 构建 —— 生产环境先在测试服过一遍。
