import type { Subpage } from '@/types/navigation';

import MemoryAndBinary from '@/navigation/individual/modularized/Languages/JavaScript/Advanced/memoryAndBinary';
import WorkersAndParallel from '@/navigation/individual/modularized/Languages/JavaScript/Advanced/workersAndParallel';
import Determinism from '@/navigation/individual/modularized/Languages/JavaScript/Advanced/determinism';
import DebugAndProfiling from '@/navigation/individual/modularized/Languages/JavaScript/Advanced/debugAndProfiling';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    MemoryAndBinary,
    WorkersAndParallel,
    Determinism,
    DebugAndProfiling,
  ],
};

export default Advanced;
