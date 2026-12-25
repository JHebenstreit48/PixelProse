import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const BuildPlaytestLoop = lazy(() => import('@/pages/mainTabs/Design/prototyping/basics/workflow/buildPlaytestLoop'));
const HeuristicsAndChecks = lazy(() => import('@/pages/mainTabs/Design/prototyping/basics/workflow/heuristicsAndChecks'));

const Workflow: RouteObject[] = [
  {
    path: '/design/prototyping/basics/workflow/build-playtest-loop',
    element: <BuildPlaytestLoop />,
  },
  {
    path: '/design/prototyping/basics/workflow/heuristics-and-checks',
    element: <HeuristicsAndChecks />,
  },
];

export default Workflow;
