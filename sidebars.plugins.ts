import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// 插件文档（docs/plugins，路由 /plugins）
const sidebars: SidebarsConfig = {
  pluginsSidebar: [
    'index',
    {
      type: 'category',
      label: 'SFP-main',
      collapsible: true,
      collapsed: false,
      link: {type: 'doc', id: 'sfp-main/index'},
      items: [
        {
          type: 'category',
          label: '玩家手册',
          collapsible: true,
          collapsed: false,
          link: {type: 'doc', id: 'sfp-main/player/index'},
          items: [
            'sfp-main/player/menu',
            'sfp-main/player/teleport',
            'sfp-main/player/world',
            'sfp-main/player/faq',
          ],
        },
        {
          type: 'category',
          label: '腐竹手册',
          collapsible: true,
          collapsed: false,
          link: {type: 'doc', id: 'sfp-main/admin/index'},
          items: [
            'sfp-main/admin/install',
            'sfp-main/admin/config',
            'sfp-main/admin/permissions',
            'sfp-main/admin/bots',
            'sfp-main/admin/punish',
            'sfp-main/admin/data',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'SFP-login',
      collapsible: true,
      collapsed: false,
      link: {type: 'doc', id: 'sfp-login/index'},
      items: [
        'sfp-login/player',
        {
          type: 'category',
          label: '腐竹手册',
          collapsible: true,
          collapsed: false,
          link: {type: 'doc', id: 'sfp-login/admin/install'},
          items: [
            'sfp-login/admin/config',
            'sfp-login/admin/commands',
            'sfp-login/admin/troubleshoot',
          ],
        },
      ],
    },
  ],
};

export default sidebars;
