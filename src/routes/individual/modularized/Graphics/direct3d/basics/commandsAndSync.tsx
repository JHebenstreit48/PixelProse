import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CommandLists = lazy(() => import('@/pages/mainTabs/Graphics/direct3d/basics/commandsAndSync/commandLists'));
const QueuesAndFences = lazy(() => import('@/pages/mainTabs/Graphics/direct3d/basics/commandsAndSync/queuesAndFences'));

const CommandsAndSync: RouteObject[] = [
  {
    path: '/direct3d/basics/commands-and-sync/command-lists',
    element: <CommandLists />,
  },
  {
    path: '/direct3d/basics/commands-and-sync/queues-and-fences',
    element: <QueuesAndFences />,
  },
];

export default CommandsAndSync;
