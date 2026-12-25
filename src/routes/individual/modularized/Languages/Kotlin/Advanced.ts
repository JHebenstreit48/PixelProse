import { RouteObject } from 'react-router-dom';

import Coroutines from '@/routes/individual/modularized/Languages/Kotlin/Advanced/Coroutines';
import Interop from '@/routes/individual/modularized/Languages/Kotlin/Advanced/Interop';
import Multiplatform from '@/routes/individual/modularized/Languages/Kotlin/Advanced/Multiplatform';
import DSLAndBuilders from '@/routes/individual/modularized/Languages/Kotlin/Advanced/DSLAndBuilders';
import Performance from '@/routes/individual/modularized/Languages/Kotlin/Advanced/Performance';

const Advanced: RouteObject[] = [
  ...Coroutines,
  ...Interop,
  ...Multiplatform,
  ...DSLAndBuilders,
  ...Performance,
];

export default Advanced;
