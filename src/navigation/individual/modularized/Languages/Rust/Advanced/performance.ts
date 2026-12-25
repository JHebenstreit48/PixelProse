import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'Zero-Cost Abstractions',
      path: '/rust/advanced/performance/zero-cost-abstractions',
    },
    {
      name: 'Profiling & Benchmarks',
      path: '/rust/advanced/performance/profiling-and-benchmarks',
    },
  ],
};

export default Performance;
