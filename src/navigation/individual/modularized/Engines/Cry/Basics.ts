import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/Engines/Cry/Basics/fundamentals';
import ProjectSetup from '@/navigation/individual/modularized/Engines/Cry/Basics/projectSetup';
import EntitiesAndComponents from '@/navigation/individual/modularized/Engines/Cry/Basics/entitiesAndComponents';
import Scripting from '@/navigation/individual/modularized/Engines/Cry/Basics/scripting';
import RenderingBasics from '@/navigation/individual/modularized/Engines/Cry/Basics/renderingBasics';
import PhysicsBasics from '@/navigation/individual/modularized/Engines/Cry/Basics/physicsBasics';
import UI from '@/navigation/individual/modularized/Engines/Cry/Basics/ui';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    ProjectSetup,
    EntitiesAndComponents,
    Scripting,
    RenderingBasics,
    PhysicsBasics,
    UI,
  ],
};

export default Basics;
