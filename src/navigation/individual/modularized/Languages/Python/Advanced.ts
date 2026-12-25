import type { Subpage } from '@/types/navigation';

import AIAndAlgorithms from '@/navigation/individual/modularized/Languages/Python/Advanced/aiAndAlgorithms';
import ContentPipeline from '@/navigation/individual/modularized/Languages/Python/Advanced/contentPipeline';
import TestingAndPerformance from '@/navigation/individual/modularized/Languages/Python/Advanced/testingAndPerformance';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    AIAndAlgorithms,
    ContentPipeline,
    TestingAndPerformance,
  ],
};

export default Advanced;
