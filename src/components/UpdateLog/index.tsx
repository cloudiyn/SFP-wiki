import React from 'react';

// raw 分支地址会被 GitHub CDN 缓存较久，manifest 走公开 contents API（无需令牌，带 CORS）
const MANIFEST_API_URL =
  'https://api.github.com/repos/Starfallplain/starfallplain-updatelog/contents/dist/manifest.json?ref=dist';
const MANIFEST_RAW_URL =
  'https://raw.githubusercontent.com/Starfallplain/starfallplain-updatelog/refs/heads/dist/dist/manifest.json';
const CHANGELOG_URL =
  'https://raw.githubusercontent.com/Starfallplain/starfallplain-updatelog/{commit}/dist/changelog.json';
const CACHE_KEY = 'sfp-updatelog-cache';
const POLL_INTERVAL = 5 * 60 * 1000;

type LogItem = {date: string; seq: number; title: string; markdown: string};
type Changelog = {updatedAt: string; items: LogItem[]};
type Manifest = {sha256: string; commit: string; builtAt: string};
type Cached = {sha256: string; changelog: Changelog; checkedAt: number};

async function fetchText(url: string) {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch(url, {signal: controller.signal, cache: 'no-store'});
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return await response.text();
  } finally {
    window.clearTimeout(timeout);
  }
}

