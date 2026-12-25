import { RouteObject } from 'react-router-dom';

import ModernCFeatures from '@/routes/individual/modularized/Languages/CFamily/CPlusPlus/Advanced/ModernCFeatures';
import ConcurrencyAndErrorHandling from '@/routes/individual/modularized/Languages/CFamily/CPlusPlus/Advanced/ConcurrencyAndErrorHandling';
import AdvancedSTLUsage from '@/routes/individual/modularized/Languages/CFamily/CPlusPlus/Advanced/AdvancedSTLUsage';

const Advanced: RouteObject[] = [
  ...ModernCFeatures,
  ...ConcurrencyAndErrorHandling,
  ...AdvancedSTLUsage,
];

export default Advanced;
