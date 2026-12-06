#!/usr/bin/env python3
r"""把游戏服的 plugins/ 同步到本机 .plugin-inspect/，方便离线探查配置。

用法：
    python scripts/sync_plugins.py
    python scripts/sync_plugins.py --dry-run

特点：
- 源文件来自 \\WIN-QCLLAKI0B0G\d\xlpy\xlpy_vanilla\server\plugins
- 跳过数据库及其伴随文件（*.db / *.db-shm / *.db-wal / *.duckdb / *.mv.db / *.lck 等）
- 只复制“目标不存在”或“大小/修改时间不同”的文件，不删除目标目录里的东西
- 目标目录 .plugin-inspect/ 已在 .gitignore 中，不会进仓库
"""

from __future__ import annotations

import argparse
import fnmatch
import os
import shutil
import sys
from pathlib import Path

SOURCE = Path(r"\\WIN-QCLLAKI0B0G\d\xlpy\xlpy_vanilla\server\plugins")
DEST = Path(__file__).resolve().parents[1] / ".plugin-inspect"

# 数据库本体、WAL/SHM 伴随文件、锁文件都不需要同步。
SKIP_PATTERNS = (
    "*.db",
    "*.db-shm",
    "*.db-wal",
    "*.duckdb",
    "*.duckdb.wal",
    "*.mv.db",
    "*.lck",
)


def is_skipped(name: str) -> bool:
    lowered = name.lower()
    return any(fnmatch.fnmatch(lowered, pattern) for pattern in SKIP_PATTERNS)


def sync(source: Path, dest: Path, dry_run: bool = False) -> tuple[int, int, int]:
    if not source.is_dir():
        raise SystemExit(f"源目录不可访问：{source}")

    copied = skipped = unchanged = 0
    dest.mkdir(parents=True, exist_ok=True)

    for root, dirs, files in os.walk(source):
        rel_dir = Path(root).relative_to(source)
        out_dir = dest / rel_dir
        if not dry_run:
            out_dir.mkdir(parents=True, exist_ok=True)

        for name in files:
            if is_skipped(name):
                skipped += 1
                continue

            src_file = Path(root) / name
            dst_file = out_dir / name
            try:
                src_stat = src_file.stat()
            except OSError as exc:
                print(f"! 无法读取 {src_file}: {exc}", file=sys.stderr)
                continue

            need_copy = True
            if dst_file.exists():
                dst_stat = dst_file.stat()
                need_copy = (
                    src_stat.st_size != dst_stat.st_size
                    or src_stat.st_mtime_ns != dst_stat.st_mtime_ns
                )

            if not need_copy:
                unchanged += 1
                continue

            if dry_run:
                print(f"[dry-run] {src_file.relative_to(source)}")
            else:
                shutil.copy2(src_file, dst_file)
                print(f"+ {src_file.relative_to(source)}")
            copied += 1

    return copied, skipped, unchanged


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", type=Path, default=SOURCE, help="插件目录（默认游戏服路径）")
    parser.add_argument("--dest", type=Path, default=DEST, help="本机目标目录")
    parser.add_argument("--dry-run", action="store_true", help="只列出会复制的文件，不实际写入")
    args = parser.parse_args()

    copied, skipped, unchanged = sync(args.source, args.dest, args.dry_run)
    mode = "（dry-run，未实际写入）" if args.dry_run else ""
    print(f"\n完成{mode}：复制 {copied} 个，跳过数据库/锁文件 {skipped} 个，未变化 {unchanged} 个。")
    print(f"目标目录：{args.dest}")


if __name__ == "__main__":
    main()
