import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/Graphics/rayTracing/basics';
import Advanced from '@/routes/individual/modularized/Graphics/rayTracing/advanced';

const RayTracing: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default RayTracing;
