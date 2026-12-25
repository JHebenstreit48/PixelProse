import type { Subpage } from '@/types/navigation';

const DevTools: Subpage = {
  name: 'Dev Tools',
  subpages: [
    {
      name: 'Debugging Tools',
      path: '/lua/tools/dev-tools/debugging-tools',
    },
    {
      name: 'Profiler',
      path: '/lua/tools/dev-tools/profiler',
    },
    {
      name: 'LuaJIT',
      path: '/lua/tools/dev-tools/luajit',
    },
    {
      name: 'ZeroBrane Studio',
      path: '/lua/tools/dev-tools/zerobrane-studio',
    },
  ],
};

export default DevTools;
