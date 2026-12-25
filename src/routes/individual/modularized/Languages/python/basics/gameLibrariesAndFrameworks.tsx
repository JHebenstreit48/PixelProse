import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Pygame = lazy(() => import('@/pages/mainTabs/Languages/python/basics/gameLibrariesAndFrameworks/pygame'));
const Arcade = lazy(() => import('@/pages/mainTabs/Languages/python/basics/gameLibrariesAndFrameworks/arcade'));
const Panda3D = lazy(() => import('@/pages/mainTabs/Languages/python/basics/gameLibrariesAndFrameworks/panda3d'));
const RenPy = lazy(() => import('@/pages/mainTabs/Languages/python/basics/gameLibrariesAndFrameworks/renPy'));

const GameLibrariesAndFrameworks: RouteObject[] = [
  {
    path: '/languages/python/basics/game-libraries-and-frameworks/pygame',
    element: <Pygame />,
  },
  {
    path: '/languages/python/basics/game-libraries-and-frameworks/arcade',
    element: <Arcade />,
  },
  {
    path: '/languages/python/basics/game-libraries-and-frameworks/panda3d',
    element: <Panda3D />,
  },
  {
    path: '/languages/python/basics/game-libraries-and-frameworks/renpy',
    element: <RenPy />,
  },
];

export default GameLibrariesAndFrameworks;
