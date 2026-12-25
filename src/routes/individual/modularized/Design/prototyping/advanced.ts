import { RouteObject } from 'react-router-dom';

import Metrics from '@/routes/individual/modularized/Design/prototyping/advanced/metrics';
import RapidImpl from '@/routes/individual/modularized/Design/prototyping/advanced/rapidImpl';
import Automation from '@/routes/individual/modularized/Design/prototyping/advanced/automation';

const Advanced: RouteObject[] = [
  ...Metrics,
  ...RapidImpl,
  ...Automation,
];

export default Advanced;
