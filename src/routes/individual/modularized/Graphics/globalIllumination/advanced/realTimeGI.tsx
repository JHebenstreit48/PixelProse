import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const LPV = lazy(() => import('@/pages/mainTabs/Graphics/globalIllumination/advanced/realTimeGI/lpv'));
const ProbeVolumes = lazy(() => import('@/pages/mainTabs/Graphics/globalIllumination/advanced/realTimeGI/probeVolumes'));

const RealTimeGI: RouteObject[] = [
  {
    path: '/gi/advanced/real-time-gi/lpv',
    element: <LPV />,
  },
  {
    path: '/gi/advanced/real-time-gi/probe-volumes',
    element: <ProbeVolumes />,
  },
];

export default RealTimeGI;
