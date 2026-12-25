import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Forward = lazy(() => import('@/pages/mainTabs/Graphics/physicallyBasedRendering/advanced/pipelines/forward'));
const Deferred = lazy(() => import('@/pages/mainTabs/Graphics/physicallyBasedRendering/advanced/pipelines/deferred'));

const Pipelines: RouteObject[] = [
  {
    path: '/pbr/advanced/pipelines/forward',
    element: <Forward />,
  },
  {
    path: '/pbr/advanced/pipelines/deferred',
    element: <Deferred />,
  },
];

export default Pipelines;
