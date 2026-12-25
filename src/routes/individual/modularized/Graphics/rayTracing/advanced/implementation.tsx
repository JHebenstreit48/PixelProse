import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const AccelStructures = lazy(() => import('@/pages/mainTabs/Graphics/rayTracing/advanced/implementation/accelStructures'));
const RaygenMissHit = lazy(() => import('@/pages/mainTabs/Graphics/rayTracing/advanced/implementation/raygenMissHit'));

const Implementation: RouteObject[] = [
  {
    path: '/ray-tracing/advanced/implementation/accel-structures',
    element: <AccelStructures />,
  },
  {
    path: '/ray-tracing/advanced/implementation/raygen-miss-hit',
    element: <RaygenMissHit />,
  },
];

export default Implementation;
