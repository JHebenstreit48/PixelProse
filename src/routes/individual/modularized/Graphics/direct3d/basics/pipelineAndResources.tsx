import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const RasterPipeline = lazy(() => import('@/pages/mainTabs/Graphics/direct3d/basics/pipelineAndResources/rasterPipeline'));
const ResourceStatesAndBarriers = lazy(() => import('@/pages/mainTabs/Graphics/direct3d/basics/pipelineAndResources/resourceStatesAndBarriers'));

const PipelineAndResources: RouteObject[] = [
  {
    path: '/direct3d/basics/pipeline-and-resources/raster-pipeline',
    element: <RasterPipeline />,
  },
  {
    path: '/direct3d/basics/pipeline-and-resources/resource-states-and-barriers',
    element: <ResourceStatesAndBarriers />,
  },
];

export default PipelineAndResources;
