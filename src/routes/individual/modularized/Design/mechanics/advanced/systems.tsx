import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const EmergentGameplay = lazy(() => import('@/pages/mainTabs/Design/mechanics/advanced/systems/emergentGameplay'));
const NonlinearProgression = lazy(() => import('@/pages/mainTabs/Design/mechanics/advanced/systems/nonlinearProgression'));

const Systems: RouteObject[] = [
  {
    path: '/design/mechanics/advanced/systems/emergent-gameplay',
    element: <EmergentGameplay />,
  },
  {
    path: '/design/mechanics/advanced/systems/nonlinear-progression',
    element: <NonlinearProgression />,
  },
];

export default Systems;
