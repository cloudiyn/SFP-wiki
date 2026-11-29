---
slug: /plugins/sfp-main/admin/permissions
title: 权限与命令
sidebar_label: 权限与命令
---

## 16 个权限节点

全部在 `paper-plugin.yml` 声明。

| 权限 | 默认 | 作用 |
| --- | --- | --- |
| `sfpmenu.player` | 所有人 | 打开菜单、`/trashbin` |
| `sfpmenu.teleport` | 所有人 | `/back` `/rtp` `/home` `/warp` `/tpa` 等全部传送 |
| `sfpmenu.home.bypass-limit` | 无 | 绕过家数量上限 |
| `sfpmenu.warp.set` | OP | `/setwarp` |
| `sfpmenu.warp.delete` | OP | `/delwarp` |
| `sfpmenu.admin` | OP | `/sfp`（reload / status / db / test） |
| `sfpmenu.clean.manage` | OP | `/sfp sweep`（扫地开关与例外区块） |
| `sfpmenu.bot` | OP | `/sfp player` / `/sfp fp` 全部子命令 |
| `sfpmenu.bot.killall` | OP | `/sfp player killall` |
| `sfpmenu.punish.check` | OP | `/sfpcheck` |
| `sfpmenu.punish.warn` | OP | `/sfpwarn` |
| `sfpmenu.punish.kick` | OP | `/sfpkick` |
| `sfpmenu.punish.ban` | OP | `/sfpban` |
| `sfpmenu.punish.mute` | OP | `/sfpmute` |
| `sfpmenu.punish.unban` | OP | `/sfpunban` |
| `sfpmenu.punish.unmute` | OP | `/sfpunmute` |

:::note 无权限提示是有意为之
权限检查写在每个命令的 `execute` 里，而不是 `BasicCommand#permission()`。好处是玩家会看到 `需要 <节点>` 这样的提示，而不是命令直接"不存在"；代价是 Tab 补全里仍能看到这些命令。
:::

## 给管理组发权限（LuckPerms 示例）

```bash
# 创建一个"助手"组，能查处罚、能扫地，但不能封禁
lp creategroup helper
lp group helper permission set sfpmenu.admin false
lp group helper permission set sfpmenu.clean.manage true
lp group helper permission set sfpmenu.punish.check true
# 给某个玩家单独开假人权限
lp user Steve permission set sfpmenu.bot true
```

给整个管理组开处罚：

```bash
lp group admin permission set sfpmenu.punish.ban true
lp group admin permission set sfpmenu.punish.mute true
lp group admin permission set sfpmenu.punish.kick true
lp group admin permission set sfpmenu.punish.unban true
lp group admin permission set sfpmenu.punish.unmute true
```

## 玩家命令

| 命令 | 别名 | 作用 |
| --- | --- | --- |
| `/menu` | `/m` | 主菜单 |
| `/menuui` | — | 切换界面样式 |
| `/back` | — | 返回上一位置 |
| `/rtp` | — | 随机传送 |
| `/home [名称]` | — | 家列表 / 回家 |
| `/sethome [名称]` | — | 设家 |
| `/delhome <名称>` | — | 删家 |
| `/homes` | — | 列出家 |
| `/warp [名称]` | — | 传送点列表 / 前往 |
| `/setwarp <名称>` | — | 建传送点（`sfpmenu.warp.set`） |
| `/delwarp <名称>` | — | 删传送点（`sfpmenu.warp.delete`） |
| `/warps` | — | 列出传送点 |
| `/tpa <玩家>` | — | 请求去对方身边 |
| `/tpahere <玩家>` | — | 请求对方过来 |
| `/tpaccept [玩家]` | — | 接受 |
| `/tpdeny [玩家]` | — | 拒绝 |
| `/tpaui` | — | 切换回应界面 |
| `/trashbin` | — | 打开垃圾桶 |

## 管理命令

| 命令 | 权限 | 作用 |
| --- | --- | --- |
| `/sfp reload` | `sfpmenu.admin` | 重载参数（开关需重启） |
| `/sfp status` | `sfpmenu.admin` | 模块开关 + 实时数据 |
| `/sfp test` | `sfpmenu.admin` | 全量自检 |
| `/sfp db` | `sfpmenu.admin` | 数据库概览 |
| `/sfp db tables` | `sfpmenu.admin` | 每张表的列名与行数 |
| `/sfp db homes [玩家]` | `sfpmenu.admin` | 查看某人的家（标出世界是否存在） |
| `/sfp db warps` | `sfpmenu.admin` | 全部传送点 |
| `/sfp db back [玩家]` | `sfpmenu.admin` | 某人的 `/back` 记录 |
| `/sfp db check` | `sfpmenu.admin` | 完整性检查 |
| `/sfp db checkpoint` | `sfpmenu.admin` | WAL 合并回主库（备份前跑） |
| `/sfp sweep on / off` | `sfpmenu.clean.manage` | 开关自动扫地（状态持久） |
| `/sfp sweep except add / remove <世界> <X> <Z>` | `sfpmenu.clean.manage` | 维护扫地例外区块 |
| `/sfp player <子命令>` | `sfpmenu.bot` | 假人，见[假人系统](/docs/plugins/sfp-main/admin/bots) |
| `/sfpcheck <处罚ID 或 玩家名>` | `sfpmenu.punish.check` | 查处罚记录 |
| `/sfpwarn <在线玩家> <原因>` | `sfpmenu.punish.warn` | 警告 |
| `/sfpkick <在线玩家> <原因>` | `sfpmenu.punish.kick` | 踢出 |
| `/sfpban <玩家> <时间> <原因>` | `sfpmenu.punish.ban` | 封禁（可离线） |
| `/sfpmute <玩家> <时间> <原因>` | `sfpmenu.punish.mute` | 禁言（可离线） |
| `/sfpunban <玩家名>` | `sfpmenu.punish.unban` | 解除封禁 |
| `/sfpunmute <玩家名>` | `sfpmenu.punish.unmute` | 解除禁言 |

:::tip 子命令提示
2.16.1 起未知子命令会按相似度给建议（`/sfp swep` → 「是不是想输入 sweep」），缺参只打印该子命令自己的用法，无权限提示会带上具体权限节点。
:::

## 处罚时间写法

`7d` / `12h` / `1d2h30m` / `90s` / `perm`（永久）。

单位：`w` 周、`d` 天、`h` 时、`m` 分、`s` 秒，可组合、可乱序。
