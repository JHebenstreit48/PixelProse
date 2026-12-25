import { RouteObject } from 'react-router-dom';

import GenericsAndProtocols from '@/routes/individual/modularized/Languages/Swift/Advanced/GenericsAndProtocols';
import Concurrency from '@/routes/individual/modularized/Languages/Swift/Advanced/Concurrency';
import Performance from '@/routes/individual/modularized/Languages/Swift/Advanced/Performance';
import InteropAndUnsafe from '@/routes/individual/modularized/Languages/Swift/Advanced/InteropAndUnsafe';
import SIMDAndMath from '@/routes/individual/modularized/Languages/Swift/Advanced/SIMDAndMath';

const Advanced: RouteObject[] = [
  ...GenericsAndProtocols,
  ...Concurrency,
  ...Performance,
  ...InteropAndUnsafe,
  ...SIMDAndMath,
];

export default Advanced;
