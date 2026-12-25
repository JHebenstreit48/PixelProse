import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const GoalsAndRules = lazy(() => import('@/pages/mainTabs/Design/mechanics/basics/goalsAndRewards/goalsAndRules'));
const RewardsAndFeedback = lazy(() => import('@/pages/mainTabs/Design/mechanics/basics/goalsAndRewards/rewardsAndFeedback'));

const GoalsAndRewards: RouteObject[] = [
  {
    path: '/design/mechanics/basics/goals-and-rewards/goals-and-rules',
    element: <GoalsAndRules />,
  },
  {
    path: '/design/mechanics/basics/goals-and-rewards/rewards-and-feedback',
    element: <RewardsAndFeedback />,
  },
];

export default GoalsAndRewards;
