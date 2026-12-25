import { RouteObject } from "react-router-dom";

import Basics from '@/routes/individual/modularized/Languages/JavaScript/Basics';
import Advanced from '@/routes/individual/modularized/Languages/JavaScript/Advanced';

const javascript: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default javascript;