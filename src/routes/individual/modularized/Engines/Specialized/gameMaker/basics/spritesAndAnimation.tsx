import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ImportAndFrames = lazy(() => import('@/pages/mainTabs/Engines/Specialized/gameMaker/basics/spritesAndAnimation/importAndFrames'));
const OriginsAndCollisionMasks = lazy(() => import('@/pages/mainTabs/Engines/Specialized/gameMaker/basics/spritesAndAnimation/originsAndCollisionMasks'));

const SpritesAndAnimation: RouteObject[] = [
  {
    path: '/gamemaker/basics/sprites-and-animation/import-and-frames',
    element: <ImportAndFrames />,
  },
  {
    path: '/gamemaker/basics/sprites-and-animation/origins-and-collision-masks',
    element: <OriginsAndCollisionMasks />,
  },
];

export default SpritesAndAnimation;
