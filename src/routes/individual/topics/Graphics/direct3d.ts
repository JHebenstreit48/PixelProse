import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/Graphics/direct3d/basics';
import Advanced from '@/routes/individual/modularized/Graphics/direct3d/advanced';

const Direct3d: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default Direct3d;
