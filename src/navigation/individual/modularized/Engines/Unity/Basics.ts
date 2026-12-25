import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/Engines/Unity/Basics/fundamentals';
import ScenesAndObjects from '@/navigation/individual/modularized/Engines/Unity/Basics/scenesAndObjects';
import Scripting from '@/navigation/individual/modularized/Engines/Unity/Basics/scripting';
import ProjectSetup from '@/navigation/individual/modularized/Engines/Unity/Basics/projectSetup';
import InputAndCamera from '@/navigation/individual/modularized/Engines/Unity/Basics/inputAndCamera';
import UI from '@/navigation/individual/modularized/Engines/Unity/Basics/ui';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    ScenesAndObjects,
    Scripting,
    ProjectSetup,
    InputAndCamera,
    UI,
  ],
};

export default Basics;
