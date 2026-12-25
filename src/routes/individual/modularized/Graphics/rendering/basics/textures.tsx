import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const SamplersAndFiltering = lazy(() => import('@/pages/mainTabs/Graphics/rendering/basics/textures/samplersAndFiltering'));
const MipmapsAndAnisotropy = lazy(() => import('@/pages/mainTabs/Graphics/rendering/basics/textures/mipmapsAndAnisotropy'));

const Textures: RouteObject[] = [
  {
    path: '/rendering/basics/textures/samplers-and-filtering',
    element: <SamplersAndFiltering />,
  },
  {
    path: '/rendering/basics/textures/mipmaps-and-anisotropy',
    element: <MipmapsAndAnisotropy />,
  },
];

export default Textures;
