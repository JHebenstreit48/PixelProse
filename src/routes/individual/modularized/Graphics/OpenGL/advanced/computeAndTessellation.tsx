import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ComputeShaders = lazy(() => import('@/pages/mainTabs/Graphics/OpenGL/advanced/computeAndTessellation/computeShaders'));
const Tessellation = lazy(() => import('@/pages/mainTabs/Graphics/OpenGL/advanced/computeAndTessellation/tessellation'));

const ComputeAndTessellation: RouteObject[] = [
  {
    path: '/opengl/advanced/compute-and-tessellation/compute-shaders',
    element: <ComputeShaders />,
  },
  {
    path: '/opengl/advanced/compute-and-tessellation/tessellation',
    element: <Tessellation />,
  },
];

export default ComputeAndTessellation;
