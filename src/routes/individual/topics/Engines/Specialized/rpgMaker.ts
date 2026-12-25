import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/Engines/Specialized/rpgMaker/basics';
import Advanced from '@/routes/individual/modularized/Engines/Specialized/rpgMaker/advanced';

const RpgMaker: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default RpgMaker;
