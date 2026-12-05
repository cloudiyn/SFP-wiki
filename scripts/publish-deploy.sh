#!/usr/bin/env bash
#
# 构建站点，并把 build/ 强制推送到 deploy 分支。
# 宝塔「网站 → Git 创建」拉取这个分支，站点根目录就是构建产物，服务器上不需要 Node。
#
# 用法：
#   bash scripts/publish-deploy.sh
#   REMOTE=git@github.com:cloudiyn/SFP-wiki.git bash scripts/publish-deploy.sh
#
# 前提：本机能非交互推送（已配 SSH key，或 git credential manager 已登录 GitHub）。
set -euo pipefail

cd "$(dirname "$0")/.."

REMOTE="${REMOTE:-$(git remote get-url origin)}"
BRANCH="${BRANCH:-deploy}"

echo "==> 构建（npm run build）"
npm run build

echo "==> 把 build/ 提交成 $BRANCH 分支"
rm -rf build/.git
git -C build init -q
git -C build checkout -q -b "$BRANCH"
git -C build add -A
git -C build -c user.name=deploy -c user.email=deploy@local \
  commit -qm "deploy $(date '+%Y-%m-%d %H:%M:%S')"

echo "==> 推送到 $REMOTE（$BRANCH）"
git -C build push -f "$REMOTE" "$BRANCH"
rm -rf build/.git

echo
echo "完成。宝塔部署脚本用：git fetch origin $BRANCH && git reset --hard origin/$BRANCH"
