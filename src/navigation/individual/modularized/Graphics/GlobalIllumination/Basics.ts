import type { Subpage } from '@/types/navigation';

import Overview from '@/navigation/individual/modularized/Graphics/GlobalIllumination/Basics/overview';
import BakedGI from '@/navigation/individual/modularized/Graphics/GlobalIllumination/Basics/bakedGI';
import RealTimeOverview from '@/navigation/individual/modularized/Graphics/GlobalIllumination/Basics/realTimeOverview';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Overview,
    BakedGI,
    RealTimeOverview,
  ],
};

export default Basics;
