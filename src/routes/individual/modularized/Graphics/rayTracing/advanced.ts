import { RouteObject } from 'react-router-dom';

import Implementation from '@/routes/individual/modularized/Graphics/rayTracing/advanced/implementation';
import Denoising from '@/routes/individual/modularized/Graphics/rayTracing/advanced/denoising';
import HybridAndPath from '@/routes/individual/modularized/Graphics/rayTracing/advanced/hybridAndPath';
import Performance from '@/routes/individual/modularized/Graphics/rayTracing/advanced/performance';

const Advanced: RouteObject[] = [
  ...Implementation,
  ...Denoising,
  ...HybridAndPath,
  ...Performance,
];

export default Advanced;
