import type { Subpage } from '@/types/navigation';

const ProfilerAndDebug: Subpage = {
  name: 'Profiler & Debug',
  subpages: [
    {
      name: 'Monitors & Profiler',
      path: '/godot/tools/profiler-and-debug/monitors-and-profiler',
    },
    {
      name: 'Debugger & Breakpoints',
      path: '/godot/tools/profiler-and-debug/debugger-and-breakpoints',
    },
  ],
};

export default ProfilerAndDebug;
