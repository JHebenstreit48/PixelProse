import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'Validation & Layers',
      path: '/vulkan/advanced/performance/validation-and-layers',
    },
    {
      name: 'Best Practices',
      path: '/vulkan/advanced/performance/best-practices',
    },
  ],
};

export default Performance;
