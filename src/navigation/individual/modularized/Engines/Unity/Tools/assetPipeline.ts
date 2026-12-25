import type { Subpage } from '@/types/navigation';

const AssetPipeline: Subpage = {
  name: 'Asset Pipeline',
  subpages: [
    {
      name: 'Import Settings',
      path: '/unity/tools/asset-pipeline/import-settings',
    },
    {
      name: 'GUIDs & Meta',
      path: '/unity/tools/asset-pipeline/guids-and-meta',
    },
  ],
};

export default AssetPipeline;
