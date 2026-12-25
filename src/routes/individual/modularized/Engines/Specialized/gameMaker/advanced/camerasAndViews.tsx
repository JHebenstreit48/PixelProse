import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CameraControl = lazy(() => import('@/pages/mainTabs/Engines/Specialized/gameMaker/advanced/camerasAndViews/cameraControl'));
const ParallaxAndZoom = lazy(() => import('@/pages/mainTabs/Engines/Specialized/gameMaker/advanced/camerasAndViews/parallaxAndZoom'));

const CamerasAndViews: RouteObject[] = [
  {
    path: '/gamemaker/advanced/cameras-and-views/camera-control',
    element: <CameraControl />,
  },
  {
    path: '/gamemaker/advanced/cameras-and-views/parallax-and-zoom',
    element: <ParallaxAndZoom />,
  },
];

export default CamerasAndViews;
