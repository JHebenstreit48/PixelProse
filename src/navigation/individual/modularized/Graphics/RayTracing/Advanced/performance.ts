import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'BVH Updates',
      path: '/ray-tracing/advanced/performance/bvh-updates',
    },
    {
      name: 'Sampling Strategies',
      path: '/ray-tracing/advanced/performance/sampling-strategies',
    },
  ],
};

export default Performance;
