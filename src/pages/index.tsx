import React from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';

const features = [
  {
    title: '友好公平',
    desc: '玩家守则写清楚了什么能做、什么不能做，四档处罚标准对每个人都一样。骂人、作弊、破坏他人成果都会被处理。',
    icon: 'M12 3l7 4v5c0 4.2-2.9 7.9-7 9-4.1-1.1-7-4.8-7-9V7l7-4zM9 12l2 2 4-4',
    accent: 'from-blue-500 to-cyan-500',
  },
  {
    title: '三种登录',
    desc: '离线、正版、LittleSkin 都能进服，同一用户名只能绑定一种方式，账号数据互不干扰，并且全部带二次密码保护。',
    icon: 'M4 6h16v12H4zM8 10h8M8 14h5',
    accent: 'from-indigo-500 to-purple-500',
  },
  {
    title: '玩家决策',
    desc: '服务器怎么改由玩家一起决定：提出建议后 168 小时内（节假日、寒暑假 24 小时内）服主会回复，通过的建议尽快实装。',
    icon: 'M4 5h16v10H8l-4 4V5zM8 9h8M8 12h5',
    accent: 'from-emerald-500 to-teal-500',
  },
];

export default function Home(): React.ReactElement {
  const {siteConfig} = useDocusaurusContext();

  return (
    <Layout title="首页" description={siteConfig.tagline}>
      <div className="bg-white dark:bg-slate-950">
      <section className="relative overflow-hidden bg-linear-to-b from-slate-50 via-white to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-900">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[52rem] -translate-x-1/2 rounded-full bg-blue-400/20 blur-3xl dark:bg-blue-500/10"
        />
        <div className="relative mx-auto max-w-5xl px-6 py-24 text-center sm:py-32">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/70 px-4 py-1.5 text-xs font-medium text-blue-700 shadow-sm dark:border-blue-900 dark:bg-slate-900/70 dark:text-blue-300">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
            Wiki 已上线
          </span>
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl dark:text-white">
            {siteConfig.title}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            友好、公平、有活力的 MC 生存冒险社区。进服前请先读完守则，再挑一种登录方式进服，最后看看本服的特色玩法。
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/docs/intro"
              className="rounded-xl bg-blue-600 px-7 py-3 text-base font-semibold text-white! shadow-lg shadow-blue-600/25 transition hover:-translate-y-0.5 hover:bg-blue-700 hover:no-underline!">
              开始阅读
            </Link>
            <Link
              to="/docs/rules"
              className="rounded-xl border border-slate-300 bg-white px-7 py-3 text-base font-semibold text-slate-800! transition hover:-translate-y-0.5 hover:border-slate-400 hover:no-underline! dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100! dark:hover:border-slate-500">
              玩家守则
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900">
              <div
                className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br ${f.accent} text-white shadow-md`}>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-6 w-6">
                  <path d={f.icon} />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/60">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              两分钟进服
            </h2>
            <p className="mt-4 text-slate-600 dark:text-slate-300">
              安装好客户端、登录账号后，在「多人游戏 → 添加服务器」里填入下面的地址就能进服。
              服务器同时支持离线、正版与 LittleSkin 登录。
            </p>
            <ul className="mt-6 space-y-3 text-sm text-slate-600 dark:text-slate-400">
              <li className="flex gap-3">
                <span className="mt-0.5 text-blue-600 dark:text-blue-400">①</span>
                先读一遍[玩家游玩守则](/docs/rules)，避免开局就违规
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 text-blue-600 dark:text-blue-400">②</span>
                按登录方式登录，首次进入设置二次密码
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 text-blue-600 dark:text-blue-400">③</span>
                填入服务器地址，进服开玩
              </li>
            </ul>
            <Link
              to="/docs/play/join"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-blue-600! hover:no-underline! dark:text-blue-400!">
              查看登录与进服文档
              <span aria-hidden>→</span>
            </Link>
          </div>
          <pre className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900 p-6 text-sm leading-relaxed text-slate-100 shadow-xl">
            <code>{`# 主线路
starfallplain.cn

# 主线路卡顿时用备用线路
mc.u616150.nyat.app`}</code>
          </pre>
        </div>
      </section>
      </div>
    </Layout>
  );
}
