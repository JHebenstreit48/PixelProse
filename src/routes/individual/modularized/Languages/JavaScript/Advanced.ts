import { RouteObject } from 'react-router-dom';

import MemoryAndBinary from '@/routes/individual/modularized/Languages/JavaScript/Advanced/MemoryAndBinary';
import WorkersAndParallel from '@/routes/individual/modularized/Languages/JavaScript/Advanced/WorkersAndParallel';
import Determinism from '@/routes/individual/modularized/Languages/JavaScript/Advanced/Determinism';
import DebugAndProfiling from '@/routes/individual/modularized/Languages/JavaScript/Advanced/DebugAndProfiling';

const Advanced: RouteObject[] = [
  ...MemoryAndBinary,
  ...WorkersAndParallel,
  ...Determinism,
  ...DebugAndProfiling,
];

export default Advanced;
