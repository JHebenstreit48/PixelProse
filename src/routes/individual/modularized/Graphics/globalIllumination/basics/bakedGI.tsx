import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const StaticLightmaps = lazy(() => import('@/pages/mainTabs/Graphics/globalIllumination/basics/bakedGI/staticLightmaps'));
const LightProbes = lazy(() => import('@/pages/mainTabs/Graphics/globalIllumination/basics/bakedGI/lightProbes'));

const BakedGI: RouteObject[] = [
  {
    path: '/gi/basics/baked-gi/static-lightmaps',
    element: <StaticLightmaps />,
  },
  {
    path: '/gi/basics/baked-gi/light-probes',
    element: <LightProbes />,
  },
];

export default BakedGI;
