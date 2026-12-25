import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const IntegrationTesting = lazy(() => import('@/pages/mainTabs/Languages/python/advanced/testingAndPerformance/integrationTesting'));
const ProfilingForGames = lazy(() => import('@/pages/mainTabs/Languages/python/advanced/testingAndPerformance/profilingForGames'));

const TestingAndPerformance: RouteObject[] = [
  {
    path: '/languages/python/advanced/testing-and-performance/integration-testing',
    element: <IntegrationTesting />,
  },
  {
    path: '/languages/python/advanced/testing-and-performance/profiling-for-games',
    element: <ProfilingForGames />,
  },
];

export default TestingAndPerformance;
