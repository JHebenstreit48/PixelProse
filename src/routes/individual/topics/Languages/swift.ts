import { RouteObject } from "react-router-dom";

import Basics from '@/routes/individual/modularized/Languages/Swift/Basics';
import Advanced from '@/routes/individual/modularized/Languages/Swift/Advanced';

const swift: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default swift;