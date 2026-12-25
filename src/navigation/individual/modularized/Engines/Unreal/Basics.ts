import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/Engines/Unreal/Basics/fundamentals';
import ProjectSetup from '@/navigation/individual/modularized/Engines/Unreal/Basics/projectSetup';
import GameplayFramework from '@/navigation/individual/modularized/Engines/Unreal/Basics/gameplayFramework';
import Blueprints from '@/navigation/individual/modularized/Engines/Unreal/Basics/blueprints';
import InputAndCamera from '@/navigation/individual/modularized/Engines/Unreal/Basics/inputAndCamera';
import UIUMG from '@/navigation/individual/modularized/Engines/Unreal/Basics/uiUMG';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    ProjectSetup,
    GameplayFramework,
    Blueprints,
    InputAndCamera,
    UIUMG,
  ],
};

export default Basics;
