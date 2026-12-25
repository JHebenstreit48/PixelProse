import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ValidationAndLayers = lazy(() => import('@/pages/mainTabs/Graphics/Vulkan/advanced/performance/validationAndLayers'));
const BestPractices = lazy(() => import('@/pages/mainTabs/Graphics/Vulkan/advanced/performance/bestPractices'));

const Performance: RouteObject[] = [
  {
    path: '/vulkan/advanced/performance/validation-and-layers',
    element: <ValidationAndLayers />,
  },
  {
    path: '/vulkan/advanced/performance/best-practices',
    element: <BestPractices />,
  },
];

export default Performance;
