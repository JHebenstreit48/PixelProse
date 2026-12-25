import type { Subpage } from '@/types/navigation';

import Metrics from '@/navigation/individual/modularized/Design/Prototyping/Advanced/metrics';
import RapidImpl from '@/navigation/individual/modularized/Design/Prototyping/Advanced/rapidImpl';
import Automation from '@/navigation/individual/modularized/Design/Prototyping/Advanced/automation';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Metrics,
    RapidImpl,
    Automation,
  ],
};

export default Advanced;
