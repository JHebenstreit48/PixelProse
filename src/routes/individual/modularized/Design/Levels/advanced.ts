import { RouteObject } from 'react-router-dom';

import Procedural from '@/routes/individual/modularized/Design/Levels/advanced/procedural';
import Dynamic from '@/routes/individual/modularized/Design/Levels/advanced/dynamic';
import Optimization from '@/routes/individual/modularized/Design/Levels/advanced/optimization';

const Advanced: RouteObject[] = [
  ...Procedural,
  ...Dynamic,
  ...Optimization,
];

export default Advanced;
