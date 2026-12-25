import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const HDRPipeline = lazy(() => import('@/pages/mainTabs/Graphics/rendering/advanced/hdrAndToneMap/hdrPipeline'));
const ToneMapping = lazy(() => import('@/pages/mainTabs/Graphics/rendering/advanced/hdrAndToneMap/toneMapping'));

const HdrAndToneMap: RouteObject[] = [
  {
    path: '/rendering/advanced/hdr-and-tone-map/hdr-pipeline',
    element: <HDRPipeline />,
  },
  {
    path: '/rendering/advanced/hdr-and-tone-map/tone-mapping',
    element: <ToneMapping />,
  },
];

export default HdrAndToneMap;
