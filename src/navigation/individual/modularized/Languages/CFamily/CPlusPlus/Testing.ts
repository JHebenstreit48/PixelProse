import type { Subpage } from '@/types/navigation';

import Frameworks from '@/navigation/individual/modularized/Languages/CFamily/CPlusPlus/Testing/frameworks';
import Integration from '@/navigation/individual/modularized/Languages/CFamily/CPlusPlus/Testing/integration';

const Testing: Subpage = {
  name: 'Testing',
  subpages: [
    Frameworks,
    Integration,
  ],
};

export default Testing;
