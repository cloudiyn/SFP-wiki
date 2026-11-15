import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  mainSidebar: [
    'intro',
    'rules',
    {
      type: 'category',
      label: '游玩前看我',
      collapsible: true,
      collapsed: false,
      items: ['play/login', 'play/join'],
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
