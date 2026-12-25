import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/Graphics/Direct3D/Basics/fundamentals';
import Setup from '@/navigation/individual/modularized/Graphics/Direct3D/Basics/setup';
import PipelineAndResources from '@/navigation/individual/modularized/Graphics/Direct3D/Basics/pipelineAndResources';
import CommandsAndSync from '@/navigation/individual/modularized/Graphics/Direct3D/Basics/commandsAndSync';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Setup,
    PipelineAndResources,
    CommandsAndSync,
  ],
};

export default Basics;
