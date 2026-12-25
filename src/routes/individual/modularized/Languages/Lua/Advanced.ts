import { RouteObject } from 'react-router-dom';

import Metaprogramming from '@/routes/individual/modularized/Languages/Lua/Advanced/Metaprogramming';
import Coroutines from '@/routes/individual/modularized/Languages/Lua/Advanced/Coroutines';
import MemoryAndGC from '@/routes/individual/modularized/Languages/Lua/Advanced/MemoryAndGC';
import Performance from '@/routes/individual/modularized/Languages/Lua/Advanced/Performance';
import GameScripting from '@/routes/individual/modularized/Languages/Lua/Advanced/GameScripting';

const Advanced: RouteObject[] = [
  ...Metaprogramming,
  ...Coroutines,
  ...MemoryAndGC,
  ...Performance,
  ...GameScripting,
];

export default Advanced;
