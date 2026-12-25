import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const HybridRendering = lazy(() => import('@/pages/mainTabs/Graphics/rayTracing/advanced/hybridAndPath/hybridRendering'));
const PathTracing = lazy(() => import('@/pages/mainTabs/Graphics/rayTracing/advanced/hybridAndPath/pathTracing'));

const HybridAndPath: RouteObject[] = [
  {
    path: '/ray-tracing/advanced/hybrid-and-path/hybrid-rendering',
    element: <HybridRendering />,
  },
  {
    path: '/ray-tracing/advanced/hybrid-and-path/path-tracing',
    element: <PathTracing />,
  },
];

export default HybridAndPath;
