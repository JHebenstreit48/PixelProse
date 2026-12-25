import type { Subpage } from '@/types/navigation';

import GameLibrariesAndFrameworks from '@/navigation/individual/modularized/Languages/Python/Basics/gameLibrariesAndFrameworks';
import DebuggingAndTesting from '@/navigation/individual/modularized/Languages/Python/Basics/debuggingAndTesting';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    GameLibrariesAndFrameworks,
    DebuggingAndTesting,
  ],
};

export default Basics;
