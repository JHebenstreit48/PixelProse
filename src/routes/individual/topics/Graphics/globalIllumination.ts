import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/Graphics/globalIllumination/basics';
import Advanced from '@/routes/individual/modularized/Graphics/globalIllumination/advanced';

const GlobalIllumination: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default GlobalIllumination;
