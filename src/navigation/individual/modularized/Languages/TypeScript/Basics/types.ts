import type { Subpage } from '@/types/navigation';

import ECS from '@/navigation/individual/modularized/Languages/TypeScript/Basics/types/ecs';
import Math from '@/navigation/individual/modularized/Languages/TypeScript/Basics/types/math';
import Performance from '@/navigation/individual/modularized/Languages/TypeScript/Basics/types/performance';

const Types: Subpage = {
  name: 'Types',
  subpages: [
    ECS,
    Math,
    Performance,
  ],
};

export default Types;
