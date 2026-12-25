import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/Mobile/Platforms/Basics';
import Advanced from '@/routes/individual/modularized/Mobile/Platforms/Advanced';

const Platforms: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default Platforms;
