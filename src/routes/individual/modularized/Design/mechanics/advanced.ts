import { RouteObject } from 'react-router-dom';

import Balancing from '@/routes/individual/modularized/Design/mechanics/advanced/balancing';
import Systems from '@/routes/individual/modularized/Design/mechanics/advanced/systems';
import Economy from '@/routes/individual/modularized/Design/mechanics/advanced/economy';

const Advanced: RouteObject[] = [
  ...Balancing,
  ...Systems,
  ...Economy,
];

export default Advanced;
