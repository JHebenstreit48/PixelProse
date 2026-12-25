import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/Graphics/OpenGL/basics';
import Advanced from '@/routes/individual/modularized/Graphics/OpenGL/advanced';

const OpenGL: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default OpenGL;
