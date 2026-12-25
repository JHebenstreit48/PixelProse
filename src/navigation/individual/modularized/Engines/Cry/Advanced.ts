import type { Subpage } from '@/types/navigation';

import Rendering from '@/navigation/individual/modularized/Engines/Cry/Advanced/rendering';
import WorldAndEnvironment from '@/navigation/individual/modularized/Engines/Cry/Advanced/worldAndEnvironment';
import Physics from '@/navigation/individual/modularized/Engines/Cry/Advanced/physics';
import AI from '@/navigation/individual/modularized/Engines/Cry/Advanced/ai';
import Networking from '@/navigation/individual/modularized/Engines/Cry/Advanced/networking';
import Audio from '@/navigation/individual/modularized/Engines/Cry/Advanced/audio';
import Performance from '@/navigation/individual/modularized/Engines/Cry/Advanced/performance';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Rendering,
    WorldAndEnvironment,
    Physics,
    AI,
    Networking,
    Audio,
    Performance,
  ],
};

export default Advanced;
