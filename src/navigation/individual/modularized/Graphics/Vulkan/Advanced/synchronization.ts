import type { Subpage } from '@/types/navigation';

const Synchronization: Subpage = {
  name: 'Synchronization',
  subpages: [
    {
      name: 'Pipeline Barriers',
      path: '/vulkan/advanced/synchronization/pipeline-barriers',
    },
    {
      name: 'Timeline Semaphores',
      path: '/vulkan/advanced/synchronization/timeline-semaphores',
    },
  ],
};

export default Synchronization;
