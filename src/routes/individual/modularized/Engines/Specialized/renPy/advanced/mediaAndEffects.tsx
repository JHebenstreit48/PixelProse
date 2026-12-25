import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const VideoAndMovie = lazy(() => import('@/pages/mainTabs/Engines/Specialized/renPy/advanced/mediaAndEffects/videoAndMovie'));
const Live2DAndExtras = lazy(() => import('@/pages/mainTabs/Engines/Specialized/renPy/advanced/mediaAndEffects/live2dAndExtras'));

const MediaAndEffects: RouteObject[] = [
  {
    path: '/renpy/advanced/media-and-effects/video-and-movie',
    element: <VideoAndMovie />,
  },
  {
    path: '/renpy/advanced/media-and-effects/live2d-and-extras',
    element: <Live2DAndExtras />,
  },
];

export default MediaAndEffects;
