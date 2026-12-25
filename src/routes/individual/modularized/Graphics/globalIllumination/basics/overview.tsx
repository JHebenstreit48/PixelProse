import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Introduction = lazy(() => import('@/pages/mainTabs/Graphics/globalIllumination/basics/overview/introduction'));
const UseCases = lazy(() => import('@/pages/mainTabs/Graphics/globalIllumination/basics/overview/useCases'));

const Overview: RouteObject[] = [
  {
    path: '/gi/basics/overview/introduction',
    element: <Introduction />,
  },
  {
    path: '/gi/basics/overview/use-cases',
    element: <UseCases />,
  },
];

export default Overview;
