---
slug: /plugins/sfp-main/admin/punish
title: 处罚系统
sidebar_label: 处罚系统
---

封禁 / 禁言 / 踢出 / 警告，外加查询与解除。数据在**独立**的 `punish.db`，与 `teleport.db` 完全隔离，删库互不牵连。

## 命令

| 命令 | 目标范围 | 时间参数 | 权限 |
| --- | --- | --- | --- |
| `/sfpcheck <处罚ID 或 玩家名>` | — | — | `sfpmenu.punish.check` |
| `/sfpwarn <在线玩家> <原因>` | **仅在线** | — | `sfpmenu.punish.warn` |
| `/sfpkick <在线玩家> <原因>` | **仅在线** | — | `sfpmenu.punish.kick` |
| `/sfpban <玩家> <时间> <原因>` | 可离线 | 必填 | `sfpmenu.punish.ban` |
| `/sfpmute <玩家> <时间> <原因>` | 可离线 | 必填 | `sfpmenu.punish.mute` |
| `/sfpunban <玩家名>` | 数据库已封禁名单 | — | `sfpmenu.punish.unban` |
| `/sfpunmute <玩家名>` | 数据库已禁言名单 | — | `sfpmenu.punish.unmute` |

- **时间写法**：`7d` / `12h` / `1d2h30m` / `90s` / `perm`（永久）；单位 `w d h m s`，可组合、可乱序。
- `unban` / `unmute` 的目标**只来自数据库**，不用在线列表 —— 要解的几乎都是离线玩家。补全目标也是这份名单。
- 目标解析顺序：在线玩家 → `players` 表 → `Bukkit.getOfflinePlayerIfCached`。
- 一人一类型最多一条生效记录，**重新处罚会覆盖旧的**。

## 三张表

```
players            uuid(PK) / name / last_seen          UUID ↔ 最近名字
punishments        punishment_id / player_uuid / player_name / type / reason /
（当前生效）        operator / created_at / expire_at   只存 BAN / MUTE
punishment_logs    log_id / punishment_id / player_uuid / player_name / type /
（历史，只增不删）  reason / operator / created_at / expire_at / action / action_at
```

- `expire_at = -1` 表示永久，`> 0` 为到期毫秒时间戳。
- `action` 取值：`PUNISH` / `UNBAN` / `UNMUTE` / `EXPIRE`。
- `/sfpcheck` 查的是**历史表**（按处罚 ID 或玩家名）。
- `WARN` / `KICK` 是瞬时处罚，只写历史表，不进生效表。

## 惰性到期：不轮询

没有定时扫描任务。`expire_at` 只在必要时机检查，过期就删除生效记录并补一条 `EXPIRE` 历史：

1. 玩家进服（查 BAN，未过期就踢；查 MUTE，提示）
2. 玩家发言（查 MUTE）
3. `/sfpcheck` 查询
4. 手动解除时
5. 插件启动时清理一次全库过期记录

禁言判定在异步线程（`AsyncChatEvent`），所以有一份**内存缓存**（`ConcurrentHashMap`）供聊天拦截使用，**纯内存不碰数据库**。库始终是唯一真相来源，缓存只是异步判定的安全副本。

## 文案（punish.yml）

处罚模块**全部面向玩家的文案都在 `punish.yml`**（不回退 `messages.yml`），因为「自定义踢人 / 封禁消息」是核心诉求。

| 键 | 用途 |
| --- | --- |
| `messages.kick-screen-ban` | 被封禁者登录时的整屏文字 |
| `messages.kick-screen-kick` | 被 `/sfpkick` 踢出时的整屏文字 |
| `messages.mute-notice` | 被禁言者发言时的提示 |
| `sounds.punish` / `sounds.revoke` | 执行 / 解除时给执行者的音效 |
| `broadcast.enabled` / `broadcast.format` | 是否全服公告、公告格式 |
| `kick-delay-ticks` | 踢出前延迟 tick（默认 1） |

可用占位符：`{player}` `{operator}` `{reason}` `{type}` `{id}` `{expire}`（剩余）`{duration}`（总时长）。`{reason}` **按 MiniMessage 原样解析**，处罚原因里可以直接写颜色标签。

`messages.yml` 里的 `punish.*` 是命令执行后的**简短反馈**（已封禁 XX，编号 YYY），两者分工不同。

## 处罚 ID

6 位字母数字混合，字符集去掉易混淆的 `0/O/1/I/l`，用 `SecureRandom` 生成并查重。

## 踢出时机与跨服代理

**所有踢人动作一律延后 `kick-delay-ticks`（默认 1）个 tick**，不在事件里立刻 `kick()`。涉及三处：进服拦截封禁、封禁在线玩家、`/sfpkick`。

:::danger 为什么不能立刻踢
玩家经 Velocity 连子服时，登录 / 配置阶段还没站稳。此时子服直接踢掉，Velocity 会把这次踢出当成**连接中断**，按 `velocity.toml` 的 `try` 列表**重投到下一个子服**（vanilla → lobby → 又踢，循环）；而客户端还没收到区块加载包，会卡在「**加载地形中**」。

延迟 1 tick 后，登录先在子服内部走完，Velocity 就当作正常踢出，直接展示 `kick-screen-ban`。
:::

这与 `failover-on-unexpected-server-disconnect` 无关（那个只管非预期断连），不能靠代理配置绕开，必须在插件侧调踢出时机。

## 群组服共用处罚库

各子服把 `punish.yml` 的 `database.file` 指向**同一个绝对路径**，并设 `mode: punish-only`：

```yaml
# 每个子服
database:
  file: "D:/mc/shared/punish.db"
```

`database.file` 三种写法：

| 写法 | 结果 |
| --- | --- |
| `punish.db`（纯文件名） | `plugins/SFP-main/data/punish.db`（默认） |
| `data/punish.db`（带目录相对） | 保持原样，不再额外加 `data/` |
| `D:/mc/shared/punish.db`（绝对） | 直接用 |

父目录不存在会自动创建。想接现成处罚库，前提是**三张表结构兼容**（`/sfp test` 可校验）；LiteBans / AdvancedBan 的结构不同，需先转换。

:::caution SQLite 跨机共享有风险
NFS / SMB 上并发写可能损坏数据库。多服共用请放在**同一台机器**的共享目录；跨机场景应改用支持并发的数据库方案。
:::

## 只跑处罚的子服

`mode: punish-only` 下不装配菜单 / 传送 / 扫地 / 垃圾桶 / 假人 / 显示，只留处罚与 `/sfp`。这样每个子服不用重复维护传送数据，也能共用同一份处罚记录。
