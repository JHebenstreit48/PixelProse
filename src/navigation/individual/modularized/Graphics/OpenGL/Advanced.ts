import type { Subpage } from '@/types/navigation';

import ComputeAndTessellation from '@/navigation/individual/modularized/Graphics/OpenGL/Advanced/computeAndTessellation';
import Debugging from '@/navigation/individual/modularized/Graphics/OpenGL/Advanced/debugging';
import Performance from '@/navigation/individual/modularized/Graphics/OpenGL/Advanced/performance';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    ComputeAndTessellation,
    Debugging,
    Performance,
  ],
};

export default Advanced;
