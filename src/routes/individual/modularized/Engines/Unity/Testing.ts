import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/Engines/Unity/Testing/Basics';
import Authoring from '@/routes/individual/modularized/Engines/Unity/Testing/Authoring';
import Isolation from '@/routes/individual/modularized/Engines/Unity/Testing/Isolation';
import CIAndCoverage from '@/routes/individual/modularized/Engines/Unity/Testing/CIAndCoverage';

const Testing: RouteObject[] = [
  ...Basics,
  ...Authoring,
  ...Isolation,
  ...CIAndCoverage,
];

export default Testing;
