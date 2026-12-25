import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ResourceCurves = lazy(() => import('@/pages/mainTabs/Design/mechanics/advanced/economy/resourceCurves'));
const SinksAndSources = lazy(() => import('@/pages/mainTabs/Design/mechanics/advanced/economy/sinksAndSources'));

const Economy: RouteObject[] = [
  {
    path: '/design/mechanics/advanced/economy/resource-curves',
    element: <ResourceCurves />,
  },
  {
    path: '/design/mechanics/advanced/economy/sinks-and-sources',
    element: <SinksAndSources />,
  },
];

export default Economy;
