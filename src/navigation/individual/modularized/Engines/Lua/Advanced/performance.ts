import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'LuaJIT & FFI',
      path: '/lua/advanced/performance/luajit-and-ffi',
    },
    {
      name: 'Profiling Hotspots',
      path: '/lua/advanced/performance/profiling-hotspots',
    },
  ],
};

export default Performance;
