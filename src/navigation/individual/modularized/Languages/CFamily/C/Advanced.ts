import type { Subpage } from '@/types/navigation';

import Memory from '@/navigation/individual/modularized/Languages/CFamily/C/Advanced/memory';
import FileOps from '@/navigation/individual/modularized/Languages/CFamily/C/Advanced/fileOps';
import Preprocessing from '@/navigation/individual/modularized/Languages/CFamily/C/Advanced/preprocessing';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Memory,
    FileOps,
    Preprocessing,
  ],
};

export default Advanced;
