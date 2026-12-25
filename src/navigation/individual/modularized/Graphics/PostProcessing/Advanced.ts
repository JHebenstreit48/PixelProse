import type { Subpage } from '@/types/navigation';

import ScreenSpace from '@/navigation/individual/modularized/Graphics/PostProcessing/Advanced/screenSpace';
import Filmic from '@/navigation/individual/modularized/Graphics/PostProcessing/Advanced/filmic';
import Performance from '@/navigation/individual/modularized/Graphics/PostProcessing/Advanced/performance';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    ScreenSpace,
    Filmic,
    Performance,
  ],
};

export default Advanced;
