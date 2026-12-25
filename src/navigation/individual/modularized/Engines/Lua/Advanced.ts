import type { Subpage } from '@/types/navigation';

import Architecture from '@/navigation/individual/modularized/Engines/Lua/Advanced/architecture';
import Performance from '@/navigation/individual/modularized/Engines/Lua/Advanced/performance';
import MemoryAndGC from '@/navigation/individual/modularized/Engines/Lua/Advanced/memoryAndGC';
import PackagingAndInterop from '@/navigation/individual/modularized/Engines/Lua/Advanced/packagingAndInterop';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Architecture,
    Performance,
    MemoryAndGC,
    PackagingAndInterop,
  ],
};

export default Advanced;
