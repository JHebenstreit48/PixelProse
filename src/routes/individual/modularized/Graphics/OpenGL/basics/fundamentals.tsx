import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Introduction = lazy(() => import('@/pages/mainTabs/Graphics/OpenGL/basics/fundamentals/introduction'));
const CorePipeline = lazy(() => import('@/pages/mainTabs/Graphics/OpenGL/basics/fundamentals/corePipeline'));

const Fundamentals: RouteObject[] = [
  {
    path: '/opengl/basics/fundamentals/introduction',
    element: <Introduction />,
  },
  {
    path: '/opengl/basics/fundamentals/core-pipeline',
    element: <CorePipeline />,
  },
];

export default Fundamentals;
