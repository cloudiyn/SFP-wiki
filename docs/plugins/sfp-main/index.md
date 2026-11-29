---
slug: /sfp-main
title: SFP-main 总览
sidebar_label: 插件总览
---

import ManualSwitch, {icons} from '@site/src/components/ManualSwitch';

**SFP-main（星落平原整合插件）** 是一个 Paper 原生插件，把服务器最常用的几件小事收进一套配置：

- 一个统一主菜单 `/menu`，玩家不用记命令；
- 自研传送系统（`/back` `/home` `/warp` `/tpa` `/rtp`），数据存 SQLite，重启不丢；
- 定时自动清扫地面掉落物，清扫物默认进垃圾桶可随时取回；
- 蹲下连锁挖矿、可驱动的假人、Tab 与计分板、处罚系统。

当前版本 **2.16.8**，运行要求 **Paper 26.1+ / Java 25**。

## 选择手册

同一个插件，玩家和腐竹看的东西不一样，两种身份各有一本：

<ManualSwitch
  items={[
    {
      title: '玩家手册',
      desc: '菜单怎么开、怎么回家、怎么传送、清扫与连锁挖矿怎么用，以及常见问题。',
      to: '/plugins/sfp-main/player',
      icon: icons.player,
      primary: true,
    },
    {
      title: '腐竹手册',
      desc: '安装部署、逐项配置、权限节点、假人系统、处罚系统与数据备份排错。',
      to: '/plugins/sfp-main/admin',
      icon: icons.admin,
    },
  ]}
/>

## 三条设计原则

| 原则 | 含义 |
| --- | --- |
| 每个功能独立开关 | 任一模块 `enabled: false` 后不再实例化、不注册监听器，菜单入口静默隐藏 |
| 一切可调 | 开关、参数、图标、槽位、面向玩家的每一句文案都在 yml 里 |
| 零硬依赖 | Dominion 与 PlaceholderAPI 缺失时自动降级，插件照常启动 |

## 功能地图

| 模块 | 一句话 | 玩家手册 | 腐竹手册 |
| --- | --- | --- | --- |
| 主菜单 / 菜单钟 / 界面样式 | 5 行 GUI，钟右键直接开菜单 | [菜单与界面](/plugins/sfp-main/player/menu) | [配置文件](/plugins/sfp-main/admin/config) |
| 传送（back/home/warp/tpa/rtp） | 三类传送 + 随机传送，延迟与冷却可调 | [传送](/plugins/sfp-main/player/teleport) | [配置文件](/plugins/sfp-main/admin/config) |
| 自动扫地 / 垃圾桶 | 15 分钟一轮，清扫物进桶可取回 | [清扫、垃圾桶与连锁挖矿](/plugins/sfp-main/player/world) | [配置](/plugins/sfp-main/admin/config) |
| 连锁挖矿 | 蹲下挖矿连锁同种矿脉，扣饱食度 | [同上](/plugins/sfp-main/player/world) | [配置](/plugins/sfp-main/admin/config) |
| 假人 | 真玩家实体，可驱动、保区块 | 需要权限，见腐竹手册 | [假人系统](/plugins/sfp-main/admin/bots) |
| 处罚系统 | 警告/踢出/封禁/禁言 + 查询解除 | — | [处罚系统](/plugins/sfp-main/admin/punish) |
| Tab / 计分板 | 内容与刷新频率全在 `display.yml` | — | [配置文件](/plugins/sfp-main/admin/config) |

## 两种工作模式

`config.yml` 的 `mode` 决定插件装多少东西：

| 模式 | 装配内容 | 适用 |
| --- | --- | --- |
| `full`（默认） | 全部模块 | 主服 / 单机服 |
| `punish-only` | 只装处罚系统与 `/sfp` 管理命令 | 群组服的子服 |

`punish-only` 下菜单、传送、扫地、垃圾桶、假人、Tab、计分板**完全不装配**，相关命令也不注册 —— 子服只负责执行 `/sfpban` 一类命令，不必重复跑菜单与传送。模式改动需重启服务器。

## 依赖与降级

| 依赖 | 必需？ | 缺失时 |
| --- | --- | --- |
| Paper 26.1+ | 必需 | Spigot / CraftBukkit 无法加载（描述文件是 `paper-plugin.yml`） |
| Java 25 | 必需 | 编译与运行都要求 25 |
| Dominion | 可选 | 领地按钮仍显示，但点击无效果 |
| PlaceholderAPI | 可选 | 占位符注册整体跳过，记一条 warning，其余功能不受影响 |
| SQLite 驱动 | 内置 | 已 shade 进 jar，无需另装数据库 |

> 使用了 Bukkit 调度器与 `PlayerMoveEvent`，**暂不兼容 Folia**。

## 下一步

- 刚拿到 jar、准备装到服上：[安装与部署](/plugins/sfp-main/admin/install)
- 已经装好、想改某个行为：[配置文件](/plugins/sfp-main/admin/config)
- 只是进来玩的：[玩家手册首页](/plugins/sfp-main/player)
