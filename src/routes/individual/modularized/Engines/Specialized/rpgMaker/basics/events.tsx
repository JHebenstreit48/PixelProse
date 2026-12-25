import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const TriggersAndPages = lazy(() => import('@/pages/mainTabs/Engines/Specialized/rpgMaker/basics/events/triggersAndPages'));
const SwitchesAndVariables = lazy(() => import('@/pages/mainTabs/Engines/Specialized/rpgMaker/basics/events/switchesAndVariables'));

const Events: RouteObject[] = [
  {
    path: '/rpg-maker/basics/events/triggers-and-pages',
    element: <TriggersAndPages />,
  },
  {
    path: '/rpg-maker/basics/events/switches-and-variables',
    element: <SwitchesAndVariables />,
  },
];

export default Events;
