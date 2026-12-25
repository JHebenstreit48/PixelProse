import type { Subpage } from '@/types/navigation';

const MemoryAndSync: Subpage = {
  name: 'Memory & Sync',
  subpages: [
    {
      name: 'Memory Management',
      path: '/vulkan/basics/memory-and-sync/memory-management',
    },
    {
      name: 'Fences & Semaphores',
      path: '/vulkan/basics/memory-and-sync/fences-and-semaphores',
    },
  ],
};

export default MemoryAndSync;
