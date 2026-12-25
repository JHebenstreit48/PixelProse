import { RouteObject } from 'react-router-dom';

import Synchronization from '@/routes/individual/modularized/Graphics/Vulkan/advanced/synchronization';
import ParallelAndCommands from '@/routes/individual/modularized/Graphics/Vulkan/advanced/parallelAndCommands';
import Performance from '@/routes/individual/modularized/Graphics/Vulkan/advanced/performance';

const Advanced: RouteObject[] = [
  ...Synchronization,
  ...ParallelAndCommands,
  ...Performance,
];

export default Advanced;
