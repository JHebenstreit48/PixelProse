import type { Subpage } from '@/types/navigation';

const PipelineAndResources: Subpage = {
  name: 'Pipeline & Resources',
  subpages: [
    {
      name: 'Raster Pipeline',
      path: '/direct3d/basics/pipeline-and-resources/raster-pipeline',
    },
    {
      name: 'Resource States & Barriers',
      path: '/direct3d/basics/pipeline-and-resources/resource-states-and-barriers',
    },
  ],
};

export default PipelineAndResources;
