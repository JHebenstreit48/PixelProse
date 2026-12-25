import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const DebuggingTools = lazy(() => import('@/pages/mainTabs/Languages/python/basics/debuggingAndTesting/debuggingTools'));
const PytestForGames = lazy(() => import('@/pages/mainTabs/Languages/python/basics/debuggingAndTesting/pytestForGames'));

const DebuggingAndTesting: RouteObject[] = [
  {
    path: '/languages/python/basics/debugging-and-testing/debugging-tools',
    element: <DebuggingTools />,
  },
  {
    path: '/languages/python/basics/debugging-and-testing/pytest-for-games',
    element: <PytestForGames />,
  },
];

export default DebuggingAndTesting;
