import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const OcclusionAndCulling = lazy(() => import('@/pages/mainTabs/Design/Levels/advanced/optimization/occlusionAndCulling'));
const LightingAndBake = lazy(() => import('@/pages/mainTabs/Design/Levels/advanced/optimization/lightingAndBake'));

const Optimization: RouteObject[] = [
  {
    path: '/design/levels/advanced/optimization/occlusion-and-culling',
    element: <OcclusionAndCulling />,
  },
  {
    path: '/design/levels/advanced/optimization/lighting-and-bake',
    element: <LightingAndBake />,
  },
];

export default Optimization;
