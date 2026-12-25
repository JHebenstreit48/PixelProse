import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Introduction = lazy(() => import('@/pages/mainTabs/Design/narrative/basics/foundations/introduction'));
const CharacterBasics = lazy(() => import('@/pages/mainTabs/Design/narrative/basics/foundations/characterBasics'));

const Foundations: RouteObject[] = [
  {
    path: '/design/narrative/basics/foundations/introduction',
    element: <Introduction />,
  },
  {
    path: '/design/narrative/basics/foundations/character-basics',
    element: <CharacterBasics />,
  },
];

export default Foundations;
