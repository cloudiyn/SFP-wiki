import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: '星落平原 Wiki',
  tagline: '友好、公平、有活力的 MC 生存冒险社区',
  favicon: 'img/favicon.svg',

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

  plugins: ['./plugins/postcss-tailwindcss-loader'],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          showLastUpdateTime: false,
          // 协作者最初搭的脚手架示例（create-docusaurus 模板）留在仓库里但不上线，
          // 其中 docs/intro.mdx 与本站的 docs/intro.md 会撞同一个文档 id。
          exclude: ['**/tutorial-basics/**', '**/tutorial-extras/**', '**/intro.mdx'],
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
      logo: {alt: '星落平原', src: 'img/logo.svg'},
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'mainSidebar',
          position: 'left',
          label: '文档',
        },
        {to: '/docs/rules', label: '玩家守则', position: 'left'},
        {to: '/about', label: '关于', position: 'left'},
        {
          href: 'https://starfallplain.cn',
          label: '服务器主页',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: '文档',
          items: [
            {label: '介绍', to: '/docs/intro'},
            {label: '玩家游玩守则', to: '/docs/rules'},
            {label: '登录方式', to: '/docs/play/login'},
          ],
        },
        {
          title: '服务器',
          items: [
            {label: '进服地址', to: '/docs/play/join'},
            {label: '本服特色', to: '/docs/features'},
            {label: '服务器主页', href: 'https://starfallplain.cn'},
          ],
        },
        {
          title: '更多',
          items: [
            {label: '关于本站', to: '/about'},
            {label: '玩家决策制度', to: '/docs/features/decision'},
            {label: '举报制度', to: '/docs/features/report'},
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
