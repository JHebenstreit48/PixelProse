import type { Subpage } from '@/types/navigation';

import GameProjectSetup from '@/navigation/individual/modularized/ToolsAndTesting/Tools/VersionControl/Basics/gameProjectSetup';
import LargeFiles from '@/navigation/individual/modularized/ToolsAndTesting/Tools/VersionControl/Basics/largeFiles';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    GameProjectSetup,
    LargeFiles,
  ],
};

export default Basics;
