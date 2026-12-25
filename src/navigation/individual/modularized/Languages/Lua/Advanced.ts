import type { Subpage } from '@/types/navigation';

import Metaprogramming from '@/navigation/individual/modularized/Languages/Lua/Advanced/metaprogramming';
import Coroutines from '@/navigation/individual/modularized/Languages/Lua/Advanced/coroutines';
import MemoryAndGC from '@/navigation/individual/modularized/Languages/Lua/Advanced/memoryAndGC';
import Performance from '@/navigation/individual/modularized/Languages/Lua/Advanced/performance';
import GameScripting from '@/navigation/individual/modularized/Languages/Lua/Advanced/gameScripting';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Metaprogramming,
    Coroutines,
    MemoryAndGC,
    Performance,
    GameScripting,
  ],
};

export default Advanced;
