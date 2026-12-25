import type { Subpage } from '@/types/navigation';

import Methods from '@/navigation/individual/modularized/Design/Prototyping/Basics/methods';
import Workflow from '@/navigation/individual/modularized/Design/Prototyping/Basics/workflow';
import Playtesting from '@/navigation/individual/modularized/Design/Prototyping/Basics/playtesting';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Methods,
    Workflow,
    Playtesting,
  ],
};

export default Basics;
