import type { Subpage } from '@/types/navigation';

import Basics from '@/navigation/individual/modularized/Engines/Unreal/Testing/basics';
import Authoring from '@/navigation/individual/modularized/Engines/Unreal/Testing/authoring';
import CIAndReports from '@/navigation/individual/modularized/Engines/Unreal/Testing/ciAndReports';

const Testing: Subpage = {
  name: 'Testing',
  subpages: [
    Basics,
    Authoring,
    CIAndReports,
  ],
};

export default Testing;
