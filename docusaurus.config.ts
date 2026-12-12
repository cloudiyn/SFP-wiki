import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// 三个独立的文档实例：游玩文档 /guide（preset 默认实例）、
// 插件文档 /plugins、实用文档 /practical（由下面的 plugins 提供）。
// 每个实例有自己的目录与侧边栏文件，顶部导航按板块切换。
const extraDocsPlugins = [
  {
    id: 'plugins',
    path: 'docs/plugins',
    routeBasePath: '/plugins',
    sidebarPath: './sidebars.plugins.ts',
    showLastUpdateTime: false,
  },
  {
    id: 'practical',
    path: 'docs/practical',
    routeBasePath: '/practical',
    sidebarPath: './sidebars.practical.ts',
    showLastUpdateTime: false,
  },
];

const config: Config = {
  title: '星落平原 Wiki',
  tagline: '友好、公平、有活力的 MC 生存冒险社区',
  favicon: 'img/favicon.png',

  url: 'https://docs.starfallplain.cn',
  baseUrl: '/',

  organizationName: 'starfallplain',
  projectName: 'sfp-wiki',

  onBrokenLinks: 'warn',
  onBrokenAnchors: 'warn',

  i18n: {
    defaultLocale: 'zh-CN',
    locales: ['zh-CN'],
    path: 'i18n',
  },

  markdown: {
    mermaid: true,
    format: 'mdx',
    emoji: true,
  },

  plugins: [
    './plugins/postcss-tailwindcss-loader',
    // 构建时抓取公开任务板，首页读取全局数据显示（任务板本身禁止 iframe 嵌入）
    './plugins/project-board',
    ...extraDocsPlugins.map((options) => ['@docusaurus/plugin-content-docs', options]),
    // 旧的 /mod 路由已并入 /practical，保留重定向避免收藏与外链失效
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [
          {from: '/mod', to: '/practical/mirror'},
          {from: '/mod/neoforge/registries', to: '/practical/mirror/registries'},
        ],
      },
    ],
  ],

  presets: [
    [
      'classic',
      {
        // 默认文档实例 = 游玩文档（/guide）
        docs: {
          path: 'docs/guide',
          routeBasePath: '/guide',
          sidebarPath: './sidebars.ts',
          showLastUpdateTime: false,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          changefreq: 'weekly',
          priority: 0.5,
        },
      } satisfies Preset.Options,
    ],
  ],

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        language: ['zh', 'en'],
        highlightSearchTermsOnTargetPage: true,
        searchResultLimits: 8,
        searchBarShortcutKeymap: 'ctrl+k',
        // 多文档实例：三个板块都进同一个搜索索引
        docsRouteBasePath: ['/guide', '/plugins', '/practical'],
        docsDir: ['docs/guide', 'docs/plugins', 'docs/practical'],
      },
    ],
    '@docusaurus/theme-mermaid',
  ],

  themeConfig: {
    imageZoom: {
      selector: '.markdown img',
      options: {background: '#00000080'},
    },
    navbar: {
      title: '星落平原',
      logo: {alt: '星落平原', src: 'img/logo.png'},
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'guideSidebar',
          position: 'left',
          label: '游玩文档',
        },
        {
          type: 'docSidebar',
          sidebarId: 'pluginsSidebar',
          docsPluginId: 'plugins',
          position: 'left',
          label: '插件文档',
        },
        {
          type: 'docSidebar',
          sidebarId: 'practicalSidebar',
          docsPluginId: 'practical',
          position: 'left',
          label: '实用文档',
        },
        {to: '/about', label: '关于', position: 'left'},
        {
          href: 'https://starfallplain.cn',
          label: '服务器主页',
          position: 'right',
        },
        {
          href: 'https://github.com/cloudiyn/SFP-wiki',
          label: 'GitHub',
          position: 'right',
          className: 'navbar-gh',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: '游玩文档',
          items: [
            {label: '介绍', to: '/guide'},
            {label: '玩家游玩守则', to: '/guide/rules'},
            {label: '登录方式', to: '/guide/play/login'},
          ],
        },
        {
          title: '插件文档',
          items: [
            {label: '插件总览', to: '/plugins'},
            {label: 'SFP-main', to: '/plugins/sfp-main'},
            {label: 'SFP-login', to: '/plugins/sfp-login'},
          ],
        },
        {
          title: '更多',
          items: [
            {label: '实用文档', to: '/practical'},
            {label: '关于本站', to: '/about'},
            {label: '服务器主页', href: 'https://starfallplain.cn'},
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} 星落平原 · Built with Docusaurus`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'yaml', 'batch', 'java', 'gradle', 'toml', 'properties', 'json'],
    },
    mermaid: {
      theme: {light: 'neutral', dark: 'dark'},
    },
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: false,
    },
    docs: {
      sidebar: {hideable: false},
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 3,
    },
  } as Preset.ThemeConfig,
};

export default config;
