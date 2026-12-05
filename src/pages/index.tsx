import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';

type Section = {
  title: string;
  desc: string;
  to: string;
  cta: string;
  icon: string;
  accent: string;
  links: {label: string; to: string}[];
};

const sections: Section[] = [
  {
    title: '游玩文档',
    desc: '进服前必读：玩家守则、登录方式、进服地址，以及本服的世界种子、玩家决策与举报制度。',
    to: '/guide',
    cta: '开始阅读',
    icon: 'M4 5h16v14H4zM4 9h16M9 9v10',
    accent: 'from-blue-500 to-cyan-500',
    links: [
      {label: '玩家游玩守则', to: '/guide/rules'},
      {label: '登录方式', to: '/guide/play/login'},
      {label: '进服地址', to: '/guide/play/join'},
      {label: '本服特色', to: '/guide/features'},
    ],
  },
  {
    title: '插件文档',
    desc: '服里两个自研插件的完整说明：SFP-main 的菜单、传送、假人系统，SFP-login 的登录认证与部署。',
    to: '/plugins',
    cta: '查看插件文档',
    icon: 'M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zM12 12l8-4.5M12 12v9M12 12L4 7.5',
    accent: 'from-indigo-500 to-purple-500',
    links: [
      {label: 'SFP-main 玩家手册', to: '/plugins/sfp-main/player'},
      {label: 'SFP-main 腐竹手册', to: '/plugins/sfp-main/admin'},
      {label: 'SFP-login 玩家指南', to: '/plugins/sfp-login/player'},
      {label: 'SFP-login 腐竹手册', to: '/plugins/sfp-login/admin/install'},
    ],
  },
  {
    title: '镜像文档',
    desc: '为模组开发爱好者准备的中文镜像：NeoForge 官方文档的本地翻译版，离线可查。',
    to: '/mod',
    cta: '进入镜像文档',
    icon: 'M4 6h7v13H4zM13 6h7v13h-7zM4 3h16',
    accent: 'from-emerald-500 to-teal-500',
    links: [
      {label: 'NeoForge 介绍', to: '/mod'},
      {label: '注册表（Registries）', to: '/mod/neoforge/registries'},
    ],
  },
];

/** 首页「服务器掠影」：横向无限滚动的实拍图 */
const gallery = [
  {src: '/img/gallery/anniversary-front.webp', alt: '星落平原一周年合影（正面）', caption: '一周年合影 · 正面'},
  {src: '/img/gallery/anniversary-side.webp', alt: '星落平原一周年合影（侧面）', caption: '一周年合影 · 侧面'},
  {src: '/img/gallery/group.webp', alt: '玩家在主城台阶前的合影', caption: '玩家合影'},
];

