import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Introduction = lazy(() => import('@/pages/mainTabs/Engines/Specialized/rpgMaker/basics/fundamentals/introduction'));
const EditorAndLayout = lazy(() => import('@/pages/mainTabs/Engines/Specialized/rpgMaker/basics/fundamentals/editorAndLayout'));

const Fundamentals: RouteObject[] = [
  {
    path: '/rpg-maker/basics/fundamentals/introduction',
    element: <Introduction />,
  },
  {
    path: '/rpg-maker/basics/fundamentals/editor-and-layout',
    element: <EditorAndLayout />,
  },
];

export default Fundamentals;
