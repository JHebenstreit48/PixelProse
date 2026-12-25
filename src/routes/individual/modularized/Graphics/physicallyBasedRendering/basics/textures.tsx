import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const AlbedoBaseColor = lazy(() => import('@/pages/mainTabs/Graphics/physicallyBasedRendering/basics/textures/albedoBaseColor'));
const RoughnessAndMetallic = lazy(() => import('@/pages/mainTabs/Graphics/physicallyBasedRendering/basics/textures/roughnessAndMetallic'));

const Textures: RouteObject[] = [
  {
    path: '/pbr/basics/textures/albedo-base-color',
    element: <AlbedoBaseColor />,
  },
  {
    path: '/pbr/basics/textures/roughness-and-metallic',
    element: <RoughnessAndMetallic />,
  },
];

export default Textures;
