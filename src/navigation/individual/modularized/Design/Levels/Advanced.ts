import type { Subpage } from '@/types/navigation';

import Procedural from '@/navigation/individual/modularized/Design/Levels/Advanced/procedural';
import Dynamic from '@/navigation/individual/modularized/Design/Levels/Advanced/dynamic';
import Optimization from '@/navigation/individual/modularized/Design/Levels/Advanced/optimization';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Procedural,
    Dynamic,
    Optimization,
  ],
};

export default Advanced;
