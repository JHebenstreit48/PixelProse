import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/Graphics/RayTracing/Basics/fundamentals';
import CoreIdeas from '@/navigation/individual/modularized/Graphics/RayTracing/Basics/coreIdeas';
import APIsOverview from '@/navigation/individual/modularized/Graphics/RayTracing/Basics/apisOverview';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    CoreIdeas,
    APIsOverview,
  ],
};

export default Basics;
