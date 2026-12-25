import type { Subpage } from '@/types/navigation';

const DebugAndProfiling: Subpage = {
  name: 'Debug & Profiling',
  subpages: [
    {
      name: 'JFR & Async Profiler',
      path: '/languages/java/advanced/debug-and-profiling/jfr-and-async-profiler',
    },
    {
      name: 'Flamegraphs & Sampling',
      path: '/languages/java/advanced/debug-and-profiling/flamegraphs-and-sampling',
    },
  ],
};

export default DebugAndProfiling;
