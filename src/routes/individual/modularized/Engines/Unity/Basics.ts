import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/Engines/Unity/Basics/Fundamentals';
import ScenesAndObjects from '@/routes/individual/modularized/Engines/Unity/Basics/ScenesAndObjects';
import Scripting from '@/routes/individual/modularized/Engines/Unity/Basics/Scripting';
import ProjectSetup from '@/routes/individual/modularized/Engines/Unity/Basics/ProjectSetup';
import InputAndCamera from '@/routes/individual/modularized/Engines/Unity/Basics/InputAndCamera';
import UI from '@/routes/individual/modularized/Engines/Unity/Basics/UI';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...ScenesAndObjects,
  ...Scripting,
  ...ProjectSetup,
  ...InputAndCamera,
  ...UI,
];

export default Basics;
