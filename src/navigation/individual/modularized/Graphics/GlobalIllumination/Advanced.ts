import type { Subpage } from '@/types/navigation';

import Techniques from '@/navigation/individual/modularized/Graphics/GlobalIllumination/Advanced/techniques';
import RealTimeGI from '@/navigation/individual/modularized/Graphics/GlobalIllumination/Advanced/realTimeGI';
import Performance from '@/navigation/individual/modularized/Graphics/GlobalIllumination/Advanced/performance';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Techniques,
    RealTimeGI,
    Performance,
  ],
};

export default Advanced;
