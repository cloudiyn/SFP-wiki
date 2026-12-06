---
title: 注册与设置 GitHub 账号
sidebar_label: 注册与设置账号
description: 注册 GitHub、验证邮箱、保护隐私、开启两步验证
---

# 注册与设置 GitHub 账号

已有账号可以跳过，直接看[5 分钟改第一篇](/practical/github/start)。

## 注册

1. 打开 [github.com/signup](https://github.com/signup)
2. 填邮箱、密码（至少 15 位；或 8 位以上且同时包含数字和小写字母）
3. 取一个用户名（Username）。它会出现在你的主页地址和提交记录里，例如 `https://github.com/yourname`
4. 完成人机验证，输入邮箱收到的验证码

用户名建议用英文、数字、短横线，短一点好记；以后可以改，但改完主页地址也会变。

## 验证邮箱

注册后 GitHub 会发一封验证邮件。没收到时：

- 先看垃圾邮件、广告邮件文件夹
- QQ 邮箱有时会拦截，可以在邮箱设置里把 `github.com` 加入白名单
- 登录 GitHub 后，在 Settings → Emails 里点 **Resend verification email**

邮箱没验证会影响部分功能，建议第一时间处理。

## 保护隐私（建议）

提交记录会带上你的邮箱。不想公开的话：

1. 打开 Settings → Emails
2. 勾选 **Keep my email addresses private**
3. 勾选 **Block command line pushes that expose my email**

开启后，GitHub 会给你一个 `12345678+yourname@users.noreply.github.com` 形式的专用邮箱，网页提交会自动使用它。

头像、昵称、个人简介都是可选的，不填也能正常贡献。

## 开启两步验证（强烈建议）

账号被盗后，别人可以用你的名义提 PR、改仓库。开启 2FA 只需要几分钟：

1. Settings → Password and authentication
2. 点 **Enable two-factor authentication**
3. 用手机上的验证器 App（Microsoft Authenticator、Google Authenticator、1Password 等）扫描二维码
4. 输入 App 上显示的 6 位数字
5. **把恢复码（recovery codes）抄下来**，离线保存

恢复码是手机丢失后找回账号的唯一办法。不要截图放在网盘里。

## 中国大陆访问

GitHub 在国内有时会慢或打不开。可以：

- 换网络环境，或使用自己合法的网络工具
- 只改文字的话，网页偶尔慢一点也能完成，不必强求速度
- 不要购买「代注册」「代实名」的账号，容易丢账号，也可能违反平台规则

## 常见问题

| 问题 | 处理 |
| --- | --- |
| 收不到验证码 | 检查垃圾箱；换邮箱；在 Settings → Emails 重发 |
| 用户名被占用 | 换一个，加数字或短横线 |
| 忘记密码 | 登录页点 Forgot password，用邮箱重置 |
| 手机丢了、2FA 用不了 | 用当初保存的恢复码；没有恢复码只能联系 GitHub 支持 |
| 不想用了 | Settings → Account → Delete account；删除前先备份自己的仓库 |
