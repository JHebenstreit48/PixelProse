import { RouteObject } from 'react-router-dom';

import ComputeAndTessellation from '@/routes/individual/modularized/Graphics/direct3d/advanced/computeAndTessellation';
import Dxr from '@/routes/individual/modularized/Graphics/direct3d/advanced/dxr';
import Performance from '@/routes/individual/modularized/Graphics/direct3d/advanced/performance';

const Advanced: RouteObject[] = [
  ...ComputeAndTessellation,
  ...Dxr,
  ...Performance,
];

export default Advanced;
