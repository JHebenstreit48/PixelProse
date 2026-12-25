import type { Subpage } from '@/types/navigation';

const DebugAndProfiling: Subpage = {
  name: 'Debug & Profiling',
  subpages: [
    {
      name: 'Perf Timeline & Flamegraphs',
      path: '/javascript/game-dev/advanced/debug-and-profiling/perf-timeline-and-flamegraphs',
    },
    {
      name: 'GC & Memory Tools',
      path: '/javascript/game-dev/advanced/debug-and-profiling/gc-and-memory-tools',
    },
  ],
};

export default DebugAndProfiling;
