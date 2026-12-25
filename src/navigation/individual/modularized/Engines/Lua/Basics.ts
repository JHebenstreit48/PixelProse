import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/Engines/Lua/Basics/fundamentals';
import Frameworks from '@/navigation/individual/modularized/Engines/Lua/Basics/frameworks';
import InputAndRendering from '@/navigation/individual/modularized/Engines/Lua/Basics/inputAndRendering';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Frameworks,
    InputAndRendering,
  ],
};

export default Basics;
