import { RouteObject } from 'react-router-dom';

import BranchingAndState from '@/routes/individual/modularized/Design/narrative/advanced/branchingAndState';
import SystemsAndTools from '@/routes/individual/modularized/Design/narrative/advanced/systemsAndTools';
import Production from '@/routes/individual/modularized/Design/narrative/advanced/production';

const Advanced: RouteObject[] = [
  ...BranchingAndState,
  ...SystemsAndTools,
  ...Production,
];

export default Advanced;
