---
slug: /plugins/sfp-main/admin/config
title: 配置文件
sidebar_label: 配置文件
---

全部配置在 `plugins/SFP-main/`，按功能拆分。每个文件顶层都有 `enabled`，改成 `false` 即整模块不装配（不注册监听器、菜单入口同步消失）。

## 总表

| 文件 | 功能 | 关键项 |
| --- | --- | --- |
| `config.yml` | 全局 | `mode`（full / punish-only）、`debug` |
| `menu.yml` | 主菜单 | 标题、行数、边框、按钮、菜单钟、鞘翅兑换 |
| `messages.yml` | 全部文案 | 玩家提示语（MiniMessage 或 `&a` 色码） |
| `clean.yml` | 自动扫地 | 周期、提醒点、世界黑白名单、`to-trashbin` |
| `trashbin.yml` | 垃圾桶 | 容量、音效 |
| `teleport.yml` | 传送 | 各子模块开关、上限、冷却、延迟、安全落点 |
| `chain.yml` | 连锁挖矿 | 触发条件、上限、饱食度、方块表 |
| `bot.yml` | 假人 | 数量上限、动作间隔、默认设置 |
| `display.yml` | Tab / 计分板 | 两段各自 `enabled`、刷新频率、内容 |
| `punish.yml` | 处罚 | 踢下线整屏、禁言提示、广播、`kick-delay-ticks`、库路径 |

## 生效规则

| 改动类型 | 怎么生效 |
| --- | --- |
| 数字 / 文本 / 材质 / 槽位 等**参数** | `/sfp reload` 立即生效 |
| `enabled` 开关、`mode`、事件监听相关 | **必须重启**（监听器注册不可逆） |
| 数据库文件路径 | 重启（会重新打开库） |

:::caution 文案里不要写 %key%
插件自己的占位符用**花括号** `{player}` `{online}`，写成 `%player%` 会和 PlaceholderAPI 语法打架。PAPI 占位符（如 `%stf_cleantime%`）则在启用 PAPI 后可以正常用。
:::

## config.yml

```yaml
# full = 全部模块；punish-only = 只装处罚系统（群组子服用）
mode: full
# 调试日志，排错时临时开
debug: false
```

`mode` 改动需重启。`punish-only` 下菜单 / 传送 / 扫地 / 垃圾桶 / 假人 / 显示都不装配，命令也不注册。

## menu.yml

主菜单的灵魂。核心结构：

```yaml
enabled: true
title: "<rainbow><b><i>星落平原 菜单</i></b></rainbow>"
rows: 5
```

- `rows`：1~6 行。
- `border.materials`：边框用的玻璃材质列表（默认 16 色轮换）。
- `player-head`：玩家头像按钮的槽位。

### 加一个按钮

```yaml
buttons:
  spawn:
    enabled: true
    slot: 30
    material: GRASS_BLOCK
    name: "<green>回主城"
    lore:
      - "<gray>点一下回出生点</gray>"
    command: "cmd:spawn"     # 以玩家身份执行 /spawn
```

- `command` **留空** = 触发插件内部动作（需 `bind` 段映射）。
- `command: "cmd:xxx"` = 以玩家身份执行该命令（领地按钮就是 `cmd:dom`）。
- 槽位冲突时后加载的覆盖先加载的，改完用 `/menu` 看效果，`/sfp reload` 生效。

### 菜单钟

```yaml
menu-clock:
  enabled: true
  material: CLOCK
  glint: true
  trigger: "both"        # both = 对方块/空气都触发；air = 只在看向空气时触发
  recipe:
    enabled: true
    ingredients: [DIRT]  # 无序合成，1 个泥土
  join-notice: [...]     # 进服提示，留空 = 不提示
```

`trigger: both` 会拦截方块的右键交互 —— 玩家拿着菜单钟点箱子只会打开菜单。介意的话改成 `air`。

### 鞘翅兑换

```yaml
elytra-exchange:
  diamond-cost: 64   # 方案 A
  debris-cost: 8     # 方案 B（下界残骸），与 A 二选一，优先扣钻石
```

填 0 表示不接受该材料；两个都填 0 时按钮提示「不可用」。

## clean.yml

```yaml
enabled: true
cycle-seconds: 900        # 15 分钟一轮
warn-seconds: [60, 30, 10]
worlds:
  whitelist: []           # 空 = 全部世界
  blacklist: []
to-trashbin: true         # false = 清扫物直接销毁（不可取回）
broadcast:
  reminders: true
  result: true
placeholder:
  safe-threshold-seconds: 180   # >3 分钟显示绿色
  warn-threshold-seconds: 60    # <1 分钟显示红色
```

