import type { Subpage } from '@/types/navigation';

import ModernFeatures from '@/navigation/individual/modularized/Languages/CFamily/CSharp/Advanced/modernFeatures';
import GameOrientedConcepts from '@/navigation/individual/modularized/Languages/CFamily/CSharp/Advanced/gameOrientedConcepts';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    ModernFeatures,
    GameOrientedConcepts,
  ],
};

export default Advanced;
