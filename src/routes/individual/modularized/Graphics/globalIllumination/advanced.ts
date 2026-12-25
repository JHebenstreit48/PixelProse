import { RouteObject } from 'react-router-dom';

import Techniques from '@/routes/individual/modularized/Graphics/globalIllumination/advanced/techniques';
import RealTimeGI from '@/routes/individual/modularized/Graphics/globalIllumination/advanced/realTimeGI';
import Performance from '@/routes/individual/modularized/Graphics/globalIllumination/advanced/performance';

const Advanced: RouteObject[] = [
  ...Techniques,
  ...RealTimeGI,
  ...Performance,
];

export default Advanced;
