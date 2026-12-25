import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const BVHUpdates = lazy(() => import('@/pages/mainTabs/Graphics/rayTracing/advanced/performance/bvhUpdates'));
const SamplingStrategies = lazy(() => import('@/pages/mainTabs/Graphics/rayTracing/advanced/performance/samplingStrategies'));

const Performance: RouteObject[] = [
  {
    path: '/ray-tracing/advanced/performance/bvh-updates',
    element: <BVHUpdates />,
  },
  {
    path: '/ray-tracing/advanced/performance/sampling-strategies',
    element: <SamplingStrategies />,
  },
];

export default Performance;
