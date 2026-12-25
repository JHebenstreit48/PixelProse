import { RouteObject } from 'react-router-dom';

import Frameworks from '@/routes/individual/modularized/Languages/CFamily/CSharp/Testing/Frameworks';
import AutomationAndTools from '@/routes/individual/modularized/Languages/CFamily/CSharp/Testing/AutomationAndTools';
import BestPractices from '@/routes/individual/modularized/Languages/CFamily/CSharp/Testing/BestPractices';

const Testing: RouteObject[] = [
  ...Frameworks,
  ...AutomationAndTools,
  ...BestPractices,
];

export default Testing;
