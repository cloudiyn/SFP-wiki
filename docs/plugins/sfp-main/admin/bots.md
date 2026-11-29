---
slug: /plugins/sfp-main/admin/bots
title: 假人系统
sidebar_label: 假人系统
---

假人是**真正的玩家实体**（NMS `ServerPlayer` + 本地假连接），不是盔甲架一类的近似物：它会出现在 `/list` 里、计入玩家数，并**天然保持周围区块加载** —— 刷怪塔、农场挂机的原理就是这个。

入口：`/sfp player <子命令>`（简写 `/sfp fp`），权限 `sfpmenu.bot`（默认 OP）。假人有独立权限节点，与 `/sfp` 的管理权限互不牵连。

:::warning 版本敏感
假人靠反射调用服务端内部结构（NMS），**Minecraft 大版本更新后可能需要跟着调整**。启动日志出现「假人重建失败」时，把异常发出来即可定位。
:::

## 创建与移除

```bash
/sfp player spawn Steve            # 在你站的位置创建（朝向跟随你）
/sfp player spawn Steve world 100 64 100   # 指定坐标（控制台必须给坐标）
/sfp player list                   # 位置 / 在线状态 / 正在做什么
/sfp player kill Steve             # 移除一个
/sfp player killall                # 移除全部（另需 sfpmenu.bot.killall）
/sfp player respawn Steve          # 复活已死亡的假人
```

- 名字规则 `[A-Za-z0-9_]{1,16}`（**只支持 ASCII**，不支持中文），重名直接拒绝。
- 每位玩家默认最多 **3 个**（`max-per-player`，0 = 不限）；控制台创建的不计入。
- **驻留**：`bots.yml` 里有 `homes` 段记录每个假人最后的位置与朝向。省略坐标 spawn 时**优先回到驻地**（世界没了才报错）；`kill` 不删驻地，删了再 spawn 还回原处。
- 默认套用创建者皮肤，`skin-source` 可改为指定玩家名或 `none`。
- 记录存 `data/bots.yml`，**重启后自动重建**（`restore-on-start`）。

## 让它干活

| 命令 | 作用 |
| --- | --- |
| `/sfp player attack [名字]` | 持续攻击附近怪物 |
| `/sfp player mine [名字]` | 持续挖它看着的方块 |
| `/sfp player use [名字]` | 持续右键（放方块 / 开箱 / 吃 / 抛竿 / 喝药水） |
| `/sfp player move [名字]` | 朝面朝方向持续走 |
| `/sfp player stop [名字]` | 停止全部持续动作 |
| `/sfp player jump / sneak / sprint` | 跳 / 潜行 / 疾跑（sneak、sprint 可带 on/off，省略则切换） |
| `/sfp player look [名字] [x y z]` | 看向坐标（省略 = 看向你） |
| `/sfp player turn <度数> [名字]` | 原地转向 |
| `/sfp player ride [名字]` | 骑面前实体（再执行一次下车） |
| `/sfp player sleep / wakeup` | 睡觉 / 起床 |
| `/sfp player tp / tphere / tps` | 过去 / 拉过来 / 交换位置 |

:::tip 省略假人名
除 `spawn` / `skin` / `hold` / `set` / `config` 外，假人名都可省略 —— 省略时用 `/sfp player select <名字>` 设的默认假人。
:::

## 物品与背包

| 命令 | 作用 |
| --- | --- |
| `/sfp player invsee [名字]` | 打开**可编辑**物品栏（**直接右键假人也行**） |
| `/sfp player drop / dropstack / dropinv` | 丢手持 1 个 / 整叠 / 整个背包 |
| `/sfp player swap` | 主副手互换 |
| `/sfp player hold <1-9>` | 切换快捷栏槽位 |
| `/sfp player expme` | 把假人经验全转给你 |
| `/sfp player skin <玩家名>` | 复制某玩家皮肤 |
| `/sfp player cmd <命令...>` | 以假人身份执行命令（默认不是 OP） |

背包界面里的改动**立即写回假人**：左键 / 右键 / Shift 快速移动 / 数字键 / F 交换副手都支持；拖拽、双击、创造克隆、丢到窗口外会被拒绝（防刷物品）。底排「主手」格是**别名**，指向当前快捷栏选中格。

## 设置项

```bash
/sfp player set [名字] <键> <true|false>   # 改这个假人
/sfp player config list                     # 看自己的默认配置
/sfp player config set <键> <值>            # 改自己的默认配置（下次创建生效）
/sfp player config clear                    # 清空个人默认
```

| 键 | 默认 | 作用 |
| --- | --- | --- |
| `collidable` | true | 有碰撞盒；false 可穿过 |
| `invulnerable` | true | 无敌；false 会受伤挨饿 |
| `wolverine` | false | 定时回满生命与饱食度 |
| `look_at_entity` | false | 攻击前先看向目标 |
| `pickup_items` | true | 自动捡符合白名单的掉落物 |
| `replenish` | false | 按模板从背包补主副手 |
| `autofish` | false | 自动抛竿 / 收竿 |
| `skin` | true | 用创建者皮肤 |

## 动作序列编辑器

`/sfp player sequence [名字]`（或 `seq`）打开可视化编辑器，把多个动作排成一条时间线反复执行。

- 可插入的步骤：攻击、挖掘、使用、移动、潜行、疾跑、跳跃、换手、切快捷栏、转向、等待。
- 每步时长：**左键 +1 秒、右键 -1 秒**（1~6000 tick），**Shift + 左键上移 / + 右键下移**，**Q 删除**。
- 最多 **18 步**。
- 控制台用法：`/sfp player sequence <名字> add <类型> [秒] [参数]`、`clear`、`list`、`run`、`stop`、`loop`。

## 占位符（需 PlaceholderAPI）

扩展 identifier 为 `fakeplayer`：

| 占位符 | 含义 |
| --- | --- |
| `%fakeplayer_total%` | 假人总数 |
| `%fakeplayer_online%` | 在线假人数 |
| `%fakeplayer_creator_<名字>%` | 某创建者的假人数量 |
| `%fakeplayer_actions_<名字>%` | 某假人正在执行的动作 |

## 注意事项

- **移动是贴地行走**：不游泳、不攀爬、不绕路，撞墙就停。
- **挖掘没有裂纹动画**，到时间直接打掉方块，掉落物正常。
- 攻击默认**不打玩家**（`attack-players: false`），且会按手持武器结算。
- 假人挖矿**不参与连锁挖矿**（`chain.yml` 的 `require.chain-bots`，默认关）。
- 创建者对自己的假人 `/tpahere` 会跳过预热与冷却，即点即到。
- 假人不算「真玩家」的数据（不写传送库、不进处罚库），别拿它当挂机人头刷在线数。
