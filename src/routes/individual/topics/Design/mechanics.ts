import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/Design/mechanics/basics';
import Advanced from '@/routes/individual/modularized/Design/mechanics/advanced';

const Mechanics: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default Mechanics;
