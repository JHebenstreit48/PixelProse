import type { Subpage } from '@/types/navigation';

import Rendering from '@/navigation/individual/modularized/Engines/Unity/Advanced/rendering';
import Lighting from '@/navigation/individual/modularized/Engines/Unity/Advanced/lighting';
import Physics from '@/navigation/individual/modularized/Engines/Unity/Advanced/physics';
import AIAndNavigation from '@/navigation/individual/modularized/Engines/Unity/Advanced/aiAndNavigation';
import Networking from '@/navigation/individual/modularized/Engines/Unity/Advanced/networking';
import Audio from '@/navigation/individual/modularized/Engines/Unity/Advanced/audio';
import DOTSAndJobs from '@/navigation/individual/modularized/Engines/Unity/Advanced/dotsAndJobs';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Rendering,
    Lighting,
    Physics,
    AIAndNavigation,
    Networking,
    Audio,
    DOTSAndJobs,
  ],
};

export default Advanced;
