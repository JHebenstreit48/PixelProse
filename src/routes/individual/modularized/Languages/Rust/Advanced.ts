import { RouteObject } from 'react-router-dom';

import LifetimesAndTypes from '@/routes/individual/modularized/Languages/Rust/Advanced/LifetimesAndTypes';
import MemoryAndUnsafe from '@/routes/individual/modularized/Languages/Rust/Advanced/MemoryAndUnsafe';
import Performance from '@/routes/individual/modularized/Languages/Rust/Advanced/Performance';
import Concurrency from '@/routes/individual/modularized/Languages/Rust/Advanced/Concurrency';
import FFIAndWASM from '@/routes/individual/modularized/Languages/Rust/Advanced/FFIAndWASM';

const Advanced: RouteObject[] = [
  ...LifetimesAndTypes,
  ...MemoryAndUnsafe,
  ...Performance,
  ...Concurrency,
  ...FFIAndWASM,
];

export default Advanced;
