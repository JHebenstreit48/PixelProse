import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ProfilerAndBottlenecks = lazy(() => import('@/pages/mainTabs/Engines/Specialized/gameMaker/advanced/performance/profilerAndBottlenecks'));
const MicroOptsAndGC = lazy(() => import('@/pages/mainTabs/Engines/Specialized/gameMaker/advanced/performance/microOptsAndGC'));

const Performance: RouteObject[] = [
  {
    path: '/gamemaker/advanced/performance/profiler-and-bottlenecks',
    element: <ProfilerAndBottlenecks />,
  },
  {
    path: '/gamemaker/advanced/performance/micro-opts-and-gc',
    element: <MicroOptsAndGC />,
  },
];

export default Performance;
