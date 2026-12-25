import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/Graphics/rendering/basics';
import Advanced from '@/routes/individual/modularized/Graphics/rendering/advanced';

const Rendering: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default Rendering;
