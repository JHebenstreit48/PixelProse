import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/Design/narrative/basics';
import Advanced from '@/routes/individual/modularized/Design/narrative/advanced';

const Narrative: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default Narrative;
