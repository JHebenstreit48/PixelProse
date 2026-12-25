import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const MotionBlur = lazy(() => import('@/pages/mainTabs/Graphics/postProcessing/basics/motionAndBlur/motionBlur'));
const DepthOfField = lazy(() => import('@/pages/mainTabs/Graphics/postProcessing/basics/motionAndBlur/depthOfField'));

const MotionAndBlur: RouteObject[] = [
  {
    path: '/post-processing/basics/motion-and-blur/motion-blur',
    element: <MotionBlur />,
  },
  {
    path: '/post-processing/basics/motion-and-blur/depth-of-field',
    element: <DepthOfField />,
  },
];

export default MotionAndBlur;
