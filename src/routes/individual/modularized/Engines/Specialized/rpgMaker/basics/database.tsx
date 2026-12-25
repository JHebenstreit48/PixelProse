import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ActorsAndClasses = lazy(() => import('@/pages/mainTabs/Engines/Specialized/rpgMaker/basics/database/actorsAndClasses'));
const ItemsAndSkills = lazy(() => import('@/pages/mainTabs/Engines/Specialized/rpgMaker/basics/database/itemsAndSkills'));

const Database: RouteObject[] = [
  {
    path: '/rpg-maker/basics/database/actors-and-classes',
    element: <ActorsAndClasses />,
  },
  {
    path: '/rpg-maker/basics/database/items-and-skills',
    element: <ItemsAndSkills />,
  },
];

export default Database;
