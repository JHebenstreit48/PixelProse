import type { Subpage } from '@/types/navigation';

import GenericsAndProtocols from '@/navigation/individual/modularized/Languages/Swift/Advanced/genericsAndProtocols';
import Concurrency from '@/navigation/individual/modularized/Languages/Swift/Advanced/concurrency';
import Performance from '@/navigation/individual/modularized/Languages/Swift/Advanced/performance';
import InteropAndUnsafe from '@/navigation/individual/modularized/Languages/Swift/Advanced/interopAndUnsafe';
import SIMDAndMath from '@/navigation/individual/modularized/Languages/Swift/Advanced/simdAndMath';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    GenericsAndProtocols,
    Concurrency,
    Performance,
    InteropAndUnsafe,
    SIMDAndMath,
  ],
};

export default Advanced;
