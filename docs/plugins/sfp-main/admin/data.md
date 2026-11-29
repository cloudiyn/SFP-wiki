---
slug: /plugins/sfp-main/admin/data
title: 数据、备份与排错
sidebar_label: 数据·备份·排错
---

## 数据文件

全部在 `plugins/SFP-main/data/`：

| 文件 | 内容 | 删了会怎样 |
| --- | --- | --- |
| `teleport.db` | 家 / 传送点 / `/back` 返回点（SQLite 三张表） | 清空所有传送数据 |
| `punish.db` | 处罚记录（三张表） | 清空处罚历史与生效处罚 |
| `settings.db` | 玩家界面偏好（弹窗 / 箱子、tpa 回应形式） | 玩家回到默认样式 |
| `sweep.db` | 扫地区块例外 | 例外区块失效 |
| `trashbin-data.yml` | 垃圾桶内容 | 垃圾桶清空 |
| `bots.yml` | 假人记录（位置、设置、动作、驻地） | 假人不再重建 |

配置文件在 `plugins/SFP-main/` 根目录，单独备份。

### 数据库路径语义

| 写法 | 解析 |
| --- | --- |
| `teleport.db` | `data/teleport.db` |
| `data/teleport.db` | 原样（不再加 `data/`） |
| `D:/mc/shared/teleport.db` | 原样使用，可用于跨服共享 |

## 备份

**停服后**直接拷整个 `plugins/SFP-main/data/` 目录即可 —— 正常停服时 WAL 会自动并回主库。

**开服状态下**单拷 SQLite 库：

1. 先执行 `/sfp db checkpoint`（把 WAL 合并回主库）；
2. 再连同 `db-wal` / `db-shm` 一起拷，或者干脆整目录拷。

配置文件另拷 `plugins/SFP-main/` 下的各 yml。

:::tip 定期备份
建议至少每天备一次 `data/` 与配置，再配合 `/sfp db check` 定期做完整性校验。
:::

## 表结构升级

启动时自动把旧库升到当前版本，日志打印「传送数据库表结构已从 vN 升级到 vM」。升级是**逐级且可重复**的，多跑几次也不会坏；`PRAGMA user_version` 高于插件版本时只记 warning，**不改结构**，不会破坏原库。

## 旧版迁移

旧版把数据放在插件根目录（如 `plugins/SFP-main/teleport.db`）。首次启动会自动迁入 `data/`，`-wal` / `-shm` 一起搬。

若**新旧两处主库同时存在**，插件无法判断哪份更新，会**拒绝启动并打 severe**：

```
[SEVERE] 检测到新旧两处传送数据库同时存在...
```

处理：确认哪份是新的（看大小 / 修改时间），把另一份移出目录，再启动。**不要**手动删掉 `-wal` —— 里面可能有未 checkpoint 的事务。

## 排错清单

| 现象 | 排查 |
| --- | --- |
| 插件没加载 | 服务端是不是 Paper？Java 是不是 25？看启动日志前 50 行 |
| 某个功能整个不存在 | `/sfp status` 看模块开关；再看 `mode` 是不是 `punish-only` |
| 改了配置没反应 | 开关类必须重启；参数类 `/sfp reload`。可跑 `/sfp test` 看配置是否被识别 |
| 菜单打不开 | `menu.yml` 的 `enabled`、`config.yml` 的 `mode` |
| 占位符显示原样 | 没装 PAPI；或文案里写成了 `%key%`（插件占位符要写 `{key}`） |
| 传送数据「没了」 | `/sfp db` 看库路径与行数；确认 `teleport.yml` 的 `database.file` 没被改 |
| 玩家卡在「加载地形中」 | 处罚踢出延迟被调成 0；跨服环境必须 ≥1 tick（见[处罚系统](/docs/plugins/sfp-main/admin/punish#踢出时机与跨服代理)） |
| 假人重建失败 | 服务端大版本更新导致 NMS 变化，带异常日志提 issue |
| 计分板卡顿 | 2.16.7 起已改为增量写回；旧版请升级 |

## 诊断命令一览

```bash
/sfp status              # 模块开关 + 实时数据
/sfp test                # 全量自检（配置 / 菜单 / 数据层 / 传送内容）
/sfp db                  # 文件路径、表结构版本、journal 模式、行数
/sfp db tables           # 每张表的列名与行数
/sfp db check            # integrity_check / foreign_key_check
/sfp db checkpoint       # WAL 合并（备份前）
/sfp db homes [玩家]     # 某个玩家的家，标出世界是否还存在
/sfp db warps            # 全部公共传送点
/sfp db back [玩家]      # 某人的 /back 记录
```

`/sfp test` 的输出逐项标 `[OK]` / `[注意]` / `[错误]`，启动日志里也会打印数据库的绝对路径，方便确认接的是哪个库。
