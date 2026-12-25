import type { Subpage } from '@/types/navigation';

import Frameworks from '@/navigation/individual/modularized/Languages/Lua/Testing/frameworks';
import BestPractices from '@/navigation/individual/modularized/Languages/Lua/Testing/bestPractices';
import Automation from '@/navigation/individual/modularized/Languages/Lua/Testing/automation';

const Testing: Subpage = {
  name: 'Testing',
  subpages: [
    Frameworks,
    BestPractices,
    Automation,
  ],
};

export default Testing;
