import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ScriptCalls = lazy(() => import('@/pages/mainTabs/Engines/Specialized/rpgMaker/advanced/scripting/scriptCalls'));
const ScenesAndWindows = lazy(() => import('@/pages/mainTabs/Engines/Specialized/rpgMaker/advanced/scripting/scenesAndWindows'));

const Scripting: RouteObject[] = [
  {
    path: '/rpg-maker/advanced/scripting/script-calls',
    element: <ScriptCalls />,
  },
  {
    path: '/rpg-maker/advanced/scripting/scenes-and-windows',
    element: <ScenesAndWindows />,
  },
];

export default Scripting;
