import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/Languages/TypeScript/Basics/Fundamentals';
import Types from '@/routes/individual/modularized/Languages/TypeScript/Basics/Types';
import Interop from '@/routes/individual/modularized/Languages/TypeScript/Basics/Interop';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...Types,
  ...Interop,
];

export default Basics;
