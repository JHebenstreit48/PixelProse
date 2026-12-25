import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const TypesAndFlow = lazy(() => import('@/pages/mainTabs/Engines/Specialized/rpgMaker/basics/battles/typesAndFlow'));
const StatesAndEffects = lazy(() => import('@/pages/mainTabs/Engines/Specialized/rpgMaker/basics/battles/statesAndEffects'));

const Battles: RouteObject[] = [
  {
    path: '/rpg-maker/basics/battles/types-and-flow',
    element: <TypesAndFlow />,
  },
  {
    path: '/rpg-maker/basics/battles/states-and-effects',
    element: <StatesAndEffects />,
  },
];

export default Battles;
