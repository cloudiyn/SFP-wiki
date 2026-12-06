import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// 实用文档（docs/practical，路由 /practical）
const sidebars: SidebarsConfig = {
  practicalSidebar: [
    'index',
    {
      type: 'category',
      label: 'GitHub 贡献指南',
      collapsible: true,
      collapsed: false,
      link: {type: 'doc', id: 'github/index'},
      items: [
        'github/start',
        'github/account',
        'github/web-edit',
        'github/desktop',
        'github/local',
        'github/markdown',
        'github/pr',
        'github/faq',
      ],
    },
    {
      type: 'category',
      label: '镜像文档',
      collapsible: true,
      collapsed: false,
      link: {type: 'doc', id: 'mirror/index'},
      items: ['mirror/registries'],
    },
  ],
};

export default sidebars;
