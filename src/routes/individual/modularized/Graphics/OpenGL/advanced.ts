import { RouteObject } from 'react-router-dom';

import ComputeAndTessellation from '@/routes/individual/modularized/Graphics/OpenGL/advanced/computeAndTessellation';
import Debugging from '@/routes/individual/modularized/Graphics/OpenGL/advanced/debugging';
import Performance from '@/routes/individual/modularized/Graphics/OpenGL/advanced/performance';

const Advanced: RouteObject[] = [
  ...ComputeAndTessellation,
  ...Debugging,
  ...Performance,
];

export default Advanced;
