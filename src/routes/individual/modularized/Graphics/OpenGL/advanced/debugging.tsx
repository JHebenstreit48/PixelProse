import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const KHRDebug = lazy(() => import('@/pages/mainTabs/Graphics/OpenGL/advanced/debugging/khrDebug'));
const ErrorHandling = lazy(() => import('@/pages/mainTabs/Graphics/OpenGL/advanced/debugging/errorHandling'));

const Debugging: RouteObject[] = [
  {
    path: '/opengl/advanced/debugging/khr-debug',
    element: <KHRDebug />,
  },
  {
    path: '/opengl/advanced/debugging/error-handling',
    element: <ErrorHandling />,
  },
];

export default Debugging;
