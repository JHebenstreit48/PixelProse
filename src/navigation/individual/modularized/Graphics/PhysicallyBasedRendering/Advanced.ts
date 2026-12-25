import type { Subpage } from '@/types/navigation';

import BRDF from '@/navigation/individual/modularized/Graphics/PhysicallyBasedRendering/Advanced/brdf';
import IBL from '@/navigation/individual/modularized/Graphics/PhysicallyBasedRendering/Advanced/ibl';
import Pipelines from '@/navigation/individual/modularized/Graphics/PhysicallyBasedRendering/Advanced/pipelines';
import Optimization from '@/navigation/individual/modularized/Graphics/PhysicallyBasedRendering/Advanced/optimization';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    BRDF,
    IBL,
    Pipelines,
    Optimization,
  ],
};

export default Advanced;
