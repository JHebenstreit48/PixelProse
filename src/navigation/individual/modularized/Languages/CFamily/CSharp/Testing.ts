import type { Subpage } from '@/types/navigation';

import Frameworks from '@/navigation/individual/modularized/Languages/CFamily/CSharp/Testing/frameworks';
import Automation from '@/navigation/individual/modularized/Languages/CFamily/CSharp/Testing/automation';
import BestPractices from '@/navigation/individual/modularized/Languages/CFamily/CSharp/Testing/bestPractices';

const Testing: Subpage = {
  name: 'Testing',
  subpages: [
    Frameworks,
    Automation,
    BestPractices,
  ],
};

export default Testing;
