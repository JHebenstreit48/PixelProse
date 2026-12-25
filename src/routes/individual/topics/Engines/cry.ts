import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/Engines/Cry/Basics';
import Advanced from '@/routes/individual/modularized/Engines/Cry/Advanced';
import Tools from '@/routes/individual/modularized/Engines/Cry/Tools';

const Cry: RouteObject[] = [
  ...Basics,
  ...Advanced,
  ...Tools,
];

export default Cry;
