import type { Subpage } from '@/types/navigation';

import Frameworks from '@/navigation/individual/modularized/Languages/CFamily/C/Testing/frameworks';
import Practices from '@/navigation/individual/modularized/Languages/CFamily/C/Testing/practices';

const Testing: Subpage = {
  name: 'Testing',
  subpages: [
    Frameworks,
    Practices,
  ],
};

export default Testing;
