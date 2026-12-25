import type { Subpage } from '@/types/navigation';

import BranchingAndState from '@/navigation/individual/modularized/Design/Narrative/Advanced/branchingAndState';
import SystemsAndTools from '@/navigation/individual/modularized/Design/Narrative/Advanced/systemsAndTools';
import Production from '@/navigation/individual/modularized/Design/Narrative/Advanced/production';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    BranchingAndState,
    SystemsAndTools,
    Production,
  ],
};

export default Advanced;
