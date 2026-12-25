import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'State Changes',
      path: '/opengl/advanced/performance/state-changes',
    },
    {
      name: 'Batching',
      path: '/opengl/advanced/performance/batching',
    },
  ],
};

export default Performance;
