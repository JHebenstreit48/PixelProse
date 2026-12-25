import { RouteObject } from 'react-router-dom';

import Frameworks from '@/routes/individual/modularized/Languages/Lua/Testing/Frameworks';
import BestPractices from '@/routes/individual/modularized/Languages/Lua/Testing/BestPractices';
import Automation from '@/routes/individual/modularized/Languages/Lua/Testing/Automation';

const Testing: RouteObject[] = [
  ...Frameworks,
  ...BestPractices,
  ...Automation,
];

export default Testing;
