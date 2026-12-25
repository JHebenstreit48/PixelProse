import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const BranchingBasics = lazy(() => import('@/pages/mainTabs/Design/narrative/basics/dialogue/branchingBasics'));
const ToneAndPacing = lazy(() => import('@/pages/mainTabs/Design/narrative/basics/dialogue/toneAndPacing'));

const Dialogue: RouteObject[] = [
  {
    path: '/design/narrative/basics/dialogue/branching-basics',
    element: <BranchingBasics />,
  },
  {
    path: '/design/narrative/basics/dialogue/tone-and-pacing',
    element: <ToneAndPacing />,
  },
];

export default Dialogue;
