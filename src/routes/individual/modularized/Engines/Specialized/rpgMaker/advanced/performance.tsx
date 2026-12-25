import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const MapsAndEvents = lazy(() => import('@/pages/mainTabs/Engines/Specialized/rpgMaker/advanced/performance/mapsAndEvents'));
const AssetsAndPreload = lazy(() => import('@/pages/mainTabs/Engines/Specialized/rpgMaker/advanced/performance/assetsAndPreload'));

const Performance: RouteObject[] = [
  {
    path: '/rpg-maker/advanced/performance/maps-and-events',
    element: <MapsAndEvents />,
  },
  {
    path: '/rpg-maker/advanced/performance/assets-and-preload',
    element: <AssetsAndPreload />,
  },
];

export default Performance;
