import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const HTTPAndAsyncEvents = lazy(() => import('@/pages/mainTabs/Engines/Specialized/gameMaker/advanced/asyncAndNetworking/httpAndAsyncEvents'));
const QueuesAndCallbacks = lazy(() => import('@/pages/mainTabs/Engines/Specialized/gameMaker/advanced/asyncAndNetworking/queuesAndCallbacks'));

const AsyncAndNetworking: RouteObject[] = [
  {
    path: '/gamemaker/advanced/async-and-networking/http-and-async-events',
    element: <HTTPAndAsyncEvents />,
  },
  {
    path: '/gamemaker/advanced/async-and-networking/queues-and-callbacks',
    element: <QueuesAndCallbacks />,
  },
];

export default AsyncAndNetworking;
