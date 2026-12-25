import { RouteObject } from "react-router-dom";

import Basics from '@/routes/individual/modularized/Languages/TypeScript/Basics';
import Advanced from '@/routes/individual/modularized/Languages/TypeScript/Advanced';

const typescript: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default typescript;