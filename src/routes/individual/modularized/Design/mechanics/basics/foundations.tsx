import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Introduction = lazy(() => import('@/pages/mainTabs/Design/mechanics/basics/foundations/introduction'));
const VerbsAndInteractions = lazy(() => import('@/pages/mainTabs/Design/mechanics/basics/foundations/verbsAndInteractions'));

const Foundations: RouteObject[] = [
  {
    path: '/design/mechanics/basics/foundations/introduction',
    element: <Introduction />,
  },
  {
    path: '/design/mechanics/basics/foundations/verbs-and-interactions',
    element: <VerbsAndInteractions />,
  },
];

export default Foundations;
