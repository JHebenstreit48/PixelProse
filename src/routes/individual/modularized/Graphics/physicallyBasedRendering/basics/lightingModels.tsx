import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const DiffuseBasics = lazy(() => import('@/pages/mainTabs/Graphics/physicallyBasedRendering/basics/lightingModels/diffuseBasics'));
const SpecularBasics = lazy(() => import('@/pages/mainTabs/Graphics/physicallyBasedRendering/basics/lightingModels/specularBasics'));

const LightingModels: RouteObject[] = [
  {
    path: '/pbr/basics/lighting-models/diffuse-basics',
    element: <DiffuseBasics />,
  },
  {
    path: '/pbr/basics/lighting-models/specular-basics',
    element: <SpecularBasics />,
  },
];

export default LightingModels;
