import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const BGMBGSSE = lazy(() => import('@/pages/mainTabs/Engines/Specialized/rpgMaker/basics/audio/bgmBGSSE'));
const ImportAndLoops = lazy(() => import('@/pages/mainTabs/Engines/Specialized/rpgMaker/basics/audio/importAndLoops'));

const Audio: RouteObject[] = [
  {
    path: '/rpg-maker/basics/audio/bgm-bgs-se',
    element: <BGMBGSSE />,
  },
  {
    path: '/rpg-maker/basics/audio/import-and-loops',
    element: <ImportAndLoops />,
  },
];

export default Audio;
