import type { Subpage } from '@/types/navigation';

const MemoryBasics: Subpage = {
  name: 'Memory Basics',
  subpages: [
    {
      name: 'ARC Basics',
      path: '/swift/basics/memory-basics/arc-basics',
    },
    {
      name: 'Value Semantics',
      path: '/swift/basics/memory-basics/value-semantics',
    },
  ],
};

export default MemoryBasics;
