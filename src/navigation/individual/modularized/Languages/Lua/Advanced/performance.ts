import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'Optimizations',
      path: '/lua/advanced/performance/optimizations',
    },
    {
      name: 'Profiling Strategies',
      path: '/lua/advanced/performance/profiling-strategies',
    },
  ],
};

export default Performance;
