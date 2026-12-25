import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'Profiler & Bottlenecks',
      path: '/gamemaker/advanced/performance/profiler-and-bottlenecks',
    },
    {
      name: 'Micro-opts & GC',
      path: '/gamemaker/advanced/performance/micro-opts-and-gc',
    },
  ],
};

export default Performance;
