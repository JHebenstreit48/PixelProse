import { RouteObject } from 'react-router-dom';

import PlatformCompliance from '@/routes/individual/modularized/Mobile/Platforms/Advanced/PlatformCompliance';
import StoreStrategy from '@/routes/individual/modularized/Mobile/Platforms/Advanced/StoreStrategy';
import PlatformServices from '@/routes/individual/modularized/Mobile/Platforms/Advanced/PlatformServices';

const Advanced: RouteObject[] = [
  ...PlatformCompliance,
  ...StoreStrategy,
  ...PlatformServices,
];

export default Advanced;
