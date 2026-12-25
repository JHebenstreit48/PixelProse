import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const WhatIsPBR = lazy(() => import('@/pages/mainTabs/Graphics/physicallyBasedRendering/basics/fundamentals/whatIsPBR'));
const EnergyConservation = lazy(() => import('@/pages/mainTabs/Graphics/physicallyBasedRendering/basics/fundamentals/energyConservation'));

const Fundamentals: RouteObject[] = [
  {
    path: '/pbr/basics/fundamentals/what-is-pbr',
    element: <WhatIsPBR />,
  },
  {
    path: '/pbr/basics/fundamentals/energy-conservation',
    element: <EnergyConservation />,
  },
];

export default Fundamentals;
