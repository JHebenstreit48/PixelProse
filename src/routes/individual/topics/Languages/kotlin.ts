import { RouteObject } from "react-router-dom";

import Basics from '@/routes/individual/modularized/Languages/Kotlin/Basics';
import Advanced from '@/routes/individual/modularized/Languages/Kotlin/Advanced';
import Tools from '@/routes/individual/modularized/Languages/Kotlin/Tools';

const kotlin: RouteObject[] = [
  ...Basics,
  ...Advanced,
  ...Tools,
];

export default kotlin;