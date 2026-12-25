import type { Subpage } from '@/types/navigation';

import Compliance from '@/navigation/individual/modularized/Mobile/Platforms/Advanced/compliance';
import StoreStrategy from '@/navigation/individual/modularized/Mobile/Platforms/Advanced/storeStrategy';
import PlatformServices from '@/navigation/individual/modularized/Mobile/Platforms/Advanced/platformServices';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Compliance,
    StoreStrategy,
    PlatformServices,
  ],
};

export default Advanced;
