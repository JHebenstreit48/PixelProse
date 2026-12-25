import type { Subpage } from '@/types/navigation';

const MemoryAndGC: Subpage = {
  name: 'Memory & GC',
  subpages: [
    {
      name: 'GC Tuning',
      path: '/lua/advanced/memory-and-gc/gc-tuning',
    },
    {
      name: 'Long-Lived Tables',
      path: '/lua/advanced/memory-and-gc/long-lived-tables',
    },
  ],
};

export default MemoryAndGC;
