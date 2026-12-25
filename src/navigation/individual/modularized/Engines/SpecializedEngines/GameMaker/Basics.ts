import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/Engines/SpecializedEngines/GameMaker/Basics/fundamentals';
import ProjectSetup from '@/navigation/individual/modularized/Engines/SpecializedEngines/GameMaker/Basics/projectSetup';
import SpritesAndAnimation from '@/navigation/individual/modularized/Engines/SpecializedEngines/GameMaker/Basics/spritesAndAnimation';
import ObjectsAndEvents from '@/navigation/individual/modularized/Engines/SpecializedEngines/GameMaker/Basics/objectsAndEvents';
import RoomsAndLayers from '@/navigation/individual/modularized/Engines/SpecializedEngines/GameMaker/Basics/roomsAndLayers';
import GMLBasics from '@/navigation/individual/modularized/Engines/SpecializedEngines/GameMaker/Basics/gmlBasics';
import VisualScripting from '@/navigation/individual/modularized/Engines/SpecializedEngines/GameMaker/Basics/visualScripting';
import AudioBasics from '@/navigation/individual/modularized/Engines/SpecializedEngines/GameMaker/Basics/audioBasics';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    ProjectSetup,
    SpritesAndAnimation,
    ObjectsAndEvents,
    RoomsAndLayers,
    GMLBasics,
    VisualScripting,
    AudioBasics,
  ],
};

export default Basics;
