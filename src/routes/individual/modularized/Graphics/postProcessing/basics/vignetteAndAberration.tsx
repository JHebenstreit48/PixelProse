import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Vignetting = lazy(() => import('@/pages/mainTabs/Graphics/postProcessing/basics/vignetteAndAberration/vignetting'));
const ChromaticAberration = lazy(() => import('@/pages/mainTabs/Graphics/postProcessing/basics/vignetteAndAberration/chromaticAberration'));

const VignetteAndAberration: RouteObject[] = [
  {
    path: '/post-processing/basics/vignette-and-aberration/vignetting',
    element: <Vignetting />,
  },
  {
    path: '/post-processing/basics/vignette-and-aberration/chromatic-aberration',
    element: <ChromaticAberration />,
  },
];

export default VignetteAndAberration;
