import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/Languages/Kotlin/Basics/Fundamentals';
import FunctionsAndOOP from '@/routes/individual/modularized/Languages/Kotlin/Basics/FunctionsAndOOP';
import TypeSafety from '@/routes/individual/modularized/Languages/Kotlin/Basics/TypeSafety';
import Collections from '@/routes/individual/modularized/Languages/Kotlin/Basics/Collections';
import Coroutines from '@/routes/individual/modularized/Languages/Kotlin/Basics/Coroutines';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...FunctionsAndOOP,
  ...TypeSafety,
  ...Collections,
  ...Coroutines,
];

export default Basics;
