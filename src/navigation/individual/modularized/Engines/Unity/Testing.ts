import type { Subpage } from '@/types/navigation';

import Basics from '@/navigation/individual/modularized/Engines/Unity/Testing/basics';
import Authoring from '@/navigation/individual/modularized/Engines/Unity/Testing/authoring';
import Isolation from '@/navigation/individual/modularized/Engines/Unity/Testing/isolation';
import CIAndCoverage from '@/navigation/individual/modularized/Engines/Unity/Testing/ciAndCoverage';

const Testing: Subpage = {
  name: 'Testing',
  subpages: [
    Basics,
    Authoring,
    Isolation,
    CIAndCoverage,
  ],
};

export default Testing;
