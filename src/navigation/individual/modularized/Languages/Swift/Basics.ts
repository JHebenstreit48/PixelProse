import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/Languages/Swift/Basics/fundamentals';
import ValueAndOOP from '@/navigation/individual/modularized/Languages/Swift/Basics/valueAndOOP';
import OptionalsAndErrors from '@/navigation/individual/modularized/Languages/Swift/Basics/optionalsAndErrors';
import Collections from '@/navigation/individual/modularized/Languages/Swift/Basics/collections';
import ConcurrencyBasics from '@/navigation/individual/modularized/Languages/Swift/Basics/concurrencyBasics';
import MemoryBasics from '@/navigation/individual/modularized/Languages/Swift/Basics/memoryBasics';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    ValueAndOOP,
    OptionalsAndErrors,
    Collections,
    ConcurrencyBasics,
    MemoryBasics,
  ],
};

export default Basics;
