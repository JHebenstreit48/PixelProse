import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const SurfacesAndBlend = lazy(() => import('@/pages/mainTabs/Engines/Specialized/gameMaker/advanced/rendering/surfacesAndBlend'));
const ShadersGLSLES = lazy(() => import('@/pages/mainTabs/Engines/Specialized/gameMaker/advanced/rendering/shadersGLSLES'));

const Rendering: RouteObject[] = [
  {
    path: '/gamemaker/advanced/rendering/surfaces-and-blend',
    element: <SurfacesAndBlend />,
  },
  {
    path: '/gamemaker/advanced/rendering/shaders-glsl-es',
    element: <ShadersGLSLES />,
  },
];

export default Rendering;
