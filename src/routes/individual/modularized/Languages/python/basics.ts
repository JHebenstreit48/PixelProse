import { RouteObject } from 'react-router-dom';

import GameLibrariesAndFrameworks from '@/routes/individual/modularized/Languages/python/basics/gameLibrariesAndFrameworks';
import DebuggingAndTesting from '@/routes/individual/modularized/Languages/python/basics/debuggingAndTesting';

const Basics: RouteObject[] = [
  ...GameLibrariesAndFrameworks,
  ...DebuggingAndTesting,
];

export default Basics;
