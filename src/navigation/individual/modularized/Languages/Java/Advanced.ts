import type { Subpage } from '@/types/navigation';

import Concurrency from '@/navigation/individual/modularized/Languages/Java/Advanced/concurrency';
import MemoryAndGC from '@/navigation/individual/modularized/Languages/Java/Advanced/memoryAndGC';
import NIOAndBinary from '@/navigation/individual/modularized/Languages/Java/Advanced/nioAndBinary';
import Performance from '@/navigation/individual/modularized/Languages/Java/Advanced/performance';
import InteropAndNative from '@/navigation/individual/modularized/Languages/Java/Advanced/interopAndNative';
import DebugAndProfiling from '@/navigation/individual/modularized/Languages/Java/Advanced/debugAndProfiling';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Concurrency,
    MemoryAndGC,
    NIOAndBinary,
    Performance,
    InteropAndNative,
    DebugAndProfiling,
  ],
};

export default Advanced;
