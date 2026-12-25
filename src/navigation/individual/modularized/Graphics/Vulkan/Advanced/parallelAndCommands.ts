import type { Subpage } from '@/types/navigation';

const ParallelAndCommands: Subpage = {
  name: 'Parallel & Commands',
  subpages: [
    {
      name: 'Multi-Threaded Rendering',
      path: '/vulkan/advanced/parallel-and-commands/multi-threaded-rendering',
    },
    {
      name: 'Secondary Cmd Buffers',
      path: '/vulkan/advanced/parallel-and-commands/secondary-command-buffers',
    },
  ],
};

export default ParallelAndCommands;
