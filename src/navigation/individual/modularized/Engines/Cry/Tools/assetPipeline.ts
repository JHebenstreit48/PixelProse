import type { Subpage } from '@/types/navigation';

const AssetPipeline: Subpage = {
  name: 'Asset Pipeline',
  subpages: [
    {
      name: 'Resource Compiler',
      path: '/cry/tools/asset-pipeline/resource-compiler',
    },
    {
      name: 'Import & Reimport',
      path: '/cry/tools/asset-pipeline/import-and-reimport',
    },
  ],
};

export default AssetPipeline;
