import { RouteObject } from 'react-router-dom';

import WASMAndMemory from '@/routes/individual/modularized/Languages/TypeScript/Advanced/WASMAndMemory';
import Parallelism from '@/routes/individual/modularized/Languages/TypeScript/Advanced/Parallelism';
import ProjectScale from '@/routes/individual/modularized/Languages/TypeScript/Advanced/ProjectScale';
import DebugAndProfiling from '@/routes/individual/modularized/Languages/TypeScript/Advanced/DebugAndProfiling';

const Advanced: RouteObject[] = [
  ...WASMAndMemory,
  ...Parallelism,
  ...ProjectScale,
  ...DebugAndProfiling,
];

export default Advanced;
