import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/Languages/CFamily/CPlusPlus/Basics/fundamentals';
import Core from '@/navigation/individual/modularized/Languages/CFamily/CPlusPlus/Basics/core';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Core,
  ],
};

export default Basics;
