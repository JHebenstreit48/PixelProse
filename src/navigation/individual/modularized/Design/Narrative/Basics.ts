import type { Subpage } from '@/types/navigation';

import Foundations from '@/navigation/individual/modularized/Design/Narrative/Basics/foundations';
import Structure from '@/navigation/individual/modularized/Design/Narrative/Basics/structure';
import Dialogue from '@/navigation/individual/modularized/Design/Narrative/Basics/dialogue';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Foundations,
    Structure,
    Dialogue,
  ],
};

export default Basics;
