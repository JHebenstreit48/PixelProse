import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'Predict & Cache',
      path: '/renpy/advanced/performance/predict-and-cache',
    },
    {
      name: 'Profiling & Lint',
      path: '/renpy/advanced/performance/profiling-and-lint',
    },
  ],
};

export default Performance;
