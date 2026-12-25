import type { Subpage } from '@/types/navigation';

import WASMAndMemory from '@/navigation/individual/modularized/Languages/TypeScript/Advanced/wasmAndMemory';
import Parallelism from '@/navigation/individual/modularized/Languages/TypeScript/Advanced/parallelism';
import ProjectScale from '@/navigation/individual/modularized/Languages/TypeScript/Advanced/projectScale';
import DebugAndProfiling from '@/navigation/individual/modularized/Languages/TypeScript/Advanced/debugAndProfiling';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    WASMAndMemory,
    Parallelism,
    ProjectScale,
    DebugAndProfiling,
  ],
};

export default Advanced;
