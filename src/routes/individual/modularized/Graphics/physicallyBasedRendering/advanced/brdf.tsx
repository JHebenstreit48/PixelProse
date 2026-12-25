import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const GGXAndMicrofacet = lazy(() => import('@/pages/mainTabs/Graphics/physicallyBasedRendering/advanced/brdf/ggxAndMicrofacet'));
const FresnelSchlick = lazy(() => import('@/pages/mainTabs/Graphics/physicallyBasedRendering/advanced/brdf/fresnelSchlick'));

const Brdf: RouteObject[] = [
  {
    path: '/pbr/advanced/brdf/ggx-and-microfacet',
    element: <GGXAndMicrofacet />,
  },
  {
    path: '/pbr/advanced/brdf/fresnel-schlick',
    element: <FresnelSchlick />,
  },
];

export default Brdf;
