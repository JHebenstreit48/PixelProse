import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/Engines/Specialized/Construct/Basics';
import Advanced from '@/routes/individual/modularized/Engines/Specialized/Construct/Advanced';
import Tools from '@/routes/individual/modularized/Engines/Specialized/Construct/Tools';

const Construct: RouteObject[] = [
  ...Basics,
  ...Advanced,
  ...Tools,
];

export default Construct;
