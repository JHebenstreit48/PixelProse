import type { Subpage } from '@/types/navigation';

import Libraries from '@/navigation/individual/modularized/Languages/Lua/Tools/libraries';
import DevTools from '@/navigation/individual/modularized/Languages/Lua/Tools/devTools';

const Tools: Subpage = {
  name: 'Tools',
  subpages: [
    Libraries,
    DevTools,
  ],
};

export default Tools;
