import type { Subpage } from '@/types/navigation';

import LibrariesAndFrameworks from '@/navigation/individual/modularized/Languages/CFamily/CPlusPlus/Tools/librariesAndFrameworks';
import DevelopmentTools from '@/navigation/individual/modularized/Languages/CFamily/CPlusPlus/Tools/developmentTools';

const Tools: Subpage = {
  name: 'Tools',
  subpages: [
    LibrariesAndFrameworks,
    DevelopmentTools,
  ],
};

export default Tools;
