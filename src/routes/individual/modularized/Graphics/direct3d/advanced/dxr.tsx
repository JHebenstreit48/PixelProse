import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const DXRIntro = lazy(() => import('@/pages/mainTabs/Graphics/direct3d/advanced/dxr/dxrIntro'));
const PipelineAndPerformance = lazy(() => import('@/pages/mainTabs/Graphics/direct3d/advanced/dxr/pipelineAndPerformance'));

const Dxr: RouteObject[] = [
  {
    path: '/direct3d/advanced/dxr/dxr-intro',
    element: <DXRIntro />,
  },
  {
    path: '/direct3d/advanced/dxr/pipeline-and-performance',
    element: <PipelineAndPerformance />,
  },
];

export default Dxr;
