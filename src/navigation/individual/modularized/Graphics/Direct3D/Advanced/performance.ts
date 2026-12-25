import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'Descriptor Heaps',
      path: '/direct3d/advanced/performance/descriptor-heaps',
    },
    {
      name: 'PIX Profiling',
      path: '/direct3d/advanced/performance/pix-profiling',
    },
  ],
};

export default Performance;
