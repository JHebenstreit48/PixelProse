import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'Inline & Value Classes',
      path: '/kotlin/advanced/performance/inline-and-value-classes',
    },
    {
      name: 'Allocation & Profiling',
      path: '/kotlin/advanced/performance/allocation-and-profiling',
    },
  ],
};

export default Performance;
