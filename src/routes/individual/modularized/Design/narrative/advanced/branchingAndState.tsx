import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ChoicesAndConsequences = lazy(() => import('@/pages/mainTabs/Design/narrative/advanced/branchingAndState/choicesAndConsequences'));
const StateTracking = lazy(() => import('@/pages/mainTabs/Design/narrative/advanced/branchingAndState/stateTracking'));

const BranchingAndState: RouteObject[] = [
  {
    path: '/design/narrative/advanced/branching-and-state/choices-and-consequences',
    element: <ChoicesAndConsequences />,
  },
  {
    path: '/design/narrative/advanced/branching-and-state/state-tracking',
    element: <StateTracking />,
  },
];

export default BranchingAndState;
