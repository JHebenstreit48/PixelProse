import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ComputeShaders = lazy(() => import('@/pages/mainTabs/Graphics/direct3d/advanced/computeAndTessellation/computeShaders'));
const Tessellation = lazy(() => import('@/pages/mainTabs/Graphics/direct3d/advanced/computeAndTessellation/tessellation'));

const ComputeAndTessellation: RouteObject[] = [
  {
    path: '/direct3d/advanced/compute-and-tessellation/compute-shaders',
    element: <ComputeShaders />,
  },
  {
    path: '/direct3d/advanced/compute-and-tessellation/tessellation',
    element: <Tessellation />,
  },
];

export default ComputeAndTessellation;
