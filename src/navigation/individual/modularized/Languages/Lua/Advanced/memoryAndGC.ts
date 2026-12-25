import type { Subpage } from '@/types/navigation';

const MemoryAndGC: Subpage = {
  name: 'Memory & GC',
  subpages: [
    {
      name: 'Garbage Collection',
      path: '/lua/advanced/memory-and-gc/garbage-collection',
    },
    {
      name: 'Memory Patterns',
      path: '/lua/advanced/memory-and-gc/memory-patterns',
    },
  ],
};

export default MemoryAndGC;
