import type { Subpage } from '@/types/navigation';

const AssetPipeline: Subpage = {
  name: 'Asset Pipeline',
  subpages: [
    {
      name: 'Import & Reimport',
      path: '/unreal/tools/asset-pipeline/import-and-reimport',
    },
    {
      name: 'DataTables & Localization',
      path: '/unreal/tools/asset-pipeline/datatables-and-localization',
    },
  ],
};

export default AssetPipeline;
