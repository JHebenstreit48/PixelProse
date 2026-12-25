import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/Graphics/Vulkan/Basics/fundamentals';
import CoreObjects from '@/navigation/individual/modularized/Graphics/Vulkan/Basics/coreObjects';
import MemoryAndSync from '@/navigation/individual/modularized/Graphics/Vulkan/Basics/memoryAndSync';
import Techniques from '@/navigation/individual/modularized/Graphics/Vulkan/Basics/techniques';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    CoreObjects,
    MemoryAndSync,
    Techniques,
  ],
};

export default Basics;
