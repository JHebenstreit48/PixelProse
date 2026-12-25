import type { Subpage } from '@/types/navigation';

import IOS from '@/navigation/individual/modularized/Mobile/Platforms/Basics/ios';
import Android from '@/navigation/individual/modularized/Mobile/Platforms/Basics/android';
import CoreStoreConcepts from '@/navigation/individual/modularized/Mobile/Platforms/Basics/coreStoreConcepts';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    IOS,
    Android,
    CoreStoreConcepts,
  ],
};

export default Basics;
