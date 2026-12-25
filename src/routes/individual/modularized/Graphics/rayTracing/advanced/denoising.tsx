import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Spatial = lazy(() => import('@/pages/mainTabs/Graphics/rayTracing/advanced/denoising/spatial'));
const Temporal = lazy(() => import('@/pages/mainTabs/Graphics/rayTracing/advanced/denoising/temporal'));

const Denoising: RouteObject[] = [
  {
    path: '/ray-tracing/advanced/denoising/spatial',
    element: <Spatial />,
  },
  {
    path: '/ray-tracing/advanced/denoising/temporal',
    element: <Temporal />,
  },
];

export default Denoising;
