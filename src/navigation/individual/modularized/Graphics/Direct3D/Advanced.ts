import type { Subpage } from '@/types/navigation';

import ComputeAndTessellation from '@/navigation/individual/modularized/Graphics/Direct3D/Advanced/computeAndTessellation';
import DXR from '@/navigation/individual/modularized/Graphics/Direct3D/Advanced/dxr';
import Performance from '@/navigation/individual/modularized/Graphics/Direct3D/Advanced/performance';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    ComputeAndTessellation,
    DXR,
    Performance,
  ],
};

export default Advanced;
