import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/Engines/SpecializedEngines/RPGMaker/Basics/fundamentals';
import ProjectSetup from '@/navigation/individual/modularized/Engines/SpecializedEngines/RPGMaker/Basics/projectSetup';
import MapsAndTiles from '@/navigation/individual/modularized/Engines/SpecializedEngines/RPGMaker/Basics/mapsAndTiles';
import Events from '@/navigation/individual/modularized/Engines/SpecializedEngines/RPGMaker/Basics/events';
import Database from '@/navigation/individual/modularized/Engines/SpecializedEngines/RPGMaker/Basics/database';
import Battles from '@/navigation/individual/modularized/Engines/SpecializedEngines/RPGMaker/Basics/battles';
import UIAndMenus from '@/navigation/individual/modularized/Engines/SpecializedEngines/RPGMaker/Basics/uiAndMenus';
import Audio from '@/navigation/individual/modularized/Engines/SpecializedEngines/RPGMaker/Basics/audio';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    ProjectSetup,
    MapsAndTiles,
    Events,
    Database,
    Battles,
    UIAndMenus,
    Audio,
  ],
};

export default Basics;
