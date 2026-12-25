import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const StateChanges = lazy(() => import('@/pages/mainTabs/Graphics/OpenGL/advanced/performance/stateChanges'));
const Batching = lazy(() => import('@/pages/mainTabs/Graphics/OpenGL/advanced/performance/batching'));

const Performance: RouteObject[] = [
  {
    path: '/opengl/advanced/performance/state-changes',
    element: <StateChanges />,
  },
  {
    path: '/opengl/advanced/performance/batching',
    element: <Batching />,
  },
];

export default Performance;
