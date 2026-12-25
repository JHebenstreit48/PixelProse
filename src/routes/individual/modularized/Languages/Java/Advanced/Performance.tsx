import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const JITAndEscapeAnalysis = lazy(() => import('@/pages/mainTabs/Languages/Java/Advanced/Performance/JITAndEscapeAnalysis'));
const ObjectPoolsAndStructs = lazy(() => import('@/pages/mainTabs/Languages/Java/Advanced/Performance/ObjectPoolsAndStructs'));

const Performance: RouteObject[] = [
  {
    path: '/languages/java/advanced/performance/jit-and-escape-analysis',
    element: <JITAndEscapeAnalysis />,
  },
  {
    path: '/languages/java/advanced/performance/object-pools-and-value-classes',
    element: <ObjectPoolsAndStructs />,
  },
];

export default Performance;
