import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/Languages/Lua/Basics/Fundamentals';
import DataAndStructures from '@/routes/individual/modularized/Languages/Lua/Basics/DataAndStructures';
import FlowAndFunctions from '@/routes/individual/modularized/Languages/Lua/Basics/FlowAndFunctions';
import ModulesAndIO from '@/routes/individual/modularized/Languages/Lua/Basics/ModulesAndIO';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...DataAndStructures,
  ...FlowAndFunctions,
  ...ModulesAndIO,
];

export default Basics;
