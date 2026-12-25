import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const PredictAndCache = lazy(() => import('@/pages/mainTabs/Engines/Specialized/renPy/advanced/performance/predictAndCache'));
const ProfilingAndLint = lazy(() => import('@/pages/mainTabs/Engines/Specialized/renPy/advanced/performance/profilingAndLint'));

const Performance: RouteObject[] = [
  {
    path: '/renpy/advanced/performance/predict-and-cache',
    element: <PredictAndCache />,
  },
  {
    path: '/renpy/advanced/performance/profiling-and-lint',
    element: <ProfilingAndLint />,
  },
];

export default Performance;
