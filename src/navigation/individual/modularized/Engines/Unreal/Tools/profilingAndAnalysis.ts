import type { Subpage } from '@/types/navigation';

const ProfilingAndAnalysis: Subpage = {
  name: 'Profiling & Analysis',
  subpages: [
    {
      name: 'Unreal Insights',
      path: '/unreal/tools/profiling-and-analysis/unreal-insights',
    },
    {
      name: 'GPU/CPU Profilers',
      path: '/unreal/tools/profiling-and-analysis/gpu-cpu-profilers',
    },
  ],
};

export default ProfilingAndAnalysis;
