import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ForwardPlusAndTiled = lazy(() => import('@/pages/mainTabs/Graphics/rendering/advanced/tiledAndClustered/forwardPlusAndTiled'));
const ClusteredShading = lazy(() => import('@/pages/mainTabs/Graphics/rendering/advanced/tiledAndClustered/clusteredShading'));

const TiledAndClustered: RouteObject[] = [
  {
    path: '/rendering/advanced/tiled-and-clustered/forward-plus-and-tiled',
    element: <ForwardPlusAndTiled />,
  },
  {
    path: '/rendering/advanced/tiled-and-clustered/clustered-shading',
    element: <ClusteredShading />,
  },
];

export default TiledAndClustered;
