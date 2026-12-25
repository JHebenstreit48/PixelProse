import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const DescriptorHeaps = lazy(() => import('@/pages/mainTabs/Graphics/direct3d/advanced/performance/descriptorHeaps'));
const PIXProfiling = lazy(() => import('@/pages/mainTabs/Graphics/direct3d/advanced/performance/pixProfiling'));

const Performance: RouteObject[] = [
  {
    path: '/direct3d/advanced/performance/descriptor-heaps',
    element: <DescriptorHeaps />,
  },
  {
    path: '/direct3d/advanced/performance/pix-profiling',
    element: <PIXProfiling />,
  },
];

export default Performance;
