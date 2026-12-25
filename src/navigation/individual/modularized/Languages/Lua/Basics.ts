import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/Languages/Lua/Basics/fundamentals';
import DataAndStructures from '@/navigation/individual/modularized/Languages/Lua/Basics/dataAndStructures';
import FlowAndFunctions from '@/navigation/individual/modularized/Languages/Lua/Basics/flowAndFunctions';
import ModulesAndIO from '@/navigation/individual/modularized/Languages/Lua/Basics/modulesAndIO';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    DataAndStructures,
    FlowAndFunctions,
    ModulesAndIO,
  ],
};

export default Basics;
