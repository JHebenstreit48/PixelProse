import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Bloom = lazy(() => import('@/pages/mainTabs/Graphics/postProcessing/basics/coreEffects/bloom'));
const ColorGrading = lazy(() => import('@/pages/mainTabs/Graphics/postProcessing/basics/coreEffects/colorGrading'));

const CoreEffects: RouteObject[] = [
  {
    path: '/post-processing/basics/core-effects/bloom',
    element: <Bloom />,
  },
  {
    path: '/post-processing/basics/core-effects/color-grading',
    element: <ColorGrading />,
  },
];

export default CoreEffects;
