import type { Subpage } from '@/types/navigation';

import Synchronization from '@/navigation/individual/modularized/Graphics/Vulkan/Advanced/synchronization';
import ParallelAndCommands from '@/navigation/individual/modularized/Graphics/Vulkan/Advanced/parallelAndCommands';
import Performance from '@/navigation/individual/modularized/Graphics/Vulkan/Advanced/performance';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Synchronization,
    ParallelAndCommands,
    Performance,
  ],
};

export default Advanced;
