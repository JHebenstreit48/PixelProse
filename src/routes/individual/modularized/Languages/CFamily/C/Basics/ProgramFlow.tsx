import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ControlFlow = lazy(() => import('@/pages/mainTabs/Languages/CFamily/C/Basics/ProgramFlow/ControlFlow'));
const Functions = lazy(() => import('@/pages/mainTabs/Languages/CFamily/C/Basics/ProgramFlow/Functions'));

const ProgramFlow: RouteObject[] = [
  {
    path: '/languages/c-family/c/basics/program-flow/control-flow',
    element: <ControlFlow />,
  },
  {
    path: '/languages/c-family/c/basics/program-flow/functions',
    element: <Functions />,
  }
];

export default ProgramFlow;