import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/Engines/Unity/Basics';
import Advanced from '@/routes/individual/modularized/Engines/Unity/Advanced';
import Tools from '@/routes/individual/modularized/Engines/Unity/Tools';
import Testing from '@/routes/individual/modularized/Engines/Unity/Testing';

const Unity: RouteObject[] = [
  ...Basics,
  ...Advanced,
  ...Tools,
  ...Testing,
];

export default Unity;
