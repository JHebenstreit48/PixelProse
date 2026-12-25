import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'Object Count & Draw Calls',
      path: '/construct/advanced/performance/object-count-and-draw-calls',
    },
    {
      name: 'Profiler & Debugger',
      path: '/construct/advanced/performance/profiler-and-debugger',
    },
  ],
};

export default Performance;
