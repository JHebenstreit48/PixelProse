import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/Graphics/rayTracing/basics/fundamentals';
import CoreIdeas from '@/routes/individual/modularized/Graphics/rayTracing/basics/coreIdeas';
import ApisOverview from '@/routes/individual/modularized/Graphics/rayTracing/basics/apisOverview';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...CoreIdeas,
  ...ApisOverview,
];

export default Basics;
