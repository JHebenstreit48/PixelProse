import { RouteObject } from "react-router-dom";

import Basics from '@/routes/individual/modularized/Languages/python/basics';
import Advanced from '@/routes/individual/modularized/Languages/python/advanced';

const python: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default python;