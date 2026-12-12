import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// 游玩文档（docs/guide，路由 /guide）
const sidebars: SidebarsConfig = {
  guideSidebar: [
    'intro',
    'rules',
    'feedback',
    {
      type: 'category',
      label: '游玩前看我',
      collapsible: true,
      collapsed: false,
      items: [
        'play/login',
        'play/join',
        {
          type: 'category',
          label: '插件指南',
          collapsible: true,
          collapsed: true,
          link: {type: 'doc', id: 'play/plugins'},
          items: ['play/tavern'],
        },
      ],
    },
    {
      type: 'category',
      label: '本服特色',
      collapsible: true,
      collapsed: false,
      items: ['features/index', 'features/decision', 'features/report'],
    },
  ],
};

export default sidebars;
