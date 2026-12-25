import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Installation = lazy(() => import('@/pages/mainTabs/Graphics/OpenGL/basics/gettingStarted/installation'));
const EnvironmentSetup = lazy(() => import('@/pages/mainTabs/Graphics/OpenGL/basics/gettingStarted/environmentSetup'));

const GettingStarted: RouteObject[] = [
  {
    path: '/opengl/basics/getting-started/installation',
    element: <Installation />,
  },
  {
    path: '/opengl/basics/getting-started/environment-setup',
    element: <EnvironmentSetup />,
  },
];

export default GettingStarted;