async function sha256Hex(text: string) {
  const subtle = window.crypto?.subtle;
  if (!subtle) {
    return null;
  }
  const bytes = new TextEncoder().encode(text);
  const digest = await subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

function relativeTime(target: number, now: number) {
  const diff = Math.max(0, now - target);
  const minute = 60 * 1000;
  const hour = 60 * minute;
  const day = 24 * hour;
  if (diff < minute) {
    return '刚刚';
  }
  if (diff < hour) {
    return `${Math.floor(diff / minute)} 分钟前`;
  }
  if (diff < day) {
    return `${Math.floor(diff / hour)} 小时前`;
  }
  if (diff < 30 * day) {
    return `${Math.floor(diff / day)} 天前`;
  }
  return new Date(target).toLocaleDateString('zh-CN');
}

function logTime(date: string, now: number) {
  const timestamp = new Date(`${date}T00:00:00+08:00`).getTime();
  if (Number.isNaN(timestamp)) {
    return date;
  }
  return relativeTime(timestamp, now);
}

function MarkdownBody({markdown}: {markdown: string}) {
  const [html, setHtml] = React.useState('');

  React.useEffect(() => {
    let active = true;
    void (async () => {
      try {
        const [{marked}, {default: DOMPurify}] = await Promise.all([
          import('marked'),
          import('dompurify'),
        ]);
        const rendered = await marked.parse(markdown, {gfm: true, breaks: true});
        if (active) {
          setHtml(DOMPurify.sanitize(rendered));
        }
      } catch {
        // 渲染失败时下面会回退成纯文本
      }
    })();
    return () => {
      active = false;
    };
  }, [markdown]);

  if (!html) {
    return <p className="whitespace-pre-wrap text-sm text-slate-600 dark:text-slate-300">{markdown}</p>;
  }
  return (
    <div
      className="sfp-updatelog-markdown text-sm text-slate-700 dark:text-slate-200"
      dangerouslySetInnerHTML={{__html: html}}
    />
  );
}

export default function UpdateLogCard() {
  const [changelog, setChangelog] = React.useState<Changelog | null>(null);
  const [sha256, setSha256] = React.useState('');
  const [checkedAt, setCheckedAt] = React.useState<number | null>(null);
  const [notice, setNotice] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const [now, setNow] = React.useState(Date.now());
  const inFlight = React.useRef(false);
  const timer = React.useRef<number | null>(null);
  const stateRef = React.useRef({changelog, sha256});
  stateRef.current = {changelog, sha256};

  React.useEffect(() => {
    try {
      const raw = window.localStorage.getItem(CACHE_KEY);
      if (!raw) {
        return;
      }
      const cached = JSON.parse(raw) as Cached;
      if (cached?.changelog?.items && Array.isArray(cached.changelog.items)) {
        setChangelog(cached.changelog);
        setSha256(cached.sha256 || '');
        setCheckedAt(cached.checkedAt || null);
      }
    } catch {
      // 缓存损坏就忽略
    }
  }, []);

  React.useEffect(() => {
    const tick = window.setInterval(() => setNow(Date.now()), 30 * 1000);
    return () => window.clearInterval(tick);
  }, []);

  const check = React.useCallback(async () => {
    if (inFlight.current) {
      return;
    }
    inFlight.current = true;
    try {
      let manifest: Manifest;
      try {
        const response = JSON.parse(await fetchText(MANIFEST_API_URL)) as {
          content?: string;
        };
        if (!response.content) {
          throw new Error('manifest api missing content');
        }
        manifest = JSON.parse(
          new TextDecoder().decode(
            Uint8Array.from(atob(response.content.replace(/\s/g, '')), (char) =>
              char.charCodeAt(0),
            ),
          ),
        ) as Manifest;
      } catch {
        manifest = JSON.parse(await fetchText(MANIFEST_RAW_URL)) as Manifest;
      }
      const previous = stateRef.current;
      if (!manifest.sha256 || manifest.sha256 === previous.sha256) {
        return;
      }

      const url = CHANGELOG_URL.replace('{commit}', manifest.commit || 'main');
      const changelogText = await fetchText(url);
      const computed = await sha256Hex(changelogText);
      if (computed && computed !== manifest.sha256) {
        throw new Error('changelog hash mismatch');
      }
      const fresh = JSON.parse(changelogText) as Changelog;
      if (!Array.isArray(fresh.items)) {
        throw new Error('invalid changelog');
      }

      setChangelog(fresh);
      setSha256(manifest.sha256);
      setNotice(Boolean(previous.changelog));
      try {
        window.localStorage.setItem(
          CACHE_KEY,
          JSON.stringify({sha256: manifest.sha256, changelog: fresh, checkedAt: Date.now()}),
        );
      } catch {
        // 浏览器禁用本地存储时只影响缓存
      }
    } catch {
      // 网络失败静默处理，保留旧内容
    } finally {
      setCheckedAt(Date.now());
      inFlight.current = false;
    }
  }, []);

  React.useEffect(() => {
    const start = () => {
      if (timer.current !== null) {
        window.clearInterval(timer.current);
      }
      timer.current = window.setInterval(() => void check(), POLL_INTERVAL);
    };
    const onVisibility = () => {
      if (document.hidden) {
        if (timer.current !== null) {
          window.clearInterval(timer.current);
          timer.current = null;
        }
      } else {
        void check();
        start();
      }
    };

    void check();
    start();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      if (timer.current !== null) {
        window.clearInterval(timer.current);
      }
    };
  }, [check]);

  React.useEffect(() => {
    if (!notice) {
      return;
    }
    const timeout = window.setTimeout(() => setNotice(false), 8000);
    return () => window.clearTimeout(timeout);
  }, [notice]);

  React.useEffect(() => {
    if (!open) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const items = changelog?.items ?? [];
  const recent = items.slice(0, 3);
  const grouped = React.useMemo(() => {
    const map = new Map<string, LogItem[]>();
    items.forEach((item) => {
      const list = map.get(item.date) || [];
      list.push(item);
      map.set(item.date, list);
    });
    return [...map.entries()];
  }, [items]);

  const openCard = () => setOpen(true);

  return (
    <>
      <div
        role="button"
        tabIndex={0}
        onClick={openCard}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openCard();
          }
        }}
        className="cursor-pointer rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-300">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
              最近更新
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              更新日志
            </h2>
          </div>
          <span className="shrink-0 text-sm font-semibold text-blue-600! dark:text-blue-400!">
            查看全部 →
          </span>
        </div>

        {recent.length > 0 ? (
          <ul className="mt-6 space-y-4">
            {recent.map((item) => (
              <li key={`${item.date}-${item.seq}`} className="text-sm">
                <div className="font-medium text-slate-800 dark:text-slate-100">{item.title}</div>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>{logTime(item.date, now)}</span>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 dark:bg-slate-800">
                    当日第 {item.seq} 更
                  </span>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">
            还没有读取到更新日志，稍后会自动重试。
          </p>
        )}

        <p className="mt-6 text-xs text-slate-400 dark:text-slate-500">
          {checkedAt ? `${relativeTime(checkedAt, now)}检查过` : '尚未检查'}
        </p>
      </div>

      {notice && (
        <div className="fixed bottom-5 right-5 z-[60] flex items-center gap-3 rounded-xl border border-blue-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-lg dark:border-blue-900 dark:bg-slate-900 dark:text-slate-200">
          更新日志有新内容
          <button
            type="button"
            onClick={() => {
              setNotice(false);
              setOpen(true);
            }}
            className="font-semibold text-blue-600! hover:no-underline! dark:text-blue-400!">
            查看
          </button>
        </div>
      )}

      {open && (
        <div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-slate-900/50 sm:items-center sm:p-6"
          onClick={() => setOpen(false)}>
          <div
            className="flex max-h-full w-full flex-col overflow-hidden rounded-t-2xl bg-white shadow-xl sm:max-h-[85vh] sm:max-w-3xl sm:rounded-2xl dark:bg-slate-900"
            onClick={(event) => event.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">更新日志</h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">按时间倒序 · ESC 关闭</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="关闭更新日志"
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 dark:hover:bg-slate-800 dark:hover:text-slate-200">
                ✕
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {grouped.map(([date, groupItems]) => (
                <section key={date} className="mb-7 last:mb-0">
                  <h3 className="mb-3 text-sm font-semibold text-slate-500 dark:text-slate-400">
                    {date}
                  </h3>
                  <div className="space-y-5">
                    {groupItems.map((item) => (
                      <article
                        key={`${item.date}-${item.seq}`}
                        className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/50">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="font-semibold text-slate-900 dark:text-white">{item.title}</h4>
                          <span className="rounded-full bg-white px-2 py-0.5 text-xs text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                            当日第 {item.seq} 更
                          </span>
                        </div>
                        <div className="mt-3">
                          <MarkdownBody markdown={item.markdown} />
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
