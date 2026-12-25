import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const PipelineBarriers = lazy(() => import('@/pages/mainTabs/Graphics/Vulkan/advanced/synchronization/pipelineBarriers'));
const TimelineSemaphores = lazy(() => import('@/pages/mainTabs/Graphics/Vulkan/advanced/synchronization/timelineSemaphores'));

const Synchronization: RouteObject[] = [
  {
    path: '/vulkan/advanced/synchronization/pipeline-barriers',
    element: <PipelineBarriers />,
  },
  {
    path: '/vulkan/advanced/synchronization/timeline-semaphores',
    element: <TimelineSemaphores />,
  },
];

export default Synchronization;