## trashbin.yml

```yaml
enabled: true
page-size: 45      # 每页格数
max-items: 486     # 全服上限，超出丢最旧
save-immediately: true
```

## teleport.yml

```yaml
enabled: true
database:
  file: "teleport.db"   # 纯文件名 → data/；相对路径原样；绝对路径原样
  auto-commit: true
back:
  enabled: true
  record-death: true
  record-teleport: true
  record-world-change: false
  record-quit: false
home:
  enabled: true
  max-homes: 5
  set-cooldown-seconds: 5
  teleport-cooldown-seconds: 3
warp:
  enabled: true
  teleport-cooldown: 3
  set-permission: "sfpmenu.warp.set"
  delete-permission: "sfpmenu.warp.delete"
tpa:
  enabled: true
  expire-seconds: 60
  request-cooldown: 3
  teleport-cooldown: 3
rtp:
  enabled: true
  worlds: ["world"]
  radius: 50000
  cooldown-seconds: 600
  max-attempts: 32
  max-vertical-search: 48
  min-distance: 0
teleport:
  delay-seconds: 3
  particle-interval-ticks: 20
  safe-location: true
  safe-search-distance: 5
  sounds:
    start: BLOCK_NOTE_BLOCK_PLING
    tick: BLOCK_NOTE_BLOCK_HAT
    teleport: ENTITY_ENDERMAN_TELEPORT
```

- `delay-seconds` 调 0 = 立即传送（会同时失去「移动打断」保护）。
- `rtp.worlds` 决定哪些世界能随机传送，多个世界写 `["world", "world_nether"]`。
- `back.record-*` 默认只记死亡与传送；想记跨世界 / 退出，自己打开。

## chain.yml

```yaml
enabled: true
require:
  sneak: true
  tool: true
  survival-only: true
  chain-bots: false
max-blocks: 32
food:
  exhaustion-per-block: 0.1
  stop-when-hungry: true
blocks: []            # 留空 = 用内置矿石表
give-experience: true
sound:
  enabled: true
  per-block: true
  name: BLOCK_STONE_BREAK
  volume: 0.6
  pitch: 1.2
worlds:
  whitelist: []
  blacklist: []
message:
  enabled: true
```

`blocks` 留空用内置表（煤 / 铁 / 金 / 铜 / 红石 / 青金石及深层变种、下界金、下界石英、远古残骸）。要精确控制就自己列方块 ID。

## bot.yml

```yaml
enabled: true
restore-on-start: true    # 重启后自动重建假人
skin-source: ""           # 空 = 用创建者皮肤；填玩家名 = 指定；none = 默认皮肤
max-name-length: 16
max-per-player: 3         # 0 = 不限
action-interval-ticks: 4
attack-range: 4.0
attack-players: false
wolverine-interval-ticks: 20
replenish-interval-ticks: 20
autofish-timeout-seconds: 30
pickup-whitelist: []      # 空 = 捡全部
defaults:
  collidable: true
  invulnerable: true
  wolverine: false
  look_at_entity: false
  pickup_items: true
  replenish: false
  autofish: false
  skin: true
```

## display.yml

```yaml
tab:
  enabled: true
  refresh-ticks: 20
  header:
    - "<rainbow>星落平原</rainbow>"
  footer:
    - "<gray>在线 {online}/{max} · TPS {tps} · MSPT {mspt}</gray>"
scoreboard:
  enabled: true
  title: "<gold>星落平原</gold>"
  lines:
    - "<gray>玩家：<white>{player}</white></gray>"
    - "<gray>世界：<white>{world}</white></gray>"
    - "<gray>坐标：<white>{x} {y} {z}</white></gray>"
    - "<gray>在线：<white>{online}/{max}</white></gray>"
```

内置占位符：Tab 支持 `{online}` `{max}` `{tps}` `{mspt}`；计分板支持 `{player}` `{world}` `{x}` `{y}` `{z}` `{online}` `{max}`。装了 PAPI 后两边都能用 PAPI 占位符。

> 2.16.7 起计分板改为**增量写回**：内容没变就不写，修掉了「每秒对每位玩家每行无条件写回」导致的主线程假死。

## punish.yml

见[处罚系统](/docs/plugins/sfp-main/admin/punish#文案punishyml)，那里讲了文案键、`kick-delay-ticks` 与库路径。

## 旧配置合并

`display.yml` 取代旧的 `tab.yml` 与 `scoreboard.yml`：首次启动把两个旧文件合并进来并删除，无需手工迁移。
