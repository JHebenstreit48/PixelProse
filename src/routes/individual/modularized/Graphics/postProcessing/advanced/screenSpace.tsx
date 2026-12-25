import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const SSAO = lazy(() => import('@/pages/mainTabs/Graphics/postProcessing/advanced/screenSpace/ssao'));
const SSR = lazy(() => import('@/pages/mainTabs/Graphics/postProcessing/advanced/screenSpace/ssr'));

const ScreenSpace: RouteObject[] = [
  {
    path: '/post-processing/advanced/screen-space/ssao',
    element: <SSAO />,
  },
  {
    path: '/post-processing/advanced/screen-space/ssr',
    element: <SSR />,
  },
];

export default ScreenSpace;
