import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ToneMapping = lazy(() => import('@/pages/mainTabs/Graphics/postProcessing/advanced/filmic/toneMapping'));
const HDRGrading = lazy(() => import('@/pages/mainTabs/Graphics/postProcessing/advanced/filmic/hdrGrading'));

const Filmic: RouteObject[] = [
  {
    path: '/post-processing/advanced/filmic/tone-mapping',
    element: <ToneMapping />,
  },
  {
    path: '/post-processing/advanced/filmic/hdr-grading',
    element: <HDRGrading />,
  },
];

export default Filmic;
