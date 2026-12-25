import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const NoiseAndTiling = lazy(() => import('@/pages/mainTabs/Design/Levels/advanced/procedural/noiseAndTiling'));
const GraphRoomGeneration = lazy(() => import('@/pages/mainTabs/Design/Levels/advanced/procedural/graphRoomGeneration'));

const Procedural: RouteObject[] = [
  {
    path: '/design/levels/advanced/procedural/noise-and-tiling',
    element: <NoiseAndTiling />,
  },
  {
    path: '/design/levels/advanced/procedural/graph-room-generation',
    element: <GraphRoomGeneration />,
  },
];

export default Procedural;
