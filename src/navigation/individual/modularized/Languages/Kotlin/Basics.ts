import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/Languages/Kotlin/Basics/fundamentals';
import FunctionsAndOOP from '@/navigation/individual/modularized/Languages/Kotlin/Basics/functionsAndOOP';
import TypeSafety from '@/navigation/individual/modularized/Languages/Kotlin/Basics/typeSafety';
import Collections from '@/navigation/individual/modularized/Languages/Kotlin/Basics/collections';
import CoroutinesBasics from '@/navigation/individual/modularized/Languages/Kotlin/Basics/coroutinesBasics';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    FunctionsAndOOP,
    TypeSafety,
    Collections,
    CoroutinesBasics,
  ],
};

export default Basics;
