import type { Subpage } from '@/types/navigation';

import Foundations from '@/navigation/individual/modularized/Design/Mechanics/Basics/foundations';
import GoalsAndRewards from '@/navigation/individual/modularized/Design/Mechanics/Basics/goalsAndRewards';
import Loops from '@/navigation/individual/modularized/Design/Mechanics/Basics/loops';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Foundations,
    GoalsAndRewards,
    Loops,
  ],
};

export default Basics;
