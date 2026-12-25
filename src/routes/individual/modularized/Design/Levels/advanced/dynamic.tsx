import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const EventsAndScripts = lazy(() => import('@/pages/mainTabs/Design/Levels/advanced/dynamic/eventsAndScripts'));
const ReactiveWorlds = lazy(() => import('@/pages/mainTabs/Design/Levels/advanced/dynamic/reactiveWorlds'));

const Dynamic: RouteObject[] = [
  {
    path: '/design/levels/advanced/dynamic/events-and-scripts',
    element: <EventsAndScripts />,
  },
  {
    path: '/design/levels/advanced/dynamic/reactive-worlds',
    element: <ReactiveWorlds />,
  },
];

export default Dynamic;
