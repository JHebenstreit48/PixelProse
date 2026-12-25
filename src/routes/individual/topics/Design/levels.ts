import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/Design/Levels/Basics';
import Advanced from '@/routes/individual/modularized/Design/Levels/advanced';

const Levels: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default Levels;
