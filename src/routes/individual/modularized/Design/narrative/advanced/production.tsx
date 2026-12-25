import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Localization = lazy(() => import('@/pages/mainTabs/Design/narrative/advanced/production/localization'));
const VOAndTiming = lazy(() => import('@/pages/mainTabs/Design/narrative/advanced/production/voAndTiming'));

const Production: RouteObject[] = [
  {
    path: '/design/narrative/advanced/production/localization',
    element: <Localization />,
  },
  {
    path: '/design/narrative/advanced/production/vo-and-timing',
    element: <VOAndTiming />,
  },
];

export default Production;
