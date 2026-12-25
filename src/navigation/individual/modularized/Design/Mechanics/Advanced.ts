import type { Subpage } from '@/types/navigation';

import Balancing from '@/navigation/individual/modularized/Design/Mechanics/Advanced/balancing';
import Systems from '@/navigation/individual/modularized/Design/Mechanics/Advanced/systems';
import Economy from '@/navigation/individual/modularized/Design/Mechanics/Advanced/economy';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Balancing,
    Systems,
    Economy,
  ],
};

export default Advanced;
