import { RouteObject } from 'react-router-dom';

import FrameworksAndTools from '@/routes/individual/modularized/Languages/CFamily/CPlusPlus/Testing/FrameworksAndTools';
import EngineIntegration from '@/routes/individual/modularized/Languages/CFamily/CPlusPlus/Testing/EngineIntegration';

const Testing: RouteObject[] = [
  ...FrameworksAndTools,
  ...EngineIntegration,
];

export default Testing;
