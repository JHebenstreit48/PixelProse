import type { Subpage } from '@/types/navigation';

import Modern from '@/navigation/individual/modularized/Languages/CFamily/CPlusPlus/Advanced/modern';
import Concurrency from '@/navigation/individual/modularized/Languages/CFamily/CPlusPlus/Advanced/concurrency';
import STL from '@/navigation/individual/modularized/Languages/CFamily/CPlusPlus/Advanced/stl';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Modern,
    Concurrency,
    STL,
  ],
};

export default Advanced;
