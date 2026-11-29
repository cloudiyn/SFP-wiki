---
slug: /plugins/sfp-main/admin/install
title: 安装与部署
sidebar_label: 安装与部署
---

## 环境要求

| 项目 | 要求 |
| --- | --- |
| 服务端 | **Paper 26.1 或更高**（编译目标 26.3，兼容 26.1 / 26.2 / 26.3）；Purpur 等 Paper 系亦可 |
| Java | **25**（编译与运行） |
| 可选依赖 | Dominion（领地按钮）、PlaceholderAPI（占位符） |
| 内置依赖 | `sqlite-jdbc` 已 shade 进 jar，无需另装数据库 |

:::danger 这是 Paper 插件
描述文件是 `paper-plugin.yml`，**没有** `plugin.yml`。Spigot / CraftBukkit 会直接加载失败。

同时**不支持 Folia** —— 插件使用 Bukkit 调度器与 `PlayerMoveEvent`。
:::

依赖缺失时的降级行为：

- Dominion 未装：领地按钮**仍显示**，点击无效果。
- PlaceholderAPI 未装：占位符注册整体跳过，记一条 warning，其余功能不受影响。

## 安装步骤

1. 从 Releases 下载 `sfp-main-<版本>.jar`。
2. 放进服务端 `plugins/` 目录。
3. 启动一次服务器。首次启动会生成：
   - `plugins/SFP-main/`：`config.yml` `menu.yml` `messages.yml` `clean.yml` `trashbin.yml` `teleport.yml` `chain.yml` `bot.yml` `display.yml` `punish.yml`
   - `plugins/SFP-main/data/`：`teleport.db` `punish.db` `settings.db` `sweep.db` `trashbin-data.yml` `bots.yml`
4. 改配置。**开关类改动需重启**，参数类 `/sfp reload` 即可。
5. 进游戏 `/menu` 验货，再跑 `/sfp test`。

## 装完先做这三件事

```
/sfp status     # 哪些模块真的启用了
/sfp test       # 配置、菜单、数据层、传送内容逐项自检
/menu           # 玩家视角看一眼
```

`/sfp status` 会列出模块开关、扫地倒计时、垃圾桶件数、等待中的传送 —— 如果某个模块你应该有却没有，先看这里是不是被 `enabled: false` 或 `mode` 关掉了。

## 升级

1. 停服（或至少先 `/sfp db checkpoint`）。
2. 备份整个 `plugins/SFP-main/` 目录。
3. 替换 jar，启动。

- 配置文件**只增不删**：已有键保留，新版本新增的键会在启动时补进文件。
- 数据库表结构会自动逐级升级，日志里会打印「表结构已从 vN 升级到 vM」，**可重复执行**。
- 旧版 `tab.yml` / `scoreboard.yml` 首次启动会合并进 `display.yml` 并删除旧文件。

## 群组服：子服只跑处罚

主服跑 `full`，子服（小游戏、资源世界等）只跑处罚：

```yaml
# 子服 config.yml
mode: punish-only
```

`punish-only` 下**只装配处罚系统与 `/sfp` 管理命令**，菜单、传送、扫地、垃圾桶、假人、Tab、计分板全部不装配，对应命令也不注册。这样每个子服不用重复跑菜单与传送，只需执行 `/sfpban` 一类命令。

模式改动**必须重启**。子服接同一个处罚库的做法见[处罚系统 · 群组服](/docs/plugins/sfp-main/admin/punish#群组服共用处罚库)。

## 从源码构建

需要 JDK 25 与 Maven：

```bash
git clone https://github.com/cloudiyn/SFP-main.git
cd SFP-main
mvn clean package
```

产物在 `target/sfp-main-<版本>.jar`（约 14 MB，含 shade 的 SQLite 驱动）。

改 `pom.xml` 时注意：

- `paper-api` 用**显式版本号**而非版本范围，离线构建才可复现；
- shade 插件需 ≥ 3.6.0，并强制 `asm` / `asm-commons` ≥ 9.8，否则报 `Unsupported class file major version 69`（Java 25 的 class 版本）；
- **不要重定位 `org.sqlite`**：SQLite 原生加载器用字符串类名 `org.sqlite.core.NativeDB`，shade 不重写字符串，重定位后加载原生库会 `NoClassDefFoundError`。Paper 每插件独立类加载器，不重定位也不冲突。

## 启动失败对照

| 日志 | 原因 | 处理 |
| --- | --- | --- |
| `Unsupported class file major version 69` | 用了低于 25 的 JDK | 换 JDK 25 运行 |
| 插件未出现在 `/plugins` | 服务端不是 Paper | 换 Paper / Purpur |
| `新旧两处主库同时存在` + `severe` | 根目录与 `data/` 都有同名 .db | 保留新库、移走旧库后重启（见[数据](/docs/plugins/sfp-main/admin/data)） |
| `占位符注册失败` warning | 没装 PAPI 或 PAPI 版本过旧 | 可忽略；需要占位符就装 PAPI |
| 假人 `重建失败` | 服务端内部结构变化（大版本更新后） | 带上异常日志提 issue |

## 下一步

- [配置文件](/docs/plugins/sfp-main/admin/config)：每个 yml 的关键项
- [权限与命令](/docs/plugins/sfp-main/admin/permissions)：给管理组发权限
