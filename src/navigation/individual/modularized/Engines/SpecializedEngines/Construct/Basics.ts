import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/Engines/SpecializedEngines/Construct/Basics/fundamentals';
import ProjectSetup from '@/navigation/individual/modularized/Engines/SpecializedEngines/Construct/Basics/projectSetup';
import EventSystem from '@/navigation/individual/modularized/Engines/SpecializedEngines/Construct/Basics/eventSystem';
import ObjectsAndBehaviors from '@/navigation/individual/modularized/Engines/SpecializedEngines/Construct/Basics/objectsAndBehaviors';
import LayoutsAndLayers from '@/navigation/individual/modularized/Engines/SpecializedEngines/Construct/Basics/layoutsAndLayers';
import AnimationAndAudio from '@/navigation/individual/modularized/Engines/SpecializedEngines/Construct/Basics/animationAndAudio';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    ProjectSetup,
    EventSystem,
    ObjectsAndBehaviors,
    LayoutsAndLayers,
    AnimationAndAudio,
  ],
};

export default Basics;
