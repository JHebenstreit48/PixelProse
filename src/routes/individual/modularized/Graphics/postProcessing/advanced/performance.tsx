import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Optimization = lazy(() => import('@/pages/mainTabs/Graphics/postProcessing/advanced/performance/optimization'));
const QualitySettings = lazy(() => import('@/pages/mainTabs/Graphics/postProcessing/advanced/performance/qualitySettings'));

const Performance: RouteObject[] = [
  {
    path: '/post-processing/advanced/performance/optimization',
    element: <Optimization />,
  },
  {
    path: '/post-processing/advanced/performance/quality-settings',
    element: <QualitySettings />,
  },
];

export default Performance;
