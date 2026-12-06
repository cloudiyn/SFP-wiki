---
title: 贡献常见问题
sidebar_label: 常见问题
description: 仓库私有、Fork 落后、冲突、权限 403、大文件、2FA 等贡献过程中的常见问题
---

# 贡献常见问题

## 仓库相关

### 打开仓库是 404，或者不能 Fork

仓库可能还是 **Private**（私有）。外部贡献者只能给公开仓库提 PR。

解决办法（需要维护者操作）：

1. 仓库 Settings → General → 最下方 **Change repository visibility → Change to public**
2. 或者把你加为 Collaborator：Settings → Collaborators → Add people

私有仓库改成公开前，维护者要确认历史提交里没有密钥、密码、服务器配置等敏感信息。

### 可以直接在线上网站改吗

不行。线上是构建产物，改了也会被下一次部署覆盖。所有修改都要走仓库 + PR。

### 我可以只开 Issue、不改文件吗

可以。发现页面报错、链接失效、内容有疑问，开 Issue 描述清楚就行，不用动代码。

## Fork 与同步

### Fork 之后原仓库更新了，我的副本落后

网页：打开你的 Fork，点 **Sync fork → Update branch**。

GitHub Desktop：**Fetch origin**，然后 **Branch → Update from main**。

### 提示 This branch is out-of-date

不影响提 PR，但建议先同步再改，减少冲突。

### 我的 Fork 里有很多旧分支

可以在 Fork 的 Branches 页面删掉已经合并的分支，保持干净。

## PR 相关

### PR 里出现了很多我没改的文件

常见原因：

- 分支是从很旧的 `main` 拉的，包含了别人的提交
- 改错了分支，把无关改动一起提交了

处理：从最新的 `main` 重新开分支，只放你要的改动；或者请维护者帮忙 rebase。

### 提示 403 / Permission denied

多半是往原仓库 `cloudiyn/SFP-wiki` 推送，而不是你自己的 Fork。检查远程地址：

```bash
git remote -v
```

应该是 `https://github.com/你的用户名/SFP-wiki.git`。

### 一个 PR 可以改多个板块吗

可以，但最好主题一致。比如「统一修正登录相关页面的错别字」没问题；「改守则 + 加插件文档 + 调首页样式」建议拆成三个 PR。

### PR 很久没人理

一周左右可以在 PR 里礼貌留言一次。维护者可能只是没看到通知。

### 合并后我的分支还要留着吗

不用，合并后可以删除。下次改动从最新 `main` 重新开分支。

## 文件与格式

### 可以上传 Word / PDF 吗

文档站只认 Markdown。Word 内容请转成 Markdown；PDF 更适合放到网盘，然后在文档里给链接。

### 图片多大合适

单张建议 300 KB 以内，最大不超过 1–2 MB。优先 WebP，其次压缩后的 JPG/PNG。不要传视频和原始工程文件。

### 为什么我的表格/提示框没渲染

- 表格第二行少了 `| --- |`
- 提示框没有闭合 `:::`，或闭合前没留空行
- 列表/表格前少了空行

### 构建报错 Expected a closing tag

正文里的 `<玩家名>` 被当成 HTML 标签了。用反引号包起来：`` `<玩家名>` ``。

### 搜索搜不到新页面

本地搜索索引在 `npm run build` 时生成，`npm start` 下搜不到是正常的。线上要等部署完成后再搜。

## 账号相关

### 收不到 GitHub 验证邮件

检查垃圾箱；QQ 邮箱可能拦截，把 `github.com` 加白名单；在 Settings → Emails 重发。

### 手机丢了，2FA 进不去

用注册时保存的恢复码（recovery codes）。没有恢复码只能联系 GitHub 支持，所以开启 2FA 时一定要把恢复码离线保存。

### 提交记录暴露了邮箱

Settings → Emails 勾选 **Keep my email addresses private**，之后的提交会使用 `users.noreply.github.com` 邮箱。已经公开的历史提交无法批量改邮箱，介意的话只能重写历史。

## 其他

### 改完多久能上线

合并进 `main` 后会自动构建部署，通常几分钟。构建失败时线上保持旧版本，维护者会收到通知。

### 我可以新增一个板块吗

可以，但涉及配置，建议先开 Issue 讨论。新增板块通常要改：

1. `docusaurus.config.ts` 加一个 docs 实例
2. 新建 `sidebars.xxx.ts`
3. 顶部导航、页脚、本地搜索的 `docsRouteBasePath` / `docsDir`
4. 首页入口和关于页说明

具体步骤可以直接问维护者，或参考现有板块的配置。
