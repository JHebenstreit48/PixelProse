import type { Subpage } from '@/types/navigation';

const PluginManager: Subpage = {
  name: 'Plugin Manager',
  subpages: [
    {
      name: 'Install & Update',
      path: '/rpg-maker/tools/plugin-manager/install-and-update',
    },
    {
      name: 'Compatibility & Order',
      path: '/rpg-maker/tools/plugin-manager/compatibility-and-order',
    },
  ],
};

export default PluginManager;
