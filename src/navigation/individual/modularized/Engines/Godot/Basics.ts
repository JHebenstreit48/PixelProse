import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/Engines/Godot/Basics/fundamentals';
import ScenesAndNodes from '@/navigation/individual/modularized/Engines/Godot/Basics/scenesAndNodes';
import Scripting from '@/navigation/individual/modularized/Engines/Godot/Basics/scripting';
import ProjectSetup from '@/navigation/individual/modularized/Engines/Godot/Basics/projectSetup';
import TwoDEssentials from '@/navigation/individual/modularized/Engines/Godot/Basics/twoDEssentials';
import UIBasics from '@/navigation/individual/modularized/Engines/Godot/Basics/uiBasics';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    ScenesAndNodes,
    Scripting,
    ProjectSetup,
    TwoDEssentials,
    UIBasics,
  ],
};

export default Basics;
