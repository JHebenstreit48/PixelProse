import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const SyntaxAndVariables = lazy(() => import('@/pages/mainTabs/Engines/Specialized/gameMaker/basics/gmlBasics/syntaxAndVariables'));
const ScriptsAndFunctions = lazy(() => import('@/pages/mainTabs/Engines/Specialized/gameMaker/basics/gmlBasics/scriptsAndFunctions'));

const GmlBasics: RouteObject[] = [
  {
    path: '/gamemaker/basics/gml-basics/syntax-and-variables',
    element: <SyntaxAndVariables />,
  },
  {
    path: '/gamemaker/basics/gml-basics/scripts-and-functions',
    element: <ScriptsAndFunctions />,
  },
];

export default GmlBasics;
