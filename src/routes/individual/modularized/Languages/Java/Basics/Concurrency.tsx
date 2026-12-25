import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ThreadsAndExecutors = lazy(() => import('@/pages/mainTabs/Languages/Java/Basics/Concurrency/ThreadsAndExecutors'));
const FuturesAndCompletableFuture = lazy(() => import('@/pages/mainTabs/Languages/Java/Basics/Concurrency/FuturesAndCompletableFuture'));

const Concurrency: RouteObject[] = [
  {
    path: '/languages/java/basics/concurrency/threads-and-executors',
    element: <ThreadsAndExecutors />,
  },
  {
    path: '/languages/java/basics/concurrency/futures-and-completablefuture',
    element: <FuturesAndCompletableFuture />,
  },
];

export default Concurrency;
