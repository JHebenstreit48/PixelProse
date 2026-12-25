import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ATLBasics = lazy(() => import('@/pages/mainTabs/Engines/Specialized/renPy/advanced/atlAndAnimation/atlBasics'));
const TransformsAndTransitions = lazy(() => import('@/pages/mainTabs/Engines/Specialized/renPy/advanced/atlAndAnimation/transformsAndTransitions'));

const AtlAndAnimation: RouteObject[] = [
  {
    path: '/renpy/advanced/atl-and-animation/atl-basics',
    element: <ATLBasics />,
  },
  {
    path: '/renpy/advanced/atl-and-animation/transforms-and-transitions',
    element: <TransformsAndTransitions />,
  },
];

export default AtlAndAnimation;
