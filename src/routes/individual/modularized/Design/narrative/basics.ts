import { RouteObject } from 'react-router-dom';

import Foundations from '@/routes/individual/modularized/Design/narrative/basics/foundations';
import Structure from '@/routes/individual/modularized/Design/narrative/basics/structure';
import Dialogue from '@/routes/individual/modularized/Design/narrative/basics/dialogue';

const Basics: RouteObject[] = [
  ...Foundations,
  ...Structure,
  ...Dialogue,
];

export default Basics;
