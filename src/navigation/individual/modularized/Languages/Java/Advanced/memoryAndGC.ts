import type { Subpage } from '@/types/navigation';

const MemoryAndGC: Subpage = {
  name: 'Memory & GC',
  subpages: [
    {
      name: 'JVM Memory Model',
      path: '/languages/java/advanced/memory-and-gc/jvm-memory-model',
    },
    {
      name: 'GC Tuning for Games',
      path: '/languages/java/advanced/memory-and-gc/gc-tuning-for-games',
    },
  ],
};

export default MemoryAndGC;
