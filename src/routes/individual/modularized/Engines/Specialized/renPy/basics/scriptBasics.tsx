import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const DialogueAndSay = lazy(() => import('@/pages/mainTabs/Engines/Specialized/renPy/basics/scriptBasics/dialogueAndSay'));
const ChoicesAndMenus = lazy(() => import('@/pages/mainTabs/Engines/Specialized/renPy/basics/scriptBasics/choicesAndMenus'));

const ScriptBasics: RouteObject[] = [
  {
    path: '/renpy/basics/script-basics/dialogue-and-say',
    element: <DialogueAndSay />,
  },
  {
    path: '/renpy/basics/script-basics/choices-and-menus',
    element: <ChoicesAndMenus />,
  },
];

export default ScriptBasics;
