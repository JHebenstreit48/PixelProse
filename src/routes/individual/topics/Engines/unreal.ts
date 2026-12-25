import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/Engines/Unreal/Basics';
import Advanced from '@/routes/individual/modularized/Engines/Unreal/Advanced';
import Tools from '@/routes/individual/modularized/Engines/Unreal/Tools';
import Testing from '@/routes/individual/modularized/Engines/Unreal/Testing';

const Unreal: RouteObject[] = [
  ...Basics,
  ...Advanced,
  ...Tools,
  ...Testing,
];

export default Unreal;
