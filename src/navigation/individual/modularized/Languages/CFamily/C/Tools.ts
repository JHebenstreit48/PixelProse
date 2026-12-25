import type { Subpage } from '@/types/navigation';

import CoreLibraries from '@/navigation/individual/modularized/Languages/CFamily/C/Tools/coreLibraries';
import DevUtilities from '@/navigation/individual/modularized/Languages/CFamily/C/Tools/devUtilities';

const Tools: Subpage = {
  name: 'Tools',
  subpages: [
    CoreLibraries,
    DevUtilities,
  ],
};

export default Tools;
