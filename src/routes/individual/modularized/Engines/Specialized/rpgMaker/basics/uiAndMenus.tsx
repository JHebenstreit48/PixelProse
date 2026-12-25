import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const WindowsAndScenes = lazy(() => import('@/pages/mainTabs/Engines/Specialized/rpgMaker/basics/uiAndMenus/windowsAndScenes'));
const MessagesAndChoices = lazy(() => import('@/pages/mainTabs/Engines/Specialized/rpgMaker/basics/uiAndMenus/messagesAndChoices'));

const UiAndMenus: RouteObject[] = [
  {
    path: '/rpg-maker/basics/ui-and-menus/windows-and-scenes',
    element: <WindowsAndScenes />,
  },
  {
    path: '/rpg-maker/basics/ui-and-menus/messages-and-choices',
    element: <MessagesAndChoices />,
  },
];

export default UiAndMenus;
