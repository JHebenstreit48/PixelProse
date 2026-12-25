import type { Subpage } from '@/types/navigation';

import Implementation from '@/navigation/individual/modularized/Graphics/RayTracing/Advanced/implementation';
import Denoising from '@/navigation/individual/modularized/Graphics/RayTracing/Advanced/denoising';
import HybridAndPath from '@/navigation/individual/modularized/Graphics/RayTracing/Advanced/hybridAndPath';
import Performance from '@/navigation/individual/modularized/Graphics/RayTracing/Advanced/performance';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Implementation,
    Denoising,
    HybridAndPath,
    Performance,
  ],
};

export default Advanced;
