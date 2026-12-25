import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const DevEnvironment = lazy(() => import('@/pages/mainTabs/Graphics/direct3d/basics/setup/devEnvironment'));
const HelloTriangle = lazy(() => import('@/pages/mainTabs/Graphics/direct3d/basics/setup/helloTriangle'));

const Setup: RouteObject[] = [
  {
    path: '/direct3d/basics/setup/dev-environment',
    element: <DevEnvironment />,
  },
  {
    path: '/direct3d/basics/setup/hello-triangle',
    element: <HelloTriangle />,
  },
];

export default Setup;
