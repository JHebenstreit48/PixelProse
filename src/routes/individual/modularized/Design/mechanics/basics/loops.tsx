import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CoreLoop = lazy(() => import('@/pages/mainTabs/Design/mechanics/basics/loops/coreLoop'));
const MetaLoop = lazy(() => import('@/pages/mainTabs/Design/mechanics/basics/loops/metaLoop'));

const Loops: RouteObject[] = [
  {
    path: '/design/mechanics/basics/loops/core-loop',
    element: <CoreLoop />,
  },
  {
    path: '/design/mechanics/basics/loops/meta-loop',
    element: <MetaLoop />,
  },
];

export default Loops;
