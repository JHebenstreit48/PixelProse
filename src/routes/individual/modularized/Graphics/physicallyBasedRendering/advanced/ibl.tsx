import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const DiffuseIBL = lazy(() => import('@/pages/mainTabs/Graphics/physicallyBasedRendering/advanced/ibl/diffuseIBL'));
const SpecularIBL = lazy(() => import('@/pages/mainTabs/Graphics/physicallyBasedRendering/advanced/ibl/specularIBL'));

const Ibl: RouteObject[] = [
  {
    path: '/pbr/advanced/ibl/diffuse-ibl',
    element: <DiffuseIBL />,
  },
  {
    path: '/pbr/advanced/ibl/specular-ibl',
    element: <SpecularIBL />,
  },
];

export default Ibl;
