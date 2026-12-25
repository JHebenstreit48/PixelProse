import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const MultiThreadedRendering = lazy(() => import('@/pages/mainTabs/Graphics/Vulkan/advanced/parallelAndCommands/multiThreadedRendering'));
const SecondaryCommandBuffers = lazy(() => import('@/pages/mainTabs/Graphics/Vulkan/advanced/parallelAndCommands/secondaryCommandBuffers'));

const ParallelAndCommands: RouteObject[] = [
  {
    path: '/vulkan/advanced/parallel-and-commands/multi-threaded-rendering',
    element: <MultiThreadedRendering />,
  },
  {
    path: '/vulkan/advanced/parallel-and-commands/secondary-command-buffers',
    element: <SecondaryCommandBuffers />,
  },
];

export default ParallelAndCommands;
