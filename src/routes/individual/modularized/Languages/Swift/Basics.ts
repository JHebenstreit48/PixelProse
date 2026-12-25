import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/Languages/Swift/Basics/Fundamentals';
import ValueAndOOP from '@/routes/individual/modularized/Languages/Swift/Basics/ValueAndOOP';
import OptionalsAndErrors from '@/routes/individual/modularized/Languages/Swift/Basics/OptionalsAndErrors';
import Collections from '@/routes/individual/modularized/Languages/Swift/Basics/Collections';
import Concurrency from '@/routes/individual/modularized/Languages/Swift/Basics/Concurrency';
import MemoryBasics from '@/routes/individual/modularized/Languages/Swift/Basics/MemoryBasics';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...ValueAndOOP,
  ...OptionalsAndErrors,
  ...Collections,
  ...Concurrency,
  ...MemoryBasics,
];

export default Basics;
