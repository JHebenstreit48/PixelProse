import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const LightingModels = lazy(() => import('@/pages/mainTabs/Graphics/OpenGL/basics/techniques/lightingModels'));
const ShadowMapping = lazy(() => import('@/pages/mainTabs/Graphics/OpenGL/basics/techniques/shadowMapping'));

const Techniques: RouteObject[] = [
  {
    path: '/opengl/basics/techniques/lighting-models',
    element: <LightingModels />,
  },
  {
    path: '/opengl/basics/techniques/shadow-mapping',
    element: <ShadowMapping />,
  },
];

export default Techniques;