export default function Home(): React.ReactElement {
  const {siteConfig} = useDocusaurusContext();
  const baseUrl = useBaseUrl('/');
  const [paused, setPaused] = React.useState(false);

  return (
    <Layout title="首页" description={siteConfig.tagline}>
      <div className="bg-white dark:bg-slate-950">
        <section className="relative overflow-hidden bg-linear-to-b from-slate-50 via-white to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[52rem] -translate-x-1/2 rounded-full bg-blue-400/20 blur-3xl dark:bg-blue-500/10"
          />
          <div className="relative mx-auto max-w-5xl px-6 py-20 text-center sm:py-24">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/70 px-4 py-1.5 text-xs font-medium text-blue-700 shadow-sm dark:border-blue-900 dark:bg-slate-900/70 dark:text-blue-300">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
              Wiki 已上线
            </span>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl dark:text-white">
              {siteConfig.title}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              友好、公平、有活力的 MC 生存冒险社区。下面是三个独立的文档板块，按你需要的那一个进去看。
            </p>
            <form
              role="search"
              action={useBaseUrl('/search/')}
              method="get"
              className="mx-auto mt-8 flex max-w-xl items-center gap-2 rounded-full border border-slate-200 bg-white p-1.5 shadow-sm transition focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-900">
              <svg
                aria-hidden
                focusable="false"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                className="ml-3 h-5 w-5 shrink-0 text-slate-400">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                type="search"
                name="q"
                aria-label="搜索文档"
                placeholder="搜索：假人、传送、登录……"
                className="min-w-0 flex-1 border-0 bg-transparent px-2 py-2 text-base text-slate-900 outline-none placeholder:text-slate-500 dark:text-slate-100 dark:placeholder:text-slate-400"
              />
              <button
                type="submit"
                className="rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-700">
                搜索
              </button>
            </form>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 pt-6 pb-10">
          <div className="grid gap-8 rounded-2xl border border-slate-200 bg-slate-50 p-7 sm:p-8 lg:grid-cols-[1.1fr_1fr] lg:items-center dark:border-slate-800 dark:bg-slate-950/60">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-semibold text-red-700 dark:border-red-900 dark:bg-red-950/50 dark:text-red-300">
                <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                必读 · 进服前
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                两分钟进服
              </h2>
              <p className="mt-3 text-slate-600 dark:text-slate-300">
                服务器地址不放在首页，先把下面三件事做完。尤其是第一条 ——
                <Link to="/guide/rules" className="font-semibold text-red-600! hover:no-underline! dark:text-red-400!">
                  读完守则再进服
                </Link>
                ，大多数处罚都是没读守则踩出来的。
              </p>
              <ol className="mt-6 space-y-3 text-sm text-slate-600 dark:text-slate-400">
                <li className="flex gap-3">
                  <span className="mt-0.5 text-red-600 dark:text-red-400">①</span>
                  <span>
                    读完
                    <Link to="/guide/rules" className="font-medium text-blue-600! hover:no-underline! dark:text-blue-400!">
                      玩家游玩守则
                    </Link>
                    ：辱骂刷屏、开挂偷家、资源垄断都在里面
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-0.5 text-red-600 dark:text-red-400">②</span>
                  <span>
                    选一种
                    <Link to="/guide/play/login" className="font-medium text-blue-600! hover:no-underline! dark:text-blue-400!">
                      登录方式
                    </Link>
                    （离线 / 正版 / LittleSkin），第一次进服设置二次密码
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-0.5 text-red-600 dark:text-red-400">③</span>
                  <span>
                    到
                    <Link to="/guide/play/join" className="font-medium text-blue-600! hover:no-underline! dark:text-blue-400!">
                      进服地址
                    </Link>
                    页拿地址，主线路卡顿就换备用线路
                  </span>
                </li>
              </ol>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/guide/rules"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white! shadow-md shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700 hover:no-underline!">
                  先读玩家游玩守则
                  <span aria-hidden>→</span>
                </Link>
                <Link
                  to="/guide/play/join"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700! transition hover:border-blue-400 hover:text-blue-600! hover:no-underline! dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200! dark:hover:border-blue-500 dark:hover:text-blue-400!">
                  我已读完，去拿地址
                </Link>
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">这四条最容易踩</h3>
              <ul className="mt-4 list-none space-y-3 pl-0 text-sm text-slate-600 dark:text-slate-400">
                <li className="flex items-center justify-between gap-3">
                  <span>辱骂、刷屏、引战</span>
                  <span className="shrink-0 rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">1 级</span>
                </li>
                <li className="flex items-center justify-between gap-3">
                  <span>偷东西、无故杀人</span>
                  <span className="shrink-0 rounded-md bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800 dark:bg-amber-950 dark:text-amber-300">2 级</span>
                </li>
                <li className="flex items-center justify-between gap-3">
                  <span>开挂、恶性 bug、资源垄断</span>
                  <span className="shrink-0 rounded-md bg-orange-100 px-2 py-0.5 text-xs font-medium text-orange-800 dark:bg-orange-950 dark:text-orange-300">3 级</span>
                </li>
                <li className="flex items-center justify-between gap-3">
                  <span>现实货币交易、违法言论</span>
                  <span className="shrink-0 rounded-md bg-red-100 px-2 py-0.5 text-xs font-medium text-red-800 dark:bg-red-950 dark:text-red-300">4 级</span>
                </li>
              </ul>
              <Link
                to="/guide/rules"
                className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-blue-600! hover:no-underline! dark:text-blue-400!">
                完整处罚标准
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 pb-16">
          <div className="grid gap-6 lg:grid-cols-3">
            {sections.map((s) => (
              <div
                key={s.title}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900">
                <div
                  className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br ${s.accent} text-white shadow-md`}>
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
                    <path d={s.icon} />
                  </svg>
                </div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">{s.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{s.desc}</p>
                <ul className="mt-5 mb-6 space-y-2 text-sm">
                  {s.links.map((l) => (
                    <li key={l.to}>
                      <Link
                        to={l.to}
                        className="text-slate-700! hover:text-blue-600! hover:no-underline! dark:text-slate-300! dark:hover:text-blue-400!">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  to={s.to}
                  className="mt-auto inline-flex items-center gap-2 self-start rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white! shadow-md shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700 hover:no-underline!">
                  {s.cta}
                  <span aria-hidden>→</span>
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className="relative overflow-hidden border-t border-slate-200 bg-slate-50 py-16 dark:border-slate-800 dark:bg-slate-900/40">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <img
              src={baseUrl + 'img/anniversary-banner.png'}
              alt="星落平原服务器一周年"
              className="mx-auto h-24 w-auto sm:h-32"
            />
            <p className="mt-4 text-slate-600 dark:text-slate-300">
              一周年合影、一起盖过的建筑 —— 都是服务器里真实的画面。
            </p>
          </div>
          <div className="sfp-marquee mt-10 overflow-hidden">
            <div className={`sfp-marquee-track${paused ? ' is-paused' : ''}`}>
              {[...gallery, ...gallery].map((g, i) => (
                <figure key={g.src + i} className="mr-6 w-[368px] shrink-0">
                  <img
                    src={baseUrl + g.src.slice(1)}
                    alt={g.alt}
                    loading="lazy"
                    className="h-[207px] w-full rounded-xl object-cover shadow-lg shadow-slate-900/10 ring-1 ring-black/5"
                  />
                  <figcaption className="mt-2 text-center text-xs text-slate-500 dark:text-slate-400">
                    {g.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setPaused((v) => !v)}
              aria-pressed={paused}
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-blue-400 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500 dark:hover:text-blue-400">
              <svg
                aria-hidden
                focusable="false"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4">
                {paused ? (
                  <path d="M8 5v14l11-7z" />
                ) : (
                  <path d="M7 5h4v14H7zM13 5h4v14h-4z" />
                )}
              </svg>
              {paused ? '继续滚动' : '暂停滚动'}
            </button>
          </div>
        </section>
      </div>
    </Layout>
  );
}
