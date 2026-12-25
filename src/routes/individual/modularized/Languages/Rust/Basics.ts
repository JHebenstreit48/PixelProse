import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/Languages/Rust/Basics/Fundamentals';
import Ownership from '@/routes/individual/modularized/Languages/Rust/Basics/Ownership';
import LifetimesAndErrors from '@/routes/individual/modularized/Languages/Rust/Basics/LifetimesAndErrors';
import CollectionsAndIO from '@/routes/individual/modularized/Languages/Rust/Basics/CollectionsAndIO';
import TraitsAndGenerics from '@/routes/individual/modularized/Languages/Rust/Basics/TraitsAndGenerics';
import Concurrency from '@/routes/individual/modularized/Languages/Rust/Basics/Concurrency';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...Ownership,
  ...LifetimesAndErrors,
  ...CollectionsAndIO,
  ...TraitsAndGenerics,
  ...Concurrency,
];

export default Basics;
