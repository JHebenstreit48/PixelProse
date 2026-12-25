import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/Graphics/physicallyBasedRendering/basics';
import Advanced from '@/routes/individual/modularized/Graphics/physicallyBasedRendering/advanced';

const PhysicallyBasedRendering: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default PhysicallyBasedRendering;
