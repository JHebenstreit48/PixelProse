import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const FrustumAndOcclusion = lazy(() => import('@/pages/mainTabs/Graphics/rendering/advanced/cullingAndSorting/frustumAndOcclusion'));
const TransparencySorting = lazy(() => import('@/pages/mainTabs/Graphics/rendering/advanced/cullingAndSorting/transparencySorting'));

const CullingAndSorting: RouteObject[] = [
  {
    path: '/rendering/advanced/culling-and-sorting/frustum-and-occlusion',
    element: <FrustumAndOcclusion />,
  },
  {
    path: '/rendering/advanced/culling-and-sorting/transparency-sorting',
    element: <TransparencySorting />,
  },
];

export default CullingAndSorting;
