import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const SaveAndLoad = lazy(() => import('@/pages/mainTabs/Engines/Specialized/renPy/basics/savesAndState/saveAndLoad'));
const PersistentData = lazy(() => import('@/pages/mainTabs/Engines/Specialized/renPy/basics/savesAndState/persistentData'));

const SavesAndState: RouteObject[] = [
  {
    path: '/renpy/basics/saves-and-state/save-and-load',
    element: <SaveAndLoad />,
  },
  {
    path: '/renpy/basics/saves-and-state/persistent-data',
    element: <PersistentData />,
  },
];

export default SavesAndState;
