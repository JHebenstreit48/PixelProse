import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Introduction = lazy(() => import('@/pages/mainTabs/Graphics/rayTracing/basics/fundamentals/introduction'));
const RasterVsRay = lazy(() => import('@/pages/mainTabs/Graphics/rayTracing/basics/fundamentals/rasterVsRay'));

const Fundamentals: RouteObject[] = [
  {
    path: '/ray-tracing/basics/fundamentals/introduction',
    element: <Introduction />,
  },
  {
    path: '/ray-tracing/basics/fundamentals/raster-vs-ray',
    element: <RasterVsRay />,
  },
];

export default Fundamentals;
