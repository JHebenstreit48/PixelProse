import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const LPVOverview = lazy(() => import('@/pages/mainTabs/Graphics/globalIllumination/basics/realTimeOverview/lpvOverview'));
const ProbeVolumesOverview = lazy(() => import('@/pages/mainTabs/Graphics/globalIllumination/basics/realTimeOverview/probeVolumesOverview'));

const RealTimeOverview: RouteObject[] = [
  {
    path: '/gi/basics/real-time-overview/lpv-overview',
    element: <LPVOverview />,
  },
  {
    path: '/gi/basics/real-time-overview/probe-volumes-overview',
    element: <ProbeVolumesOverview />,
  },
];

export default RealTimeOverview;
