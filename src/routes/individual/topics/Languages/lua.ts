import { RouteObject } from "react-router-dom";

import Basics from '@/routes/individual/modularized/Languages/Lua/Basics';
import Advanced from '@/routes/individual/modularized/Languages/Lua/Advanced';
import Testing from '@/routes/individual/modularized/Languages/Lua/Testing';
import Tools from '@/routes/individual/modularized/Languages/Lua/Tools';

const lua: RouteObject[] = [
  ...Basics,
  ...Advanced,
  ...Testing,
  ...Tools,
];

export default lua;