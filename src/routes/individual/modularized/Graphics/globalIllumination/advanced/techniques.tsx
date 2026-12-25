import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Lightmaps = lazy(() => import('@/pages/mainTabs/Graphics/globalIllumination/advanced/techniques/lightmaps'));
const VoxelGI = lazy(() => import('@/pages/mainTabs/Graphics/globalIllumination/advanced/techniques/voxelGI'));
const ScreenSpaceGI = lazy(() => import('@/pages/mainTabs/Graphics/globalIllumination/advanced/techniques/screenSpaceGI'));

const Techniques: RouteObject[] = [
  {
    path: '/gi/advanced/techniques/lightmaps',
    element: <Lightmaps />,
  },
  {
    path: '/gi/advanced/techniques/voxel-gi',
    element: <VoxelGI />,
  },
  {
    path: '/gi/advanced/techniques/screen-space-gi',
    element: <ScreenSpaceGI />,
  },
];

export default Techniques;
