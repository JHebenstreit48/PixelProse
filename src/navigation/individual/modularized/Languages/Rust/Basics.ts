import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/Languages/Rust/Basics/fundamentals';
import Ownership from '@/navigation/individual/modularized/Languages/Rust/Basics/ownership';
import LifetimesAndErrors from '@/navigation/individual/modularized/Languages/Rust/Basics/lifetimesAndErrors';
import CollectionsAndIo from '@/navigation/individual/modularized/Languages/Rust/Basics/collectionsAndIo';
import TraitsAndGenerics from '@/navigation/individual/modularized/Languages/Rust/Basics/traitsAndGenerics';
import ConcurrencyBasics from '@/navigation/individual/modularized/Languages/Rust/Basics/concurrencyBasics';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Ownership,
    LifetimesAndErrors,
    CollectionsAndIo,
    TraitsAndGenerics,
    ConcurrencyBasics,
  ],
};

export default Basics;
