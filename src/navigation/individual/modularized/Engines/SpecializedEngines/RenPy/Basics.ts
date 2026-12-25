import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/Engines/SpecializedEngines/RenPy/Basics/fundamentals';
import ProjectSetup from '@/navigation/individual/modularized/Engines/SpecializedEngines/RenPy/Basics/projectSetup';
import ScriptBasics from '@/navigation/individual/modularized/Engines/SpecializedEngines/RenPy/Basics/scriptBasics';
import FlowControl from '@/navigation/individual/modularized/Engines/SpecializedEngines/RenPy/Basics/flowControl';
import CharactersAndAssets from '@/navigation/individual/modularized/Engines/SpecializedEngines/RenPy/Basics/charactersAndAssets';
import AudioBasics from '@/navigation/individual/modularized/Engines/SpecializedEngines/RenPy/Basics/audioBasics';
import SavesAndState from '@/navigation/individual/modularized/Engines/SpecializedEngines/RenPy/Basics/savesAndState';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    ProjectSetup,
    ScriptBasics,
    FlowControl,
    CharactersAndAssets,
    AudioBasics,
    SavesAndState,
  ],
};

export default Basics;
