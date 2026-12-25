import type { Subpage } from '@/types/navigation';

const ProfilerAndAnalysis: Subpage = {
  name: 'Profiler & Analysis',
  subpages: [
    {
      name: 'Profiler Basics',
      path: '/unity/tools/profiler-and-analysis/profiler-basics',
    },
    {
      name: 'Memory Profiler',
      path: '/unity/tools/profiler-and-analysis/memory-profiler',
    },
  ],
};

export default ProfilerAndAnalysis;
