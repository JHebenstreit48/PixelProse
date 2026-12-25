import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/Engines/Specialized/renPy/basics';
import Advanced from '@/routes/individual/modularized/Engines/Specialized/renPy/advanced';

const RenPy: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default RenPy;
