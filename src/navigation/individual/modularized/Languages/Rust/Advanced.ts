import type { Subpage } from '@/types/navigation';

import LifetimesAndTypes from '@/navigation/individual/modularized/Languages/Rust/Advanced/lifetimesAndTypes';
import MemoryAndUnsafe from '@/navigation/individual/modularized/Languages/Rust/Advanced/memoryAndUnsafe';
import Performance from '@/navigation/individual/modularized/Languages/Rust/Advanced/performance';
import Concurrency from '@/navigation/individual/modularized/Languages/Rust/Advanced/concurrency';
import FFIAndWASM from '@/navigation/individual/modularized/Languages/Rust/Advanced/ffiAndWASM';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    LifetimesAndTypes,
    MemoryAndUnsafe,
    Performance,
    Concurrency,
    FFIAndWASM,
  ],
};

export default Advanced;
