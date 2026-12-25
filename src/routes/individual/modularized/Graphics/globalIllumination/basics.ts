import { RouteObject } from 'react-router-dom';

import Overview from '@/routes/individual/modularized/Graphics/globalIllumination/basics/overview';
import BakedGI from '@/routes/individual/modularized/Graphics/globalIllumination/basics/bakedGI';
import RealTimeOverview from '@/routes/individual/modularized/Graphics/globalIllumination/basics/realTimeOverview';

const Basics: RouteObject[] = [
  ...Overview,
  ...BakedGI,
  ...RealTimeOverview,
];

export default Basics;
