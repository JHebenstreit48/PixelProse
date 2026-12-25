import type { Subpage } from '@/types/navigation';

const ContentPipeline: Subpage = {
  name: 'Content Pipeline',
  subpages: [
    {
      name: 'Blender Scripting',
      path: '/languages/python/advanced/content-pipeline/blender-scripting',
    },
    {
      name: 'Asset & Data Scripts',
      path: '/languages/python/advanced/content-pipeline/asset-and-data-scripts',
    },
  ],
};

export default ContentPipeline;
