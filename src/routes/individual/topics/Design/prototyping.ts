import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/Design/prototyping/basics';
import Advanced from '@/routes/individual/modularized/Design/prototyping/advanced';

const Prototyping: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default Prototyping;
