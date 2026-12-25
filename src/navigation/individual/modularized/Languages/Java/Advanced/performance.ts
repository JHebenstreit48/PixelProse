import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'JIT & Escape Analysis',
      path: '/languages/java/advanced/performance/jit-and-escape-analysis',
    },
    {
      name: 'Object Pools & Value Classes',
      path: '/languages/java/advanced/performance/object-pools-and-value-classes',
    },
  ],
};

export default Performance;
