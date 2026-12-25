import type { Subpage } from '@/types/navigation';

const ProfilingAndAnalysis: Subpage = {
  name: 'Profiling & Analysis',
  subpages: [
    {
      name: 'Profiler & Stats',
      path: '/cry/tools/profiling-and-analysis/profiler-and-stats',
    },
    {
      name: 'Frame Captures',
      path: '/cry/tools/profiling-and-analysis/frame-captures',
    },
  ],
};

export default ProfilingAndAnalysis;
