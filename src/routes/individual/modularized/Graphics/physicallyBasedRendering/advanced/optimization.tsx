import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const TextureCompression = lazy(() => import('@/pages/mainTabs/Graphics/physicallyBasedRendering/advanced/optimization/textureCompression'));
const LODAndMips = lazy(() => import('@/pages/mainTabs/Graphics/physicallyBasedRendering/advanced/optimization/lodAndMips'));

const Optimization: RouteObject[] = [
  {
    path: '/pbr/advanced/optimization/texture-compression',
    element: <TextureCompression />,
  },
  {
    path: '/pbr/advanced/optimization/lod-and-mips',
    element: <LODAndMips />,
  },
];

export default Optimization;
