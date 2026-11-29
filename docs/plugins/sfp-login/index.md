---
slug: /plugins/sfp-login
title: SFP-login 总览
sidebar_label: 插件总览
---

**SFP-login** 是服务器在用的**登录认证插件**，跑在 Velocity 代理上（不是 Paper 后端插件），负责「谁在登录、用什么方式登录、认证完成前把玩家放在哪里」。

它是开源项目 **HyperZoneLogin** 的 fork（AGPL-3.0），上游文档在 [docs.h2l.icu](https://docs.h2l.icu)，本仓库为 [github.com/cloudiyn/SFP-login](https://github.com/cloudiyn/SFP-login)。

:::info 和 SFP-main 的关系
SFP-main 装在后端 Paper 服务器上，管菜单、传送、清扫、假人、处罚；
SFP-login 装在 Velocity 代理上，管登录与代理层防护。两者互不依赖，可以只装一个。
:::

## 它能做什么

| 能力 | 说明 |
| --- | --- |
| 离线 / 本地账号 | `/register` 注册、`/login` 登录、改密码、注销、邮箱找回、可选的 TOTP 二步验证 |
| 正版验证 | 走 Mojang / LittleSkin / Ely.by 等 Yggdrasil 服务，可同时配多个入口 |
| 基岩版接入 | 通过 Floodgate 把基岩版玩家视为已认证通道 |
| 统一档案 | 三种登录方式落在同一张档案表里，UUID 与皮肤统一处理 |
| 认证等待区 | 未认证玩家被固定在等待服（Limbo / 大厅），认证后按规则回到目标服 |
| 代理层防护 | 连接限流、同 IP 会话上限、异常用户名拦截、认证失败联动冷却 |
| 数据迁移 | 可从 MinecraftLink / 旧 ML / AuthMe 导入账号 |

## 文档入口

| 手册 | 适合谁 | 从哪开始 |
| --- | --- | --- |
| [玩家指南](/docs/plugins/sfp-login/player) | 玩家 | 注册、登录、改密码、找回密码、二步验证 |
| [腐竹手册：安装](/docs/plugins/sfp-login/admin/install) | 腐竹 | 装代理插件、选数据库、选工作模式 |
| [腐竹手册：配置](/docs/plugins/sfp-login/admin/config) | 腐竹 | 逐项配置说明 |
| [腐竹手册：命令与权限](/docs/plugins/sfp-login/admin/commands) | 腐竹 / 管理 | 玩家命令、管理命令、权限节点 |
| [腐竹手册：排错](/docs/plugins/sfp-login/admin/troubleshoot) | 腐竹 | 卡等待服、运行库下载失败、配置不生效 |

## 架构一眼看懂

```mermaid
flowchart LR
    P[玩家客户端] --> V[Velocity 代理]
    V --> M[主插件 hyperzonelogin]
    M --> A1[认证模块<br/>auth-offline / auth-yggd / auth-floodgate]
    M --> A2[可选模块<br/>safe / profile-skin / data-merge]
    M --> W[等待服 / Limbo]
    M --> S[后端服务器群]
    M <--> DB[(SQLite / MySQL / MariaDB)]
```

主插件只做「流程编排 + 数据库 + 文案」，具体登录方式由模块提供。模块是**独立的 Velocity 插件**，各打各的 jar，不是主插件里的一段代码——所以装几个模块就要放几个 jar。

## 模块一览

| 模块 | 插件 id | 作用 |
| --- | --- | --- |
| 主插件 | `hyperzonelogin` | 流程编排、数据库、档案、文案、`/hzl` 命令 |
| 离线认证 | `hzl-auth-offline` | 本地账号注册登录、邮箱找回、TOTP、短期会话 |
| 正版认证 | `hzl-auth-yggd` | Yggdrasil（Mojang / LittleSkin / Ely.by / 自建） |
| 基岩版认证 | `hzl-auth-floodgate` | 识别 Floodgate 玩家，免密放行 |
| 安全防护 | `hzl-safe` | 连接限流、同 IP 上限、用户名校验、失败冷却 |
| 皮肤处理 | `hzl-profile-skin` | 皮肤抓取、修补、缓存与应用 |
| 数据迁移 | `hzl-data-merge` | 从旧系统导入账号数据 |
| 本地测试 | `vc-runtest` | 开发用，起一个测试用 Velocity |

## 运行要求

| 项目 | 要求 |
| --- | --- |
| 代理 | Velocity（API 4.1，Java 25 构建） |
| Java | 25 |
| 数据库 | SQLite（默认，单机够用）或 MySQL / MariaDB（多代理共享） |
| 可选前置 | LimboAPI（等待服）、Floodgate（基岩版） |

:::warning 第一次启动需要外网
主插件是**普通 jar**，不含第三方运行库。首次启动时会把 Configurate、Exposed、JDBC 驱动、Hikari、Kotlin 运行库等下载到 `plugins/hyperzonelogin/libs/`。内网 / 无外网的机器要先手动填好这个目录，见[安装](/docs/plugins/sfp-login/admin/install#运行库缓存)。
:::
