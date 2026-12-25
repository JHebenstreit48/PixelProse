import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'ARC Optimization',
      path: '/swift/advanced/performance/arc-optimization',
    },
    {
      name: 'Copy-on-Write',
      path: '/swift/advanced/performance/copy-on-write',
    },
  ],
};

export default Performance;
