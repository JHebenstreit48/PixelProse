import { RouteObject } from 'react-router-dom';

import AiAndAlgorithms from '@/routes/individual/modularized/Languages/python/advanced/aiAndAlgorithms';
import ContentPipeline from '@/routes/individual/modularized/Languages/python/advanced/contentPipeline';
import TestingAndPerformance from '@/routes/individual/modularized/Languages/python/advanced/testingAndPerformance';

const Advanced: RouteObject[] = [
  ...AiAndAlgorithms,
  ...ContentPipeline,
  ...TestingAndPerformance,
];

export default Advanced;
