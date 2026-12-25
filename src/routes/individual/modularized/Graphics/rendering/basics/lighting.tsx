import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const LambertAndPhong = lazy(() => import('@/pages/mainTabs/Graphics/rendering/basics/lighting/lambertAndPhong'));
const NormalsAndTangents = lazy(() => import('@/pages/mainTabs/Graphics/rendering/basics/lighting/normalsAndTangents'));

const Lighting: RouteObject[] = [
  {
    path: '/rendering/basics/lighting/lambert-and-phong',
    element: <LambertAndPhong />,
  },
  {
    path: '/rendering/basics/lighting/normals-and-tangents',
    element: <NormalsAndTangents />,
  },
];

export default Lighting;
