import React from 'react';
import Link from '@docusaurus/Link';

export type ManualItem = {
  /** 大标题，如「玩家手册」 */
  title: string;
  /** 一句话说明这本手册管什么 */
  desc: string;
  /** 目标地址 */
  to: string;
  /** 24x24 图标路径（stroke，无 fill） */
  icon: string;
  /** 主要入口用实色按钮，其余用描边 */
  primary?: boolean;
};

const playerIcon =
  'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21v-2a6 6 0 016-6h4a6 6 0 016 6v2';
const adminIcon =
  'M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 11-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 110-4h.09a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 114 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 110 4h-.09a1.65 1.65 0 00-1.51 1z';

const pluginIcon = 'M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zM12 12l8-4.5M12 12v9M12 12L4 7.5';
const loginIcon =
  'M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M10 17l5-5-5-5M15 12H3';

export const icons = {
  player: playerIcon,
  admin: adminIcon,
  plugin: pluginIcon,
  login: loginIcon,
};

/**
 * 手册选择器：把「玩家手册 / 腐竹手册」之类的大入口做成整行大按钮。
 * 用法（在 .md / .mdx 里）：
 *   import ManualSwitch, {icons} from '@site/src/components/ManualSwitch';
 *   <ManualSwitch items={[{title: '玩家手册', desc: '…', to: '/x', icon: icons.player, primary: true}]} />
 */
export default function ManualSwitch({items}: {items: ManualItem[]}): React.ReactElement {
  return (
    <div className="not-prose my-8 flex flex-col gap-4">
      {items.map((it) => (
        <Link
          key={it.to}
          to={it.to}
          className={
            it.primary
              ? 'group flex items-center gap-5 rounded-2xl bg-linear-to-r from-blue-600 to-indigo-600 px-6 py-6 text-white! shadow-lg shadow-blue-600/25 transition hover:-translate-y-0.5 hover:no-underline! hover:shadow-xl dark:from-blue-600 dark:to-indigo-600'
              : 'group flex items-center gap-5 rounded-2xl border border-slate-200 bg-white px-6 py-6 text-slate-900! shadow-sm transition hover:-translate-y-0.5 hover:border-blue-400! hover:no-underline! hover:shadow-lg dark:border-slate-700 dark:bg-slate-900 dark:text-white! dark:hover:border-blue-500!'
          }>
          <span
            className={
              it.primary
                ? 'flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/20 text-white'
                : 'flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400'
            }>
            <svg
              aria-hidden
              focusable="false"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6">
              <path d={it.icon} />
            </svg>
          </span>
          <span className="flex-1">
            <span className="block text-xl font-bold tracking-tight">{it.title}</span>
            <span
              className={
                it.primary
                  ? 'mt-1 block text-sm leading-relaxed text-blue-50'
                  : 'mt-1 block text-sm leading-relaxed text-slate-500 dark:text-slate-400'
              }>
              {it.desc}
            </span>
          </span>
          <span
            aria-hidden
            className={
              it.primary
                ? 'text-2xl transition group-hover:translate-x-1'
                : 'text-2xl text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-500'
            }>
            →
          </span>
        </Link>
      ))}
    </div>
  );
}
