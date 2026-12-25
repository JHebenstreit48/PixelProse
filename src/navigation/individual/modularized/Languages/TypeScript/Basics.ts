import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/Languages/TypeScript/Basics/fundamentals';
import Types from '@/navigation/individual/modularized/Languages/TypeScript/Basics/types';
import Interop from '@/navigation/individual/modularized/Languages/TypeScript/Basics/interop';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Types,
    Interop,
  ],
};

export default Basics;
