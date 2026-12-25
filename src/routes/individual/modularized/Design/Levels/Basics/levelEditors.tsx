import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Tiled = lazy(() => import('@/pages/mainTabs/Design/Levels/Basics/levelEditors/tiled'));
const LDtk = lazy(() => import('@/pages/mainTabs/Design/Levels/Basics/levelEditors/ldtk'));

const LevelEditors: RouteObject[] = [
  {
    path: '/design/levels/basics/level-editors/tiled',
    element: <Tiled />,
  },
  {
    path: '/design/levels/basics/level-editors/ldtk',
    element: <LDtk />,
  },
];

export default LevelEditors;
