import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Introduction = lazy(() => import('@/pages/mainTabs/Engines/Specialized/renPy/basics/fundamentals/introduction'));
const LauncherAndWorkflow = lazy(() => import('@/pages/mainTabs/Engines/Specialized/renPy/basics/fundamentals/launcherAndWorkflow'));

const Fundamentals: RouteObject[] = [
  {
    path: '/renpy/basics/fundamentals/introduction',
    element: <Introduction />,
  },
  {
    path: '/renpy/basics/fundamentals/launcher-and-workflow',
    element: <LauncherAndWorkflow />,
  },
];

export default Fundamentals;
