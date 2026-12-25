import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const LabelsAndJumps = lazy(() => import('@/pages/mainTabs/Engines/Specialized/renPy/basics/flowControl/labelsAndJumps'));
const VariablesAndIfElse = lazy(() => import('@/pages/mainTabs/Engines/Specialized/renPy/basics/flowControl/variablesAndIfElse'));

const FlowControl: RouteObject[] = [
  {
    path: '/renpy/basics/flow-control/labels-and-jumps',
    element: <LabelsAndJumps />,
  },
  {
    path: '/renpy/basics/flow-control/variables-and-if-else',
    element: <VariablesAndIfElse />,
  },
];

export default FlowControl;
