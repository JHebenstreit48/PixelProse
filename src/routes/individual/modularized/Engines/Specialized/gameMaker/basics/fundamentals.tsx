import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Introduction = lazy(() => import('@/pages/mainTabs/Engines/Specialized/gameMaker/basics/fundamentals/introduction'));
const EditorAndLayout = lazy(() => import('@/pages/mainTabs/Engines/Specialized/gameMaker/basics/fundamentals/editorAndLayout'));

const Fundamentals: RouteObject[] = [
  {
    path: '/gamemaker/basics/fundamentals/introduction',
    element: <Introduction />,
  },
  {
    path: '/gamemaker/basics/fundamentals/editor-and-layout',
    element: <EditorAndLayout />,
  },
];

export default Fundamentals;
