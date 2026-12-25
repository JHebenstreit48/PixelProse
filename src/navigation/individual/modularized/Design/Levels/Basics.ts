import type { Subpage } from '@/types/navigation';

import Principles from '@/navigation/individual/modularized/Design/Levels/Basics/principles';
import LayoutAndBlocking from '@/navigation/individual/modularized/Design/Levels/Basics/layoutAndBlocking';
import LevelEditors from '@/navigation/individual/modularized/Design/Levels/Basics/levelEditors';
import Encounters from '@/navigation/individual/modularized/Design/Levels/Basics/encounters';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Principles,
    LayoutAndBlocking,
    LevelEditors,
    Encounters,
  ],
};

export default Basics;
