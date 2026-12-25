import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/Graphics/PhysicallyBasedRendering/Basics/fundamentals';
import Textures from '@/navigation/individual/modularized/Graphics/PhysicallyBasedRendering/Basics/textures';
import LightingModels from '@/navigation/individual/modularized/Graphics/PhysicallyBasedRendering/Basics/lightingModels';
import Workflows from '@/navigation/individual/modularized/Graphics/PhysicallyBasedRendering/Basics/workflows';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Textures,
    LightingModels,
    Workflows,
  ],
};

export default Basics;
