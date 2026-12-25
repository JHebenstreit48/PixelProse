import type { Subpage } from '@/types/navigation';

import Coroutines from '@/navigation/individual/modularized/Languages/Kotlin/Advanced/coroutines';
import Interop from '@/navigation/individual/modularized/Languages/Kotlin/Advanced/interop';
import Multiplatform from '@/navigation/individual/modularized/Languages/Kotlin/Advanced/multiplatform';
import DSLAndBuilders from '@/navigation/individual/modularized/Languages/Kotlin/Advanced/dslAndBuilders';
import Performance from '@/navigation/individual/modularized/Languages/Kotlin/Advanced/performance';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Coroutines,
    Interop,
    Multiplatform,
    DSLAndBuilders,
    Performance,
  ],
};

export default Advanced;
