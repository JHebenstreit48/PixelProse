import type { Subpage } from '@/types/navigation';

import Rendering from '@/navigation/individual/modularized/Engines/SpecializedEngines/GameMaker/Advanced/rendering';
import CamerasAndViews from '@/navigation/individual/modularized/Engines/SpecializedEngines/GameMaker/Advanced/camerasAndViews';
import ParticlesAndFX from '@/navigation/individual/modularized/Engines/SpecializedEngines/GameMaker/Advanced/particlesAndFX';
import DataAndPatterns from '@/navigation/individual/modularized/Engines/SpecializedEngines/GameMaker/Advanced/dataAndPatterns';
import Physics from '@/navigation/individual/modularized/Engines/SpecializedEngines/GameMaker/Advanced/physics';
import PathsAndNavigation from '@/navigation/individual/modularized/Engines/SpecializedEngines/GameMaker/Advanced/pathsAndNavigation';
import AsyncAndNetworking from '@/navigation/individual/modularized/Engines/SpecializedEngines/GameMaker/Advanced/asyncAndNetworking';
import SaveAndPersistence from '@/navigation/individual/modularized/Engines/SpecializedEngines/GameMaker/Advanced/saveAndPersistence';
import Performance from '@/navigation/individual/modularized/Engines/SpecializedEngines/GameMaker/Advanced/performance';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Rendering,
    CamerasAndViews,
    ParticlesAndFX,
    DataAndPatterns,
    Physics,
    PathsAndNavigation,
    AsyncAndNetworking,
    SaveAndPersistence,
    Performance,
  ],
};

export default Advanced;
